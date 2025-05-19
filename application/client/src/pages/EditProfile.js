/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: EditProfile.js
 *
 * Description:: Page used to edit profile, updating name, picture, 
 * bio, email, password.
 *
 **************************************************************/
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./EditProfile.css";

const EditProfile = () => {
  const fileInputRef = useRef(null);
  const [user, setUser] = useState({
    username: "",
    bio: "",
    profilePicture: "/profile-pic.png",
  });

  const [email, setEmail] = useState("");
  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`/api/user/${getUserIdFromToken()}`, {
          headers: { Authorization: token },
        });
        setUser({
          username: res.data.username || "",
          bio: res.data.bio || "",
          profilePicture: res.data.profilePicture || "/profile-pic.png",
        });
      } catch {
        alert("Failed to fetch user profile");
      }
    };
    fetchUser();
  }, []);

  const getUserIdFromToken = () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return "";
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.userId;
    } catch {
      return "";
    }
  };

  const triggerUpload = () => fileInputRef.current.click();

  const handlePicUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("picture", file);
    formData.append("username", user.username);
    formData.append("bio", user.bio);

    try {
      const token = localStorage.getItem("token");
      await axios.put("/api/user/editProfile", formData, {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      });
      setUser((prev) => ({
        ...prev,
        profilePicture: URL.createObjectURL(file),
      }));
    } catch {
      alert("Image upload failed");
    }
  };

  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        "/api/user/editProfile",
        {
          username: user.username,
          bio: user.bio,
        },
        {
          headers: { Authorization: token },
        }
      );
      alert("Profile info updated!");
    } catch {
      alert("Failed to save profile");
    }
  };

  const handleChangeEmail = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        "/api/user/chgemail",
        {
          newEmail: email,
        },
        {
          headers: { Authorization: token },
        }
      );
      alert("Email changed!");
    } catch {
      alert("Failed to change email");
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.new !== passwordData.confirm) {
      alert("New passwords don't match");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        "/api/user/chgpassword",
        {
          newPass: passwordData.new,
          oldPass: passwordData.current,
        },
        {
          headers: { Authorization: token },
        }
      );
      alert("Password changed!");
    } catch {
      alert("Failed to change password");
    }
  };

  return (
    <div className="edit-profile-container">
      <h2>Edit Profile</h2>

      <div className="profile-section">
        <div className="profile-pic-area" onClick={triggerUpload}>
          <img src={user.profilePicture} alt="Profile" />
          <button className="upload-btn">+</button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePicUpload}
            style={{ display: "none" }}
          />
        </div>
      </div>

      <label>Username</label>
      <input
        value={user.username}
        onChange={(e) => setUser({ ...user, username: e.target.value })}
      />

      <label>Bio</label>
      <textarea
        maxLength="60"
        value={user.bio}
        onChange={(e) => setUser({ ...user, bio: e.target.value })}
      />
      <span>{user.bio.length}/60</span>

      <button className="done-btn" onClick={handleSaveProfile}>
        Save Profile
      </button>

      <hr />

      <label>Change Email</label>
      <input
        type="email"
        placeholder="New Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button className="done-btn" onClick={handleChangeEmail}>
        Update Email
      </button>

      <hr />

      <label>Change Password</label>
      <input
        type="password"
        placeholder="Current Password"
        value={passwordData.current}
        onChange={(e) =>
          setPasswordData({ ...passwordData, current: e.target.value })
        }
      />
      <input
        type="password"
        placeholder="New Password"
        value={passwordData.new}
        onChange={(e) =>
          setPasswordData({ ...passwordData, new: e.target.value })
        }
      />
      <input
        type="password"
        placeholder="Confirm Password"
        value={passwordData.confirm}
        onChange={(e) =>
          setPasswordData({ ...passwordData, confirm: e.target.value })
        }
      />
      <button className="done-btn" onClick={handleChangePassword}>
        Update Password
      </button>
    </div>
  );
};

export default EditProfile;
