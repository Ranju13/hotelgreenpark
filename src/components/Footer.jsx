import React from 'react';
import { Facebook, Instagram, Twitter, Utensils } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <div className="footer-logo">
              <Utensils className="logo-icon" />
              <span>Hotel Green Park</span>
            </div>
            <p className="footer-desc">
              Experience the true taste of South India in Port Blair. We serve authentic recipes crafted with love, bringing tradition to your table.
            </p>
            <div className="social-links">
              <a href="#facebook" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#instagram" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#twitter" aria-label="Twitter"><Twitter size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#menu">Our Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#dine-in">Dine-in</a></li>
              <li><a href="#takeaway">Takeaway</a></li>
              <li><a href="#tiffin">Tiffin Services</a></li>
              <li><a href="#delivery">Food Delivery</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Subscribe to get updates on special offers and new dishes.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Hotel Green Park, Port Blair. All Rights Reserved.</p>
          <div className="bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
