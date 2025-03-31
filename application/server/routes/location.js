import express from 'express';
// const express = require('express');
const router = express.Router();
import {addLocation, getLocation} from '../config/mysqlconnectoin.js';
// const mysqlObj  = require('../config/mysqlconnectoin');

// Create Locations
// POST /api/location/create
// body: name, description, tags, location, media(images/video), session id
router.post('/location/create', (req, res) => {
    //verify session id
    //create post in database
  const {} = req.body
  addLocation()
})

// view location
// GET /api/location/:locationid
// returns location name, media(images/video), created date, views, posted by, location, description, (later:  views, type, hours)
router.get('/location/:locationid', (req, res) => {
  //return location info
  const retVal = getLocation(req.params.locationid);
  if(retVal == undefined){
    res.status(404).send('Not Found');
  }
  res.status(200).json(retVal);
})

  // module.exports = router;
  export default router