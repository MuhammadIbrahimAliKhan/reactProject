import React from 'react';
import '../UI/pages.css';

const Contact = () => {
  return (
    <div className="food-page-container animated-page">
      <h1 className="food-page-header" style={{ fontSize: '2.8rem' }}>Get in Touch</h1>
      <p className="food-page-subtitle">Have a massive catering request or just want to talk flavor?</p>
      
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="Your Name" className="signup-input" />
        <input type="email" placeholder="Email Address" className="signup-input" />
        <textarea placeholder="Your Message..." rows="4" className="signup-input" style={{ resize: 'none' }}></textarea>
        <button type="submit" className="signup-submit-btn">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;