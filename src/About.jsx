import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <div className="main-content">
        <div className="info-section">
          <div className="about-info">
            <h1>About EcoTracker</h1>
            <p>
              Welcome to EcoTracker, your personal guide to building a more sustainable lifestyle. Our mission is to make people more aware of the small things they can do every day to help the environment.
            </p>
            <p>
              Our app helps you track daily eco-friendly habits. You can pick from a list of habits like “Use a reusable water bottle” or “Switch off lights when not needed.” Each day, you can check off the habits you've completed, and your progress will be displayed in a simple “Eco Score” progress bar.
            </p>
          </div>
          <div className="contact-info">
            <h3>Contact Us</h3>
            <div className="info-item">
              <h4>Email Us</h4>
              <p>support@ecotracker.com</p>
            </div>
            <div className="info-item">
              <h4>Call Us</h4>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="info-item">
              <h4>Find Us</h4>
              <p>123 Green Way, Eco City, Earth</p>
            </div>
          </div>
        </div>
        <div className="contact-form-container">
          <h2>Send a Message</h2>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="feedback">Your Feedback</label>
              <textarea id="feedback" name="feedback" rows="5" placeholder="Tell us what you think..."></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Feedback</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default About;
