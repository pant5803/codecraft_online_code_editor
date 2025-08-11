const express = require('express');
const User = require('../models/User');
const Code = require('../models/Code');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    res.json({
      user: req.user.getProfile()
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { username, email, bio, avatar } = req.body;

    // Check if username or email already exists
    if (username || email) {
      const existingUser = await User.findOne({
        $or: [
          ...(username ? [{ username }] : []),
          ...(email ? [{ email }] : [])
        ],
        _id: { $ne: req.user._id }
      });

      if (existingUser) {
        return res.status(400).json({
          error: 'Username or email already exists'
        });
      }
    }

    // Update user fields
    if (username) req.user.username = username;
    if (email) req.user.email = email;
    if (bio !== undefined) req.user.bio = bio;
    if (avatar !== undefined) req.user.avatar = avatar;

    await req.user.save();

    res.json({
      message: 'Profile updated successfully',
      user: req.user.getProfile()
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user preferences
router.put('/preferences', auth, async (req, res) => {
  try {
    const { theme, fontSize, tabSize, language } = req.body;

    if (theme) req.user.preferences.theme = theme;
    if (fontSize) req.user.preferences.fontSize = fontSize;
    if (tabSize) req.user.preferences.tabSize = tabSize;
    if (language) req.user.preferences.language = language;

    await req.user.save();

    res.json({
      message: 'Preferences updated successfully',
      preferences: req.user.preferences
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const totalCodes = await Code.countDocuments({ user: req.user._id });
    const publicCodes = await Code.countDocuments({ 
      user: req.user._id, 
      isPublic: true 
    });
    const favoriteCodes = await Code.countDocuments({ 
      user: req.user._id, 
      favorite: true 
    });

    // Get language distribution
    const languageStats = await Code.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$language', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Get recent activity
    const recentCodes = await Code.find({ user: req.user._id })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('title language updatedAt');

    res.json({
      stats: {
        totalCodes,
        publicCodes,
        favoriteCodes,
        languageStats,
        recentCodes
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user folders
router.get('/folders', auth, async (req, res) => {
  try {
    const folders = await Code.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$folder', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({ folders });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete user account
router.delete('/account', auth, async (req, res) => {
  try {
    // Delete all user's code snippets
    await Code.deleteMany({ user: req.user._id });
    
    // Delete user account
    await User.findByIdAndDelete(req.user._id);

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router; 