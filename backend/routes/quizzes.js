const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const quizCtrl = require('../controllers/quizController');

/**
 * @openapi
 * /api/quizzes:
 *   get:
 *     tags: [Quizzes]
 *     summary: List all quizzes
 *     responses:
 *       200:
 *         description: Array of quizzes
 */

router.get('/', quizCtrl.list);

/**
 * @openapi
 * /api/quizzes:
 *   post:
 *     tags: [Quizzes]
 *     security:
 *       - bearerAuth: []
 *     summary: Create a new quiz
 *     responses:
 *       201:
 *         description: Created
 */
router.post('/', auth, quizCtrl.create);
/**
 * @openapi
 * /api/quizzes/{id}:
 *   get:
 *     tags: [Quizzes]
 *     summary: Get a quiz by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Quiz
 */
router.get('/:id', quizCtrl.get);
/**
 * @openapi
 * /api/quizzes/{id}:
 *   put:
 *     tags: [Quizzes]
 *     security:
 *       - bearerAuth: []
 *     summary: Update a quiz
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
router.put('/:id', auth, quizCtrl.update);
/**
 * @openapi
 * /api/quizzes/{id}:
 *   delete:
 *     tags: [Quizzes]
 *     security:
 *       - bearerAuth: []
 *     summary: Delete a quiz
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204:
 *         description: Deleted
 */
router.delete('/:id', auth, quizCtrl.remove);

module.exports = router;