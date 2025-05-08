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
        const res = await axios.get(`/api/user/${profileid}`);
        setProfile(res.data);
      } catch {
        setProfile({ username: 'John Doe', followers: '123 following · 456 followers' });
      }
    };
    fetchProfile();
  }, [profileid]);

  useEffect(() => {
    if (!profile) return;

    const sortContent = (items) => {
      return [...items].sort((a, b) => {
        if (sortedBy === 'likes') return (b.likes || 0) - (a.likes || 0);
        return new Date(b.date || b.created_at) - new Date(a.date || a.created_at);
      });
    };

    const tabData = {
      posts: profile.posts || [],
      itineraries: profile.itineraries || [],
      saved: profile.saved || [],
      locations: profile.locations || []
    };

    setContent(sortContent(tabData[activeTab] || []));
  }, [activeTab, sortedBy, profile]);

  return (
    <>
      <Header />
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-pic">
            PP
            <div className="edit-icon" onClick={() => navigate(`/editprofile/${profileid}`)}>✎</div>
          </div>
          <div className="profile-info">
            <h2>{profile?.username}</h2>
            <p>{profile?.followers}</p>
          </div>
        </div>

        <div className="tabs-sort-row">
          <div className="tabs">
            {['posts', 'itineraries', 'saved', 'locations'].map(tab => (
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
              <p>{item.name || item.title}</p>
              <div className="card-hover-icons">
                <span
                  title="View"
                  onClick={() => {
                    if (activeTab === 'locations') {
                      navigate(`/location/${item.location_id}`);
                    } else if (activeTab === 'itineraries') {
                      navigate(`/itinerary/${item.itinerary_id}`);
                    } else if (activeTab === 'posts') {
                      navigate(`/post/${item.post_id}`);
                    }
                  }}
                >👁</span>
                <span title="Edit">✏️</span>
                <span title="Delete" className="danger" onClick={() => alert('Confirm delete')}>🗑</span>
              </div>
            </div>
          ))}
        </div>

        <button className="fab" onClick={() => navigate('/createlocation')}>+</button>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
