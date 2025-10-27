const express = require('express');
const multer = require('multer');
const path = require('path');
const Post = require('../models/post'); // Import the Post model

const router = express.Router();

// Configure Multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Ensure this folder exists
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.mimetype)) {
      cb(new Error('Only image files (JPEG, PNG, GIF) are allowed!'), false);
    } else {
      cb(null, true);
    }
  },
});

// Create a new post with image upload
// Backend Route for Creating a Post
router.post('/', upload.single('file'), (req, res) => {
    const { title, content, visibility, category } = req.body;
    const userId = 1; // Replace with the logged-in user's ID (e.g., from session or JWT)
    const mediaUrl = req.file ? `/uploads/${req.file.filename}` : null;
  
    // Validate required fields
    if (!title || !content || !category) {
      return res.status(400).json({ error: 'Title, content, and category are required.' });
    }
  
    // Create a new post
    Post.create({ userId, title, content, visibility, category, mediaUrl }, (err, result) => {
      if (err) {
        console.error('Error creating post:', err);
        return res.status(500).json({ error: 'Failed to create post.' });
      }
      res.status(201).json({ message: 'Post created successfully.', postId: result.insertId });
    });
  });
  

// Retrieve all posts
router.get('/', (req, res) => {
  Post.getAll((err, results) => {
    if (err) {
      console.error('Error fetching posts:', err);
      return res.status(500).json({ error: 'Failed to fetch posts.' });
    }
    res.status(200).json(results);
  });
});

// Retrieve a specific post by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;

  Post.getById(id, (err, results) => {
    if (err) {
      console.error('Error fetching post:', err);
      return res.status(500).json({ error: 'Failed to fetch post.' });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: 'Post not found.' });
    }

    res.status(200).json(results[0]);
  });
});

// Update a post
router.put('/:id', upload.single('file'), (req, res) => {
  const { id } = req.params;
  const { title, content, visibility, category } = req.body;
  const mediaUrl = req.file ? `/uploads/${req.file.filename}` : null;

  Post.update(id, { title, content, visibility, category, mediaUrl }, (err, result) => {
    if (err) {
      console.error('Error updating post:', err);
      return res.status(500).json({ error: 'Failed to update post.' });
    }
    res.status(200).json({ message: 'Post updated successfully.' });
  });
});

// Delete a post
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  Post.delete(id, (err, result) => {
    if (err) {
      console.error('Error deleting post:', err);
      return res.status(500).json({ error: 'Failed to delete post.' });
    }
    res.status(200).json({ message: 'Post deleted successfully.' });
  });
});

module.exports = router;
