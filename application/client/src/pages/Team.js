/**
 * @fileoverview Basic front end with a title called 'Meet The Team'
 * and team member names plus short bios.
 */

import React from 'react';

/**
 * Renders a basic list of team members.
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
      img: 'LucaMorgan.jpg',
    },
    {
      name: 'Eric Wu',
      bio: 'I am determined to get my bachelors in Computer Science.  I am aspiring to be a Cyber Security Specialist because I find that area of computer science really intriguing.',
      img: '',
    },
    {
      name: 'Kyle Baixuan Cheng',
      bio: 'I am aspiring to be a teacher and help the newer generation understand programming and computer science, as not only has it helped me hone my problem solving skills behind the desk, but in real world situations as well. ',
      img: '',
    },
    {
      name: 'Alexander Drummond',
      bio: 'I am quite passionate about coding and now am pursuing my Bachelor’s. I enjoy doing new things with the new technologies every day, pushing myself with new projects; doing something new and something that I will be able to learn.',
      img: '',
    },
    {
      name: 'Leonardo Marquez',
      bio: '<Pull, Write Quick Bio, Push to Dev Branch>',
      img: '',
    },
    {
      name: 'Kunj Jigneshkumar Sevak',
      bio: '<Pull, Write Quick Bio, Push to Dev Branch>',
      img: '',
    },
  ];

  return (
    <div style={{ margin: '20px' }}>
      <h1>Meet The Team</h1>
      {teamMembers.map(member => (
        <div key={member.name} style={{ marginBottom: '10px' }}>
          <h2>{member.name}</h2>
          <p>{member.bio}</p>
          <img src={member.img} alt="MEmber Pic"></img>
        </div>
      ))}
    </div>
  );
}

export default App;

