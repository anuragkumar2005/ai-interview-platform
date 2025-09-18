const express = require('express');
const multer = require('multer');
const path = require('path');
const authMiddleware = require('../middleware/authMiddleware');
const User = require('../models/User');

const router = express.Router();

// Multer setup for CV upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${req.user.id}-${Date.now()}${ext}`);
  }
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error('Only PDF/DOC files allowed'));
  }
});

// Get profile
router.get('/', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('profile name email');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update profile + upload CV
router.post('/', authMiddleware, upload.single('cv'), async (req, res) => {
  try {
    const { education, jobRole, knowledgeAreas, skills } = req.body;
    const profileData = {
      education,
      jobRole,
      knowledgeAreas: knowledgeAreas ? JSON.parse(knowledgeAreas) : [],
      skills: skills ? JSON.parse(skills) : [],
    };
    if (req.file) {
      profileData.cvUrl = `/uploads/${req.file.filename}`;
    }

    const user = await User.findById(req.user.id);
    user.profile = { ...user.profile, ...profileData };
    await user.save();

    res.json({ message: 'Profile updated', profile: user.profile });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;