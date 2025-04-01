// const express = require('express');
import express from 'express';
const router = express.Router();
export const privateKey = 'secretsecret';


//LATER
// Forgot Password
// PUT /api/authentication/forgotpassword
// body: user email
// trigger: password reset flow
router.put('/forgotpassword', (req, res) => {
    //Figure out how to reset password
  })

// module.exports = router;
export default router