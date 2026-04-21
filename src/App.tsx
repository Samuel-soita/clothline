import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DesignGallery from './components/DesignGallery';
import RequestModal from './components/RequestModal';
import Loader from './components/Loader';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

import Services from './components/Services';
import TheJourney from './components/TheJourney';
import { useReveal } from './hooks/useReveal';
import type { Design } from './types';

const App: React.FC = () => {
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);
  const [loading, setLoading] = useState(true);
  const revealRef = useReveal();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // Loader duration
    return () => clearTimeout(timer);
  }, []);

  const handleOpenRequest = (design: Design) => {
    setSelectedDesign(design);
  };

  const handleCloseRequest = () => {
    setSelectedDesign(null);
  };

  return (
    <div 
      className="app" 
      spellCheck="false" 
      translate="no" 
      data-gramm="false" 
      data-grammarly-skip="true"
    >
      {loading && <Loader />}
      
      <Navbar />
      
      <main ref={revealRef}>
        <DesignGallery onRequest={handleOpenRequest} />
        
        <div className="reveal">
          <Services />
        </div>
        
        <div className="reveal">
          <TheJourney />
        </div>
        
        {/* About Section - Reflecting Work Ethic */}
        <section className="about-preview section-padding reveal" id="about">
          <div className="container">
            <div className="about-grid">
              <div className="about-text animate-fade-in">
                <span className="category-tag">Unwavering Work Ethic</span>
                <h2>Dedication in Every Thread</h2>
                <p>
                  Sammiz Clotheline is built on a foundation of absolute dedication. 
                  Our work ethic is defined by a relentless pursuit of perfection—where 100% 
                  commitment isn't just a goal, it's our minimum standard. 
                  Every client is a partner, and every design is a masterpiece of service.
                </p>
                <div className="ethic-stats">
                  <div className="stat-item">
                    <h4>100%</h4>
                    <p>Hand-Crafted</p>
                  </div>
                  <div className="stat-item">
                    <h4>24/7</h4>
                    <p>Dedicated Support</p>
                  </div>
                  <div className="stat-item">
                    <h4>∞</h4>
                    <p>Creative Vision</p>
                  </div>
                </div>
              </div>
              <div className="about-visual">
                <div className="image-stack">
                  <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800" alt="Fashion Craft" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-padding reveal">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>SAMMIZ</h3>
              <p>Crafting excellence with 100% dedication to service and design.</p>
            </div>
            <div className="footer-contact">
              <h4>Get in Touch</h4>
              <p>Email: info@sammizclotheline.com</p>
              <p>Phone: +254 700 000 000</p>
              <p>Studio: Nairobi, Kenya</p>
            </div>
            <div className="footer-socials">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#">Instagram</a>
                <a href="#">Pinterest</a>
                <a href="#">Twitter</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Sammiz Clotheline. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {selectedDesign && (
        <RequestModal 
          design={selectedDesign} 
          onClose={handleCloseRequest} 
        />
      )}

      <WhatsAppButton />
    </div>
  );
};

export default App;
