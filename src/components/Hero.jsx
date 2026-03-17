import React from 'react';
import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';
import screen1 from '../assets/screenshots/screen1.png';
import screen2 from '../assets/screenshots/screen2.png';
import screen3 from '../assets/screenshots/screen3.png';
import screen4 from '../assets/screenshots/screen4.png';
import screen5 from '../assets/screenshots/screen5.png';

const Hero = () => {
  const screenshots = [screen1, screen2, screen3, screen4, screen5];

  return (
    <section className="hero">
      {/* Background elements for premium feel */}
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>
      <div className="noise-overlay"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge badge-accent mb-4 animate-fade-in-up">
            Lancement Officiel iOS
          </div>
          <h1 className="hero-title animate-fade-in-up delay-100">
            Ton binôme.<br />
            <span className="text-accent">Ton engagement.</span>
          </h1>
          <p className="hero-subtitle animate-fade-in-up delay-200">
            Fixe tes objectifs, engage une pénalité financière, et prouve tes séances à ton partenaire. C'est simple : <strong className="text-white">tu t'entraînes, ou tu paies.</strong>
          </p>
          <div className="hero-cta-group animate-fade-in-up delay-300">
            <a href="#telecharger" className="btn btn-primary btn-large">
              Passer un pacte <ArrowRight size={20} />
            </a>
            <a href="#comment-ca-marche" className="btn btn-secondary btn-large">
              Comment ça marche ?
            </a>
          </div>
          <div className="hero-social-proof animate-fade-in-up delay-300">
            <div className="users-avatars">
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar-more">+2k</div>
            </div>
            <p className="social-proof-text">Rejoins les sportifs qui ne lâchent rien.</p>
          </div>
        </div>

        <div className="hero-visual animate-fade-in-up delay-200">
          <div className="mockup-stacked-container">
            <div className="mockup-stack">
              {screenshots.map((src, index) => (
                <div key={index} className={`mockup-layer layer-${index}`}>
                  <img src={src} alt={`FitPact iOS App Screen ${index + 1}`} className="hero-app-mockup" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Decorative floating elements */}
          <div className="floating-badge fb-1">
            <span className="text-accent font-bold">+10€</span> Cagnotte
          </div>
          <div className="floating-badge fb-2">
            🔥 Streak: 14 jours
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 8rem;
          padding-bottom: 4rem;
          overflow: hidden;
        }

        .hero-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          filter: blur(120px);
          z-index: 0;
          opacity: 0.15;
          animation: float 10s ease-in-out infinite alternate;
        }

        .hero-glow-1 {
          background: var(--accent);
          top: -10%;
          left: -10%;
        }

        .hero-glow-2 {
          background: rgba(255, 255, 255, 0.5);
          bottom: -10%;
          right: -10%;
          animation-direction: alternate-reverse;
          animation-duration: 15s;
        }

        .noise-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opactiy='0.05'/%3E%3C/svg%3E");
          opacity: 0.03;
          z-index: 1;
          pointer-events: none;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (min-width: 992px) {
          .hero-container {
            grid-template-columns: 1.1fr 1.3fr;
            gap: 4rem;
          }
        }

        .hero-content {
          max-width: 650px;
        }

        .hero-title {
          line-height: 1;
          margin-bottom: 1.5rem;
          color: white;
          text-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 2.5rem;
          color: #A0A0A0;
          max-width: 540px;
        }

        .hero-cta-group {
          display: flex;
          flex-direction: row;
          gap: 1.5rem;
          margin-bottom: 3rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .hero-cta-group .btn {
          white-space: nowrap;
          width: fit-content;
        }

        @media (max-width: 576px) {
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch;
          }
          .hero-cta-group .btn {
            width: 100%;
          }
        }

        .hero-social-proof {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .users-avatars {
          display: flex;
        }

        .avatar, .avatar-more {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid var(--bg-dark);
          margin-left: -12px;
          background-size: cover;
          background-position: center;
        }

        .avatar:first-child { margin-left: 0; background-color: #333; background-image: url('https://i.pravatar.cc/100?img=11'); }
        .avatar:nth-child(2) { background-color: #444; background-image: url('https://i.pravatar.cc/100?img=12'); }
        .avatar:nth-child(3) { background-color: #555; background-image: url('https://i.pravatar.cc/100?img=33'); }

        .avatar-more {
          background: var(--bg-card);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: bold;
          color: var(--text-sec);
        }

        .social-proof-text {
          font-size: 0.9rem;
          margin: 0;
        }

        /* Mockup Stack */
        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .mockup-stacked-container {
          position: relative;
          width: 100%;
          max-width: 300px;
          height: 600px;
          perspective: 1500px;
        }

        .mockup-stack {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
        }

        .mockup-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          transition: all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
          transform-origin: center right;
        }

        .layer-0 { z-index: 5; transform: translateZ(0px) translateX(0%) scale(1) rotateY(-10deg) rotateX(4deg); }
        .layer-1 { z-index: 4; transform: translateZ(-80px) translateX(15%) scale(0.95) rotateY(-10deg) rotateX(4deg); opacity: 0.9; }
        .layer-2 { z-index: 3; transform: translateZ(-160px) translateX(30%) scale(0.9) rotateY(-10deg) rotateX(4deg); opacity: 0.7; }
        .layer-3 { z-index: 2; transform: translateZ(-240px) translateX(45%) scale(0.85) rotateY(-10deg) rotateX(4deg); opacity: 0.4; }
        .layer-4 { z-index: 1; transform: translateZ(-320px) translateX(60%) scale(0.8) rotateY(-10deg) rotateX(4deg); opacity: 0.2; }

        .mockup-stack:hover .layer-0 { transform: translateZ(50px) translateX(0px) scale(1) rotateY(-2deg) rotateX(0deg); }
        .mockup-stack:hover .layer-1 { transform: translateZ(-20px) translateX(25%) scale(0.95) rotateY(-2deg) rotateX(0deg); opacity: 1; }
        .mockup-stack:hover .layer-2 { transform: translateZ(-100px) translateX(55%) scale(0.9) rotateY(-2deg) rotateX(0deg); opacity: 0.9; }
        .mockup-stack:hover .layer-3 { transform: translateZ(-180px) translateX(85%) scale(0.85) rotateY(-2deg) rotateX(0deg); opacity: 0.7; }
        .mockup-stack:hover .layer-4 { transform: translateZ(-260px) translateX(115%) scale(0.8) rotateY(-2deg) rotateX(0deg); opacity: 0.5; }

        .hero-app-mockup {
          width: 100%;
          height: auto;
          border-radius: 44px;
          border: 4px solid #111;
          box-shadow: 0 40px 80px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.2), 0 0 0 1px rgba(255,255,255,0.1);
          background: #000;
        }

        /* Floating Badges */
        .floating-badge {
          position: absolute;
          background: rgba(26, 26, 26, 0.9);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 1rem 1.5rem;
          border-radius: 16px;
          font-family: var(--font-body);
          font-size: 1rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          animation: float 6s ease-in-out infinite;
          z-index: 10;
          pointer-events: none;
        }

        .fb-1 {
          top: 5%;
          right: -10%;
          animation-delay: 0s;
        }

        .fb-2 {
          bottom: 10%;
          left: -15%;
          animation-delay: 2s;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }

        @media (max-width: 992px) {
          .fb-1, .fb-2 { display: none; }
          .hero { text-align: center; }
          .hero-content { margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
          .hero-subtitle { margin-left: auto; margin-right: auto; }
          .hero-cta-group { justify-content: center; }
          .mockup-stacked-container { margin-top: 2rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
