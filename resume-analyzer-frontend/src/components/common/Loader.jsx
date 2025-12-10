import React from 'react';
import './Loader.css';

const Loader = ({ message = 'Loading...', size = 'medium' }) => {
  return (
    <div className="loader-container">
      <div className={`loader loader-${size}`}></div>
      {message && <p className="loader-message">{message}</p>}
    </div>
  );
};

export default Loader;