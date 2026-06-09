const express = require('express');
const { register, login, logout, getProfile, promoteToAdmin } = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', authMiddleware, logout);
router.get('/profile', authMiddleware, getProfile);
router.post('/promote-to-admin', authMiddleware, promoteToAdmin);

module.exports = router;
