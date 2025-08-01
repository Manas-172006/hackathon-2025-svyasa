import React from 'react';
import './Header.css';
import logo from './unnamed.png';

function Header({ isLoggedIn, onNavigate, onLogout, theme, toggleTheme }) {
  return (
    <header className="app-header">
      <div className="logo-title-container" onClick={() => onNavigate(isLoggedIn ? 'dashboard' : 'login')}>
        <img src={logo} alt="EcoTracker Logo" className="header-logo" />
        <div className="app-title">EcoTracker</div>
      </div>
      <div className="header-right-panel">
        <nav>
          {isLoggedIn && <a href="#" onClick={() => onNavigate('dashboard')}>Dashboard</a>}
          {isLoggedIn && <a href="#" onClick={() => onNavigate('progress')}>Progress</a>}
          <a href="#" onClick={() => onNavigate('about')}>About</a>
          <a href="#" onClick={() => onNavigate('contact')}>Rewards</a>
          {isLoggedIn && <a href="#" onClick={() => onNavigate('profile')}>Profile</a>}
          {isLoggedIn && <a href="#" onClick={() => onNavigate('game')}>Play Game</a>}
          {isLoggedIn ? (
            <a href="#" onClick={onLogout}>Logout</a>
          ) : (
            <a href="#" onClick={() => onNavigate('login')}>Login</a>
          )}
        </nav>
        <div className="theme-switcher">
          <input 
            type="checkbox" 
            id="theme-toggle" 
            onChange={toggleTheme} 
            checked={theme === 'dark'}
          />
          <label htmlFor="theme-toggle"></label>
        </div>
      </div>
    </header>
  );
}

export default Header;
