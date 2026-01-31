import React from 'react';
import { Reveal } from './ui/Reveal';
import { SystemNode } from '../types';

const NODES: SystemNode[] = [
  { id: '01', title: 'Ingest', description: 'Raw data assimilation', x: 10, y: 60 },
  { id: '02', title: 'Process', description: 'Neural optimization', x: 50, y: 30 },
  { id: '03', title: 'Deploy', description: 'Global propagation', x: 90, y: 60 },
];

export const SystemOrbit: React.FC = () => {
  return (
    <section id="system" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <Reveal>
          <div className="flex items-center gap-4 mb-20">
             <span className="font-mono text-xs border border-white/20 px-2 py-1 rounded text-white/50">SYSTEM_ARCH_v2.0</span>
             <div className="h-[1px] bg-white/10 flex-grow" />
          </div>
        </Reveal>

        {/* Orbit Visualization */}
        <div className="relative w-full h-[400px] md:h-[500px] select-none">
          {/* The Arc Line */}
          <svg className="absolute inset-0 w-full h-full overflow-visible">
             <path 
                d="M 0 300 Q 50% 50 100% 300" 
                fill="none" 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
             />
             {/* Animated dash moving along path */}
             <path 
                d="M 0 300 Q 50% 50 100% 300" 
                fill="none" 
                stroke="rgba(255,255,255,0.4)" 
                strokeWidth="2"
                strokeDasharray="20 1000"
                strokeDashoffset="0"
                vectorEffect="non-scaling-stroke"
                className="animate-[dash_10s_linear_infinite]"
             >
                <style>{`
                  @keyframes dash {
                    to {
                      stroke-dashoffset: -1000;
                    }
                  }
                `}</style>
             </path>
          </svg>

          {/* Nodes */}
          {NODES.map((node, i) => (
             <div 
               key={node.id}
               className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
               style={{ 
                  left: `${node.x}%`, 
                  top: window.innerWidth < 768 ? `${i * 30 + 10}%` : `${node.y}%` // Stack vertically on mobile approximately
               }}
             >
                <Reveal delay={i * 0.2}>
                  {/* Node Dot */}
                  <div className="relative flex flex-col items-center">
                    <div className="w-4 h-4 bg-void border border-white rounded-full relative z-10 group-hover:scale-125 transition-transform duration-300">
                      <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-0 group-hover:opacity-100" />
                    </div>
                    
                    {/* Node Content */}
                    <div className="mt-6 text-center w-48">
                      <div className="font-mono text-xs text-signal-b mb-2 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        NODE_{node.id}
                      </div>
                      <h3 className="text-2xl font-medium text-white mb-1">{node.title}</h3>
                      <p className="text-sm text-white/40 font-mono">{node.description}</p>
                    </div>
                  </div>
                </Reveal>
             </div>
          ))}
        </div>

      </div>
    </section>
  );
};
