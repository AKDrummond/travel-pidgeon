import express from 'express';// require('express');
const app = express();
const router = express.Router();
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {privateKey} from './authentication.js';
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
      bcrypt.hash(password, salt, async (error, hashedPassword) => {
        // console.log(error);
        let created = '';
        if (error){
          console.log("Error creating hash");
          return res.sendStatus(500);
        }
        try {
          created = await createAccount(email, username, hashedPassword);
        } catch (error) {
          console.log(error);
          return res.sendStatus(400, "Bad Formatting");
        }
         console.log(created);
         if(!created){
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
    const [userInfo] = await userLogIn(username);
    if(!userInfo){
      console.log("User ", username, " Not found");
      return res.sendStatus(404, 'User not found');
    }

    const passwordMatch = await bcrypt.compare(password, userInfo.password_hash);
    //if passwords match
    if(!passwordMatch){
      console.log("Passwords does not match");
      return res.sendStatus(400, 'Bad Credentials');
    }
    //send session info
    const token = jwt.sign({
      userId:userInfo.user_id,
      username:userInfo.username
    }, privateKey,{expiresIn:'2h'});
    console.log("User found! Right Credentials!!");
    return res.status(200).json({token, message:"Good Luck"});
  } catch (error) {
   console.log(error);
   return res.sendStatus(500, 'Server error'); 
  }
  
});

// View profile
// GET /api/user/:userId
// return username, posts, (add later: follows, following, bio, liked, saved)
router.get("/:userId", async (req,res) =>{
  //Return user info
  let {user, posts} = await viewProfile(req.params.userId);
  [user] = user;
  if(!user){
    return res.sendStatus(404,'Could not find user');
  }

  return res.status(200).json({
    "username":user.username,
    "bio":user.bio,
    "profilePicture":user.profile_picture_url,
    "posts":posts
  });
});

//Later
// Edit profile
// PUT /api/user/create/:userid
// body: profile picture, name, bio, email, and/or password
router.put('/editProfile', (req,res) =>{
  //Put passed vals into database
  console.log(`Passed user ID: ${req.params.userId}`);
  

});

//LATER
// Forgot Password
// PUT /api/authentication/forgotpassword
// body: user email
// trigger: password reset flow
router.put('/forgotpassword', (req, res) => {
  //Figure out how to reset password
});


// module.exports = router;
export default router

// later
// Home page
// GET /api/user/home
// returns: recommended locations, categories, featured locations, top 10 locations (week, month, all), 