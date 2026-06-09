const Lesson = require('../models/Lesson');
const LessonProgress = require('../models/LessonProgress');
const ActivityLog = require('../models/ActivityLog');

// Get all lessons with filters
exports.getAllLessons = async (req, res) => {
  try {
    const { category, level, search } = req.query;
    let filter = { isPublished: true };

    if (category) filter.category = category;
    if (level) filter.level = level;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const lessons = await Lesson.find(filter).sort({ order: 1 });
    
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching lessons', error: error.message });
  }
};

// Get lesson by ID
exports.getLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching lesson', error: error.message });
  }
};

// Get lessons by category
exports.getLessonsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const lessons = await Lesson.find({ category, isPublished: true }).sort({ order: 1 });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching lessons', error: error.message });
  }
};

// Create lesson (admin only)
exports.createLesson = async (req, res) => {
  try {
    const { title, description, category, level, content, codeExamples, exercises, order } = req.body;

    const lesson = new Lesson({
      title,
      description,
      category,
      level,
      content,
      codeExamples,
      exercises,
      order
    });

    await lesson.save();
    
    await ActivityLog.create({
      userId: req.userId,
      action: 'CREATE_LESSON',
      resourceType: 'Lesson',
      resourceId: lesson._id,
      details: `Created lesson: ${title}`
    });

    res.status(201).json(lesson);
  } catch (error) {
    res.status(500).json({ message: 'Error creating lesson', error: error.message });
  }
};

// Update lesson (admin only)
exports.updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    await ActivityLog.create({
      userId: req.userId,
      action: 'UPDATE_LESSON',
      resourceType: 'Lesson',
      resourceId: lesson._id,
      details: `Updated lesson: ${lesson.title}`
    });

    res.json(lesson);
  } catch (error) {
    res.status(500).json({ message: 'Error updating lesson', error: error.message });
  }
};

// Delete lesson (admin only)
exports.deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndDelete(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    await ActivityLog.create({
      userId: req.userId,
      action: 'DELETE_LESSON',
      resourceType: 'Lesson',
      resourceId: lesson._id,
      details: `Deleted lesson: ${lesson.title}`
    });

    res.json({ message: 'Lesson deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting lesson', error: error.message });
  }
};

// Get user's lesson progress
exports.getUserLessonProgress = async (req, res) => {
  try {
    const userId = req.userId;
    const progress = await LessonProgress.find({ userId }).populate('lessonId');
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching progress', error: error.message });
  }
};

// Update lesson progress
exports.updateLessonProgress = async (req, res) => {
  try {
    const { lessonId } = req.params;
    const { completed, progress, timeSpent, notes } = req.body;
    const userId = req.userId;

    let progressRecord = await LessonProgress.findOne({ userId, lessonId });

    if (!progressRecord) {
      progressRecord = new LessonProgress({
        userId,
        lessonId,
        completed,
        progress,
        timeSpent,
        notes
      });
    } else {
      progressRecord.completed = completed || progressRecord.completed;
      progressRecord.progress = progress !== undefined ? progress : progressRecord.progress;
      progressRecord.timeSpent = (progressRecord.timeSpent || 0) + (timeSpent || 0);
      progressRecord.notes = notes || progressRecord.notes;
      
      if (completed && !progressRecord.completedAt) {
        progressRecord.completedAt = new Date();
      }
    }

    await progressRecord.save();

    await ActivityLog.create({
      userId,
      action: 'COMPLETE_LESSON',
      resourceType: 'Lesson',
      resourceId: lessonId,
      details: `Progress: ${progress}%`
    });

    res.json(progressRecord);
  } catch (error) {
    res.status(500).json({ message: 'Error updating progress', error: error.message });
  }
};

// Get lesson statistics
exports.getLessonStats = async (req, res) => {
  try {
    const userId = req.userId;
    
    const stats = {
      totalLessons: await Lesson.countDocuments({ isPublished: true }),
      completedLessons: await LessonProgress.countDocuments({ userId, completed: true }),
      totalCategories: await Lesson.distinct('category', { isPublished: true }),
      averageProgress: await getAverageProgress(userId)
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};

// Helper function to get average progress
async function getAverageProgress(userId) {
  const result = await LessonProgress.aggregate([
    { $match: { userId: require('mongoose').Types.ObjectId(userId) } },
    { $group: { _id: null, average: { $avg: '$progress' } } }
  ]);

  return result.length > 0 ? Math.round(result[0].average) : 0;
}
