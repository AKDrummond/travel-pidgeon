import pkg from 'aws-sdk';
// import {S3} from 'aws-sdk';
const {S3} = pkg;
import dotenv from 'dotenv';
import {v4 as uuid} from 'uuid';

dotenv.config();

export const s3Upload = async (files) => {
  const s3 = new S3();

  const params = files.map(file => {
    return {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: `${uuid()}-${file.originalname}`,
      Body: file.buffer
    }
  })
  console.log("Uploading files:", files.map(f =>({
    name: f.originalname,
    size: f.size,
    hasBuffer: !!f.buffer
  })));
  return await Promise.all(params.map(param => s3.upload(param).promise()));
}

