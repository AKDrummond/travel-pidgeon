import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './EditProfile.css';
import { useNavigate } from 'react-router-dom';

const EditProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    username: '',
    bio: '',
    email: '',
    profilePic: '/profile-pic.png',
  });

  const [newEmail, setNewEmail] = useState('');
  const [emailCode, setEmailCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordCode, setPasswordCode] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/user/profile', {
          headers: { Authorization: token },
        });
        setUser(res.data);
      } catch (err) {
        console.error('Failed to load profile:', err);
      }
    };
    fetchUser();
  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/user/update', {
        username: user.username,
        bio: user.bio,
        newEmail,
        newPassword,
        currentPassword,
        emailCode,
        passwordCode,
      }, { headers: { Authorization: token } });

      alert('Profile updated!');
      navigate('/profile/me');
    } catch (err) {
      alert('Failed to update profile.');
      console.error(err);
    }
  };

  return (
    <div className="edit-profile-container">
      <h2>Edit Profile</h2>

      <div className="profile-pic-section">
        <div className="profile-pic">{/* insert image uploader logic */}Profile Pic</div>
        <button className="upload-btn">+</button>
      </div>

      <label>Username</label>
      <input value={user.username} onChange={e => setUser({ ...user, username: e.target.value })} />

      <label>Bio</label>
      <textarea value={user.bio} onChange={e => setUser({ ...user, bio: e.target.value })} maxLength="60" />

      <label>Email</label>
      <input placeholder="Current Password" type="password" onChange={e => setCurrentPassword(e.target.value)} />
      <input placeholder="New email" value={newEmail} onChange={e => setNewEmail(e.target.value)} />
      <div className="code-field">
        <input placeholder="6-digit code" value={emailCode} onChange={e => setEmailCode(e.target.value)} />
        <button>Send</button>
      </div>

      <label>Password</label>
      <input placeholder="Current Password" type="password" onChange={e => setCurrentPassword(e.target.value)} />
      <input placeholder="New Password" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
      <input placeholder="Confirm Password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
      <div className="code-field">
        <input placeholder="6-digit code" value={passwordCode} onChange={e => setPasswordCode(e.target.value)} />
        <button>Send</button>
      </div>

      <button className="done-btn" onClick={handleSave}>Done</button>
    </div>
  );
};

export default EditProfile;
