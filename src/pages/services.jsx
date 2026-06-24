import React from 'react';
import './UI/pages.css';

const Services = () => {
  return (
    <div className="food-page-container animated-page">
      <h1 className="food-page-header" style={{ fontSize: '2.8rem' }}>Our Kitchen Services</h1>
      <p className="food-page-subtitle">From sizzling grills to extra-molten cheese blankets, here is how we serve up flavors.</p>
      
      <div className="food-card-grid">
        <div className="food-test-card">
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔥</div>
          <h3 className="card-title">Live Coal BBQ</h3>
          <p style={{ margin: 0, fontSize: '0.95rem', color: '#6e6562' }}>Freshly charred seekh kebabs cooked over authentic wood charcoal.</p>
        </div>
        <div className="food-test-card">
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🧀</div>
          <h3 className="card-title">Cheese Avalanche</h3>
          <p style={{ margin: 0, fontSize: '0.95rem', color: '#6e6562' }}>Any item on the menu can be smothered in our signature molten blend.</p>
        </div>
      </div>
    </div>
  );
};

export default Services;