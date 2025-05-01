import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Header from './Header';
import Footer from './Footer';
import './EditLocation.css';
import { useParams } from 'react-router-dom';

const EditLocation = () => {
  const { locationId } = useParams();
  const [mediaFiles, setMediaFiles] = useState([]);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [location, setLocation] = useState('');

  const fileInputRef = useRef();

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`/api/locations/${locationId}`, {
          headers: { Authorization: token },
        });
        const data = response.data;
        setName(data.name);
        setDescription(data.description);
        setTags(data.tags);
        setLocation(data.location);
      } catch (err) {
        console.error('Error fetching location data:', err);
        alert('Failed to load location details.');
      }
    };

    fetchLocation();
  }, [locationId]);

  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files);
    setMediaFiles((prevFiles) => [...prevFiles, ...files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('tags', tags);
    formData.append('location', location);
    mediaFiles.forEach((file) => formData.append('files', file));

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(`/api/location/edit/${locationId}`, formData, {
        headers: {
          Authorization: token,
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.status === 200) {
        alert('Location updated!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to update location.');
    }
  };

  const nextMedia = () => setCurrentMediaIndex((currentMediaIndex + 1) % mediaFiles.length);
  const prevMedia = () => setCurrentMediaIndex((currentMediaIndex - 1 + mediaFiles.length) % mediaFiles.length);

  return (
    <div className="create-post-container">
      <Header />

      <div className="content-container">
        <div className="media-carousel">
          {mediaFiles.length > 0 ? (
            <div className="carousel-media">
              {mediaFiles[currentMediaIndex].type?.startsWith('image/') ? (
                <img src={URL.createObjectURL(mediaFiles[currentMediaIndex])} alt="media-preview" />
              ) : (
                <video controls>
                  <source src={URL.createObjectURL(mediaFiles[currentMediaIndex])} type="video/mp4" />
                </video>
              )}
              <button type="button" onClick={prevMedia}>◀</button>
              <button type="button" onClick={nextMedia}>▶</button>
            </div>
          ) : (
            <div className="carousel-placeholder">No new media uploaded yet.</div>
          )}
          <button className="upload-btn" type="button" onClick={() => fileInputRef.current.click()}>Upload</button>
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
          <h3>Edit Location</h3>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder="Description (0/300)"
            maxLength="300"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="text"
            placeholder="Tags Ex:(park, food, river)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
          <input
            type="text"
            placeholder="City"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button type="submit">Save</button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default EditLocation;
