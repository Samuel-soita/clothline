import React from 'react';
import './TheJourney.css';

const TheJourney: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Vision & Sketch",
      description: "Every masterpiece begins with a conversation. We map out your vision and translate it into a bespoke sketch.",
      image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800"
    },
    {
      number: "02",
      title: "Material Curation",
      description: "We source the world's most luxurious fabrics, from Italian silks to English wools, ensuring ultimate quality.",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800"
    },
    {
      number: "03",
      title: "Precision Craft",
      description: "Our master tailors spend hundreds of hours hand-stitching every detail with mathematical precision.",
      image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800"
    },
    {
      number: "04",
      title: "The Unveiling",
      description: "The final reveal. A garment that doesn't just fit your body, but reflects your soul.",
      image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="journey-section section-padding" id="journey">
      <div className="container">
        <div className="section-header text-center">
          <span className="category-tag">The Process</span>
          <h2 className="section-title">The Sammiz Journey</h2>
          <p className="section-subtitle">Transparency in craft. See how we bring your vision to life with 100% dedication.</p>
        </div>

        <div className="journey-timeline">
          {steps.map((step, index) => (
            <div key={index} className={`journey-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="journey-dot"></div>
              <div className="journey-content glass animate-reveal">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <div className="journey-visual">
                <img src={step.image} alt={step.title} />
              </div>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </div>
    </section>
  );
};

export default TheJourney;
