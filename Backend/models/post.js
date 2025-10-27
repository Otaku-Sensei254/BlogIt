const db = require('../db/connection'); // Ensure this points to your MySQL connection

const Post = {
  // Create a new post
  create: (data, callback) => {
    const { userId, title, content, visibility, category, mediaUrl } = data;
    const query = `
      INSERT INTO posts (user_id, title, content, visibility, category, media_url) 
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const values = [userId, title, content, visibility, category, mediaUrl];
    db.query(query, values, callback);
  },

  // Get all posts
  getAll: (callback) => {
    const query = `SELECT * FROM posts`;
    db.query(query, callback);
  },

  // Get a specific post by its ID
  getById: (id, callback) => {
    const query = `SELECT * FROM posts WHERE id = ?`;
    db.query(query, [id], callback);
  },

  // Get posts by user ID
  getByUserId: (userId, callback) => {
    const query = `SELECT * FROM posts WHERE user_id = ?`;
    db.query(query, [userId], callback);
  },

  // Update a post by its ID
  update: (id, data, callback) => {
    const { title, content, visibility, category, mediaUrl } = data;
    const query = `
      UPDATE posts 
      SET title = ?, content = ?, visibility = ?, category = ?, media_url = ?
      WHERE id = ?
    `;
    const values = [title, content, visibility, category, mediaUrl, id];
    db.query(query, values, callback);
  },

  // Delete a post by its ID
  delete: (id, callback) => {
    const query = `DELETE FROM posts WHERE id = ?`;
    db.query(query, [id], callback);
  },
};

module.exports = Post;
