import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Intersection Observer for scroll animations
const ScrollObserver = ({ children }) => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-fade-in-up').forEach((el) => {
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ScrollObserver>
      <App />
    </ScrollObserver>
  </React.StrictMode>,
)
