const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
// Sign up 
// POST  /api/signup
// body: email, password, username, and (add later: bio, profile picture).
router.post('/signup', async (req,res) => {
  const {email, password, username} = req.body;
try {
  const saltRounds = 5;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  //add new user to database with information
  //-CALL SignUp(email, username, password_hash);  ⇒ creates new user 
  res.status(201).send('User added');
}catch(error){
  console.log(error);
  res.status(500).send('Error, could not create user');
}
});

// Login
// POST /api/login
// body: credentials
// returns session info
router.post('/login', async, (req, res) => {
  //return session info
  const {username, password} = req.body;
  try {
    //look for username
    //if not found
    //return res.status(404).send('User not found');
    // const passwordMatch = await bcrypt.compare(password, user.password);
    //if passwords match
    //send session info
    // res.status(200).send('Login success');

  } catch (error) {
   console.log(error);
   res.status(500).send('Server error'); 
  }
  
});

// Create Locations
// POST /api/posts
// body: name, description, tags, location, media(images/video), session id
router.post('/posts', (req, res) => {
  //verify session id
  //create post in database
})

// view location
// GET /api/locations/:locationid
// returns location name, media(images/video), created date, views, posted by, location, description, (later:  views, type, hours)
router.get('/locations/:locationid', (req, res) => {
  //return location info
})

module.exports = router;