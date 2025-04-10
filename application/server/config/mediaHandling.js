import express from 'express';
import multer from 'multer';

const MAXNUMOFFILES = 5;

function mediaUpload (req,res){
  const upload = multer({dest:"/uploads"});
  upload.array("file", MAXNUMOFFILES);

}