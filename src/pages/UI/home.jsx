import React from 'react';
import '../UI/pages.css';

const Home = () => {
  return (
    <div className="food-page-container animated-page">
      <h1 className="food-page-header" style={{ fontSize: '3.5rem' }}>
        Late Night Cravings, <span style={{ color: '#d35400' }}>Replenished.</span>
      </h1>
      <p className="food-page-subtitle">
        Sizzling kebab platters, molten cheese blankets, and elite-tier side kicks delivered right when your brain demands it.
      </p>
      <button className="premium-cta-btn">Explore the Menu</button>
    </div>
  );
};

export default Home;