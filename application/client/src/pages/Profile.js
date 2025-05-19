/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: Profile.js
 *
 * Description:: The Profile Page used is used by users to access edit 
 * profile, see follower and following, view edit and delete their posts, 
 * itineraries and locations, it also diplays their saved items.
 * 
 **************************************************************/
import React, { useEffect, useState } from "react";
import "./Profile.css";
import { useNavigate, useParams } from "react-router-dom";

import axios from "axios";

const Profile = () => {
  const navigate = useNavigate();
  const { profileid } = useParams();
  const [activeTab, setActiveTab] = useState("posts");
  const [sortedBy, setSortedBy] = useState("latest");
  const [profile, setProfile] = useState(null);
  const [content, setContent] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`/api/user/${profileid}`);
        setProfile(res.data);
      } catch {
        setProfile({
          username: "John Doe",
          followers: "123 following · 456 followers",
        });
      }
    };
    fetchProfile();
  }, [profileid]);

  useEffect(() => {
    if (!profile) return;

    const sortContent = (items) => {
      return [...items].sort((a, b) => {
        if (sortedBy === "likes") return (b.likes || 0) - (a.likes || 0);
        return (
          new Date(b.date || b.created_at) - new Date(a.date || a.created_at)
        );
      });
    };

    const tabData = {
      posts: profile.posts || [],
      itineraries: profile.itineraries || [],
      saved: profile.saved || [],
      locations: profile.locations || [],
    };

    setContent(sortContent(tabData[activeTab] || []));
  }, [activeTab, sortedBy, profile]);

  return (
    <>
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-pic">
            PP
            <div
              className="edit-icon"
              onClick={() => navigate(`/editprofile/${profileid}`)}
            >
              ✎
            </div>
          </div>
          <div className="profile-info">
            <h2>{profile?.username}</h2>
            <p>{profile?.followers}</p>
          </div>
        </div>

        <div className="tabs-sort-row">
          <div className="tabs">
            {["posts", "itineraries", "saved", "locations"].map((tab) => (
              <span
                key={tab}
                className={activeTab === tab ? "active-tab" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </span>
            ))}
          </div>
          <div className="sort-btns">
            <button onClick={() => setSortedBy("latest")}>Latest</button>
            <button onClick={() => setSortedBy("likes")}>Likes</button>
          </div>
        </div>

        <div className="profile-grid">
          {content.map((item, i) => {
            // const fallback = '../images/fallback.png';
            const fallback = "../images/fallback.png";
            const mediaArray = (item.media_url || "")
              .split(" ")
              .filter(Boolean);
            const image =
              mediaArray.find((url) =>
                /\.(jpg|jpeg|png|gif|webp)$/i.test(url)
              ) || fallback;
            const title =
              item.name ||
              item.title ||
              item.itinerary_title ||
              item.content?.slice(0, 40) ||
              "Untitled";

            return (
              <div className="profile-card" key={i}>
                <div
                  className="profile-card-image"
                  style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    height: "180px",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                  }}
                >
                  <div className="card-hover-icons">
                    <span
                      title="View"
                      onClick={() => {
                        if (activeTab === "locations")
                          navigate(`/location/${item.location_id}`);
                        else if (activeTab === "itineraries")
                          navigate(`/itinerary/${item.itinerary_id}`);
                        else if (activeTab === "posts")
                          navigate(`/post/${item.post_id}`);
                      }}
                    >
                      👁
                    </span>
                    <span
                      title="Edit"
                      onClick={() => {
                        if (activeTab === "posts")
                          navigate(`/editpost/${item.post_id}`);
                        else if (activeTab === "locations")
                          navigate(`/editlocation/${item.location_id}`);
                        else if (activeTab === "itineraries")
                          navigate(`/edititinerary/${item.itinerary_id}`);
                      }}
                    >
                      ✏️
                    </span>
                    <span
                      title="Delete"
                      className="danger"
                      onClick={async () => {
                        if (
                          !window.confirm(
                            "Are you sure you want to delete this item?"
                          )
                        )
                          return;
                        const token = localStorage.getItem("token");
                        const config = { headers: { Authorization: token } };
                        try {
                          if (activeTab === "posts")
                            await axios.delete(
                              `/api/post/${item.post_id}`,
                              config
                            );
                          else if (activeTab === "locations")
                            await axios.delete(
                              `/api/location/${item.location_id}`,
                              config
                            );
                          else if (activeTab === "itineraries")
                            await axios.delete(
                              `/api/itinerary/${item.itinerary_id}`,
                              config
                            );
                          setContent((prev) =>
                            prev.filter(
                              (p) =>
                                (activeTab === "posts" &&
                                  p.post_id !== item.post_id) ||
                                (activeTab === "locations" &&
                                  p.location_id !== item.location_id) ||
                                (activeTab === "itineraries" &&
                                  p.itinerary_id !== item.itinerary_id)
                            )
                          );
                        } catch (err) {
                          alert("Delete failed");
                          console.error(err);
                        }
                      }}
                    >
                      🗑
                    </span>
                  </div>
                </div>
                <div className="card-title">{title}</div>
              </div>
            );
          })}
        </div>

        <button className="fab" onClick={() => navigate("/createlocation")}>
          +
        </button>
      </div>
    </>
  );
};

export default Profile;
