import React, { useState, useEffect, useRef } from 'react';
import { Reveal } from './ui/Reveal';
import { Metric } from '../types';

const METRICS: Metric[] = [
  { id: 'm1', value: 99.9, suffix: '%', label: 'Uptime' },
  { id: 'm2', value: 142, suffix: 'ms', label: 'Latency' },
  { id: 'm3', value: 4.2, suffix: 'k', label: 'Users' },
];

const Counter: React.FC<{ end: number; duration?: number; decimals?: number }> = ({ end, duration = 2000, decimals = 0 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Ease out quart
      const ease = 1 - Math.pow(1 - progress, 4);
      
      setCount(ease * end);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count.toFixed(decimals)}</span>;
};

export const ProofMetrics: React.FC = () => {
  return (
    <section id="proof" className="py-32 bg-void-light relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {METRICS.map((metric, i) => (
            <Reveal key={metric.id} delay={i * 0.15}>
              <div className="flex flex-col items-center justify-center">
                {/* The Orb Container */}
                <div className="group relative w-48 h-48 rounded-full border border-white/10 flex flex-col items-center justify-center transition-all duration-500 hover:border-white/30 hover:bg-white/5 cursor-default">
                  
                  {/* Verified Dot */}
                  <div className="absolute top-4 right-8 w-2 h-2 bg-signal-g rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />

                  {/* Number */}
                  <div className="text-4xl md:text-5xl font-semibold text-white tracking-tighter tabular-nums">
                    <Counter 
                      end={metric.value} 
                      decimals={Number.isInteger(metric.value) ? 0 : 1} 
                    />
                    <span className="text-white/40 ml-1 text-2xl">{metric.suffix}</span>
                  </div>
                  
                  {/* Label */}
                  <div className="absolute -bottom-8 font-mono text-xs uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-colors">
                    {metric.label}
                  </div>

                  {/* Spinning ring on hover */}
                  <div className="absolute inset-0 rounded-full border-t border-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-spin-slow pointer-events-none" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
