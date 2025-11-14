const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class DashboardService {
  /**
   * Dashboard para SUPERADMIN
   * Incluye estadísticas globales y filtros avanzados
   */
  async getSuperAdminDashboard(filters = {}) {
    try {
      const {
        dateFrom,
        dateTo,
        companyStatus,
        searchTerm
      } = filters;

      // Construir condiciones de filtro
      const whereCompany = {};
      
      if (companyStatus) {
        whereCompany.status = companyStatus;
      }
      
      if (searchTerm) {
        whereCompany.OR = [
          { razonSocial: { contains: searchTerm, mode: 'insensitive' } },
          { nombreComercial: { contains: searchTerm, mode: 'insensitive' } },
          { rut: { contains: searchTerm } }
        ];
      }

      if (dateFrom || dateTo) {
        whereCompany.createdAt = {};
        if (dateFrom) whereCompany.createdAt.gte = new Date(dateFrom);
        if (dateTo) whereCompany.createdAt.lte = new Date(dateTo);
      }

      // Estadísticas globales
      const stats = await Promise.all([
        // Total de empresas por estado
        prisma.company.groupBy({
          by: ['status'],
          _count: true
        }),

        // Total de empresas
        prisma.company.count({ where: whereCompany }),

        // Total de usuarios de empresas
        prisma.companyUser.count({
          where: {
            company: whereCompany
          }
        }),

        // Empresas pendientes de verificación
        prisma.company.count({
          where: {
            status: 'registered',
            ...whereCompany
          }
        }),

        // Dominios pendientes de verificación
        prisma.companyDomain.count({
          where: {
            verified: false
          }
        }),

        // Empresas registradas en los últimos 30 días
        prisma.company.count({
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
            },
            ...whereCompany
          }
        }),

        // Total de certificados emitidos
        prisma.certificate.count(),

        // Total de cálculos realizados
        prisma.calculationBatch.count()
      ]);

      // Lista de empresas con paginación
      const companies = await prisma.company.findMany({
        where: whereCompany,
        select: {
          id: true,
          razonSocial: true,
          nombreComercial: true,
          rut: true,
          status: true,
          createdAt: true,
          _count: {
            select: {
              companyUsers: true,
              domains: true,
              calculations: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        take: 10
      });

      // Verificaciones pendientes
      const pendingVerifications = await prisma.companyDomain.findMany({
        where: {
          verified: false
        },
        include: {
          company: {
            select: {
              id: true,
              razonSocial: true,
              nombreComercial: true,
              rut: true
            }
          }
        },
        orderBy: {
          createdAt: 'asc'
        },
        take: 5
      });

      // Actividad reciente
      const recentActivity = await prisma.loginAudit.findMany({
        where: {
          result: 'success'
        },
        include: {
          user: {
            select: {
              email: true,
              name: true
            }
          }
        },
        orderBy: {
          loginAt: 'desc'
        },
        take: 10
      });

      return {
        statistics: {
          totalCompanies: stats[1],
          totalUsers: stats[2],
          pendingVerifications: stats[3],
          pendingDomains: stats[4],
          newCompaniesLast30Days: stats[5],
          totalCertificates: stats[6],
          totalCalculations: stats[7],
          companiesByStatus: stats[0].reduce((acc, item) => {
            acc[item.status] = item._count;
            return acc;
          }, {})
        },
        companies,
        pendingVerifications,
        recentActivity,
        filters: {
          dateFrom,
          dateTo,
          companyStatus,
          searchTerm
        }
      };

    } catch (error) {
      console.error('Error en getSuperAdminDashboard:', error);
      throw error;
    }
  }

  /**
   * Dashboard para COMPANY_ADMIN
   * Muestra información filtrada solo de su empresa
   */
  async getCompanyAdminDashboard(companyId) {
    try {
      // Verificar que la empresa existe
      const company = await prisma.company.findUnique({
        where: { id: companyId },
        include: {
          domains: {
            select: {
              domain: true,
              verified: true,
              verifiedAt: true
            }
          }
        }
      });

      if (!company) {
        throw new Error('Empresa no encontrada');
      }

      // Estadísticas de la empresa
      const stats = await Promise.all([
        // Total de usuarios de la empresa
        prisma.companyUser.count({
          where: { companyId }
        }),

        // Total de cálculos/emisiones
        prisma.calculationBatch.count({
          where: { companyId }
        }),

        // Total de certificados
        prisma.certificate.count({
          where: {
            calculation: {
              companyId
            }
          }
        }),

        // Total de pagos realizados
        prisma.payment.count({
          where: { companyId }
        }),

        // Emisiones totales del mes actual
        prisma.calculationBatch.aggregate({
          where: {
            companyId,
            createdAt: {
              gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
            }
          },
          _sum: {
            totalEmissions: true
          }
        }),

        // Emisiones totales acumuladas
        prisma.calculationBatch.aggregate({
          where: { companyId },
          _sum: {
            totalEmissions: true
          }
        }),

        // Cálculos de los últimos 6 meses agrupados por mes
        prisma.$queryRaw`
          SELECT 
            DATE_TRUNC('month', created_at) as month,
            SUM(total_emissions) as emissions,
            COUNT(*) as calculations
          FROM calculation_batches
          WHERE company_id = ${companyId}
            AND created_at >= NOW() - INTERVAL '6 months'
          GROUP BY DATE_TRUNC('month', created_at)
          ORDER BY month DESC
        `
      ]);

      // Usuarios de la empresa
      const users = await prisma.companyUser.findMany({
        where: { companyId },
        include: {
          user: {
            select: {
              email: true,
              name: true,
              isActive: true,
              createdAt: true
            }
          },
          roles: {
            include: {
              role: {
                select: {
                  code: true,
                  name: true
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      });

      // Últimos cálculos
      const recentCalculations = await prisma.calculationBatch.findMany({
        where: { companyId },
        select: {
          id: true,
          batchNumber: true,
          totalEmissions: true,
          totalDistance: true,
          totalPassengers: true,
          createdAt: true,
          type: true
        },
        orderBy: {
          createdAt: 'desc'
        },
        take: 5
      });

      // Certificados emitidos
      const certificates = await prisma.certificate.findMany({
        where: {
          calculation: {
            companyId
          }
        },
        select: {
          id: true,
          certificateNumber: true,
          status: true,
          issuedAt: true,
          calculation: {
            select: {
              totalEmissions: true,
              batchNumber: true
            }
          }
        },
        orderBy: {
          issuedAt: 'desc'
        },
        take: 5
      });

      return {
        company: {
          id: company.id,
          razonSocial: company.razonSocial,
          nombreComercial: company.nombreComercial,
          rut: company.rut,
          status: company.status,
          createdAt: company.createdAt,
          domains: company.domains
        },
        statistics: {
          totalUsers: stats[0],
          totalCalculations: stats[1],
          totalCertificates: stats[2],
          totalPayments: stats[3],
          emissionsThisMonth: stats[4]._sum.totalEmissions || 0,
          emissionsTotal: stats[5]._sum.totalEmissions || 0,
          emissionsTrend: stats[6]
        },
        users,
        recentCalculations,
        certificates
      };

    } catch (error) {
      console.error('Error en getCompanyAdminDashboard:', error);
      throw error;
    }
  }

  /**
   * Obtener estadísticas de verificaciones pendientes (SUPERADMIN)
   */
  async getPendingVerificationsStats() {
    try {
      const stats = await Promise.all([
        // Empresas pendientes de verificación
        prisma.company.count({
          where: { status: 'registered' }
        }),

        // Dominios pendientes
        prisma.companyDomain.count({
          where: { verified: false }
        }),

        // Documentos pendientes de revisión
        prisma.companyDocument.count({
          where: {
            company: {
              status: 'registered'
            }
          }
        })
      ]);

      return {
        pendingCompanies: stats[0],
        pendingDomains: stats[1],
        pendingDocuments: stats[2],
        totalPending: stats[0] + stats[1] + stats[2]
      };

    } catch (error) {
      console.error('Error en getPendingVerificationsStats:', error);
      throw error;
    }
  }
}

module.exports = new DashboardService();
