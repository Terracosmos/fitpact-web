import React, { useState } from 'react';
import { Check, HeartHandshake } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Solo',
      desc: 'Parfait pour s\'engager avec un ami qui utilise la version gratuite.',
      priceMonthly: '4,99€',
      priceAnnual: '39,99€',
      priceParams: isAnnual ? '/an' : '/mois',
      savings: isAnnual ? 'Économie de 33%' : null,
      features: [
        'Pactes illimités',
        'Statistiques avancées',
        'Cagnotte des pénalités',
        'Support prioritaire'
      ],
      popular: false
    },
    {
      name: 'Duo',
      desc: 'L\'expérience ultime. Toi et ton binôme avez accès à tout le contenu Premium.',
      priceMonthly: '7,99€',
      priceAnnual: '59,99€',
      priceParams: isAnnual ? '/an' : '/mois',
      savings: isAnnual ? 'Économie de 37%' : null,
      features: [
        'Toutes les features Solo',
        'Accès Premium pour ton binôme',
        'Feed de workouts complet',
        'Offres partenaires (MyProtein, etc.)',
        'Badges exclusifs'
      ],
      popular: true
    }
  ];

  return (
    <section id="tarifs" className="pricing-section section-padding">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="badge badge-accent" style={{ marginBottom: '1.5rem', fontSize: '1rem', padding: '0.4rem 1.2rem' }}>Abonnements Premium</div>
          <h2>Passe au niveau supérieur</h2>
          <p className="mx-auto mb-8" style={{ margin: '0 auto', maxWidth: '600px' }}>
            L'application est gratuite pour créer un compte et passer un pacte. Pour les sportifs engagés, débloquez tout le potentiel de FitPact.
          </p>

          <div className="billing-toggle flex items-center justify-center gap-4 mx-auto" style={{ marginTop: '3.5rem', marginBottom: '3rem' }}>
            <span className={!isAnnual ? 'text-white font-bold' : 'text-sec font-bold'} style={{fontFamily: 'Inter'}}>Mensuel</span>
            <button 
              className={`toggle-switch ${isAnnual ? 'active' : ''}`}
              onClick={() => setIsAnnual(!isAnnual)}
              aria-label="Toggle billing"
            >
              <div className="toggle-thumb"></div>
            </button>
            <span className={isAnnual ? 'text-white font-bold' : 'text-sec font-bold'} style={{fontFamily: 'Inter'}}>
              Annuel <span className="badge badge-accent text-xs ml-1" style={{padding: '0.1rem 0.4rem'}}>Jusqu'à -37%</span>
            </span>
          </div>
        </div>

        <div className="pricing-grid" style={{ paddingTop: '1.5rem', marginTop: '1.5rem' }}>
          {plans.map((plan, idx) => (
            <div key={idx} className={`pricing-card card animate-fade-in-up delay-${(idx + 1) * 100} ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Le plus choisi</div>}
              
              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.desc}</p>
              </div>

              <div className="plan-price-container">
                <div className="plan-price">
                  {isAnnual ? plan.priceAnnual : plan.priceMonthly}
                  <span className="price-period">{plan.priceParams}</span>
                </div>
                <div className="plan-savings" style={{ height: '24px' }}>
                  {plan.savings && <span className="text-accent text-sm" style={{fontFamily: 'Inter', fontWeight: 600}}>{plan.savings}</span>}
                </div>
              </div>

              <div className="plan-features" style={{ marginTop: '1rem', flex: 1 }}>
                <p className="features-title">Ce qui est inclus :</p>
                <ul className="features-list">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx}>
                      <span className="icon-wrap"><Check size={16} /></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#telecharger" style={{ marginTop: '2.5rem' }} className={`btn w-full text-center justify-center ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}>
                Essai gratuit de 3 jours
              </a>
            </div>
          ))}
        </div>

        <div className="charity-banner animate-fade-in-up delay-300">
          <div className="charity-content" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 10 }}>
            <div style={{ flex: '1 1 400px' }}>
              <div className="badge" style={{ backgroundColor: 'rgba(204,255,0,0.15)', color: 'var(--accent)', border: '1px solid rgba(204,255,0,0.3)', marginBottom: '1.5rem' }}>Engagement Social</div>
              <h3 className="text-5xl mt-0 mb-4" style={{ color: '#FFF' }}>IMPACT POSITIF</h3>
              <p className="mb-0 text-white" style={{fontFamily: 'Inter', fontSize: '1.1rem', lineHeight: '1.6', opacity: 0.9}}>
                L'argent de tes pénalités n'est pas perdu dans le vide. Transforme tes échecs en bonne action en reversant le bout de ta cagnotte à l'association caritative de ton choix.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: '260px', width: '30%' }}>
               <div className="charity-pill">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="20" height="20" style={{ flexShrink: 0 }}>
                    <rect x="38" y="10" width="24" height="80" fill="#E2001A" rx="4"/>
                    <rect x="10" y="38" width="80" height="24" fill="#E2001A" rx="4"/>
                 </svg>
                 <span>Croix-Rouge Française</span>
               </div>
               <div className="charity-pill">
                 <img src="/wwf.svg" alt="WWF" style={{width: '24px', height: '24px', filter: 'invert(1) contrast(1.2)', flexShrink: 0}} />
                 <span>WWF France</span>
               </div>
               <div className="charity-pill">
                 <HeartHandshake size={20} color="#ff4d4d" style={{ flexShrink: 0 }} />
                 <span>Restos du Cœur</span>
               </div>
            </div>
          </div>
          <div className="charity-glow"></div>
        </div>

      </div>

      <style>{`
        .pricing-section {
          background-color: #080808;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .billing-toggle {
          background: rgba(255, 255, 255, 0.05);
          padding: 0.5rem 1.5rem;
          border-radius: 9999px;
          display: inline-flex;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .toggle-switch {
          width: 56px;
          height: 32px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 100px;
          position: relative;
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
        }

        .toggle-switch.active {
          background: var(--accent);
        }

        .toggle-thumb {
          width: 24px;
          height: 24px;
          background: white;
          border-radius: 50%;
          position: absolute;
          top: 4px;
          left: 4px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .toggle-switch.active .toggle-thumb {
          left: 28px;
          background: #000;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          max-width: 900px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .pricing-grid {
            grid-template-columns: 1fr 1fr;
            align-items: stretch;
          }
        }

        .pricing-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .pricing-card.popular {
          border-color: var(--accent);
          box-shadow: 0 0 30px rgba(204, 255, 0, 0.1);
          transform: scale(1.02);
          z-index: 10;
          overflow: visible;
        }

        @media (max-width: 767px) {
          .pricing-card.popular {
            transform: none;
          }
        }

        .popular-badge {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
          background: var(--accent);
          color: #000;
          padding: 0.25rem 1rem;
          border-radius: 9999px;
          font-family: var(--font-display);
          font-size: 1rem;
          letter-spacing: 0.05em;
          box-shadow: 0 4px 10px rgba(204, 255, 0, 0.3);
        }

        .plan-name {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .plan-desc {
          font-size: 0.95rem;
          color: var(--text-sec);
          min-height: 48px;
          margin-bottom: 2rem;
        }

        .plan-price-container {
          margin-bottom: 2rem;
        }

        .plan-price {
          font-family: var(--font-display);
          font-size: 4rem;
          line-height: 1;
          color: white;
          display: flex;
          align-items: baseline;
          gap: 0.25rem;
        }

        .price-period {
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--text-sec);
          font-weight: normal;
          text-transform: lowercase;
        }

        .w-full { width: 100%; }

        .features-title {
          font-family: var(--font-body);
          font-weight: 600;
          margin-bottom: 1rem;
          color: white;
        }

        .features-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .features-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.95rem;
          font-family: var(--font-body);
        }

        .icon-wrap {
          color: var(--accent);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .charity-banner {
          background: #0A0A0A;
          border: 2px solid var(--accent);
          border-radius: 24px;
          padding: 3.5rem;
          margin-top: 6rem;
          margin-bottom: 2rem;
          text-align: left;
          position: relative;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0,0,0,0.6), inset 0 0 40px rgba(204,255,0,0.05);
        }

        .charity-glow {
          position: absolute;
          top: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(204,255,0,0.15) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }

        .charity-pill {
          background-color: #1A1A1A;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px;
          padding: 1rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #FFF;
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 0.95rem;
          width: 100%;
          transition: background-color 0.3s ease;
        }

        .charity-pill:hover {
          background-color: #222;
          border-color: rgba(255,255,255,0.1);
        }
      `}</style>
    </section>
  );
};

export default Pricing;
