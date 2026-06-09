const express = require('express');
const {
  getAllLessons,
  getLesson,
  getLessonsByCategory,
  createLesson,
  updateLesson,
  deleteLesson,
  getUserLessonProgress,
  updateLessonProgress,
  getLessonStats
} = require('../controllers/lessonController');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');

const router = express.Router();

// Public routes
router.get('/', getAllLessons);
router.get('/category/:category', getLessonsByCategory);
router.get('/:id', getLesson);

// Protected routes
router.get('/progress/stats', authMiddleware, getLessonStats);
router.get('/progress/user', authMiddleware, getUserLessonProgress);
router.put('/progress/:lessonId', authMiddleware, updateLessonProgress);

// Admin routes
router.post('/', authMiddleware, adminMiddleware, createLesson);
router.put('/:id', authMiddleware, adminMiddleware, updateLesson);
router.delete('/:id', authMiddleware, adminMiddleware, deleteLesson);

module.exports = router;
