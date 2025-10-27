const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken'); // Ensure JWT is imported
const bcrypt = require('bcryptjs');
const db = require('../db/connection');
const rateLimit = require('express-rate-limit');

// Secret key for JWT
const SECRET_KEY = 'chakra';

//limiter
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 requests per windowMs
    message: 'Too many login attempts from this IP. Please try again later.',
});

// Endpoint to fetch user details from the token
router.get('/user', async (req, res) => {
    const token = req.headers.authorization?.split(' ')[1]; // Extract token from Authorization header

    if (!token) {
        return res.status(401).json({ message: 'No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY); // Decode and verify token
        const [user] = await db.query('SELECT id, username FROM bloggers WHERE id = ?', [decoded.id]);

        if (user.length === 0) {
            return res.status(404).json({ message: 'User not found.' });
        }

        res.status(200).json(user[0]); // Return user details
    } catch (error) {
        console.error('Error verifying token:', error);
        res.status(403).json({ message: 'Invalid token.' });
    }
});

// Registration route (kept for reference)
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const [existingUser] = await db.query('SELECT * FROM bloggers WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(409).json({ message: 'Email already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await db.query('INSERT INTO bloggers (username, email, password) VALUES (?, ?, ?)', [
            username,
            email,
            hashedPassword,
        ]);

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        console.error('Error during registration:', error);
        res.status(500).json({ message: 'Server error. Please try again later.' });
    }
});

// Login route
router.post('/login',loginLimiter, async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const [user] = await db.query('SELECT * FROM bloggers WHERE email = ?', [email]);
        if (user.length === 0) {
            return res.status(404).json({ message: 'User not found.' });
        }

        const isPasswordValid = await bcrypt.compare(password, user[0].password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const token = jwt.sign({ id: user[0].id }, SECRET_KEY, { expiresIn: '1h' }); // Create a JWT

        res.status(200).json({
            message: 'Login successful!',
            token,
            user: { id: user[0].id, username: user[0].username },
        });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ message: 'Server error. Please try again later.' });
    }
});

module.exports = router;
