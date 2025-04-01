import express from 'express';
// const express = require('express');
const router = express.Router();
import {addLocation, getLocation} from '../config/mysqlconnectoin.js';
import jwt from 'jsonwebtoken';
import {privateKey} from './authentication.js';
// const mysqlObj  = require('../config/mysqlconnectoin');

// Create Locations
// POST /api/location/create
// body: name, description, tags, location, media(images/video), userId
router.post('/create', async (req, res) => {
  console.log("Wanting to create location\nHeaders:\n", req.headers,"\nBody: \n", req.body);
    //verify session id
    const authHeader = req.headers.authorization;
    console.log("Authorization Header: ",authHeader);
    // console.log("Authorization Header",authHeader);
    if(!authHeader){
      return res.sendStatus(401, "No Authentication");
    }
    let token = authHeader.split(" ")[1];
    console.log("jwt token: ", token);
    console.log("privateKey: ", privateKey);
    try {
      token =jwt.verify(token, privateKey);
    } catch (error) {
      return res.sendStatus(403, "Incorrect Authentication");
    }
    if(!token){
      return res.sendStatus(403, "Incorrect Authentication");
    }
    //create post in database
  const {name, description, tags, location, media} = req.body
  const created = await addLocation(name, description, tags, location, media, token.userId);
  if(!created){
    console.log("Could not create location");
    return res.sendStatus(400, "Could not create location");
  }
  return res.sendStatus(200, "Created Location");
})

// view location
// GET /api/location/:locationid
// returns location name, media(images/video), created date, views, posted by, location, description, (later:  views, type, hours)
router.get('/:locationid', async (req, res) => {
  //return location info
  //Really similar to View Profile
  let retVal = await getLocation(req.params.locationid);
  [retVal] = retVal;
  if(!retVal){
    return res.status(404).send('Not Found');
  }
  return res.status(200).json({retVal});
})

  // module.exports = router;
  export default router