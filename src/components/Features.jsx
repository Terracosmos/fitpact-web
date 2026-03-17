import React from 'react';
import { Camera, Zap, Award, Coins, Shield, Flame, Trophy } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Camera size={24} />,
      iconColor: 'var(--accent)',
      ringClass: '',
      title: 'Validation par Selfie',
      desc: 'La preuve irréfutable. Prends un selfie en temps réel à la fin de ta séance. Ton binôme reçoit une notification pour valider. Pas d\'anciennes photos, pas de triche possible.',
      extra: (
        <div className="feature-badge-row">
          <Shield size={14} color="var(--color-success)" />
          <span>Vérifié en temps réel</span>
        </div>
      )
    },
    {
      icon: <Coins size={24} />,
      iconColor: 'var(--color-danger)',
      ringClass: 'icon-danger',
      title: 'Système de Pénalités',
      desc: 'Définis une pénalité de 5€ à 50€. Si tu rates une séance, tu paies la semaine suivante. La douleur financière comme ultime moteur de motivation.',
      extra: (
        <div className="feature-stat-row">
          <div className="feature-stat"><span className="stat-value danger">5€</span><span className="stat-label">Min</span></div>
          <div className="stat-sep"></div>
          <div className="feature-stat"><span className="stat-value danger">50€</span><span className="stat-label">Max</span></div>
          <div className="stat-sep"></div>
          <div className="feature-stat"><span className="stat-value success">0€</span><span className="stat-label">Objectif</span></div>
        </div>
      )
    },
    {
      icon: <Award size={24} />,
      iconColor: 'var(--color-success)',
      ringClass: 'icon-success',
      title: 'Streaks & Niveaux',
      desc: 'Maintiens ton streak vivant. Passe de Débutant à Légende en enchaînant 90 jours sans rater un seul pacte.',
      extra: (
        <div className="streak-levels">
          <div className="level-item"><Flame size={14} color="#666" /><span>Débutant</span></div>
          <div className="level-line"></div>
          <div className="level-item active"><Flame size={14} color="var(--accent)" /><span>Expert</span></div>
          <div className="level-line"></div>
          <div className="level-item legend"><Trophy size={14} color="#FFD700" /><span>Légende</span></div>
        </div>
      )
    },
    {
      icon: <Zap size={24} />,
      iconColor: 'var(--accent)',
      ringClass: '',
      title: 'Feed de Workouts',
      desc: 'Manque d\'inspiration ? Accède aux workouts partagés par la communauté. Filtre par difficulté et matériel. Ajoute-les à ton pacte en un clic.',
      badge: 'Premium',
      extra: (
        <div className="workout-tags">
          <span className="workout-tag">💪 Full Body</span>
          <span className="workout-tag">🏋️ Musculation</span>
          <span className="workout-tag">🏃 Cardio</span>
          <span className="workout-tag">🧘 Yoga</span>
          <span className="workout-tag tag-accent">+ 200 workouts</span>
        </div>
      )
    }
  ];

  return (
    <section id="fonctionnalites" className="features-section section-padding">
      <div className="container">
        <div className="features-header text-center animate-fade-in-up">
          <div className="badge badge-accent" style={{ marginBottom: '1.5rem' }}>Fonctionnalités Clés</div>
          <h2>Tout pour ne jamais abandonner.</h2>
          <p className="mx-auto" style={{ margin: '0 auto', maxWidth: '650px' }}>
            Des outils pensés pour te pousser dans tes retranchements, avec une interface premium qui te donne envie de te dépasser.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className={`feature-card card animate-fade-in-up delay-${(i + 1) * 100}`}>
              <div className={`feature-icon-ring ${f.ringClass}`}>
                {React.cloneElement(f.icon, { color: f.iconColor })}
              </div>
              <h3>
                {f.title}
                {f.badge && <span className="badge badge-accent ml-2 text-xs">{f.badge}</span>}
              </h3>
              <p>{f.desc}</p>
              <div className="feature-extra">
                {f.extra}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .features-section {
          background-color: var(--bg-dark);
          position: relative;
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-top: 4rem;
        }

        @media (min-width: 768px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .feature-card {
          display: flex;
          flex-direction: column;
          padding: 2.5rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }

        .feature-card h3 {
          font-size: 1.6rem;
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .feature-card p {
          font-size: 0.95rem;
          color: var(--text-sec);
          line-height: 1.7;
          margin-bottom: 0;
        }

        .feature-extra {
          margin-top: auto;
          padding-top: 2rem;
        }

        /* Icon Ring */
        .feature-icon-ring {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(204,255,0,0.08);
          border: 1px solid rgba(204,255,0,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
        }

        .feature-icon-ring.icon-danger {
          background: rgba(255,68,68,0.08);
          border-color: rgba(255,68,68,0.15);
        }

        .feature-icon-ring.icon-success {
          background: rgba(0,255,136,0.08);
          border-color: rgba(0,255,136,0.15);
        }

        .feature-card:hover .feature-icon-ring {
          transform: scale(1.1);
        }

        /* Selfie Badge */
        .feature-badge-row {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(0,255,136,0.06);
          border: 1px solid rgba(0,255,136,0.15);
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--color-success);
        }

        /* Penalty Stats */
        .feature-stat-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .feature-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.2rem;
        }

        .stat-value {
          font-family: var(--font-display);
          font-size: 1.8rem;
          line-height: 1;
        }

        .stat-value.danger { color: var(--color-danger); }
        .stat-value.success { color: var(--color-success); }

        .stat-label {
          font-size: 0.7rem;
          color: var(--text-sec);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .stat-sep {
          width: 1px;
          height: 28px;
          background: rgba(255,255,255,0.1);
        }

        /* Streak Levels */
        .streak-levels {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .level-item {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.8rem;
          color: var(--text-sec);
          font-weight: 500;
        }

        .level-item.active span { color: var(--accent); }
        .level-item.legend span { color: #FFD700; }

        .level-line {
          width: 16px;
          height: 1px;
          background: rgba(255,255,255,0.15);
        }

        /* Workout Tags */
        .workout-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .workout-tag {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.65);
          transition: all 0.3s ease;
        }

        .workout-tag:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .workout-tag.tag-accent {
          background: rgba(204,255,0,0.08);
          border-color: rgba(204,255,0,0.18);
          color: var(--accent);
          font-weight: 600;
        }
      `}</style>
    </section>
  );
};

export default Features;
