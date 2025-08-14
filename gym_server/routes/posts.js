const express = require('express');
const { body, validationResult } = require('express-validator');
const Post = require('../models/Post');
const User = require('../models/User');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/posts
// @desc    Create a new post
// @access  Private
router.post('/', auth, [
  body('content')
    .isLength({ min: 1, max: 2000 })
    .withMessage('Post content must be between 1 and 2000 characters'),
  body('media')
    .optional()
    .isArray()
    .withMessage('Media must be an array'),
  body('media.*')
    .optional()
    .isURL()
    .withMessage('Each media item must be a valid URL'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('location')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Location cannot exceed 100 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const { content, media, tags, location, isPublic } = req.body;

    const post = new Post({
      author: req.user._id,
      content,
      media: media || [],
      tags: tags || [],
      location: location || '',
      isPublic: isPublic !== undefined ? isPublic : true
    });

    await post.save();

    // Populate author information
    await post.populate('author', 'username firstName lastName profilePicture');

    res.status(201).json({
      message: 'Post created successfully',
      post
    });

  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/posts
// @desc    Get all posts (with pagination, filtering, and sorting)
// @access  Public
router.get('/', optionalAuth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sort = req.query.sort || 'newest'; // newest, oldest, popular
    const author = req.query.author;
    const tags = req.query.tags;
    const search = req.query.search;
    const skip = (page - 1) * limit;

    let query = { isPublic: true };
    let sortOptions = {};

    // Filter by author
    if (author) {
      query.author = author;
    }

    // Filter by tags
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim().toLowerCase());
      query.tags = { $in: tagArray };
    }

    // Search in content
    if (search) {
      query.content = { $regex: search, $options: 'i' };
    }

    // Sort options
    switch (sort) {
      case 'oldest':
        sortOptions = { createdAt: 1 };
        break;
      case 'popular':
        sortOptions = { likeCount: -1, createdAt: -1 };
        break;
      default: // newest
        sortOptions = { createdAt: -1 };
    }

    const posts = await Post.find(query)
      .populate('author', 'username firstName lastName profilePicture')
      .populate('likes', 'username firstName lastName profilePicture')
      .populate('comments.user', 'username firstName lastName profilePicture')
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments(query);

    // Add isLiked field for authenticated users
    if (req.user) {
      posts.forEach(post => {
        post.isLiked = post.likes.some(like => 
          like._id.toString() === req.user._id.toString()
        );
      });
    }

    res.json({
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });

  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/posts/feed
// @desc    Get posts from followed users (for authenticated users)
// @access  Private
router.get('/feed', auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get user's following list
    const user = await User.findById(req.user._id).populate('following');
    const followingIds = user.following.map(followed => followed._id);
    
    // Include user's own posts
    followingIds.push(req.user._id);

    const posts = await Post.find({
      author: { $in: followingIds },
      isPublic: true
    })
      .populate('author', 'username firstName lastName profilePicture')
      .populate('likes', 'username firstName lastName profilePicture')
      .populate('comments.user', 'username firstName lastName profilePicture')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments({
      author: { $in: followingIds },
      isPublic: true
    });

    // Add isLiked field
    posts.forEach(post => {
      post.isLiked = post.likes.some(like => 
        like._id.toString() === req.user._id.toString()
      );
    });

    res.json({
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });

  } catch (error) {
    console.error('Get feed error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/posts/:id
// @desc    Get post by ID
// @access  Public
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username firstName lastName profilePicture')
      .populate('likes', 'username firstName lastName profilePicture')
      .populate('comments.user', 'username firstName lastName profilePicture');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (!post.isPublic && (!req.user || req.user._id.toString() !== post.author._id.toString())) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Add isLiked field for authenticated users
    if (req.user) {
      post.isLiked = post.likes.some(like => 
        like._id.toString() === req.user._id.toString()
      );
    }

    // Increment view count
    post.viewCount += 1;
    await post.save();

    res.json({ post });

  } catch (error) {
    console.error('Get post error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/posts/:id
// @desc    Update a post
// @access  Private (post author only)
router.put('/:id', auth, [
  body('content')
    .optional()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Post content must be between 1 and 2000 characters'),
  body('media')
    .optional()
    .isArray()
    .withMessage('Media must be an array'),
  body('media.*')
    .optional()
    .isURL()
    .withMessage('Each media item must be a valid URL'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('location')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Location cannot exceed 100 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this post' });
    }

    const { content, media, tags, location, isPublic } = req.body;
    const updateFields = {};

    if (content !== undefined) updateFields.content = content;
    if (media !== undefined) updateFields.media = media;
    if (tags !== undefined) updateFields.tags = tags;
    if (location !== undefined) updateFields.location = location;
    if (isPublic !== undefined) updateFields.isPublic = isPublic;

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    )
      .populate('author', 'username firstName lastName profilePicture')
      .populate('likes', 'username firstName lastName profilePicture')
      .populate('comments.user', 'username firstName lastName profilePicture');

    res.json({
      message: 'Post updated successfully',
      post: updatedPost
    });

  } catch (error) {
    console.error('Update post error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/posts/:id
// @desc    Delete a post
// @access  Private (post author only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({ message: 'Post deleted successfully' });

  } catch (error) {
    console.error('Delete post error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/posts/:id/like
// @desc    Like a post
// @access  Private
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (!post.isPublic && req.user._id.toString() !== post.author.toString()) {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.addLike(req.user._id);

    res.json({ 
      message: 'Post liked successfully',
      isLiked: true
    });

  } catch (error) {
    console.error('Like post error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/posts/:id/like
// @desc    Unlike a post
// @access  Private
router.delete('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.removeLike(req.user._id);

    res.json({ 
      message: 'Post unliked successfully',
      isLiked: false
    });

  } catch (error) {
    console.error('Unlike post error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/posts/:id/comments
// @desc    Add a comment to a post
// @access  Private
router.post('/:id/comments', auth, [
  body('content')
    .isLength({ min: 1, max: 500 })
    .withMessage('Comment content must be between 1 and 500 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (!post.isPublic && req.user._id.toString() !== post.author.toString()) {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.addComment(req.user._id, req.body.content);

    // Get updated post with populated comments
    const updatedPost = await Post.findById(req.params.id)
      .populate('author', 'username firstName lastName profilePicture')
      .populate('likes', 'username firstName lastName profilePicture')
      .populate('comments.user', 'username firstName lastName profilePicture');

    res.json({
      message: 'Comment added successfully',
      post: updatedPost
    });

  } catch (error) {
    console.error('Add comment error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/posts/:id/comments/:commentId
// @desc    Delete a comment
// @access  Private (comment author or post author)
router.delete('/:id/comments/:commentId', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = post.comments.id(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user is comment author or post author
    const isCommentAuthor = comment.user.toString() === req.user._id.toString();
    const isPostAuthor = post.author.toString() === req.user._id.toString();

    if (!isCommentAuthor && !isPostAuthor) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    await post.removeComment(req.params.commentId);

    res.json({ message: 'Comment deleted successfully' });

  } catch (error) {
    console.error('Delete comment error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Post or comment not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 