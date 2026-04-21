import React from 'react';
import './Services.css';

const Services: React.FC = () => {
  const services = [
    {
      title: "Custom Tailoring",
      description: "Every stitch is a promise of perfection. We provide 100% personalized tailoring to match your unique silhouette.",
      icon: "✂️"
    },
    {
      title: "Exquisite Design",
      description: "Our designs are born from a fusion of traditional craftsmanship and modern avant-garde aesthetics.",
      icon: "🎨"
    },
    {
      title: "Unmatched Quality",
      description: "We use only the finest fabrics sourced globally, ensuring durability and a premium feel that lasts a lifetime.",
      icon: "💎"
    }
  ];

  return (
    <section className="services-section section-padding" id="services">
      <div className="container">
        <div className="section-header text-center">
          <span className="category-tag">Excellence in Every Detail</span>
          <h2 className="section-title">Our Commitment to High Service</h2>
          <p className="section-subtitle">
            We don't just make clothes; we deliver a 100% service-driven experience focused on your satisfaction and style.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card glass animate-fade-in">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
