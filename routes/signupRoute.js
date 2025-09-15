import express from 'express';
import db from '../models/medical.js';
import path from 'path';
import bcrypt from 'bcrypt';
import { __dirname } from '../utils/path.js';

const signuprouter = express.Router();

signuprouter.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'signup.html'));
});

signuprouter.post('/create', async (req, res) => {
    try {
        const { fname, lname, email, mobile_no, password } = req.body;

        const [rows] = await db.query(
            'SELECT * FROM signup_db WHERE email = ?',
            [email]
        );
        if (rows.length > 0) {
            return res.status(409).json({ message: 'User already exists' });
        }

        let hashedPass = await bcrypt.hash(password, 10);
        await db.query(
            'INSERT INTO signup_db (fname, lname, email, phone, password) VALUES (?, ?, ?, ?, ?)',
            [fname, lname, email, mobile_no, hashedPass]
        );

        return res.status(200).json({ message: 'User created successfully' });
    } catch (err) {
        console.log('Error at create:', err);
        return res.status(500).json({ message: 'Something went wrong' });
    }
});

export default signuprouter;
