import express from 'express';
// const express = require('express');
const router = express.Router();
import {addLocation, getLocation, searchLocation, getAllLocations, deletePost, deleteLocation} from '../config/mysqlconnectoin.js';
import {privateKey, jwtDecoder} from './authentication.js';
import {upload, uploadMedia} from '../config/mediaHandling.js';
// const mysqlObj  = require('../config/mysqlconnectoin');

// Create Locations
// POST /api/location/create
// body: name, description, tags, location, media(images/video), userId
router.post('/create', upload.array("files"), async (req, res) => {
  // console.log("Wanting to create location\nHeaders:\n", req.headers,"\nBody: \n", req.body);
    //verify session id
    // console.log("req.headers: ", req.headers);
    const token = await jwtDecoder(req.headers.authorization)
    if(!token){
      return res.sendStatus(401, "No Authentication");
    }else if(token == -1){
      return res.sendStatus(403, "Incorrect Authentication");
    }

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
    //create post in database
  const {name, description, tags, location, media} = req.body
  const created = await addLocation(name, description, tags, location, urls, token.userId);
  if(!created){
    console.log("Could not create location");
    return res.sendStatus(500, "Could not create location");
  }
  return res.sendStatus(200, "Created Location");
})

//Search
//GET /api/location/search?keyword=words+here&page={num}&limit={num}
//return locations based on tags, name
router.get('/search', async (req, res) => {
  const keyword = req.query.keyword;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page -1) * limit;
  console.log("Searching for: %s\tWith page = %d\tWith limit = %d", keyword, page, limit);
  let retVal = {};
  try {
    retVal = await searchLocation(keyword, limit, offset);
  } catch (error) {
    console.log(error);
    return res.sendStatus(400, "Bad Formatting");
  }
  console.log(retVal);
  return res.status(200).json({retVal});
});

//Get All locations
//GET /api/location/everything
//return all locations in database
//Will need to adjust when Database grows
router.get('/everything', async (req, res) => {
  let retVal = {};
  try {
    retVal = await getAllLocations();
    return res.status(200).json({retVal});
  } catch (error) {
    console.log(error);
    return res.sendStatus(500, "Could not get everything :(");
  }
})

// view location
// GET /api/location/:locationid
// returns location name, media(images/video), created date, views, posted by, location, description, (later:  views, type, hours)
router.get('/:locationid', async (req, res) => {
  //return location info
  //Really similar to View Profile
  let retVal = await getLocation(req.params.locationid);
  [retVal] = retVal;
  console.log(retVal);
  if(!retVal){
    return res.status(404).send('Not Found');
  }
  return res.status(200).json({retVal});
})

//Delete Location. Needs to be own location
//DELETE /api/location/:locationid
//body: jwt
router.delete('/:locationid', async (req, res) => {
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
  console.log("Looking for location");
  let location = await getLocation(req.params.locationid);
  [location] = location;
  if(!location){
    return res.sendStatus(404, "Location Not Found");
  } 
  console.log("Location found");
  if(token.userId != location.user_id){
    return res.sendStatus(400);
  }
    //If not owner of the post return wrong
  //User owns the post, delete
  console.log(location);
  const result = await deleteLocation(location.location_id);
  console.log("Result: ", result.affectedRows);
  if(result.affectedRows == 1){
    return res.sendStatus(204);
  }
  //Success? return success
  return res.sendStatus(500);
})

  // module.exports = router;
  export default router