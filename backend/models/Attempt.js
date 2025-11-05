const mongoose = require('mongoose');

const AttemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    title: { type: String, required: true },
    category: { type: String },
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    correct: { type: Number, required: true },
    completedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

AttemptSchema.index({ user: 1, quiz: 1 }, { unique: true });

module.exports = mongoose.model('Attempt', AttemptSchema);
