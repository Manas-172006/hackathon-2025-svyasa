import React from 'react';
import './Login.css';

function Login({ onLogin, onNavigate }) {
  return (
    <div className="login-page-container">
      <div className="login-form-container">
        <form className="login-form" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <h2>Welcome Back!</h2>
          <p>Login to track your eco-habits.</p>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" required />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>
          <button type="submit">Login</button>
          <p className="signup-link">
            Don't have an account? <a href="#" onClick={() => onNavigate('signup')}>Sign Up</a>
          </p>
        </form>
      </div>
      <div className="login-info-panel">
        <h3>Join the Green Movement</h3>
        <p>Track your habits, earn points, and make a positive impact on the planet. Every small step counts!</p>
      </div>
    </div>
  );
}

export default Login;
