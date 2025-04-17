import express from 'express';
import multer from 'multer';
// import uuid from 'uuid';
import {s3Upload} from './awsS3Bucket.js';

const router = express.Router();
const MAX_FILE_SIZE = 25000000; //In bytes
const MAX_FILES = 5;

const MAXNUMOFFILES = 5;

const memory = multer.memoryStorage();

const fileType = (req, file, cb) => {
  console.log("File mimtype: ", file.mimetype);
  if(file.mimetype.split("/")[0] == "image") {
    cb(null, true);
  }else if(file.mimetype.split("/")[0] === "video"){
    cb(null, true);
  }else {
    cb(new multer.MulterError("LIMIT_UNEXPECTED_FILE"), false);
  }
}

export const upload = multer({memory, fileType, 
  limits:{fileSize: MAX_FILE_SIZE, files: MAX_FILES}
});

// Make into a function to call? Like the mysql thing.
// If made into a function, then maybe also need to make delete function
// router.post('/upload', upload.array("files"), async(req,res) =>{
//   try {
//     console.log(req.files);
//     const results = await s3Upload(req.files);
//     let urlStrings = results.map(file => file.Location).join(" ");
//     console.log(results);
//     console.log(urlStrings);
//     return res.sendStatus(200, "Success");
//   } catch (error) {
//     console.log(error);
//     return res.sendStatus(400, "Failed to upload");
//   }
//   // const results = await s3Upload(req.files);
//   // console.log(result);

// });

export async function uploadMedia(files) {
  try {
    console.log(files);
    const results = await s3Upload(files);
    console.log(results);
    return results;
  } catch (error) {
    console.log(error);
    return null;
  }
  // const results = await s3Upload(req.files);
  // console.log(result);

};

export default router;