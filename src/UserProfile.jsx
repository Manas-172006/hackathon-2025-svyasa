import React from 'react';
import './UserProfile.css';
import profilePic from './unnamed.png'; // A placeholder profile picture

function UserProfile() {
  const user = {
    name: 'Team Error404',
    email: 'svyasa.doe@example.com',
    joinDate: '2023-01-15',
    points: 100,
    level: 'Gold',
  };

  return (
    <div className="user-profile-container">
      <div className="profile-header">
        <img src={profilePic} alt="User Avatar" className="profile-avatar" />
        <h1 className="profile-name">{user.name}</h1>
        <p className="profile-email">{user.email}</p>
      </div>
      <div className="profile-stats">
        <div className="stat-item">
          <h2>{user.points}</h2>
          <p>Total Points</p>
        </div>
        <div className="stat-item">
          <h2>{user.level}</h2>
          <p>Reward Level</p>
        </div>
        <div className="stat-item">
          <h2>{user.joinDate}</h2>
          <p>Joined</p>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
