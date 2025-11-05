const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    
    // Generate mock progress data for demo
    const progress = {
      Aptitude: Math.floor(Math.random() * 100),
      Coding: Math.floor(Math.random() * 100),
      Communication: Math.floor(Math.random() * 100),
      Interview: Math.floor(Math.random() * 100)
    };
    
    res.json({ user, progress });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const updates = { 
      name: req.body.name, 
      email: req.body.email 
    };
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};