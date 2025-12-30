import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// import './style.css';  // Temporarily disabled due to PostCSS config conflict

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
