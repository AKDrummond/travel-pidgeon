import express from 'express';// require('express');
const router = express.Router();
import bcrypt from 'bcrypt';
// const bcrypt = require('bcrypt');
import mysqlObj from '../config/mysqlconnectoin.js';
// const mysqlObj  = require('../config/mysqlconnectoin');
const saltRounds = 10;

// Sign up 
// POST  /api/signup
// body: email, password, username, and (add later: bio, profile picture).
router.post('/signup', async (req,res) => {
  const {email, password, username} = req.body;
  try {
    bcrypt.genSalt(saltRounds, (error, salt)=>{
      if(error){
        res.sendStatus(500).send('Could not generate Salt').sendStatus();
      } 
      bcrypt.hash(password, salt, (error, hashedPassword) => {
        if (error){
          res.sendStatus(500).send('Could not generate hash').sendStatus();
        }
        //add new user to database with information
        //-CALL SignUp(email, username, password_hash);  ⇒ creates new user 
         const created = mysqlObj.createAccount(email, username, hashedPassword);
         if(created == undefined){
          res.sendStatus(500).send("Could not create account");
         }
        ;
      });
    })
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
router.post('/login', async (req, res) => {
  //return session info
  const {username, password} = req.body;
  try {
    //look for username
    //userInfo = info returned from mysql 
    //mysqlobject SELECT * FROM Users WHERE email = username
    //if not found
    const userInfo = mysqlObj.userLogIn(username);
    if(userInfo == undefined){
      return res.status(404).send('User not found');
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    //if passwords match
    if(passwordMatch == false){
      res.status(400).send('Bad Credentials');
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
   res.status(500).send('Server error'); 
  }
  
});

// View profile
// GET /api/user/signin/:userId
// return username, posts, (add later: follows, following, bio, liked, saved)
router.get("/:userId", (req,res) =>{
  //Return user info
  const retVal = mysqlObj.viewProfile(req.params.userId);
  if(retVal == undefined){
    res.status(404).send('Could not find user');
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


module.exports = router;
export default user;

// later
// Home page
// GET /api/user/home
// returns: recommended locations, categories, featured locations, top 10 locations (week, month, all), 