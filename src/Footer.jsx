import React from 'react';
import './Footer.css';

const Footer = ({ onNavigate }) => {
    return (
        <footer className="app-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h4>Product</h4>
                    <ul>
                        <li><a href="#">iOS App</a></li>
                        <li><a href="#">Android App</a></li>
                        <li><a href="#">How It Works</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Press Kit</a></li>
                        <li><a href="#">Blog</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Support</h4>
                    <ul>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Report a Bug</a></li>
                        <li><a href="#">Request a Feature</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4 onClick={() => onNavigate('about')} style={{cursor: 'pointer'}}>Contact Us</h4>
                    <p><strong>Email:</strong> <a href="mailto:support@ecotracker.com">support@ecotracker.com</a></p>
                    <p><strong>Phone:</strong> +1 (234) 567-890</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2025 My App. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
