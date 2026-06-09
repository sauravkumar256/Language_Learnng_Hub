const Document = require('../models/Document');
const Flashcard = require('../models/Flashcard');
const Quiz = require('../models/Quiz');
const QuizResult = require('../models/QuizResult');
const mongoose = require('mongoose');
const { generateSummary, explainConcept } = require('../utils/aiService');

const getDashboard = async (req, res) => {
  try {
    // Get counts
    const totalDocuments = await Document.countDocuments({ userId: req.userId });
    const totalFlashcards = await Flashcard.countDocuments({ userId: req.userId });
    const totalQuizzes = await Quiz.countDocuments({ userId: req.userId });
    const totalQuizResults = await QuizResult.countDocuments({ userId: req.userId });

    // Get recent activity
    const recentDocuments = await Document.find({ userId: req.userId })
      .sort({ uploadedAt: -1 })
      .limit(5);

    const recentQuizResults = await QuizResult.find({ userId: req.userId })
      .sort({ completedAt: -1 })
      .limit(5)
      .populate('quizId')
      .populate('documentId');

    // Calculate average quiz score
    const avgScoreResult = await QuizResult.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(req.userId) } },
      { $group: { _id: null, avgPercentage: { $avg: '$percentage' } } }
    ]);
    const averageScore = avgScoreResult[0]?.avgPercentage || 0;

    res.status(200).json({
      stats: {
        totalDocuments,
        totalFlashcards,
        totalQuizzes,
        totalQuizResults,
        averageScore: Math.round(averageScore)
      },
      recentActivity: {
        documents: recentDocuments,
        quizResults: recentQuizResults
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const generateDocumentSummary = async (req, res) => {
  try {
    const { documentId } = req.params;

    const document = await Document.findOne({ _id: documentId, userId: req.userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    if (document.summary) {
      return res.status(200).json({ summary: document.summary });
    }

    try {
      const summary = await generateSummary('Sample content for demonstration');
      document.summary = summary;
      await document.save();

      res.status(200).json({ summary });
    } catch (aiError) {
      console.error('AI Error:', aiError);
      res.status(500).json({ message: 'Error generating summary' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const explainDocumentConcept = async (req, res) => {
  try {
    const { documentId } = req.params;
    const { concept } = req.body;

    const document = await Document.findOne({ _id: documentId, userId: req.userId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    try {
      const explanation = await explainConcept(
        concept,
        document.summary || 'Document content'
      );

      res.status(200).json({ concept, explanation });
    } catch (aiError) {
      console.error('AI Error:', aiError);
      res.status(500).json({ message: 'Error explaining concept' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboard,
  generateDocumentSummary,
  explainDocumentConcept
};
