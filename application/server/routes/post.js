import express from 'express';
import { jwtDecoder } from './authentication.js';
import {createPost, deletePost, getPost, searchPost, updatePost, getSavedPostsByUser, savePostForUser, unsavePostForUser, likePost, unlikePost} from '../config/mysqlconnectoin.js';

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
  let {travelspotId, content} = req.body;
  if(!travelspotId){
    travelspotId = 1;
  }
  console.log("travelspotId: ", travelspotId);
  let created = '';
  try {
    created = await createPost(token.userId, travelspotId, content, urls);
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
// GET /api/post/search?keyword=words+here&page={num}&limit={num}
// return posts
router.get('/search', async (req, res) => {
  //return posts based on post content
  const keyword = req.query.keyword;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page -1) * limit;
  console.log("Searching for: ", keyword);
  //Search db for keyword return result
  let retVal= {}
  try {
    retVal = await searchPost(keyword, limit, offset);
  } catch (error) {
    console.log(error);
    return res.sendStatus(400, "Bad Formatting");
  }
  console.log(retVal);
  return res.status(200).json({retVal});
  //return result with info
});

// POST /api/post/save/:postid
// Saves a post for user
router.post('/save/:postid', async (req, res) => {
  const token = await jwtDecoder(req.headers.authorization);

  if (!token) {
    return res.sendStatus(401); // Unauthorized
  } else if (token === -1) {
    return res.sendStatus(403); // Forbidden
  }

  const postId = parseInt(req.params.postid);

  if (isNaN(postId)) {
    return res.status(400).json({ error: 'Invalid post ID' });
  }

  try {
    const success = await savePostForUser(token.userId, postId);
    if (success) {
      return res.status(201).json({ message: 'Post saved' });
    } else {
      return res.status(200).json({ message: 'Post already saved' });
    }
  } catch (error) {
    console.error('Error saving post:', error);
    return res.sendStatus(500);
  }
});

// Likes a post for the user
router.post('/like/:postid', async (req, res) => {
  const token = await jwtDecoder(req.headers.authorization);
  if (!token) {
    return res.sendStatus(401); // Unauthorized
  } else if (token === -1) {
    return res.sendStatus(403); // Forbidden
  }
  const postId = parseInt(req.params.postid);
  if (isNaN(postId)) {
    return res.status(400).json({ error: 'Invalid post ID' });
  }
  try {
    const success = await likePost(token.userId, postId);
    if (success) {
      return res.status(201).json({ message: 'post liked saved' });
    } else {
      return res.status(200).json({ message: 'user already liked this' });
    }
  } catch (error) {
    console.error('Error adding liked lost post:', error);
    return res.sendStatus(500);
  }
});

router.delete('/unlike/:postid', async (req, res) => {
  const token = await jwtDecoder(req.headers.authorization);

  if (!token) {
    return res.sendStatus(401); // Unauthorized
  } else if (token === -1) {
    return res.sendStatus(403); // Forbidden
  }

  const postId = parseInt(req.params.postid);

  if (isNaN(postId)) {
    return res.status(400).json({ error: 'Invalid post ID' });
  }

  try {
    const success = await unlikePost(token.userId, postId);
    if (success) {
      return res.status(200).json({ message: 'Like unsaved' });
    } else {
      return res.status(404).json({ message: 'User has not liked this' });
    }
  } catch (error) {
    console.error('Error unsaving liked post:', error);
    return res.sendStatus(500);
  }
});

// DELETE /api/post/save/:postid
// Removes a saved post for user
router.delete('/save/:postid', async (req, res) => {
  const token = await jwtDecoder(req.headers.authorization);

  if (!token) {
    return res.sendStatus(401); // Unauthorized
  } else if (token === -1) {
    return res.sendStatus(403); // Forbidden
  }

  const postId = parseInt(req.params.postid);

  if (isNaN(postId)) {
    return res.status(400).json({ error: 'Invalid post ID' });
  }

  try {
    const success = await unsavePostForUser(token.userId, postId);
    if (success) {
      return res.status(200).json({ message: 'Post unsaved' });
    } else {
      return res.status(404).json({ message: 'Post not found in saved list' });
    }
  } catch (error) {
    console.error('Error unsaving post:', error);
    return res.sendStatus(500);
  }
});


