import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="/" className="logo">
          FIT<span className="text-accent">PACT</span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <a href="#comment-ca-marche" className="nav-link">Comment ça marche</a>
          <a href="#fonctionnalites" className="nav-link">Fonctionnalités</a>
          <a href="#tarifs" className="nav-link">Tarifs</a>
          <a href="#telecharger" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '1rem' }}>
            Télécharger
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} color="#FFF" /> : <Menu size={24} color="#FFF" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#comment-ca-marche" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Comment ça marche</a>
        <a href="#fonctionnalites" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Fonctionnalités</a>
        <a href="#tarifs" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Tarifs</a>
        <a href="#telecharger" className="btn btn-primary mobile-download-btn" onClick={() => setMobileMenuOpen(false)}>
          Télécharger l'app
        </a>
      </div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          padding: 1.5rem 0;
        }
        
        .header.scrolled {
          background: rgba(13, 13, 13, 0.85);
          backdrop-filter: blur(12px);
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: bold;
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
        }

        .desktop-nav {
          display: none;
          align-items: center;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .desktop-nav { display: flex; }
          .mobile-toggle { display: none; }
        }

        .nav-link {
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-main);
          position: relative;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: var(--accent);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .mobile-toggle {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
        }

        .mobile-nav {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--bg-card);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          transform: translateY(-100%);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: -1;
        }

        .mobile-nav.open {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
        }

        .mobile-nav-link {
          font-family: var(--font-display);
          font-size: 1.5rem;
          text-transform: uppercase;
          text-align: center;
        }

        .mobile-download-btn {
          margin-top: 1rem;
          padding: 0.75rem 1.5rem;
          font-size: 1rem;
          width: 100%;
          max-width: 280px;
          align-self: center;
        }
      `}</style>
    </header>
  );
};

export default Header;
