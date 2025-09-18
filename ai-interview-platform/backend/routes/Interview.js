const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const User = require('../models/User');

const router = express.Router();

/**
 * Placeholder AI question generation function.
 * In real app, integrate with AI service.
 */
function generateInterviewQuestions(cvText, jobRole, type, count) {
  // Dummy questions for demo
  const questions = [];
  for (let i = 1; i <= count; i++) {
    questions.push({
      id: i,
      text: `${type} Question ${i} related to ${jobRole}`,
      followUps: [
        `Follow-up question 1 for question ${i}`,
        `Follow-up question 2 for question ${i}`
      ]
    });
  }
  return questions;
}

// Start interview - generate questions
router.post('/start', authMiddleware, async (req, res) => {
  const { interviewType, duration } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (!user || !user.profile.cvUrl) {
      return res.status(400).json({ message: 'Upload CV and complete profile first' });
    }

    // For demo, we don't parse CV, just use placeholders
    const cvText = 'Dummy CV text';
    const jobRole = user.profile.jobRole || 'General';

    const questionCount = duration === '20' ? 50 : duration === '45' ? 55 : 60;
    const questions = generateInterviewQuestions(cvText, jobRole, interviewType, questionCount);

    // Store interview session in-memory or DB (for demo, just send questions)
    res.json({ questions, interviewId: Date.now().toString() });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Submit interview answers and get results (placeholder)
router.post('/submit', authMiddleware, (req, res) => {
  const { answers } = req.body; // [{ questionId, answerText, timeTaken, audioUrl }]
  // Placeholder scoring logic
  const total = answers.length;
  const correct = Math.floor(total * 0.7); // 70% correct dummy
  const scorePercent = Math.round((correct / total) * 100);

  // Placeholder ATS score
  const atsScore = 85;

  // Placeholder NLP and body language analysis
  const analysis = answers.map((ans, i) => ({
    questionId: ans.questionId,
    correct: i < correct,
    timeTaken: ans.timeTaken,
    fluency: 'Good',
    clarity: 'Clear',
    fillerWords: 2,
    bodyLanguage: 'Neutral',
  }));

  res.json({
    overallScore: scorePercent,
    atsScore,
    analysis,
    suggestions: [
      'Work on reducing filler words.',
      'Improve clarity in answers.',
      'Maintain better posture during interview.'
    ]
  });
});

module.exports = router;