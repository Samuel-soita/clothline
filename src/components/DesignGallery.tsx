import React, { useState, useEffect } from 'react';
import designs from '../data/designs.json';
import './DesignGallery.css';
import type { Design } from '../types';

const DesignGallery: React.FC<{ onRequest: (design: Design) => void }> = ({ onRequest }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'African Style', 'Suits', 'Uniforms'];

  const filteredDesigns = activeFilter === 'All' 
    ? designs 
    : designs.filter(d => d.category === activeFilter);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredDesigns.length);
    }, 6000); 
    return () => clearInterval(interval);
  }, [filteredDesigns.length]);

  return (
    <section className="gallery-container" id="gallery">
      <div className="gallery-filters">
        {categories.map(cat => (
          <button 
            key={cat}
            className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => {
              setActiveFilter(cat);
              setCurrentIndex(0);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredDesigns.map((design, index) => (
        <div 
          key={design.id} 
          className={`gallery-slide ${index === currentIndex ? 'active' : ''}`}
        >
          <img 
            className="slide-image" 
            src={design.imageUrl} 
            alt={design.title}
            loading="lazy"
          />
          <div className="slide-content">
            <div className="content-inner animate-fade-in">
              <div className="tag-row">
                <span className="category-tag">{design.category}</span>
                {design.isExclusive && <span className="exclusive-badge">Exclusive Design</span>}
              </div>
              <h2 className="design-title">{design.title}</h2>
              <p className="design-description">{design.description}</p>
              <div className="cta-group">
                <button 
                  className="request-btn-large"
                  onClick={() => onRequest(design)}
                >
                  Request Custom Piece
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="gallery-controls">
        {filteredDesigns.map((_, index) => (
          <button 
            key={index}
            className={`control-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default DesignGallery;
