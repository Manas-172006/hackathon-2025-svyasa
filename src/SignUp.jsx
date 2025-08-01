import React, { useState } from 'react';
import './SignUp.css';

function SignUp({ onNavigate }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    console.log('New user registered:', formData.username);
    // Here you would typically handle the registration logic (e.g., API call)
    alert('Registration successful! Please log in.');
    onNavigate('login');
  };

  return (
    <div className="signup-page-container">
      <div className="signup-form-container">
        <form className="signup-form" onSubmit={handleSubmit}>  
          <h2 style={{color:"black"}}>Create Your Account</h2>
          <p style={{color:"black"}}>Join our community of eco-warriors!</p>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" required onChange={handleChange} />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required onChange={handleChange} />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required onChange={handleChange} />
          </div>
          <div className="input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" name="confirmPassword" required onChange={handleChange} />
          </div>
          <button type="submit">Sign Up</button>
          <p className="login-link">
            Already have an account? <a href="#" onClick={() => onNavigate('login')}>Login</a>
          </p>
        </form>
      </div>
      <div className="signup-info-panel">
        <h3 style={{color:"black"}}>Start Your Green Journey</h3>
        <p style={{color:"black"}}>Become part of a community dedicated to making a difference. Sign up to track your progress and stay motivated!</p>
      </div>
    </div>
  );
}

export default SignUp;
