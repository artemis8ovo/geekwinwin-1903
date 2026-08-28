import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Make sure hash navigations start from '#/'
if (typeof window !== 'undefined' && !window.location.hash) {
  window.location.hash = '#/';
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
