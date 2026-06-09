const express = require('express');
const {
  generateQuizFromDocument,
  generateMultipleQuizzesFromDocument,
  getQuizzes,
  getQuiz,
  submitQuiz,
  getQuizResults,
  getQuizResult
} = require('../controllers/quizController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/generate', authMiddleware, generateQuizFromDocument);
router.post('/generate-multiple', authMiddleware, generateMultipleQuizzesFromDocument);
router.get('/', authMiddleware, getQuizzes);
router.get('/:id', authMiddleware, getQuiz);
router.post('/submit', authMiddleware, submitQuiz);
router.get('/results/:id', authMiddleware, getQuizResult);
router.get('/results', authMiddleware, getQuizResults);

module.exports = router;
