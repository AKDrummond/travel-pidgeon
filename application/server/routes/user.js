import express from 'express';// require('express');
const app = express();
const router = express.Router();
import bcrypt from 'bcrypt';
// const bcrypt = require('bcrypt');
import {userLogIn, createAccount, viewProfile, getLocation, addLocation, editProfile} from '../config/mysqlconnectoin.js';
// const mysqlObj  = require('../config/mysqlconnectoin');
const saltRounds = 10;

// Sign up 
// POST  /api/user/signup
// body: email, password, username, and (add later: bio, profile picture).
router.post('/signup', async (req,res) => {
  // console.log(req);
  const {email, password, username} = req.body;
  console.log("email:",email,"password",password,"username",username);
  try {
    bcrypt.genSalt(saltRounds, (error, salt)=>{
      if(error){
        console.log("Error making Salt");
        return res.sendStatus(500);
      } 
      console.log("Salt made: ", salt);
      bcrypt.hash(password, salt, (error, hashedPassword) => {
        console.log(error);
        if (error){
          console.log("Error creating hash");
          return res.sendStatus(500);
        }
        //add new user to database with information
        //-CALL SignUp(email, username, password_hash);  ⇒ creates new user 
         const created = createAccount(email, username, hashedPassword);
         console.log(created);
         if(created == undefined){
          console.log("Error Adding to database", created);
          return res.sendStatus(500);
         }
        return res.sendStatus(200, 'User added');
      });
    })
  }catch(error){
    console.log(error);
    return res.sendStatus(500, 'Error, could not create user');
  }
});

// Login
// POST /api/user/login
// body: credentials
// returns session info
router.post('/login', async (req, res) => {
  //return session info
  const {username, password} = req.body;
  try {
    //look for username
    //userInfo = info returned from mysql 
    //mysqlobject SELECT * FROM Users WHERE email = username
    //if not found
    const userInfo = userLogIn(username);
    if(userInfo == undefined){
      return res.sendStatus(404, 'User not found');
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    //if passwords match
    if(passwordMatch == false){
      res.sendStatus(400, 'Bad Credentials');
    }
    //TODO: FInish session info
    //send session info
    //There is express-session, not meant for production
    //There is also just making a cookie that has the info but 
    //    it is also accessable/editable from the user\
    //Maybe use a table to hold the session info, session id, user, date added
    // the table would check the date added and delete the entry after some time
    //There is also JWT
    // res.status(200).send('Login success');

  } catch (error) {
   console.log(error);
   res.sendStatus(500, 'Server error'); 
  }
  
});

// View profile
// GET /api/user/signin/:userId
// return username, posts, (add later: follows, following, bio, liked, saved)
router.get("/:userId", (req,res) =>{
  //Return user info
  const retVal = viewProfile(req.params.userId);
  if(retVal == undefined){
    res.sendStatus(404,'Could not find user');
  }
  res.send(200).json(retVal);
});

// Edit profile
// PUT /api/user/create/:userid
// body: profile picture, name, bio, email, and/or password
router.put('/:userId', (req,res) =>{
  //Put passed vals into database
  console.log(`Passed user ID: ${req.params.userId}`);
  

});


// module.exports = router;
export default router

// later
// Home page
// GET /api/user/home
// returns: recommended locations, categories, featured locations, top 10 locations (week, month, all), 