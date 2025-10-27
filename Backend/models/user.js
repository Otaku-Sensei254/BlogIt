const db = require('../db');

const User = {
    create: (username, email, password) =>
        db.query('INSERT INTO bloggers (username, email, password) VALUES (?, ?, ?)', [
            username,
            email,
            password,
        ]),
    findByEmail: (email) =>
        db.query('SELECT * FROM bloggers WHERE email = ?', [email]),
    findById: (id) => db.query('SELECT * FROM bloggers WHERE id = ?', [id]),
};

module.exports = User;
