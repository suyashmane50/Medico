import express from 'express';
import path from 'path';
import http from 'http'
import signuprouter from './routes/signupRoute.js';
import { __dirname, __filename } from './utils/path.js';
import loginrouter from './routes/loginRoute.js';
import dashboard from './routes/dashboard.js';
import cookieParser from 'cookie-parser';

import dotenv from 'dotenv'
dotenv.config()
const app = express();

app.use(cookieParser()); // must come before routes


const server=http.createServer(app)

app.use(express.urlencoded({ extended: true }));
app.use(express.json());  
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.use('/signup',signuprouter);
app.use('/login',loginrouter);
app.use('/dashboard',dashboard);


server.listen(process.env.PORT || 3000, () => {
    console.log('Server running at http://localhost:3000');
});
