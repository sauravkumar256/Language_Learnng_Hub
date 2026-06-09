const mongoose = require('mongoose');

const lessonProgressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true },
  completed: { type: Boolean, default: false },
  completedExercises: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson.exercises' }],
  progress: { type: Number, default: 0 }, // percentage 0-100
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date, default: null },
  timeSpent: { type: Number, default: 0 }, // in minutes
  notes: { type: String, default: null }
});

module.exports = mongoose.model('LessonProgress', lessonProgressSchema);
