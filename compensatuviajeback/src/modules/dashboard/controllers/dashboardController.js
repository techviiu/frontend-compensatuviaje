const dashboardService = require('../services/dashboardService');

class DashboardController {
  /**
   * GET /api/dashboard/superadmin
   * Dashboard para SUPERADMIN con filtros
   */
  async getSuperAdminDashboard(req, res) {
    try {
      const { dateFrom, dateTo, companyStatus, searchTerm } = req.query;

      const data = await dashboardService.getSuperAdminDashboard({
        dateFrom,
        dateTo,
        companyStatus,
        searchTerm
      });

      return res.status(200).json({
        success: true,
        data
      });

    } catch (error) {
      console.error('Error en getSuperAdminDashboard:', error);
      return res.status(500).json({
        success: false,
        error: {
          code: 'DASHBOARD_ERROR',
          message: 'Error al obtener dashboard de superadmin',
          details: error.message
        }
      });
    }
  }

  /**
   * GET /api/dashboard/company
   * Dashboard para COMPANY_ADMIN
   */
  async getCompanyAdminDashboard(req, res) {
    try {
      // Obtener companyId del usuario autenticado
      const companyId = req.user.company_id;

      if (!companyId) {
        return res.status(403).json({
          success: false,
          error: {
            code: 'NO_COMPANY',
            message: 'Usuario no asociado a ninguna empresa'
          }
        });
      }

      const data = await dashboardService.getCompanyAdminDashboard(companyId);

      return res.status(200).json({
        success: true,
        data
      });

    } catch (error) {
      console.error('Error en getCompanyAdminDashboard:', error);
      
      if (error.message === 'Empresa no encontrada') {
        return res.status(404).json({
          success: false,
          error: {
            code: 'COMPANY_NOT_FOUND',
            message: 'Empresa no encontrada'
          }
        });
      }

      return res.status(500).json({
        success: false,
        error: {
          code: 'DASHBOARD_ERROR',
          message: 'Error al obtener dashboard de empresa',
          details: error.message
        }
      });
    }
  }

  /**
   * GET /api/dashboard/verifications/stats
   * Estadísticas de verificaciones pendientes (SUPERADMIN)
   */
  async getPendingVerificationsStats(req, res) {
    try {
      const data = await dashboardService.getPendingVerificationsStats();

      return res.status(200).json({
        success: true,
        data
      });

    } catch (error) {
      console.error('Error en getPendingVerificationsStats:', error);
      return res.status(500).json({
        success: false,
        error: {
          code: 'STATS_ERROR',
          message: 'Error al obtener estadísticas de verificaciones',
          details: error.message
        }
      });
    }
  }
}

module.exports = new DashboardController();
