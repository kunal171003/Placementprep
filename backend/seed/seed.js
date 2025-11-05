const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Problem = require('../models/Problem');
const Quiz = require('../models/Quiz');
const connectDB = require('../config/db');
const bcrypt = require('bcryptjs');

dotenv.config();

const run = async () => {
  await connectDB();
  try {
    // Clear existing data
    await User.deleteMany({});
    await Problem.deleteMany({});
    await Quiz.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create users
    const salt = await bcrypt.genSalt(10);
    const admin = new User({ 
      name: 'Admin User', 
      email: 'admin@isaii.test', 
      password: await bcrypt.hash('password', salt), 
      role: 'admin' 
    });
    const student = new User({ 
      name: 'Student User', 
      email: 'student@isaii.test', 
      password: await bcrypt.hash('password', salt), 
      role: 'student' 
    });

    await admin.save();
    await student.save();
    console.log('👥 Created users');

    // Create problems
    const p1 = new Problem({ 
      title: 'Reverse a string', 
      description: 'Given a string, return its reverse.', 
      difficulty: 'easy', 
      tags: ['strings'] 
    });
    const p2 = new Problem({ 
      title: 'Two-sum problem', 
      description: 'Return indices of two numbers that add up to target.', 
      difficulty: 'easy', 
      tags: ['array', 'hashmap'] 
    });

    await p1.save();
    await p2.save();
    console.log('📝 Created problems');

    // Create quizzes
    const quiz1 = new Quiz({
      title: 'Basic Aptitude - Numbers',
      category: 'Aptitude',
      description: 'Test your basic numerical aptitude skills',
      questions: [
        { 
          text: 'What is 15% of 200?', 
          options: ['25', '30', '35', '40'], 
          answerIndex: 1 
        },
        { 
          text: 'If a train travels 60 km in 45 minutes, what is its speed in km/h?', 
          options: ['75', '80', '85', '90'], 
          answerIndex: 1 
        },
        { 
          text: 'What is the next number in the sequence: 2, 6, 12, 20, ?', 
          options: ['28', '30', '32', '34'], 
          answerIndex: 1 
        }
      ],
      createdBy: admin._id
    });

    const quiz2 = new Quiz({
      title: 'JavaScript Fundamentals',
      category: 'Coding',
      description: 'Test your knowledge of JavaScript basics',
      questions: [
        { 
          text: 'Which keyword is used to declare a constant in JavaScript?', 
          options: ['let', 'var', 'const', 'final'], 
          answerIndex: 2 
        },
        { 
          text: 'What does "typeof null" return in JavaScript?', 
          options: ['null', 'undefined', 'object', 'boolean'], 
          answerIndex: 2 
        },
        { 
          text: 'Which method adds an element to the end of an array?', 
          options: ['push()', 'pop()', 'shift()', 'unshift()'], 
          answerIndex: 0 
        }
      ],
      createdBy: admin._id
    });

    const quiz3 = new Quiz({
      title: 'Communication Skills Assessment',
      category: 'Communication',
      description: 'Evaluate your professional communication abilities',
      questions: [
        { 
          text: 'In professional emails, which greeting is most appropriate?', 
          options: ['Hey there!', 'Dear Sir/Madam', 'Yo!', 'Whats up?'], 
          answerIndex: 1 
        },
        { 
          text: 'When giving a presentation, eye contact should be:', 
          options: ['Avoided completely', 'Only with friends', 'Maintained with audience', 'Fixed on notes'], 
          answerIndex: 2 
        }
      ],
      createdBy: admin._id
    });

    const quiz4 = new Quiz({
      title: 'Mock Interview Questions',
      category: 'Interview',
      description: 'Practice common interview questions',
      questions: [
        { 
          text: 'What is your greatest strength?', 
          options: ['I work too hard', 'Problem-solving skills', 'I have no weaknesses', 'I am perfect'], 
          answerIndex: 1 
        },
        { 
          text: 'Why do you want to work here?', 
          options: ['For money only', 'Company vision aligns with my goals', 'Its close to home', 'No other options'], 
          answerIndex: 1 
        }
      ],
      createdBy: admin._id
    });

    await quiz1.save();
    await quiz2.save();
    await quiz3.save();
    await quiz4.save();

    console.log('🎯 Created quizzes');
    console.log('🌱 Seed completed successfully!');
    console.log('📧 Demo credentials:');
    console.log('   Admin: admin@isaii.test / password');
    console.log('   Student: student@isaii.test / password');
    
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
};

run();