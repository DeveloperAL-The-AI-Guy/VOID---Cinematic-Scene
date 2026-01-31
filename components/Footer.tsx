import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-void">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-sm">
        <div className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
           <div className="w-2 h-2 bg-white rounded-full" />
           <span className="font-mono font-bold">VOID</span>
        </div>
        
        <div className="flex gap-8 text-white/40 font-mono text-xs">
          <a href="#" className="hover:text-white transition-colors">TWITTER</a>
          <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
          <a href="#" className="hover:text-white transition-colors">LEGAL</a>
        </div>

        <div className="text-white/20 text-xs">
          © {new Date().getFullYear()} VOID SYSTEM
        </div>
      </div>
    </footer>
  );
};
