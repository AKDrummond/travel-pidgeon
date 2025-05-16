import express from 'express';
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

import userRouter from './server/routes/user.js';
import iteneraryRouter from './server/routes/itinerary.js';
import locationRouter from './server/routes/location.js';
import postRouter from './server/routes/post.js';
import mediaHandling from './server/config/mediaHandling.js';
import suggestRouter from './server/routes/suggestSearch.js';

app.use((req, res, next) => {
  console.log("URL called: ", req.originalUrl);
  next();
})

// const passRecRouter = require('./server/routes/password-recov');
app.use('/api/user', userRouter);
app.use('/api/itinerary', iteneraryRouter);
app.use('/api/location', locationRouter);
app.use('/api/post', postRouter);
app.use('/api/media', mediaHandling);
app.use('/api/search', suggestRouter);

// app.use(express.static(path.join(__dirname, 'client/build')));
app.use(express.static(path.join(__dirname, 'client/build')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, './client/build', 'index.html'));
});

app.use((error, req, res, next) =>{
    // if(error instanceof MulterError){
    //     console.log(error);
    // }
  console.log(error);
  return res.sendStatus(400);
})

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