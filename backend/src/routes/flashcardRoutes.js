const express = require('express');
const {
  generateFlashcardsFromDocument,
  getFlashcards,
  getFlashcard,
  updateFlashcard,
  deleteFlashcard
} = require('../controllers/flashcardController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/generate', authMiddleware, generateFlashcardsFromDocument);
router.get('/', authMiddleware, getFlashcards);
router.get('/:id', authMiddleware, getFlashcard);
router.put('/:id', authMiddleware, updateFlashcard);
router.delete('/:id', authMiddleware, deleteFlashcard);

module.exports = router;
