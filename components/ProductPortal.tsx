import React from 'react';
import { Reveal } from './ui/Reveal';
import { Check } from 'lucide-react';

export const ProductPortal: React.FC = () => {
  return (
    <section id="product" className="py-32 md:py-48 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Visual Portal */}
          <div className="relative group w-full max-w-[500px] aspect-square">
            <Reveal>
              {/* Main Mask */}
              <div className="w-full h-full rounded-full overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-700 ease-out z-10 bg-void-light">
                {/* Placeholder Image/Video */}
                <img 
                  src="https://picsum.photos/800/800?grayscale" 
                  alt="Interface Detail" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-110"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-void/50 to-transparent pointer-events-none" />
              </div>

              {/* Decorative Blur behind */}
              <div className="absolute -inset-4 bg-gradient-to-r from-signal-b/20 to-signal-r/20 rounded-full blur-3xl -z-10 opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
            </Reveal>
          </div>

          {/* Text Content */}
          <div className="flex-1 max-w-lg">
            <Reveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-medium text-white mb-8 leading-tight">
                Complete control <br/>
                <span className="text-white/40">of the narrative.</span>
              </h2>
            </Reveal>

            <div className="space-y-6">
              {[
                "Instant global propagation",
                "Neural network optimization",
                "Zero-latency rendering"
              ].map((item, i) => (
                <Reveal key={i} delay={0.3 + (i * 0.1)}>
                  <div className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-signal-g/50 transition-colors">
                      <Check className="w-3 h-3 text-white/60 group-hover:text-signal-g" />
                    </div>
                    <span className="text-white/80 font-light text-lg">{item}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            
            <Reveal delay={0.6}>
              <div className="mt-12 p-6 border border-white/5 rounded-2xl bg-white/5 backdrop-blur-sm">
                <p className="font-mono text-xs text-white/50 mb-2">LAST_UPDATE</p>
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-signal-r rounded-full animate-pulse" />
                   <span className="text-sm text-white">Critical patch v4.0.1 deployed successfully.</span>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};
