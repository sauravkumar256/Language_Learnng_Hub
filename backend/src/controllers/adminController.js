const User = require('../models/User');
const Document = require('../models/Document');
const Quiz = require('../models/Quiz');
const QuizResult = require('../models/QuizResult');
const Flashcard = require('../models/Flashcard');
const ActivityLog = require('../models/ActivityLog');

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    
    // Get stats for each user
    const usersWithStats = await Promise.all(
      users.map(async (user) => {
        const docCount = await Document.countDocuments({ userId: user._id });
        const quizCount = await Quiz.countDocuments({ userId: user._id });
        const flashcardCount = await Flashcard.countDocuments({ userId: user._id });
        const quizResults = await QuizResult.find({ userId: user._id });
        const avgScore = quizResults.length > 0
          ? (quizResults.reduce((sum, r) => sum + r.percentage, 0) / quizResults.length).toFixed(2)
          : 0;

        return {
          _id: user._id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin,
          documents: docCount,
          quizzes: quizCount,
          flashcards: flashcardCount,
          averageScore: avgScore,
          createdAt: user.createdAt
        };
      })
    );

    res.status(200).json(usersWithStats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

// Get user details
exports.getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const documents = await Document.find({ userId });
    const quizzes = await Quiz.find({ userId });
    const flashcards = await Flashcard.find({ userId });
    const quizResults = await QuizResult.find({ userId });

    res.status(200).json({
      user,
      documents,
      quizzes,
      flashcards,
      quizResults
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user details', error: error.message });
  }
};

// Delete user and associated data
exports.deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Delete all user data
    await Document.deleteMany({ userId });
    await Quiz.deleteMany({ userId });
    await Flashcard.deleteMany({ userId });
    await QuizResult.deleteMany({ userId });
    await User.findByIdAndDelete(userId);

    res.status(200).json({ message: 'User and all associated data deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
};

// Toggle admin status
exports.toggleAdmin = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isAdmin = !user.isAdmin;
    await user.save();

    res.status(200).json({
      message: `User admin status updated to ${user.isAdmin}`,
      user: { _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating admin status', error: error.message });
  }
};

// Get dashboard statistics
exports.getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ isAdmin: true });
    const totalDocuments = await Document.countDocuments();
    const totalQuizzes = await Quiz.countDocuments();
    const totalFlashcards = await Flashcard.countDocuments();
    const totalQuizResults = await QuizResult.countDocuments();

    const quizResults = await QuizResult.find();
    const averageScore = quizResults.length > 0
      ? (quizResults.reduce((sum, r) => sum + r.percentage, 0) / quizResults.length).toFixed(2)
      : 0;

    res.status(200).json({
      totalUsers,
      totalAdmins,
      totalDocuments,
      totalQuizzes,
      totalFlashcards,
      totalQuizResults,
      averageScore
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching admin dashboard', error: error.message });
  }
};

// Update user role
exports.updateUserRole = async (req, res) => {
  try {
    const { userId } = req.params;
    const { isAdmin } = req.body;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (typeof isAdmin === 'boolean') {
      user.isAdmin = isAdmin;
    }

    await user.save();

    res.status(200).json({
      message: 'User role updated successfully',
      user: { _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user role', error: error.message });
  }
};

// Get activity logs
exports.getActivityLogs = async (req, res) => {
  try {
    const { limit = 100, page = 1, action = null, userId = null } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (action) query.action = action;
    if (userId) query.userId = userId;

    const logs = await ActivityLog.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(skip)
      .populate('userId', 'name email');

    const total = await ActivityLog.countDocuments(query);

    res.status(200).json({
      logs,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
        limit
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching activity logs', error: error.message });
  }
};

// Get login logout stats
exports.getLoginLogoutStats = async (req, res) => {
  try {
    const loginLogs = await ActivityLog.find({ action: 'login', status: 'success' })
      .sort({ timestamp: -1 })
      .limit(50)
      .populate('userId', 'name email');

    const logoutLogs = await ActivityLog.find({ action: 'logout', status: 'success' })
      .sort({ timestamp: -1 })
      .limit(50)
      .populate('userId', 'name email');

    const failedLogins = await ActivityLog.find({ action: 'login', status: 'failed' })
      .sort({ timestamp: -1 })
      .limit(20);

    // Get today's stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayLogins = await ActivityLog.countDocuments({
      action: 'login',
      status: 'success',
      timestamp: { $gte: today }
    });

    const todayLogouts = await ActivityLog.countDocuments({
      action: 'logout',
      status: 'success',
      timestamp: { $gte: today }
    });

    res.status(200).json({
      recentLogins: loginLogs,
      recentLogouts: logoutLogs,
      failedLogins,
      stats: {
        todayLogins,
        todayLogouts,
        totalFailedLogins: failedLogins.length
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching login/logout stats', error: error.message });
  }
};

// Clear activity logs (admin only)
exports.clearActivityLogs = async (req, res) => {
  try {
    const { daysOld = 30 } = req.body;
    const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);

    const result = await ActivityLog.deleteMany({ timestamp: { $lt: cutoffDate } });

    res.status(200).json({
      message: `Deleted ${result.deletedCount} old activity logs`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({ message: 'Error clearing activity logs', error: error.message });
  }
};
