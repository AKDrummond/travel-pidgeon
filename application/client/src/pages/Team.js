/**************************************************************
* Class::  CSC-648-05 Spring 2025
* Name::   Alexander Drummond
* Student ID:: 921780909
* GitHub-Name:: AKDrummond
* Project:: csc648-848-05-sp25-01
*
* File:: Team.js
*
* Description::
* This program displays the abouts and images of the team members
*
**************************************************************/

import React from 'react';
import AboutLuca from '../images/AboutLuca.jpg';
import AboutEric from '../images/AboutEric.jpg';
import AboutKyle from '../images/AboutKyle.png';
import AboutAlexander from '../images/AboutAlexander.png';
import AboutLeonardo from '../images/AboutLeonardo.jpg';
// import AboutKunj from '../images/AboutKunj.jpeg';

/**
 * Renders a structured list of team members with images, names, and bios.
 * @return {!React.ReactElement}
 */
function App() {
  /**
   * @type {!Array<{name: string, bio: string, img: string}>}
   */
  const teamMembers = [
    {
      name: 'Luca J Morgan',
      bio: '<Hello! I am a SFSU undergrad with passions in fullstack development, rendering, and Game development. I enjoy working with funny project ideas, and meeting people similarily passionate about this field!>',
      img: AboutLuca,
    },
    {
      name: 'Eric Wu',
      bio: 'I am determined to get my bachelors in Computer Science.  I am aspiring to be a Cyber Security Specialist because I find that area of computer science really intriguing.',
      img: AboutEric,
    },
    {
      name: 'Kyle Baixuan Cheng',
      bio: 'I am aspiring to be a teacher and help the newer generation understand programming and computer science, as not only has it helped me hone my problem solving skills behind the desk, but in real world situations as well. ',
      img: AboutKyle,
    },
    {
      name: 'Alexander Drummond',
      bio: 'I am quite passionate about coding and now am pursuing my Bachelor’s. I enjoy doing new things with the new technologies every day, pushing myself with new projects; doing something new and something that I will be able to learn.',
      img: AboutAlexander,
    },
    {
      name: 'Leonardo Marquez',
      bio: 'I am in my last semester for Computer Science. I am more interested in the area of Cyber Security. I like the idea of knowing how to better protect myself against an attack and being able to share that information with my family and friends.',
      img: AboutLeonardo,
    },
    {
      name: 'Kunj Jigneshkumar Sevak',
      bio: 'I am quite passionate about cars and aviation,but i also enjoy doing new tech projects and i want to become a full stack developer.',
      // img: AboutKunj,
    },
  ];

  return (
    <div style={{ margin: '20px', textAlign: 'center' }}>
      <h1>Meet The Team</h1>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        {teamMembers.map(member => (
          <div key={member.name} style={{ display: 'flex', alignItems: 'center', width: '60%', padding: '10px', border: '1px solid #ddd', borderRadius: '10px', boxShadow: '2px 2px 10px rgba(0,0,0,0.1)', backgroundColor: '#fff' }}>
            <img 
              src={member.img} 
              alt={member.name} 
              style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginRight: '20px' }}
            />
            <div style={{ textAlign: 'left' }}>
              <h2>{member.name}</h2>
              <p>{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
