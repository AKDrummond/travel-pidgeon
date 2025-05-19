/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: CreateLocation.js
 *
 * Description:: Page used to create locations and add them to the database, 
 * includes image(s) and video(S) upload, adding names, decription, 
 * location, and tags.
 *
 **************************************************************/
import React, { useState, useRef } from "react";
import axios from "axios";
import "./CreateLocation.css";

const CreateLocation = () => {
  const [mediaFiles, setMediaFiles] = useState([]);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [location, setLocation] = useState("");
  const language = localStorage.getItem("language") || "en";

  const fileInputRef = useRef();

  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files);
    setMediaFiles((prevFiles) => [...prevFiles, ...files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("tags", tags);
    formData.append("location", location);
    mediaFiles.forEach((file) => formData.append("files", file));

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post("/api/location/create", formData, {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.status === 200) {
        alert("Location created!");
        setMediaFiles([]);
        setName("");
        setDescription("");
        setTags("");
        setLocation("");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to create location.");
    }
  };

  const nextMedia = () =>
    setCurrentMediaIndex((currentMediaIndex + 1) % mediaFiles.length);
  const prevMedia = () =>
    setCurrentMediaIndex(
      (currentMediaIndex - 1 + mediaFiles.length) % mediaFiles.length
    );

  return (
    <div className="create-post-container">
      <div className="content-container">
        <div className="media-carousel">
          {mediaFiles.length > 0 ? (
            <div className="carousel-media">
              {mediaFiles[currentMediaIndex].type.startsWith("image/") ? (
                <img
                  src={URL.createObjectURL(mediaFiles[currentMediaIndex])}
                  alt="media-preview"
                />
              ) : (
                <video controls>
                  <source
                    src={URL.createObjectURL(mediaFiles[currentMediaIndex])}
                    type="video/mp4"
                  />
                </video>
              )}
              <button type="button" onClick={prevMedia}>
                ◀
              </button>
              <button type="button" onClick={nextMedia}>
                ▶
              </button>
            </div>
          ) : (
            <div className="carousel-placeholder">
              {language === "gd"
                ? "Chan eil dad air a luchdachadh suas"
                : "No media uploaded yet."}
            </div>
          )}
          <button
            className="upload-btn"
            type="button"
            onClick={() => fileInputRef.current.click()}
          >
            {language === "gd" ? "Luchdaich suas" : "Upload"}
          </button>
          <input
            type="file"
            multiple
            hidden
            ref={fileInputRef}
            accept="image/*,video/*"
            onChange={handleMediaUpload}
          />
        </div>

        <form className="post-form" onSubmit={handleSubmit}>
          <h3>{language === "gd" ? "Cuir àite" : "Create Location"}</h3>
          <input
            type="text"
            placeholder={language === "gd" ? "Ainm" : "Name"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder={language === "gd" ? "Tuairisgeul" : "Description"}
            maxLength="300"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="text"
            placeholder={
              language === "gd"
                ? "Tags eisimpleir: (pàirc, biadh, abhainn)"
                : "Tags Ex:(park, food, river)"
            }
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
          <input
            type="text"
            placeholder={language === "gd" ? "Cathair-bhaile" : "City"}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button type="submit">{language === "gd" ? "Cuir" : "Create"}</button>
        </form>
      </div>
    </div>
  );
};

export default CreateLocation;
