const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authMiddleware } = require('../../auth/middleware/auth');
const { requirePermissions } = require('../../auth/middleware/rbac');

/**
 * Dashboard para SUPERADMIN
 * GET /api/dashboard/superadmin
 * 
 * Query params:
 * - dateFrom: Fecha inicio (ISO 8601)
 * - dateTo: Fecha fin (ISO 8601)
 * - companyStatus: Estado de empresa (registered, active, suspended, etc.)
 * - searchTerm: Término de búsqueda (razón social, RUT, nombre comercial)
 */
router.get(
  '/superadmin',
  authMiddleware,
  requirePermissions(['admin.system']),
  dashboardController.getSuperAdminDashboard
);

/**
 * Dashboard para COMPANY_ADMIN
 * GET /api/dashboard/company
 * 
 * Retorna información de la empresa del usuario autenticado
 */
router.get(
  '/company',
  authMiddleware,
  requirePermissions(['companies.read']),
  dashboardController.getCompanyAdminDashboard
);

/**
 * Estadísticas de verificaciones pendientes (SUPERADMIN)
 * GET /api/dashboard/verifications/stats
 */
router.get(
  '/verifications/stats',
  authMiddleware,
  requirePermissions(['admin.system']),
  dashboardController.getPendingVerificationsStats
);

module.exports = router;
