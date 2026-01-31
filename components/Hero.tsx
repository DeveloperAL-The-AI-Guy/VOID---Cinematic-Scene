import React, { useEffect, useRef } from 'react';
import { Reveal } from './ui/Reveal';
import { MagneticButton } from './ui/MagneticButton';
import { ArrowDownRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (orbRef.current) {
        const scrolled = window.scrollY;
        // Parallax effect: moves slower than scroll
        orbRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
         {/* The Orb */}
        <div 
          ref={orbRef}
          className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-gradient-to-b from-white/5 to-transparent blur-3xl opacity-40 border border-white/5"
        />
        {/* Arc lines */}
        <svg className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[120%] h-[120%] opacity-20 animate-spin-slow" viewBox="0 0 1000 1000">
          <circle cx="500" cy="500" r="400" fill="none" stroke="white" strokeWidth="1" strokeDasharray="10 20" />
          <circle cx="500" cy="500" r="300" fill="none" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <Reveal>
            <div className="flex items-center justify-center gap-2 mb-6 opacity-60">
                <span className="w-1.5 h-1.5 bg-signal-g rounded-full animate-pulse" />
                <span className="font-mono text-xs tracking-[0.2em] uppercase">System Operational</span>
            </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tighter leading-[0.9] text-white mix-blend-difference mb-8">
            Precision <br /> 
            <span className="text-white/40 italic font-light">meets</span> Purpose
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="max-w-md mx-auto text-lg text-white/60 mb-10 leading-relaxed font-light">
            Engineered for the next generation of digital experiences. 
            Calm, controlled, and cinematically perfect.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <MagneticButton>
              Request Access
            </MagneticButton>
            <a href="#system" className="group flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
              Explore System
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>
        </Reveal>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent z-10" />
    </section>
  );
};
