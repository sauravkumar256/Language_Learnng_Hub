const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');
const adminController = require('../controllers/adminController');

// All admin routes require authentication and admin status
router.use(authMiddleware, adminMiddleware);

// Get statistics
router.get('/statistics', adminController.getAdminDashboard);

// Get all users
router.get('/users', adminController.getAllUsers);

// Get user details
router.get('/users/:userId', adminController.getUserDetails);

// Update user role/details
router.put('/users/:userId', adminController.updateUserRole);

// Delete user
router.delete('/users/:userId', adminController.deleteUser);

// Toggle admin status (alternative endpoint)
router.patch('/users/:userId/admin', adminController.toggleAdmin);

// Get admin dashboard
router.get('/dashboard', adminController.getAdminDashboard);

// Activity logs endpoints
router.get('/activity-logs', adminController.getActivityLogs);
router.get('/activity-logs/stats', adminController.getLoginLogoutStats);
router.post('/activity-logs/clear', adminController.clearActivityLogs);

module.exports = router;
