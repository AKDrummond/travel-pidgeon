/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: ViewPost.js
 *
 * Description:: The viewposts Page allows users to view post's title, 
 * created by, descriptin, and allows users to create and view comments.
 * 
 **************************************************************/
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ViewPost.css";
import axios from "axios";
import likebutton from "../images/likebutton.png";
import fallbackimg from "../images/fallback.png";

const ViewPost = () => {
  const { postid } = useParams();
  console.log("ViewPost.js ln 11: Calling api/post/:postid", postid);
  const [post, setPost] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);
  //to like post
  const [like, likePost] = useState(0);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        console.log("ViewPost.js ln 21: Calling api/post/:postid", postid);
        const res = await axios.get(`/api/post/${postid}`);
        setPost(res.data.retVal);
      } catch {
        alert("Failed to fetch post.");
      }
    };
    fetchPost();
    /*
    const userLiked = async () => {
      try {
        console.log(
          "ViewPost.js ln 32: Calling api/like/:postid", postid);
          const res = await axios.get(`/api/like/${postid}`);
      } catch {
        alert("Error");
      }
      console.log(
          "ViewPost.js ln 32: Calling api/unlike/:postid", postid);
          const res = await axios.get(`/api/unlike/${postid}`);
    };
    userLiked();
    */

  }, [postid]);

  const handleCommentPost = () => {
    if (commentText.trim()) {
      setComments((prev) => [
        { text: commentText, user: "You", date: "Just now" },
        ...prev,
      ]);
      setCommentText("");
    }
  };

  return (
    <>
      <div className="view-post-container">
        {post && (
          <div className="post-content">
            <div className="post-header">
              <div className="profile-circle">PP</div>
              <div>
                <h2>{post.title || "Title"}</h2>
                <p className="meta">
                  Created by {post.username}, {post.created_at}
                </p>
                <img
                  src={likebutton || fallbackimg}
                  alt="likebutton"
                  className="like-button"
                  onClick={() => likePost((prev) => (prev === 0 ? 1 : 0))}
                />
              </div>
            </div>
            <p className="description">{post.post_content}</p>
          </div>
        )}

        <div className="comments-section">
          <h3>Comments</h3>
          <div className="comment-input-row">
            <div className="profile-circle small">PP</div>
            <input
              type="text"
              placeholder="Comment"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button onClick={handleCommentPost}>Post</button>
          </div>

          {comments.slice(0, visibleCount).map((c, i) => (
            <div className="comment" key={i}>
              <div className="profile-circle small">PP</div>
              <div>
                <p className="comment-meta">
                  {c.user}, {c.date}
                </p>
                <p>{c.text}</p>
              </div>
            </div>
          ))}

          {comments.length > visibleCount && (
            <button
              className="view-more-btn"
              onClick={() => setVisibleCount((v) => v + 5)}
            >
              View More
            </button>
          )}
        </div>
      </div>
    </>
  );
};
export default ViewPost;
