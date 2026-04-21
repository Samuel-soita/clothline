import React from 'react';
import './Loader.css';

const Loader: React.FC = () => {
  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="loader-logo">
          <span className="loader-text">SAMMIZ</span>
          <div className="loader-line"></div>
        </div>
        <p className="loader-subtext">Crafting Excellence...</p>
      </div>
    </div>
  );
};

export default Loader;
