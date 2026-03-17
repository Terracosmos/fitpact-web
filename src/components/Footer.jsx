import React from 'react';
import { Instagram, Smartphone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="logo-text">
              FIT<span className="text-accent">PACT</span>
            </h2>
            <p className="footer-tagline">
              Ton binôme. Ton engagement.<br/>
              L'app d'accountability ultime pour les sportifs.
            </p>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Légal</h4>
            <a href="https://fitpact.fr/cgu" className="footer-link">CGU</a>
            <a href="https://fitpact.fr/privacy" className="footer-link">Confidentialité</a>
            <a href="mailto:contact@fitpact.fr" className="footer-link">Contact</a>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-title">Réseaux</h4>
            <a href="https://instagram.com/fitpact.app" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <Instagram size={20} />
              <span>@fitpact.app</span>
            </a>
            {/* Using a generic icon for TikTok if lucide doesn't have it, or just text */}
            <a href="https://tiktok.com/@fitpact.app" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <Smartphone size={20} />
              <span>@fitpact.app</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} FitPact. Tous droits réservés.</p>
          <div className="badge badge-outline" style={{ fontSize: '0.7rem' }}>
            Disponible sur iOS
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--bg-dark);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 4rem 0 2rem;
          margin-top: 4rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr;
          }
        }

        .logo-text {
          font-family: var(--font-display);
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .footer-tagline {
          font-size: 1rem;
          color: var(--text-sec);
          line-height: 1.6;
          max-width: 300px;
        }

        .footer-title {
          color: var(--text-main);
          margin-bottom: 1.5rem;
          font-size: 1.25rem;
        }

        .footer-links-group {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .footer-link {
          color: var(--text-sec);
          font-size: 0.95rem;
        }

        .footer-link:hover {
          color: var(--accent);
        }

        .footer-social-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-sec);
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }

        .footer-social-link:hover {
          color: var(--accent);
          transform: translateX(4px);
        }

        .footer-bottom {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          justify-content: space-between;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-sec);
          font-size: 0.875rem;
        }

        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
