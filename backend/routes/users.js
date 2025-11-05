const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const userCtrl = require('../controllers/userController');

/**
 * @openapi
 * /api/users/me:
 *   get:
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     summary: Get current user profile and progress
 *     responses:
 *       200:
 *         description: User profile
 */
router.get('/me', auth, userCtrl.getProfile);

/**
 * @openapi
 * /api/users/me:
 *   put:
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     summary: Update current user profile
 *     responses:
 *       200:
 *         description: Updated user
 */
router.put('/me', auth, userCtrl.updateProfile);

module.exports = router;