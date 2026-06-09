const express = require('express');
const {
  uploadDocument,
  getDocuments,
  getDocument,
  updateDocument,
  deleteDocument
} = require('../controllers/documentController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/upload', authMiddleware, uploadDocument);
router.get('/', authMiddleware, getDocuments);
router.get('/:id', authMiddleware, getDocument);
router.put('/:id', authMiddleware, updateDocument);
router.delete('/:id', authMiddleware, deleteDocument);

module.exports = router;
