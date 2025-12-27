import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const mountApp = () => {
  const rootElement = document.getElementById('root');
  
  if (!rootElement) {
    console.warn("Mencoba mount tetapi elemen #root belum ditemukan...");
    return false;
  }

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  return true;
};

// Coba langsung jika elemen sudah ada, jika tidak tunggu DOM siap
if (!mountApp()) {
  window.addEventListener('DOMContentLoaded', () => {
    if (!mountApp()) {
      console.error("Gagal menemukan elemen #root setelah DOMContentLoaded.");
    }
  });
}