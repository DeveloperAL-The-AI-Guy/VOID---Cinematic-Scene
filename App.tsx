import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SystemOrbit } from './components/SystemOrbit';
import { ProofMetrics } from './components/ProofMetrics';
import { ProductPortal } from './components/ProductPortal';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-void text-paper font-sans selection:bg-signal-r/30 selection:text-white relative">
      {/* Global Noise Texture */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-noise mix-blend-overlay"></div>
      
      <Navbar />
      
      <main className="relative z-10 flex flex-col gap-0">
        <Hero />
        <SystemOrbit />
        <ProofMetrics />
        <ProductPortal />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
