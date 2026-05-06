import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    { id: 1, src: "https://images.jdmagicbox.com/v2/comp/port_blair/t5/9999p3192.3192.140411180453.e1t5/catalogue/hotel-green-park-phoenix-bay-port-blair-tiffin-services-gH8CDcTwSI.jpg", alt: "Dining Ambience", type: "wide" },
    { id: 2, src: "https://images.jdmagicbox.com/v2/comp/port_blair/t5/9999p3192.3192.140411180453.e1t5/catalogue/hotel-green-park-phoenix-bay-port-blair-tiffin-services-xRCZWriXz0.jpg", alt: "Special Dish", type: "tall" },
    { id: 3, src: "https://images.jdmagicbox.com/v2/comp/port_blair/t5/9999p3192.3192.140411180453.e1t5/catalogue/hotel-green-park-phoenix-bay-port-blair-tiffin-services-7js5bLbnLq.jpg", alt: "Dosa Preparation", type: "square" },
    { id: 4, src: "https://images.jdmagicbox.com/v2/comp/port_blair/t5/9999p3192.3192.140411180453.e1t5/catalogue/hotel-green-park-phoenix-bay-port-blair-tiffin-services-jcWzU82PCY.jpg", alt: "Hotel Front", type: "wide" },
    { id: 5, src: "https://images.jdmagicbox.com/v2/comp/port_blair/t5/9999p3192.3192.140411180453.e1t5/catalogue/hotel-green-park-phoenix-bay-port-blair-tiffin-services-MpojleBdgB.jpg", alt: "Vada", type: "square" },
    { id: 6, src: "https://images.jdmagicbox.com/v2/comp/port_blair/t5/9999p3192.3192.140411180453.e1t5/catalogue/hotel-green-park-phoenix-bay-port-blair-tiffin-services-y0VBVncF1q.jpg", alt: "South Indian Food", type: "tall" }
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="container text-center">
        <h3 className="section-subtitle">Visual Experience</h3>
        <h2 className="section-title">Photo Gallery</h2>

        <div className="masonry-grid">
          {images.map((img) => (
            <div 
              key={img.id} 
              className={`gallery-item ${img.type}`}
              onClick={() => setSelectedImg(img.src)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-overlay">
                <ZoomIn size={32} color="#D4AF37" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div className="lightbox" onClick={() => setSelectedImg(null)}>
          <button className="close-btn" onClick={() => setSelectedImg(null)}>
            <X size={32} />
          </button>
          <img src={selectedImg} alt="Enlarged view" className="lightbox-img" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Gallery;
