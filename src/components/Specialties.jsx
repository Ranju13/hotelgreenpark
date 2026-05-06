import React, { useEffect, useRef } from 'react';
import './Specialties.css';

const Specialties = () => {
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
      { threshold: 0.1 }
    );

    const elements = sectionRef.current.querySelectorAll('.food-card');
    elements.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.15}s`;
      observer.observe(el);
    });

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  const signatureDishes = [
    {
      id: 1,
      title: "Masala Dosa",
      description: "A classic thin crepe made from fermented rice and lentil batter, stuffed with a spiced potato filling.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_800,h_800,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/4/12/c282e171-8367-4780-bd0e-13d448b135eb_33d176a3-20b4-4809-adc9-cec9f76f2405.jpg",
    },
    {
      id: 2,
      title: "Chicken Fried Rice",
      description: "A delicious stir-fry of rice, tender chicken pieces, and vegetables with aromatic Chinese sauces.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_800,h_800,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/1/23/695002b3-46b5-4644-934f-93d7afe4da4f_8441c654-a870-43cc-a7cf-3420e6074a00.JPG",
    },
    {
      id: 3,
      title: "Paneer Butter Masala",
      description: "Soft cottage cheese cubes in a creamy, velvety, and delicately spiced tomato gravy.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_800,h_800,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/5/3/c96a7852-90c0-4006-aa43-1b3af49898b9_c75f6002-1ea2-4bcc-8820-101ea1932b0e.jpg",
    },
    {
      id: 4,
      title: "South Indian Thali",
      description: "A wholesome and complete traditional meal with an assortment of authentic South Indian dishes.",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_800,h_800,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/5/12/cecb173e-2f8d-49d8-8f1c-eb5b274d11f8_95479680-1275-405c-aefc-8271d105f7b9.jpg",
    }
  ];

  return (
    <section className="specialties-section bg-light" ref={sectionRef}>
      <div className="container text-center">
        <h3 className="section-subtitle">What We Are Known For</h3>
        <h2 className="section-title">Signature Dishes</h2>
        
        <div className="specialties-grid">
          {signatureDishes.map((dish) => (
            <div key={dish.id} className="food-card reveal-up">
              <div className="card-image-container">
                <img src={dish.image} alt={dish.title} loading="lazy" />
                <div className="card-overlay">
                  <span className="badge">Best Seller</span>
                </div>
              </div>
              <div className="card-content">
                <h3 className="card-title">{dish.title}</h3>
                <p className="card-desc">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;
