import express from 'express';
// import post from './itinerary.js';
// const express = require('express');
const router = express.Router();

//Create post
//POST /api/post/create
//body: user
//Create 
router.post('/create', (req, res) => {
  //Passed args, put in database
  //Should user_id be passed in with the jwt? I need it to insert an entry to table
});

// Search
// GET /api/post/search?=keyword
// return locations
router.get('/search?=keyword', (req, res) => {
  //return locations based on location
  
});

// module.exports = router;
export default router;