import express from 'express';
import post from './itinerary.js';
// const express = require('express');
const router = express.Router();

//Create post
//POST /api/post/create
//Create 
router.post('/create')

// Search
// GET /api/post/search?=keyword
// return locations
router.get('/search?=keyword', (req, res) => {
  //return locations based on location
});

// module.exports = router;
export default post;