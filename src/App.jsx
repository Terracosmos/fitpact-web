import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import PartnerBanner from './components/PartnerBanner';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import appStoreBadge from './assets/app-store-badge-fr.svg';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <PartnerBanner />
        <Pricing />
        
        {/* Bottom CTA to reinforce conversion */}
        <section id="telecharger" className="bottom-cta section-padding relative overflow-hidden" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="absolute inset-0 z-0 opacity-10" style={{background: 'radial-gradient(circle at center, var(--accent) 0%, transparent 70%)'}}></div>
          <div className="container relative z-10 mx-auto" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '800px' }}>
            <h2 className="text-4xl md:text-5xl mb-4 text-white w-full text-center">Prêt à t'engager ?</h2>
            <p className="mb-8 text-sec text-center mx-auto" style={{ lineHeight: '1.6', maxWidth: '600px', marginBottom: '3rem' }}>Rejoins la communauté FitPact et transforme tes résolutions en habitudes durables.</p>
            <a href="#telecharger" className="app-store-btn mx-auto">
              <img src={appStoreBadge} alt="Télécharger dans l'App Store" />
            </a>
            <p className="mt-4 text-sm text-sec text-center mx-auto" style={{ marginTop: '1.5rem' }}>Essai gratuit de 3 jours • Annulable à tout moment</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
