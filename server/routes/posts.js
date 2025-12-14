const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createPost,
  getFeed,
  getUserPosts,
  getPostById,
  deletePost,
  likePost,
  unlikePost,
  addComment,
  deleteComment,
} = require('../controllers/postController');

// Public routes
router.get('/user/:userId', getUserPosts);

// Protected routes (declare before '/:id' so 'feed' doesn't get treated as an id)
router.get('/feed', protect, getFeed);
router.post('/', protect, createPost);
router.delete('/:id', protect, deletePost);
router.put('/like/:id', protect, likePost);
router.put('/unlike/:id', protect, unlikePost);
router.post('/comment/:id', protect, addComment);
router.delete('/comment/:id/:comment_id', protect, deleteComment);

// Public route (keep last)
router.get('/:id', getPostById);

module.exports = router;
