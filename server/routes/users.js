const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getUsers,
  getUserById,
  followUser,
  unfollowUser,
} = require('../controllers/userController');

// Public routes
router.get('/', getUsers);
router.get('/:id', getUserById);

// Protected routes
router.use(protect);
router.put('/follow/:id', followUser);
router.put('/unfollow/:id', unfollowUser);

module.exports = router;
