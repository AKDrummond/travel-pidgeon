import React, { useState } from 'react';
import axios from 'axios';
import './CreateLocation.css';
import Header from './Header';

const CreateLocation = () => {
  const [mediaFiles, setMediaFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [location, setLocation] = useState('');

  const handleMediaChange = (e) => {
    const files = Array.from(e.target.files);
    setMediaFiles(files);
    setPreviewUrls(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must be logged in to create a location.');
      return;
    }

    try {
      const formData = new FormData();
      mediaFiles.forEach(file => formData.append('files', file));
      formData.append('name', name);
      formData.append('description', description);
      formData.append('tags', tags);
      formData.append('location', location);

      const response = await axios.post('/api/location/create', formData, {
        headers: {
          'Authorization': token,
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.status === 200) {
        alert('Location created!');
        setMediaFiles([]);
        setPreviewUrls([]);
        setName('');
        setDescription('');
        setTags('');
        setLocation('');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to create location.');
    }
  };

  return (
    <div className="create-location-container">
      <Header />

      <form className="location-form" onSubmit={handleSubmit}>
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleMediaChange}
        />

        <div className="media-gallery">
          {previewUrls.map((url, index) => (
            url.match(/\.(jpeg|jpg|gif|png)$/i) ? (
              <img key={index} src={url} alt={`preview-${index}`} />
            ) : (
              <video key={index} controls>
                <source src={url} type="video/mp4" />
              </video>
            )
          ))}
        </div>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Tags (comma-separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreateLocation;