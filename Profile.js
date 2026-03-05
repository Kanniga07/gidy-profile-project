import React from 'react';
import '../styles/Profile.css';

function Profile({ profile, onEdit }) {
  const skills = profile.skills ? profile.skills.split(',').map(skill => skill.trim()) : [];

  return (
    <div className="profile-card">
      <img src="https://via.placeholder.com/150" alt="Profile" className="profile-pic" />
      <h2>{profile.name}</h2>
      <p className="bio">{profile.bio}</p>
      <div className="skills">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
      <div className="links">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={profile.website} target="_blank" rel="noopener noreferrer">Website</a>
      </div>
      <p className="location">{profile.location}</p>
      <button onClick={onEdit}>Edit Profile</button>
    </div>
  );
}

export default Profile;