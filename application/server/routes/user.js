import express from 'express';// require('express');
const app = express();
const router = express.Router();
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {jwtDecoder, privateKey} from './authentication.js';
// const bcrypt = require('bcrypt');
import {userLogIn, createAccount, updatePass, updateEmail, viewProfile, getLocation, addLocation, updateProfile, searchProfile} from '../config/mysqlconnectoin.js';
import { upload, uploadMedia } from '../config/mediaHandling.js';
// const mysqlObj  = require('../config/mysqlconnectoin');
const saltRounds = 10;

// Sign up 
// POST  /api/user/signup
// body: email, password, username, and (add later: bio, profile picture).
router.post('/signup', async (req,res) => {
  // console.log(req);
  const {email, password, username} = req.body;
  // console.log("email:",email,"password",password,"username",username);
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
  // console.log(username ,password);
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

//TODO:
//ROUTE for checking if valid JWT

//Search Profiles
//GET /api/user/search?keyword=words+here&page={num}&limit={num}
//return profiles based on username, bio, name.
//specifically returns username, profile_picture_url, name, bio
router.get('/search', async (req, res) => {
  const keyword = req.query.keyword;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page -1) * limit;
  console.log("Searching profiles for: ", keyword);
  let retVal = {};
  try {
    retVal = await searchProfile(keyword, limit, offset);
  } catch (error) {
    console.log(error);
    return res.sendStatus(400, "Bad Formatting");
  }
  console.log(retVal);
  return res.status(200).json({retVal});
})

// View profile
// GET /api/user/:userId
// return username, posts, (add later: follows, following, bio, liked, saved)
router.get("/:userId", async (req,res) =>{
  console.log("Original Request: \n", req.originalUrl);
  //Return user info
  let {user, posts, locations, itineraries} = await viewProfile(req.params.userId);
  [user] = user;
  if(!user){
    return res.sendStatus(404,'Could not find user');
  }
  console.log("The Resulting json:\n",
    {
      "username":user.username,
      "bio":user.bio,
      "profilePicture":user.profile_picture_url,
      "posts":posts,
      "locations": locations,
      "itineraries":itineraries
    }
  )
  //TODO: INLUDE Itinerary, locations, saved
  return res.status(200).json({
    "username":user.username,
    "bio":user.bio,
    "profilePicture":user.profile_picture_url,
    "posts":posts,
    "locations": locations,
    "itineraries":itineraries
  });
});

//Change Password
//PUT /api/user/chgpassword
//body: jwt newPass oldPass
router.put('/chgpassword', async (req, res) => {
  const {newPass, oldPass} = req.body;
  const token = await jwtDecoder(req.headers.authorization);
  //Check if signed in
  if(!token){
    console.log("No Authentication");
    return res.sendStatus(401, "No Authentication");
  }else if(token == -1){
    console.log("Incorrect Authentication");
    return res.sendStatus(403, "Incorrect Authentication");
  }
  console.log("Authenticated Successfully");
  //Signed in. Now check if passed password matches hashed in DB
  //Get the hashed password
  const [userInfo] = await userLogIn(token.userId)
  if(!userInfo){
    console.log("Couldn't find User.");
    return res.sendStatus(500, "Server Error");
  }
  //Now Compare
  const passwordMatch = await bcrypt.compare(oldPass, userInfo.password_hash);
  if(!passwordMatch){
    console.log("Passwords do not match");
    return res.sendStatus(400, "Non-Matching Passwords");
  }
  //Password correct again. Hash Password
  try {
    bcrypt.genSalt(saltRounds, (error, salt) => {
      if (error){
        console.log("Error making Salt");
        return res.sendStatus(500);
      }
      bcrypt.hash(newPass, salt, async (error, hashedPassword) =>{
        if(error){
          console.log("Error creating hash");
          return res.sendStatus(500);
        }
        let updated = '';
        try {
          //Update DB
          updated = await updatePass(hashedPassword, token.userId);
        } catch (error) {
          console.log("Error Updating password");
          return res.sendStatus(500);
        }
        console.log(updated);
        if(!updated){
          console.log("Error Updating Password");
          return res.sendStatus(500);
        }
        return res.sendStatus(200, "Password Updated");
      })
    })
  } catch (error) {
    console.log(error);
    return res.sendStatus(500, "Error could not update Password");
  }
  

});

//Change Email
//PUT /api/user/chgEmail
//body: jwt newEmail
router.put('/chgemail', async (req, res) => {
  const {newEmail} = req.body;
  //Check if signed in
  const token = await jwtDecoder(req.headers.authorization);
  if(!token){
    console.log("No Authentication");
    return res.sendStatus(401, "No Authentication");
  }else if(token == -1){
    console.log("Incorrect Authentication");
    return res.sendStatus(403, "Incorrect Authentication");  
  }
  console.log("Authenticated Successfully");

  //Authenticated Correctly. Update Email
  let success = '';
  try {
    success = await updateEmail(newEmail, token.userId);
  } catch (error) {
    console.log(error);
    return res.sendStatus(500, "Error Updating Email");
  }
  if(!success){
    console.log("Error Updating Email");
    return res.sendStatus(500, "Error Updating Email");
  }
return res.sendStatus(200, "Email Updated");
});

// Edit profile
// PUT /api/user/editProfile
// body: picture, username, bio
router.put('/editProfile', upload.single("picture"), async (req,res) =>{
  //Will be passed name, profile picture, bio
  const {username, bio} = req.body;
  const token = await jwtDecoder(req.headers.authorization);
  if(!token){
    console.log("No Authentication");
    return res.sendStatus(401, "No Authentication");
  }else if(token == -1){
    console.log("Incorrect Authentication");
    return res.sendStatus(403, "Incorrect Authentication");  
  }
  console.log("Authenticated Successfully");
  
  //Do they exist? Pull from database and get old pp url
  //SELECT from database
  let tempUsr = '';
  try {
    tempUsr = await viewProfile(token.userId);
  } catch (error) {
    console.log("User doesn't exist\n",error);
    return res.sendStatus(400, "Bad Request");
  }
  const userProfile = tempUsr;
  //store pp url
  //If new picture, upload picture
  let result, url = '';
  if(req.file){
    try {
      result = await uploadMedia(req.file);
      console.log("Result: ", result);
      url = url = result.Location;
    } catch (error) {
      console.log("Couldn't upload new Profile Picture");
      res.sendStatus(500, "Could not upload media");
    }
  }else{
    url = userProfile.user[0]?.profile_picture_url || '';
  }
  //Put passed vals into database
  let success = '';
  try {
    success = await updateProfile(username, bio, url, token.userId);
    if(!success){
      console.log("Error updating Profile");
      return res.sendStatus(500);
    }
  } catch (error) {
    console.log("Couldn't update Profile\n", error);
    return res.sendStatus(500, "Could not update Profile");
  }
  return res.sendStatus(200, "Updated");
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