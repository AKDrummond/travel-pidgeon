import express from 'express';
// const express = require('express');
import dotenv from 'dotenv';
dotenv.config();
import path from 'path';
import {fileURLToPath} from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 8080;
// const cors = require('cors');

// app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//TODO: update routes
import userRouter from './server/routes/user.js';
// const userRouter = require('./server/routes/user');
import iteneraryRouter from './server/routes/itinerary.js';
// const iteneraryRouter = require('./server/routes/itinerary');
import locationRouter from './server/routes/location.js';
// const locationRouter = require('./server/routes/location');
import postRouter from './server/routes/post.js';
// const postRouter = require('./server/routes/post');
app.use((req, res, next) => {
    console.log(`${req}`);
    next();
});
// const passRecRouter = require('./server/routes/password-recov');
app.use('/api/user', userRouter);
app.use('/api/itenerary', iteneraryRouter);
app.use('/api/location', locationRouter);
app.use('/api/post', postRouter);

// app.use(express.static(path.join(__dirname, 'client/build')));
app.use(express.static(path.join(__dirname, 'client/build')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, './client/build', 'index.html'));
});

app.listen(port, () => {
    console.log(`Connected to port ${port}`);
});

// //To handle GET requests
// app.get('', (req, res) => {
//     //Process get request
//     res.status(200).json({message: "GET request success"});
// });

// //To handle POST request
// app.post('', (req, res) => {
//     //Process POST request
//     res.status(201);
// });

// //To handle PUT request
// app.put('', (req, res) => {
//     //Process PUT request
// });

// //to handle DELETE request
// app.delete('', (req,res) => {
//     //Process DELETE request
// });