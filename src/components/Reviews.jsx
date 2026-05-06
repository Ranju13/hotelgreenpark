import React from 'react';
import { Star, Quote } from 'lucide-react';
import './Reviews.css';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Rahul M.",
      platform: "Zomato",
      rating: 5,
      text: "One of the best places in Port Blair for authentic South Indian breakfast. Their Ghee Roast Dosa and Vadas are incredibly crispy and flavorful. Highly recommend to everyone visiting Phoenix Bay.",
      date: "2 months ago"
    },
    {
      id: 2,
      name: "Sneha Kapoor",
      platform: "Google",
      rating: 5,
      text: "Great ambiance and very friendly staff. The food is reasonably priced and the portions are satisfying. Their thali is a must-try for lunch. Clean and hygienic place for family dining.",
      date: "1 month ago"
    },
    {
      id: 3,
      name: "David S.",
      platform: "Justdial",
      rating: 4,
      text: "Found this gem while searching for pure vegetarian options. The tiffin service is excellent. Fast service and authentic taste. Will definitely visit again.",
      date: "3 weeks ago"
    }
  ];

  return (
    <section className="reviews-section bg-light">
      <div className="container">
        <div className="text-center">
          <h3 className="section-subtitle">What People Say</h3>
          <h2 className="section-title">Customer Reviews</h2>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="quote-icon">
                <Quote size={40} color="#D4AF37" opacity={0.2} />
              </div>
              
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    fill={i < review.rating ? "#D4AF37" : "none"} 
                    color={i < review.rating ? "#D4AF37" : "#ccc"} 
                  />
                ))}
              </div>
              
              <p className="review-text">"{review.text}"</p>
              
              <div className="review-footer">
                <div className="reviewer-info">
                  <h4>{review.name}</h4>
                  <span className="platform">via {review.platform}</span>
                </div>
                <span className="date">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="ratings-summary text-center">
          <div className="rating-badge">
            <span className="score">4.5</span>
            <div className="stars">
              <Star size={20} fill="#D4AF37" color="#D4AF37" />
              <Star size={20} fill="#D4AF37" color="#D4AF37" />
              <Star size={20} fill="#D4AF37" color="#D4AF37" />
              <Star size={20} fill="#D4AF37" color="#D4AF37" />
              <Star size={20} fill="#D4AF37" color="#D4AF37" />
            </div>
            <span className="source">Google & Zomato Average</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
