const express = require('express');
const router = express.Router();


// View profile
// GET /api/users/:userId
// return username, posts, (add later: follows, following, bio, liked, saved)
router.get("/:userId", (req,res) =>{
  //Return user info
  console.log(`Passed user ID: ${req.params.userId}`);
  res.send(`Passed user ID ${req.params.userId}`);
});

// Edit profile
// PUT /api/users/:userid
// body: profile picture, name, bio, email, and/or password
router.put('/:userId', (req,res) =>{
  //Put passed vals into database
  console.log(`Passed user ID: ${req.params.userId}`);
  res.send(`Passed user ID ${req.params.id}`);
});


module.exports = router;

// later
// Home page
// GET /api/home
// returns: recommended locations, categories, featured locations, top 10 locations (week, month, all), 