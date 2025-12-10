import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-logo">
          <div className="logo-icon">📄</div>
          <h1 className="header-title">Resume Analyzer</h1>
        </div>
        <div className="header-subtitle">
          AI-Powered Resume Analysis & Career Insights
        </div>
      </div>
    </header>
  );
};

export default Header;