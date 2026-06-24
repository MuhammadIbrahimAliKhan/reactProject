import React from 'react';
import '../UI/pages.css'; // Backs up one folder extra to hit UI folder

const Signup = () => {
  return (
    <div className="food-page-container animated-page">
      <div className="signup-card">
        <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#1e1715', marginBottom: '5px' }}>Join REPLENI$H</h2>
        <p style={{ color: '#6e6562', marginBottom: '25px', fontSize: '0.95rem' }}>Unlock late-night snack access.</p>
        
        <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Username" className="signup-input" />
          <input type="email" placeholder="Email Address" className="signup-input" />
          <input type="password" placeholder="Password" className="signup-input" />
          <button type="submit" className="signup-submit-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;