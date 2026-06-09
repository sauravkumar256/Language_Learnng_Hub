const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL', 'React', 'Node.js', 'MongoDB'] },
  level: { type: String, required: true, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  content: { type: String, required: true },
  codeExamples: [{
    title: { type: String, required: true },
    code: { type: String, required: true },
    language: { type: String, default: 'javascript' },
    explanation: { type: String }
  }],
  exercises: [{
    question: { type: String, required: true },
    instructions: { type: String, required: true },
    starterCode: { type: String, default: '' },
    solution: { type: String, required: true },
    hints: [String]
  }],
  videoUrl: { type: String, default: null },
  duration: { type: Number, default: 15 }, // in minutes
  order: { type: Number, required: true },
  isPublished: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  thumbnail: { type: String, default: null }
});

module.exports = mongoose.model('Lesson', lessonSchema);
