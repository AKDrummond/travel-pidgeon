const express = require('express');
const router = express.Router();

// Create Locations
// POST /api/location/create
// body: name, description, tags, location, media(images/video), session id
router.post('/posts', (req, res) => {
    //verify session id
    //create post in database
})

// view location
// GET /api/location/:locationid
// returns location name, media(images/video), created date, views, posted by, location, description, (later:  views, type, hours)
router.get('/locations/:locationid', (req, res) => {
  //return location info
})

  module.exports = router;