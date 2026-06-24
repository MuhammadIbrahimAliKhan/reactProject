import React, { useState } from 'react';
import './pages/UI/home.css';  
import './pages/UI/pages.css'; 

const Signup = () => {
  return (
    <div className="premium-signup-card">
      <h2 className="signup-title">Join REPLENI$H</h2>
      <p className="signup-subtitle">Unlock late-night snack access.</p>
      
      <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="Username" className="signup-field" />
        <input type="email" placeholder="Email Address" className="signup-field" />
        <input type="password" placeholder="Password" className="signup-field" />
        <button type="submit" className="signup-submit">Create Account</button>
      </form>
    </div>
  );
};

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="app-container">
      
      {/* Premium Navbar with Pulsing Text Logo */}
      <nav className="premium-navbar">
        <div className="nav-brand" onClick={() => setCurrentView('home')}>
          REPLENI$H
        </div>
        
        <ul className="nav-links-list">
          <li className={`nav-item ${currentView === 'home' ? 'active' : ''}`} onClick={() => setCurrentView('home')}>Home</li>
          <li className={`nav-item ${currentView === 'services' ? 'active' : ''}`} onClick={() => setCurrentView('services')}>Services</li>
          <li className={`nav-item ${currentView === 'about' ? 'active' : ''}`} onClick={() => setCurrentView('about')}>About Us</li>
          <li className={`nav-item ${currentView === 'contact' ? 'active' : ''}`} onClick={() => setCurrentView('contact')}>Contact</li>
        </ul>

        <button className="nav-signup-btn" onClick={() => setCurrentView('signup')}>
          Sign Up
        </button>
      </nav>

      {/* Main Workspace Area */}
      <main className="workspace-content">
        
        {currentView === 'home' && (
          <div className="page-view">
            <h1 className="page-title">Late Night Munchies Layout</h1>
            <p className="page-subtitle">Animated logo active. Glowing yellow aura sign up card locked down.</p>
          </div>
        )}

        {currentView === 'services' && (
          <div className="page-view">
            <h1 className="page-title">Our Services</h1>
            <p className="page-subtitle">Sizzling charcoal grills and extra-molten structures coming tomorrow.</p>
          </div>
        )}

        {currentView === 'about' && (
          <div className="page-view">
            <h1 className="page-title">About Us</h1>
            <p className="page-subtitle">The culinary craft overview workspace.</p>
          </div>
        )}

        {currentView === 'contact' && (
          <div className="page-view">
            <h1 className="page-title">Contact</h1>
            <p className="page-subtitle">Drop your specifications here.</p>
          </div>
        )}

        {currentView === 'signup' && (
          <Signup />
        )}

      </main>
    </div>
  );
}

export default App;