const Attempt = require('../models/Attempt');

exports.getMyAttempts = async (req, res, next) => {
  try {
    const attempts = await Attempt.find({ user: req.user.id })
      .sort({ completedAt: -1 })
      .lean();
    res.json(attempts);
  } catch (err) {
    next(err);
  }
};

exports.upsertAttempt = async (req, res, next) => {
  try {
    const { quizId, title, category, score, total, correct, completedAt } = req.body;
    if (!quizId || score == null || total == null || correct == null) {
      return res.status(400).json({ message: 'quizId, score, total, correct are required' });
    }
    const doc = await Attempt.findOneAndUpdate(
      { user: req.user.id, quiz: quizId },
      {
        user: req.user.id,
        quiz: quizId,
        title: title || 'Quiz',
        category: category || 'General',
        score,
        total,
        correct,
        completedAt: completedAt ? new Date(completedAt) : new Date()
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
};
