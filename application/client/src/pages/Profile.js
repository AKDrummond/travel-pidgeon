import React, { useEffect, useState } from 'react';
import './Profile.css';
import { useNavigate, useParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const { profileid } = useParams();
  const [activeTab, setActiveTab] = useState('posts');
  const [sortedBy, setSortedBy] = useState('latest');
  const [profile, setProfile] = useState(null);
  const [content, setContent] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`/api/profile/${profileid}`);
        setProfile(res.data);
      } catch {
        setProfile({ username: 'John Doe', followers: '123 following · 456 followers' });
      }
    };
    fetchProfile();
  }, [profileid]);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await axios.get(`/api/profile/${profileid}/${activeTab}?sort=${sortedBy}`);
        setContent(res.data);
      } catch {
        setContent([
          { name: 'Location1', likes: 10, date: '2024-01-01' },
          { name: 'Location2', likes: 5, date: '2024-01-03' }
        ]);
      }
    };
    fetchContent();
  }, [activeTab, sortedBy, profileid]);

  return (
    <>
      <Header />
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-pic">
            PP
            <div className="edit-icon" onClick={() => navigate('/edit_profile')}>✎</div>
          </div>
          <div className="profile-info">
            <h2>{profile?.username}</h2>
            <p>{profile?.followers}</p>
          </div>
        </div>

        <div className="tabs-sort-row">
          <div className="tabs">
            {['posts', 'itineraries', 'saved'].map(tab => (
              <span
                key={tab}
                className={activeTab === tab ? 'active-tab' : ''}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </span>
            ))}
          </div>
          <div className="sort-btns">
            <button onClick={() => setSortedBy('latest')}>Latest</button>
            <button onClick={() => setSortedBy('likes')}>Likes</button>
          </div>
        </div>

        <div className="profile-grid">
          {content.map((item, i) => (
            <div className="profile-card" key={i}>
              <p>{item.name}</p>
              <div className="card-hover-icons">
                <span title="View" onClick={() => navigate(`/location/${item.id || item.name}`)}>👁</span>
                <span title="Edit" onClick={() => navigate(`/editlocation/${item.id || item.name}`)}>✏️</span>
                <span title="Delete" className="danger" onClick={() => alert('Confirm delete')}>🗑</span>
              </div>
            </div>
          ))}
        </div>

        <button className="fab" onClick={() => navigate('/createlocation')}>+</button>
      </div>
    </>
  );
};

export default Profile;
