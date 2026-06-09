const express = require('express');
const { sendMessage, getChatHistory, clearChat } = require('../controllers/chatController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/message', authMiddleware, sendMessage);
router.get('/history/:documentId', authMiddleware, getChatHistory);
router.delete('/:documentId', authMiddleware, clearChat);

module.exports = router;
