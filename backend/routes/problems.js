const express = require('express');
const router = express.Router();
const Problem = require('../models/Problem');
const auth = require('../middleware/auth');

/**
 * @openapi
 * /api/problems:
 *   get:
 *     tags: [Problems]
 *     summary: List all problems
 *     responses:
 *       200:
 *         description: Array of problems
 */
// Get all problems
router.get('/', async (req, res) => {
  try {
    const problems = await Problem.find().sort({ createdAt: -1 });
    res.json(problems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

/**
 * @openapi
 * /api/problems:
 *   post:
 *     tags: [Problems]
 *     security:
 *       - bearerAuth: []
 *     summary: Create a problem
 *     responses:
 *       200:
 *         description: Created
 */
// Create problem (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, difficulty, tags } = req.body;
    const problem = new Problem({ 
      title, 
      description, 
      difficulty, 
      tags, 
      createdBy: req.user.id 
    });
    await problem.save();
    res.json(problem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

/**
 * @openapi
 * /api/problems/{id}:
 *   get:
 *     tags: [Problems]
 *     summary: Get problem by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Problem
 */
// Get by id
router.get('/:id', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) {
      return res.status(404).json({ msg: 'Problem not found' });
    }
    res.json(problem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;