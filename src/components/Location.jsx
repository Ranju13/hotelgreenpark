import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Location.css';

const Location = () => {
  return (
    <section id="contact" className="location-section">
      <div className="container">
        <div className="text-center">
          <h3 className="section-subtitle">Visit Us</h3>
          <h2 className="section-title">Location & Contact</h2>
        </div>

        <div className="contact-grid">
          
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">
                <MapPin size={28} />
              </div>
              <div className="info-content">
                <h4>Address</h4>
                <p>Phoenix Bay, Near Light House Cinema, Port Blair, Andaman and Nicobar Islands 744101</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Phone size={28} />
              </div>
              <div className="info-content">
                <h4>Call Us</h4>
                <p>+91 99332 00000</p>
                <p>+91 3192 230000</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Mail size={28} />
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <p>info@hotelgreenpark.in</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Clock size={28} />
              </div>
              <div className="info-content">
                <h4>Working Hours</h4>
                <p>Everyday: 7:00 AM - 10:30 PM</p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3 className="form-title">Send us a Message</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Your Phone" required />
              </div>
              <div className="form-group">
                <textarea rows="4" placeholder="Message" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Send Message</button>
            </form>
          </div>

        </div>

        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.398418018693!2d92.73031267425484!3d11.66608558854199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x308894df2e92cbbd%3A0xe5a3c0c000000000!2sHotel%20Green%20Park!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="400" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Hotel Green Park Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Location;
