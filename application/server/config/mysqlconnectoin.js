/*
* This file is to make the connection to the database.
* it will make the requests and puts, but I think it should just take a 
* string with what the function wants, and make sure there are no mysql 
* injections. and then return whatever it returns.
*/
import mysql from 'mysql2';
// const mysql = require('mysql2');
import dotenv from 'dotenv';
dotenv.config();

const pool = mysql.createPool({
  host: process.env.host || 'localhost',
  user: process.env.user || 'root',
  password: process.env.dbPassword || 'password',
  database: process.env.dbName || 'TravelPidgeon'
}).promise();

// const [result] = await pool.query('');

export async function userLogIn(username) {
  const [rows] = await pool.query(`
    SELECT *
    FROM Users
    WHERE username = ?
    `, [username]);
  return rows;
  
}

export async function createAccount(email, username, password){
 const [result] = await pool.query(`
  INSERT INTO Users (email, username, password_hash)
  VALUES (?, ?, ?)
  `,[email, username, password]);
  console.log(result);
  return result; 
}

export async function updatePass(password, user_id){
  const [result] = await pool.query(`
    UPDATE Users (password_hash)
    VALUES (?)
    WHERE user_id = (?)
    `, [password, user_id]);
  console.log(result);
  return result;
}

export async function updateEmail(email, user_id) {
  const [result] = await pool.query(`
    UPDATE Users (email)
    VALUES (?)
    WHERE user_id = (?)
    `, [email, user_id]);
  console.log(result);
  return result;
}

export async function updateProfile(username,bio, url, user_id) {
  const [result] = await pool.query(`
    UPDATE Users (username, bio, profile_picture_url)
    VALUES (?)
    WHERE user_id = (?)
    `, [username, bio, url, user_id]);
  console.log(result);
  return result;
}

//TODO: Add itinerary, locations, saved
export async function viewProfile(userId) {
  const [user] = await pool.query(`
    SELECT * 
    FROM Users
    WHERE user_id =?
    `, [userId]);
  
  if(user == undefined){return undefined}
  const [posts] = await pool.query(`
    SELECT *
    FROM Posts
    WHERE user_id = ?
    `, [userId]);

  const [locations] = await pool.query(`
    SELECT * 
    FROM Locations
    WHERE user_id = ?
    `, [userId]);
  const [itineraries] = await pool.query(`
    SELECT * 
    FROM Itineraries
    WHERE user_id = ?
    `, [userId]);

  return {user, posts, locations, itineraries};
}

export async function searchProfile(keyword, limit, offset) {
  const [profiles] = await pool.query(`
    SELECT user_id, username, profile_picture_url, name, bio, 
    MATCH(username, name, bio) AGAINST (?) AS relevance
    FROM Users
    ORDER BY relevance DESC
    LIMIT ?
    OFFSET ?
    `, [keyword, limit, offset]);
    return profiles;
}

//locations, post, users
export async function getSuggestions(keyword, type) {
  const [suggestions] = await pool.query(`
    SELECT location_id, name
    FROM Locations
    WHERE name LIKE (?) AND tags LIKE (?)
    LIMIT 10
    `, [`%${keyword}%`, `%${type}%`]);
    return suggestions;
}

export async function createPost(userId, travelspotId, content, media) {
  const [post] = await pool.query(`
    INSERT INTO Posts (user_id, location_id, post_content, post_media)
    VALUES (?, ?, ?, ?)
    `, [userId, travelspotId, content, media]);
    return post;
}

export async function updatePost(postid, content, media) {
  const [post] = await pool.query(`
    UPDATE Posts
    SET post_content = ? , post_media = ?
    WHERE post_id = ?
    `, [content, media, postid]);
  return post;
}

export async function getPost(postid) {
  const [post] = await pool.query(`
    SELECT *
    FROM Posts
    WHERE post_id = ?
    `, [postid]);
  return post;
}

export async function deletePost(postid){
  const [result] = await pool.query(`
    DELETE 
    FROM Posts
    WHERE post_id = ? 
    `, [postid]);
  console.log("in mysqlconnection", result);
  return result;
}

export async function searchPost(keyword, limit, offset) {
  const [posts] = await pool.query(`
    SELECT *, MATCH(post_content) AGAINST(?) AS relevance
    FROM Posts
    ORDER BY relevance DESC
    LIMIT ?
    OFFSET ?
    `, [keyword, limit, offset]);
  return posts;
}


