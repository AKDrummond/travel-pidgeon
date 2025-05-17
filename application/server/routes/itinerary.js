// const express = require('express');
import express from 'express';
const router = express.Router();
import {upload, uploadMedia} from '../config/mediaHandling.js';
import { addItinerary, deleteItinerary, getItinerary } from '../config/mysqlconnectoin.js';
import {jwtDecoder, privateKey} from './authentication.js';
// import moduleName from 'JSON';


//Create Itinerary
// POST /api/itinerary/create
//body: userid, title, content, destList, plannedTime, sharedUsers
router.post('/create', upload.array("file"), async (req, res) => {
    console.log(req.originalUrl, '\n', req.body);
    const {title, description, steps, sharedUsers} = req.body;
    const plannedSteps = JSON.stringify(steps);
    const token = await jwtDecoder(req.headers.authorization)
    console.log(token);
    if(!token){
      return res.sendStatus(401, "No Authentication");
    }else if(token == -1){
      return res.sendStatus(403, "Incorrect Authentication");
    }
    let result, url = '';
    if(req.file){
        try {
            console.log("Uploading media");
            result = await uploadMedia(req.file);
            console.log("Result: ",result);
            if(!result){
                return res.sendStatus(500, "Could not upload media");
            }
            
        } catch (error) {
            console.log("Couldn't upload Itinerary Media");
            res.sendStatus(500, "Could not upload media");
        }
    }else{
        url = '';
    }
    let success = '';
    try {
        success = await addItinerary(token.userId, title, url, description, plannedSteps,sharedUsers);
        if(!success){
            console.log("Error Creating Itinerary");
            return res.sendStatus(500);
        }
    } catch (error) {
        console.log("Couldn't Create Itinerary\n", error);
        return res.sendStatus(500, "Could not create Itinerary");
    }
    return res.sendStatus(200, "Itinerary Created");
});

//GET itinerary
//GET /api/itinerary/:itineraryid
//Returns itenerary_id, user_id, itinerary_title, itinerary_content, itinerary_media
//  destination_list, planned_time, shared_users
router.get('/:itineraryid', async (req, res) => {
  console.log("Getting Itinerary, req.params.itineraryid: ", req.params.itineraryid);
  let retVal = await getItinerary(req.params.itineraryid);
  [retVal] = retVal;
  console.log(retVal);
  if(!retVal){
    return res.sendStatus(404, 'Not Found');
  }
  return res.status(200).json({retVal});
});

//Delete Itinerary 
//DELETE /api/itinerary/:itineraryid
//body: jwt
router.delete('/:itineraryid', async (req, res) => {
  const token = await jwtDecoder(req.headers.authorization);
  //not signed in return not signed in 
  if(!token){
    console.log("No Authentication");
    return res.sendStatus(401, "No Authentication");
  }else if(token == -1){
    console.log("Incorrect Authentication");
    return res.sendStatus(403, "Incorrect Authentication");
  }
  console.log("Looking for itinerary");
  let itinerary = await getItinerary(req.params.itineraryid);
  [itinerary] = itinerary;
  if(!itinerary){
    return res.sendStatus(404);
  }
  console.log("Itinerary found\n", itinerary);
  //If not owner of itinerary return error
  if(token.userId != itinerary.user_id){
    console.log("token.userId: %d\titinerary.user_id %d",token.userId, itinerary.user_id);
    return res.sendStatus(400);
  }
  const result = await deleteItinerary(itinerary.itinerary_id);
  console.log("Result: \n", result.affectedRows);
  if(result.affectedRows == 1){
    return res.sendStatus(204);
  }
  return res.sendStatus(500);
});

//Update Itinerary
//PUT /api/itinerary/edit


export default router;