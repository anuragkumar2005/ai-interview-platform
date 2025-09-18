const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  profile: {
    education: String,
    jobRole: String,
    knowledgeAreas: [String],
    skills: [String],
    cvUrl: String,
  }
}, { timestamps: true });

module.exports = mongoose.model('User ', userSchema);