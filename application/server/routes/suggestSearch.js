import express from 'express';// require('express');
import { getSuggestions, searchLocation, searchPost, searchProfile } from '../config/mysqlconnectoin.js';
const app = express();
const router = express.Router();

//GET search suggestion
// /api/search/suggest?type=${searchType}&keyword=${searchText}
//returns suggestions based on type, and keyword
//Limit is 10 suggestions
router.get('/suggest', async (req, res) => {
  console.log(req.headers, req.body, req.originalUrl);
  const keyword = req.query.keyword || '';
  let type = req.query.type || '';
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const offset = (page -1) * limit;
  if(type == "all"){type = '';}

  console.log("Searching suggestions based on kw: %s\ttype: %s", keyword, type);
  let retVal = {};
  let users , location, posts ='';
  try {
    if(type == 'post'){
      retVal = await searchPost(keyword, limit, offset);
    }else if(type == 'user'){
      retVal = await searchProfile(keyword, limit, offset);
    }else {
      users = await searchProfile(keyword, limit, offset);
      location = await searchLocation(keyword, limit, offset);
      posts = await searchPost(keyword, limit, offset);
      retVal = {
        users,
        location,
        posts
      };
    }
  } catch (error) {
    console.log(error);
    return res.sendStatus(500, "Couldn't suggest");
  }
  console.log(retVal);
  return res.status(200).json({retVal});
});


export default router;