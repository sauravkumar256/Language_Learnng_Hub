const express = require('express');
const {
  getDashboard,
  generateDocumentSummary,
  explainDocumentConcept
} = require('../controllers/dashboardController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, getDashboard);
router.get('/summary/:documentId', authMiddleware, generateDocumentSummary);
router.post('/explain/:documentId', authMiddleware, explainDocumentConcept);

module.exports = router;