export async function searchLocation(keyword, limit, offset) {
  const [locations] = await pool.query(`
    SELECT *, MATCH(tags, name, description) AGAINST (? IN BOOLEAN MODE) 
    AS relevance
    FROM Locations
    ORDER BY relevance DESC
    LIMIT ?
    OFFSET ?

    `, [keyword, limit, offset]);
  return locations;
}

export async function getLocation(locationid) {
  const [locationInfo] = await pool.query(`
    SELECT *
    FROM Locations
    WHERE location_id = ?
    `, [locationid]);
  return locationInfo;
}
export async function deleteLocation(locationid){
  const [result] = await pool.query(`
    DELETE 
    FROM Locations
    WHERE location_id = ? 
    `, [locationid]);
  console.log("in mysqlconnection", result);
  return result;
}

export async function getAllLocations() {
  const [locationInfo] = await pool.query(`
    SELECT *
    FROM Locations
    `);
  return locationInfo;
}

export async function addLocation(name, desc, tags, location, media, userId) {
  const [locationInfo] = await pool.query(`
    INSERT INTO Locations (user_id, name, description, tags, location, media_url)
    VALUES (?, ?, ?, ?, ?, ?)
    `, [userId, name, desc, tags, location, media]);
  return locationInfo;
}

export async function addItinerary(userid, title, media, content, plannedSteps, sharedUsers) {
  const [itineraryInfo] = await pool.query(`
    INSERT INTO Itineraries (user_id, itinerary_title, itinerary_content, itinerary_media,
      plan, shared_users)
    VALUES (?, ?, ?, ?, ?, ?)
    `, [userid, title, content, media, plannedSteps, sharedUsers]);
  return itineraryInfo;
}

export async function getItinerary(itineraryId) {
  const [itineraryInfo] = await pool.query(`
    SELECT * 
    FROM Itineraries
    WHERE itinerary_id = ?
    `, [itineraryId]);
  return itineraryInfo;
}

// export async function deletePost(postid){
//   const [result] = await pool.query(`
//     DELETE 
//     FROM Posts
//     WHERE post_id = ? 
//     `, [postid]);
//   console.log("in mysqlconnection", result);
//   return result;
// }
export async function deleteItinerary(itineraryId) {
  const [result] = await pool.query(`
    DELETE
    FROM Itineraries
    WHERE itinerary_id = ?
    `, [itineraryId]);
    console.log("In deleteItinerary result:\n", result);
  return result;
}

export async function createComment(userId, postId, content) {
  const query = `INSERT INTO Comments (user_id, post_id, comment_content) VALUES (?, ?, ?)`;
  const [result] = await connection.execute(query, [userId, postId, content]);
  return result.affectedRows === 1;
}

export async function getCommentsByPost(postId, limit, offset) {
  const query = `
    SELECT c.comment_id, c.comment_content, c.created_at, u.username, u.profile_picture_url
    FROM Comments c
    JOIN Users u ON c.user_id = u.user_id
    WHERE c.post_id = ?
    ORDER BY c.created_at DESC
    LIMIT ? OFFSET ?
  `;
  const [rows] = await connection.execute(query, [postId, limit, offset]);
  return rows;
}

export async function getSavedPostsByUser(userId) {
  const [posts] = await pool.query(`
    SELECT P.*
    FROM SavedPosts SP
    JOIN Posts P ON SP.post_id = P.post_id
    WHERE SP.user_id = ?
  `, [userId]);
  
  return posts;
}

export async function savePostForUser(userId, postId) {
  const [result] = await pool.query(`
    INSERT IGNORE INTO SavedPosts (user_id, post_id)
    VALUES (?, ?)
  `, [userId, postId]);

  return result.affectedRows === 1;
}

export async function unsavePostForUser(userId, postId) {
  const [result] = await pool.query(`
    DELETE FROM SavedPosts
    WHERE user_id = ? AND post_id = ?
  `, [userId, postId]);

  return result.affectedRows === 1;
}

export async function likePost(userId, postId) {
  const [result] = await pool.query(`
    INSERT IGNORE INTO Likes (user_id, post_id)
    VALUES (?, ?)
  `, [userId, postId]);
  return result.affectedRows === 1;
}

export async function unlikePost(userId, postId) {
  const[result] = await pool.query(
    `DELETE FROM Likes
    WHERE user_id = ? AND post_id = ?
    `, [userId, postId]);
    return result.affectedRows === 1;
}

