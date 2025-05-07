import express from 'express';// require('express');
import { getSuggestions } from '../config/mysqlconnectoin.js';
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
  if(type == "all"){type = '';}
  console.log("Searching suggestions based on kw: %s\ttype: %s", keyword, type);
  let retVal = {};
  try {
    retVal = await getSuggestions(keyword, type);
  } catch (error) {
    console.log(error);
    return res.sendStatus(500, "Couldn't suggest");
  }
  console.log(retVal);
  return res.status(200).json({retVal});
});


export default router;