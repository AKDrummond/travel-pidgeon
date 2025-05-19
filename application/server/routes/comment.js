/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond
 * Project:: TravelPigeon
 *
 * File:: Comment.js
 *
 * Description:: Comment Api routes used to connect front and backend 
 *
 **************************************************************/
import express from 'express';
import { jwtDecoder } from './authentication.js';
import { createComment, getCommentsByPost } from '../config/mysqlconnectoin.js';

const router = express.Router();

// POST /api/comment/create
router.post('/create', async (req, res) => {
  const token = await jwtDecoder(req.headers.authorization);
  if (!token) return res.sendStatus(401);
  if (token === -1) return res.sendStatus(403);

  const { postId, content } = req.body;
  if (!postId || !content) return res.sendStatus(400);

  try {
    const success = await createComment(token.userId, postId, content);
    if (!success) return res.sendStatus(500);
    return res.status(201).json({ message: "Comment created" });
  } catch (err) {
    console.error(err);
    return res.sendStatus(500);
  }
});

// GET /api/comment/:postId?page=1&limit=5
router.get('/:postId', async (req, res) => {
  const postId = req.params.postId;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const offset = (page - 1) * limit;

  try {
    const comments = await getCommentsByPost(postId, limit, offset);
    return res.status(200).json({ comments });
  } catch (err) {
    console.error(err);
    return res.sendStatus(500);
  }
});

export default router;
