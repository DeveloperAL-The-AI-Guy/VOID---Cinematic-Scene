import React from 'react';
import { MagneticButton } from './ui/MagneticButton';
import { Reveal } from './ui/Reveal';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-40 relative flex items-center justify-center">
      <div className="container mx-auto px-6 text-center">
        <Reveal>
          <h2 className="text-5xl md:text-7xl font-semibold text-white mb-12 tracking-tight">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">initialize?</span>
          </h2>
        </Reveal>
        
        <Reveal delay={0.2}>
          <div className="flex flex-col items-center gap-6">
            <MagneticButton className="px-10 py-5 text-lg">
              Start Project
            </MagneticButton>
            <p className="font-mono text-xs text-white/30 uppercase tracking-widest mt-8">
              Response time: &lt; 24 hours
            </p>
          </div>
        </Reveal>
      </div>

      {/* Footer-like bottom fade */}
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};
