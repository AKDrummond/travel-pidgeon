import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Team.css';

import AboutLuca from '../images/AboutLuca.jpg';
import AboutEric from '../images/AboutEric.jpg';
import AboutKyle from '../images/AboutKyle.png';
import AboutAlexander from '../images/AboutAlexander.png';
import AboutLeonardo from '../images/AboutLeonardo.jpg';

const Team = () => {
  const [topLocation, setTopLocation] = useState(null);
  const [newestLocation, setNewestLocation] = useState(null);

  const teamMembers = [
    {
      name: 'Luca J Morgan',
      bio: 'Hello! I am a SFSU undergrad with passions in fullstack development, rendering, and game development. I enjoy working on fun projects and meeting passionate people.',
      img: AboutLuca,
    },
    {
      name: 'Eric Wu',
      bio: 'I am determined to get my CS degree and become a Cyber Security Specialist. I find it fascinating and essential for modern tech.',
      img: AboutEric,
    },
    {
      name: 'Kyle Baixuan Cheng',
      bio: 'I aim to become a teacher and help future generations understand CS and programming—it has helped me both technically and personally.',
      img: AboutKyle,
    },
    {
      name: 'Alexander Drummond',
      bio: 'I love coding and always seek to learn new tech. I enjoy challenging projects that expand my understanding and experience.',
      img: AboutAlexander,
    },
    {
      name: 'Leonardo Marquez',
      bio: 'My main interest is Cyber Security. I enjoy learning how to defend against attacks and teaching others to protect themselves.',
      img: AboutLeonardo,
    },
  ];

  useEffect(() => {
    axios.get('/api/search?type=location&keyword=').then((res) => {
      if (res.data.length >= 2) {
        setTopLocation(res.data[0]);
        setNewestLocation(res.data[1]);
      }
    });
  }, []);

  return (
    <div className="team-page">
      <div className="top-banner">
        <div
          className="half-box top-left"
          style={{ backgroundImage: `url(${topLocation?.media_url || ''})` }}
        >
          <span>Top Location</span>
        </div>
        <div
          className="half-box bottom-right"
          style={{ backgroundImage: `url(${newestLocation?.media_url || ''})` }}
        >
          <span>Newest Location</span>
        </div>
      </div>

      <div className="about-section">
        <h2>About The Team</h2>
        <p className="about-desc">
          We’re a team of passionate SFSU students specializing in fullstack dev,
          security, and design. This project reflects our dedication to learning,
          collaboration, and real-world impact.
        </p>

        {teamMembers.map((member) => (
          <div className="team-card" key={member.name}>
            <img src={member.img} alt={member.name} className="team-pic" />
            <div className="team-text">
              <h3>{member.name}</h3>
              <p>{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
