const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Quiz = require('../models/Quiz');

dotenv.config();

async function upsertQuiz(adminId, quiz) {
  await Quiz.findOneAndUpdate(
    { title: quiz.title },
    { ...quiz, createdBy: adminId },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}

async function run() {
  await connectDB();
  try {
    let admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      admin = await User.findOne();
    }
    const adminId = admin?._id;

    const newQuizzes = [
      {
        title: 'Aptitude Percentages & Ratios',
        category: 'Aptitude',
        description: 'Core questions on percentages, ratios, and proportions.',
        questions: [
          { text: 'What is 25% of 360?', options: ['72', '80', '85', '90'], answerIndex: 1 },
          { text: 'Ratio 2:3 equals which fraction?', options: ['2/5', '3/5', '2/3', '3/2'], answerIndex: 0 },
          { text: 'Increase 200 by 15%. What is the result?', options: ['215', '220', '230', '240'], answerIndex: 0 }
        ]
      },
      {
        title: 'Data Structures Basics',
        category: 'Coding',
        description: 'Quick check on arrays, stacks, and queues.',
        questions: [
          { text: 'Which data structure works on FIFO?', options: ['Stack', 'Queue', 'Deque', 'Tree'], answerIndex: 1 },
          { text: 'Find max in an array of size n takes:', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'], answerIndex: 1 },
          { text: 'Which operation is O(1) in a stack?', options: ['search', 'push', 'sort', 'none'], answerIndex: 1 }
        ]
      },
      {
        title: 'Email Etiquette & Tone',
        category: 'Communication',
        description: 'Professional email best practices.',
        questions: [
          { text: 'Best subject line practice?', options: ['Vague & short', 'Clear & specific', 'All caps', 'Emoji only'], answerIndex: 1 },
          { text: 'Reply-all should be used when:', options: ['Always', 'Never', 'All recipients need info', 'To spam'], answerIndex: 2 }
        ]
      },
      {
        title: 'Mock Interview: HR Round 101',
        category: 'Interview',
        description: 'Common HR round questions and expected approach.',
        questions: [
          { text: 'How do you handle conflict in a team?', options: ['Ignore it', 'Escalate immediately', 'Communicate and resolve', 'Blame others'], answerIndex: 2 },
          { text: 'Tell me about a failure.', options: ['I never fail', 'Blame team', 'Share learning experience', 'Avoid answer'], answerIndex: 2 }
        ]
      }
    ];

    for (const q of newQuizzes) {
      await upsertQuiz(adminId, q);
    }

    console.log('✅ Added/updated sample quizzes successfully');
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error adding quizzes:', err);
    process.exit(1);
  }
}

run();
