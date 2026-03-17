import React from 'react';
import { Target, Activity, Camera, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      num: '01',
      icon: <Target size={32} color="var(--accent)" />,
      title: 'Crée ton pacte',
      desc: 'Choisis ton rythme (2 à 6 séances/semaine), ta pénalité (5€ à 50€ par séance ratée), et invite ton binôme par email ou lien.'
    },
    {
      num: '02',
      icon: <Activity size={32} color="var(--accent)" />,
      title: 'Entraîne-toi',
      desc: 'Va à la salle, au parc, chez toi. Ton binôme compte sur toi. L\'excuse de "la flemme" n\'est plus une option valide.'
    },
    {
      num: '03',
      icon: <Camera size={32} color="var(--accent)" />,
      title: 'Valide par selfie',
      desc: 'Prends un selfie post-séance. Ton binôme reçoit une notification et valide en un tap. Pas de triche possible.'
    },
    {
      num: '04',
      icon: <TrendingUp size={32} color="var(--accent)" />,
      title: 'Tiens tes objectifs',
      desc: 'Maintiens ton streak, monte de niveau et évite les pénalités. Les pénalités sont calculées automatiquement chaque dimanche.'
    }
  ];

  return (
    <section id="comment-ca-marche" className="hiw-section section-padding">
      <div className="container">
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="badge badge-outline" style={{ marginBottom: '1.5rem' }}>Méthode</div>
          <h2>La fin des excuses.</h2>
          <p className="mx-auto" style={{ margin: '0 auto', maxWidth: '600px' }}>
            FitPact transforme les séances de sport en engagement réel grâce à la pression sociale et aux enjeux financiers.
          </p>
        </div>

        <div className="steps-grid mx-auto" style={{ marginTop: '4rem' }}>
          {steps.map((step, index) => (
            <div key={index} className={`step-card card animate-fade-in-up delay-${(index + 1) * 100}`}>
              <div className="step-num">{step.num}</div>
              <div className="step-icon">
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hiw-section {
          position: relative;
          background: linear-gradient(180deg, var(--bg-dark) 0%, rgba(204, 255, 0, 0.02) 100%);
        }

        .steps-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .steps-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .step-card {
          background: rgba(26, 26, 26, 0.5);
          backdrop-filter: blur(10px);
          padding: 2.5rem 1.5rem 2rem;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .step-card:hover .step-num {
          color: var(--accent);
          transform: translateY(-5px);
        }

        .step-num {
          position: absolute;
          top: 1rem;
          right: 1.5rem;
          font-family: var(--font-display);
          font-size: 4rem;
          line-height: 1;
          color: rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
          pointer-events: none;
        }

        .step-icon {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .step-card:hover .step-icon {
          background: rgba(204, 255, 0, 0.1);
        }

        .step-title {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          position: relative;
          z-index: 1;
        }

        .step-desc {
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 0;
          color: #A0A0A0;
          position: relative;
          z-index: 1;
          flex-grow: 1;
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;
