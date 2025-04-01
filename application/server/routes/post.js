import express from 'express';
import { jwtDecoder } from './authentication.js';
import {createPost} from '../config/mysqlconnectoin.js';
// import post from './itinerary.js';
// const express = require('express');
const router = express.Router();

//Create post
//POST /api/post/create
//body: user
//Create 
router.post('/create', async (req, res) => {
  console.log("Creating Post: ", req.body);
  const token = await jwtDecoder(req.headers.authorization);
  if(!token){
    console.log("No Authentication");
    return res.sendStatus(401, "No Authentication");
  }else if(token == -1){
    console.log("Incorrect Authentication");
    return res.sendStatus(403, "Incorrect Authentication");
  }
  console.log("Authenticated Successfully");
  const {travelspotId, content, media} = req.body;
  console.log("travelspotId: ", travelspotId);
  try {
    const created = await createPost(token.userId, travelspotId, content, media);
  } catch (error) {
    console.log(error);
    return res.sendStatus(400, "Bad Formatting");
  }
  if(!created){
    console.log("Could not create post");
    return res.sendStatus(500, "Could not create post");
  }
  console.log("Created Post");
  return res.sendStatus(201, "Created post");
});

// Search
// GET /api/post/search?=keyword
// return locations
router.get('/search?=keyword', async (req, res) => {
  //return locations based on location
  
});

// module.exports = router;
export default router;