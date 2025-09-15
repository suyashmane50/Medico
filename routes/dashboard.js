import express from 'express'
import path from 'path';
import { isLogin } from '../utils/islogin.js';
import { __dirname } from '../utils/path.js';
const dashboard=express.Router()

dashboard.get('/', isLogin, (req, res) => {
    res.sendFile(path.join(__dirname,'views','dashboard.html'));
});

export default dashboard;   