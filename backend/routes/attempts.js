const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getMyAttempts, upsertAttempt } = require('../controllers/attemptController');

/**
 * @openapi
 * /api/attempts/me:
 *   get:
 *     tags: [Attempts]
 *     security:
 *       - bearerAuth: []
 *     summary: Get current user's attempts
 *     responses:
 *       200:
 *         description: Array of attempts
 */
// Get current user's attempts
router.get('/me', auth, getMyAttempts);

/**
 * @openapi
 * /api/attempts:
 *   post:
 *     tags: [Attempts]
 *     security:
 *       - bearerAuth: []
 *     summary: Create or update a quiz attempt for the current user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [quizId, score, total, correct]
 *             properties:
 *               quizId: { type: string }
 *               title: { type: string }
 *               category: { type: string }
 *               score: { type: number }
 *               total: { type: number }
 *               correct: { type: number }
 *     responses:
 *       201:
 *         description: Created/updated attempt
 */
// Create/update an attempt for a quiz
router.post('/', auth, upsertAttempt);

module.exports = router;
