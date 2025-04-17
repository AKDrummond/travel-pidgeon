import React, { useState } from 'react';
import axios from 'axios';
import './CreatePost.css';
import Header from './Header';

const CreatePost = () => {
  const [media, setMedia] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        '/api/posts/create',
        { name, description, tags, location, media },
        { headers: { Authorization: token } }
      );
      if (response.status === 200) {
        alert('Post created!');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to create post.');
    }
  };

  return (
    <div className="create-post-container">
      <header className="header">
        <div className="logo">Logo</div>
        <h2>Create Post</h2>
        <div className="profile">Profile</div>
      </header>

      <form className="post-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Media URL"
          value={media}
          onChange={(e) => setMedia(e.target.value)}
        />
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
        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default CreatePost;