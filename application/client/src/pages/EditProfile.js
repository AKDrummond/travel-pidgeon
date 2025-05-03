import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import './EditProfile.css';

const EditProfile = () => {
  const fileInputRef = useRef(null);
  const [user, setUser] = useState({
    username: '',
    bio: '',
    profilePic: '/profile-pic.png',
  });

  const [email, setEmail] = useState('');
  const [emailCode, setEmailCode] = useState('');
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: '',
    code: '',
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/user/profile', {
          headers: { Authorization: token },
        });
        setUser(res.data);
      } catch {
        alert('Failed to fetch user');
      }
    };
    fetchUser();
  }, []);

  const triggerUpload = () => fileInputRef.current.click();

  const handlePicUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('profilePic', file);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/user/uploadProfilePic', formData, {
        headers: {
          Authorization: token,
          'Content-Type': 'multipart/form-data',
        },
      });
      setUser((prev) => ({ ...prev, profilePic: res.data.url }));
    } catch {
      alert('Image upload failed');
    }
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/user/update', {
        username: user.username,
        bio: user.bio,
        email,
        emailCode,
        passwordData,
      }, { headers: { Authorization: token } });

      alert('Profile updated!');
    } catch {
      alert('Save failed');
    }
  };

  return (
    <div className="edit-profile-container">
      <h2>Edit Profile</h2>

      <div className="profile-section">
        <div className="profile-pic-area" onClick={triggerUpload}>
          <img src={user.profilePic} alt="Profile" />
          <button className="upload-btn">+</button>
          <input type="file" ref={fileInputRef} onChange={handlePicUpload} style={{ display: 'none' }} />
        </div>
      </div>

      <label>Username</label>
      <input value={user.username} onChange={(e) => setUser({ ...user, username: e.target.value })} />

      <label>Bio</label>
      <textarea
        maxLength="60"
        value={user.bio}
        onChange={(e) => setUser({ ...user, bio: e.target.value })}
      />
      <span>{user.bio.length}/60</span>

      <label>Email</label>
      <input type="password" placeholder="Current Password" />
      <input type="email" placeholder="New Email" value={email} onChange={(e) => setEmail(e.target.value)} />


      <label>Password</label>
      <input type="password" placeholder="Current Password" value={passwordData.current} onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })} />
      <input type="password" placeholder="New Password" value={passwordData.new} onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })} />
      <input type="password" placeholder="Confirm Password" value={passwordData.confirm} onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })} />


      <button className="done-btn" onClick={handleSave}>Done</button>
    </div>
  );
};

export default EditProfile;
