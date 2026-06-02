import React from 'react';
import { logout } from '../services/authService';

function Welcome({ user, onLogout }) {
  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <div className="welcome-container">
      <div className="welcome-icon">👋</div>
      <h1 className="welcome-title">Welcome to MyStore!</h1>
      <p className="welcome-message">Hello, {user.name}! You're successfully logged in.</p>
      
      <div className="user-info">
        <h3>Your Profile</h3>
        <div className="user-detail">
          <span>Name:</span>
          <span>{user.name}</span>
        </div>
        <div className="user-detail">
          <span>Email:</span>
          <span>{user.email}</span>
        </div>
        <div className="user-detail">
          <span>Account ID:</span>
          <span>{user.id}</span>
        </div>
      </div>

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
}

export default Welcome;