// GET /api/post/saved
// Authenticated route to get posts saved by the current user
router.get('/saved', async (req, res) => {
  const token = await jwtDecoder(req.headers.authorization);

  if (!token) {
    return res.sendStatus(401); // Unauthorized
  } else if (token === -1) {
    return res.sendStatus(403); // Forbidden
  }

  try {
    const posts = await getSavedPostsByUser(token.userId);
    return res.status(200).json({ posts });
  } catch (error) {
    console.error('Error fetching saved posts:', error);
    return res.sendStatus(500); // Server error
  }
});


//View Post
//GET /api/post/:postid
//Returns post information
router.get('/:postid', async (req, res) => {
  //return post info
  let retVal = await getPost(req.params.postid);
  [retVal] = retVal;
  if(!retVal){
    return res.sendStatus(404, "Post Not Found");
  }
  console.log(retVal);
  return res.status(200).json({retVal});
});



//PUT Post
//PUT /api/post/:postid
//Returns 200 on success
//For editing posts
//Body: content media
router.put('/:postid', async (req, res) => {
  const {content, media} = req.body;
  //Check if signed in
  const token = await jwtDecoder(req.headers.authorization);
  //if not signed in (401) or bad auth (403) 
  if(!token){
    console.log("No Authentication");
    return res.sendStatus(401, "No Authentication");
  }else if(token == -1){
    console.log("Incorrect Authentication");
    return res.sendStatus(403, "Incorrect Authentication");
  }
  //Get Post info
  console.log("Looking for post");
  let post = await getPost(req.params.postid);
  [post] = post;
  //if post doens't exist, return 404
  if(!post){
    return res.sendStatus(404, "Post Not Found");
  } 
  //Check if post user_id == token.userId
  if(token.userId != post.user_id){
    return res.sendStatus(400);
  }
  //if equal update
  /**
   * TO HANDLE WHAT IMAGES ARE UPDATED, HAVE FRONTEND SEND LIST OF
   * URLS AND IF ONE IS MISSING THEN HANDLE THAT. IF ADDING AN IMAGE
   * DO SAME AS WHEN CREATING POST. THEN UPDATE DB
   */
  //Check media changes
  //Will probably need to add middleware to handle media upload
  //update in db
  const result = updatePost(req.params.postid, content, media);
  console.log(result);
  if(!result){
    return res.sendStatus(500);
  }
  return res.sendStatus(200, "Post Updated");
});

//Delete Posts. Needs to be own post
//DELETE /api/post/
//body: jwt
router.delete('/:postid', async (req, res) => {
  //Check if signed in
  const token = await jwtDecoder(req.headers.authorization);
    //not signed in return not signed in 
    if(!token){
      console.log("No Authentication");
      return res.sendStatus(401, "No Authentication");
    }else if(token == -1){
      console.log("Incorrect Authentication");
      return res.sendStatus(403, "Incorrect Authentication");
    }
    // console.log("Token: ", token);
  //Get user id for the post want to delete
  console.log("Looking for post");
  let post = await getPost(req.params.postid);
  [post] = post;
  if(!post){
    return res.sendStatus(404, "Post Not Found");
  } 
  console.log("Post found");
  // console.log("Post info: ", post);
  // console.log("token.userId: ", token.userId, " post.user_id: ", post.user_id);
  if(token.userId != post.user_id){
    return res.sendStatus(400);
  }
    //If not owner of the post return wrong
  //User owns the post, delete
  const result = await deletePost(post.post_id);
  console.log("Result: ", result.affectedRows);
  if(result.affectedRows == 1){
    return res.sendStatus(204);
  }
  //Success? return success
  return res.sendStatus(500);
})
// module.exports = router;
export default router;