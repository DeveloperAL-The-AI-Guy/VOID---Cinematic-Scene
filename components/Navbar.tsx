import React, { useEffect, useState } from 'react';
import { MagneticButton } from './ui/MagneticButton';
import { NavLink } from '../types';

const LINKS: NavLink[] = [
  { label: 'System', href: '#system' },
  { label: 'Metrics', href: '#proof' },
  { label: 'Demo', href: '#product' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 px-4 pointer-events-none">
      <div 
        className={`
          pointer-events-auto flex items-center justify-between gap-8 md:gap-12 px-6
          transition-all duration-500 ease-in-out border
          ${isScrolled 
            ? 'bg-void/80 backdrop-blur-md py-3 rounded-full border-white/10 shadow-2xl shadow-black/50' 
            : 'bg-transparent py-5 rounded-full border-transparent'
          }
        `}
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-white relative overflow-hidden">
             <div className="absolute inset-0 bg-black/20 animate-spin-slow origin-center" />
          </div>
          <span className="font-mono font-bold tracking-tight text-white">VOID</span>
        </div>

        {/* Links - Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {LINKS.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              className="text-sm text-white/60 hover:text-white transition-colors duration-200 font-sans"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <MagneticButton className="text-xs px-4 py-2">
          Initialize
        </MagneticButton>
      </div>
    </nav>
  );
};
