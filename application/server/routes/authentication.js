// const express = require('express');
import express from 'express';
import jwt from 'jsonwebtoken';
const router = express.Router();
export const privateKey = 'secretsecret';



/**
 * Takes a authorization header. Returns a decoded token.
 * @param {} authHeader 
 * @returns decoded token on success. 
 * -1 if incorrect authentication. 
 * Null if no authentication
 */
export async function jwtDecoder(authHeader){
  console.log("Authorization Header: ",authHeader);
  if(!authHeader){
    return null;
  }
  console.log(authHeader);
  let token = authHeader.split(" ")[1];
  if(!token){
    token = authHeader;
  }
  console.log("jwt token: ", token);
  // console.log("privateKey: ", privateKey);
  try {
    token =jwt.verify(token, privateKey);
  } catch (error) {
    console.log(error);
    return -1;
  }
  return token;
};

// module.exports = router;
export default router