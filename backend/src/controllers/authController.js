const User = require('../models/User');
const ActivityLog = require('../models/ActivityLog');
const { generateToken } = require('../utils/tokenUtils');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    user = new User({ name, email, password });
    await user.save();

    const token = generateToken(user._id);
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for user
    const user = await User.findOne({ email });
    if (!user) {
      // Log failed login attempt
      await ActivityLog.create({
        userEmail: email,
        userName: 'Unknown',
        action: 'login',
        status: 'failed',
        actionDetails: 'Invalid credentials - user not found',
        ipAddress: req.ip,
        userAgent: req.get('user-agent')
      });
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      // Log failed login attempt
      await ActivityLog.create({
        userId: user._id,
        userEmail: user.email,
        userName: user.name,
        action: 'login',
        status: 'failed',
        actionDetails: 'Invalid credentials - wrong password',
        ipAddress: req.ip,
        userAgent: req.get('user-agent')
      });
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Log successful login
    await ActivityLog.create({
      userId: user._id,
      userEmail: user.email,
      userName: user.name,
      action: 'login',
      status: 'success',
      actionDetails: `User ${user.name} logged in`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    const token = generateToken(user._id);
    res.status(200).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logout = async (req, res) => {
  try {
    // Log logout activity
    if (req.userId) {
      const user = await User.findById(req.userId);
      if (user) {
        await ActivityLog.create({
          userId: user._id,
          userEmail: user.email,
          userName: user.name,
          action: 'logout',
          status: 'success',
          actionDetails: `User ${user.name} logged out`,
          ipAddress: req.ip,
          userAgent: req.get('user-agent')
        });
      }
    }

    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Promote first user to admin (if no admins exist)
const promoteToAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if there are any admins already
    const adminExists = await User.findOne({ isAdmin: true });
    if (adminExists && !user.isAdmin) {
      return res.status(403).json({ message: 'An admin already exists. Cannot promote multiple admins.' });
    }

    user.isAdmin = true;
    await user.save();

    res.status(200).json({
      message: 'User promoted to admin successfully',
      user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, login, logout, getProfile, promoteToAdmin };
