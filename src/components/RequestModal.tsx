import React from 'react';
import './RequestModal.css';
import type { Design } from '../types';

interface RequestModalProps {
  design: Design;
  onClose: () => void;
}

const RequestModal: React.FC<RequestModalProps> = ({ design, onClose }) => {
  if (!design) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass animate-fade-in" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <div className="modal-header">
          <span className="category-tag">{design.category}</span>
          <h2>Request Design: {design.title}</h2>
          <p>Provide your details below to begin your custom creation.</p>
        </div>

        <form className="request-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" required />
          </div>
          
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="john@example.com" required />
          </div>

          <div className="form-group">
            <label>Measurements / Specific Notes</label>
            <textarea placeholder="Tell us about your size preferences or any modifications you'd like..." rows={4}></textarea>
          </div>

          <button type="submit" className="submit-btn" onClick={(e) => {
            e.preventDefault();
            alert("Thank you! Sammiz will contact you shortly.");
            onClose();
          }}>
            Send Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestModal;
