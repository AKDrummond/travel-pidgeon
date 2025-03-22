const express = require('express');
const router = express.Router();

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
// POST /api/user/login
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

// View profile
// GET /api/user/signin/:userId
// return username, posts, (add later: follows, following, bio, liked, saved)
router.get("/:userId", (req,res) =>{
  //Return user info
  console.log(`Passed user ID: ${req.params.userId}`);
  res.send(`Passed user ID ${req.params.userId}`);
});

// Edit profile
// PUT /api/user/create/:userid
// body: profile picture, name, bio, email, and/or password
router.put('/:userId', (req,res) =>{
  //Put passed vals into database
  console.log(`Passed user ID: ${req.params.userId}`);
  res.send(`Passed user ID ${req.params.id}`);
});


module.exports = router;

// later
// Home page
// GET /api/user/home
// returns: recommended locations, categories, featured locations, top 10 locations (week, month, all), 