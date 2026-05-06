import React, { useEffect, useRef } from 'react';
import { Utensils, Coffee, MapPin, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          
          <div className="about-image-wrapper reveal from-left">
            <div className="about-image mask-image">
              <img 
                src="https://images.jdmagicbox.com/v2/comp/port_blair/t5/9999p3192.3192.140411180453.e1t5/catalogue/hotel-green-park-phoenix-bay-port-blair-tiffin-services-y0VBVncF1q.jpg" 
                alt="Hotel Green Park Interior" 
                loading="lazy"
              />
            </div>
            <div className="experience-badge bg-primary text-accent">
              <span className="years">20+</span>
              <span className="text">Years of<br/>Excellence</span>
            </div>
          </div>

          <div className="about-content reveal from-right">
            <h3 className="section-subtitle">Discover Our Story</h3>
            <h2 className="section-title">A Culinary Landmark in Port Blair</h2>
            
            <p className="about-text">
              Located in the heart of Phoenix Bay, Hotel Green Park has been a cherished dining destination for locals and travelers alike. We take pride in serving authentic South Indian delicacies, alongside a versatile menu that caters to every palate.
            </p>
            <p className="about-text">
              Our commitment to quality ingredients, traditional recipes, and warm hospitality ensures that every meal here is not just food, but a memorable experience.
            </p>

            <div className="features-grid">
              <div className="feature-item">
                <div className="icon-wrapper"><Utensils size={24} /></div>
                <h4>Quality Food</h4>
                <p>Fresh ingredients daily</p>
              </div>
              <div className="feature-item">
                <div className="icon-wrapper"><Heart size={24} /></div>
                <h4>Family Friendly</h4>
                <p>Comfortable dining</p>
              </div>
              <div className="feature-item">
                <div className="icon-wrapper"><MapPin size={24} /></div>
                <h4>Prime Location</h4>
                <p>Phoenix Bay, Port Blair</p>
              </div>
              <div className="feature-item">
                <div className="icon-wrapper"><Coffee size={24} /></div>
                <h4>Tiffin Services</h4>
                <p>Famous morning breakfast</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
