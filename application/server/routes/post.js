import express from 'express';
import { jwtDecoder } from './authentication.js';
import {createPost, searchPost} from '../config/mysqlconnectoin.js';
import {upload, uploadMedia} from '../config/mediaHandling.js';
// import post from './itinerary.js';
// const express = require('express');
const router = express.Router();

//Create post
//POST /api/post/create
//body: user
//Create 
router.post('/create', upload.array("files"), async (req, res) => {
  console.log("Creating Post: ", req.body);
  const token = await jwtDecoder(req.headers.authorization); //Comment to test
  let results = null;
  let urls = null;
  console.log("files", req.files);
  if(req.files){
    console.log("Uploading media");
    results = await uploadMedia(req.files);
    console.log("Results: ", results);
    if(!results){
      return res.sendStatus(500, "Could not upload media");
    }
    urls = results.map(file => file.Location).join(" ");
    console.log("URL for Media: ", urls);
  }
  console.log("URL for Media: ", urls);
  //Also need to comment out if block to test
  if(!token){
    console.log("No Authentication");
    return res.sendStatus(401, "No Authentication");
  }else if(token == -1){
    console.log("Incorrect Authentication");
    return res.sendStatus(403, "Incorrect Authentication");
  }
  console.log("Authenticated Successfully");
  const {travelspotId, content} = req.body;
  console.log("travelspotId: ", travelspotId);
  try {
    const created = await createPost(token.userId, travelspotId, content, urls);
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
// GET /api/post/search?keyword=
// return posts
router.get('/search', async (req, res) => {
  //return posts based on post content
  const {keyword} = req.query;
  console.log("Searching for: ", keyword);
  //Search db for keyword return result
  let retVal= {}
  try {
    retVal = await searchPost(keyword);
  } catch (error) {
    console.log(error);
    return res.sendStatus(400, "Bad Formatting");
  }
  console.log(retVal);
  return res.status(200).json({retVal});
  //return result with info
});

// module.exports = router;
export default router;