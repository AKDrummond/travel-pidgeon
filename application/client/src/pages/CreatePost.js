/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: CreatePost.js
 *
 * Description:: Page used to create posts, includes title, 
 * cover image, and decription.
 *
 **************************************************************/
import React, { useState } from "react";
import "./CreatePost.css";
import axios from "axios";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [media, setMedia] = useState([]);
  const language = localStorage.getItem("language") || "en";

  const handleMediaUpload = (e) => {
    setMedia([...e.target.files]);
  };

  const handleSubmit = async () => {
    if (!description.trim()) return alert("Description is required");

    const formData = new FormData();
    formData.append("content", `${title ? title + ": " : ""}${description}`);
    formData.append("travelspotId", "");
    media.forEach((file) => formData.append("files", file));

    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/post/create", formData, {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Post created!");
      setTitle("");
      setDescription("");
      setMedia([]);
    } catch (err) {
      console.error(err);
      alert("Failed to create post.");
    }
  };

  return (
    <>
      <div className="create-post-container">
        <div className="post-box">
          <h2>{language === "gd" ? "Cruthaich Post" : "Create Post"}</h2>
          <input
            type="text"
            placeholder={
              language === "gd" ? "Tiotal (roghainneil)" : "Title (optional)"
            }
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder={language === "gd" ? "Tuairisgeul" : "Description"}
            value={description}
            maxLength={255}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="char-count">{description.length}/255</div>

          <input type="file" multiple onChange={handleMediaUpload} />
          <button onClick={handleSubmit}>
            {language === "gd" ? "Post" : "Post"}
          </button>
        </div>
      </div>
    </>
  );
};

export default CreatePost;
