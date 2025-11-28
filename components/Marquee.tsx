import React from 'react';
import { SKILLS } from '../constants';
import * as Icons from 'lucide-react';

// Helper to resolve icon component from string name
const getIcon = (iconName?: string) => {
  if (!iconName) return Icons.Code;
  // @ts-ignore
  const Icon = Icons[iconName];
  return Icon ? Icon : Icons.Code;
};

// Break skills into columns for variety
const COLUMNS = [
  SKILLS.slice(0, 4),
  SKILLS.slice(4, 8),
  SKILLS.slice(8, 12),
];

const Marquee: React.FC = () => {
  return (
    <div className="w-full py-24 bg-slate-50 dark:bg-black overflow-hidden border-y border-slate-200 dark:border-white/5 relative z-10">
       <div className="max-w-[1920px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Tech Stack
            </h2>
            <p className="text-slate-500 dark:text-gray-400">
              The tools I use to build the future.
            </p>
          </div>

          {/* Vertical Infinite Scroll Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[600px] overflow-hidden relative">
              {/* Fade Overlay Top/Bottom */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-50 dark:from-black to-transparent z-20 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 dark:from-black to-transparent z-20 pointer-events-none"></div>

              {COLUMNS.map((col, colIndex) => (
                <div key={colIndex} className="relative h-full overflow-hidden">
                  <div 
                    className={`flex flex-col gap-6 absolute w-full ${colIndex % 2 === 0 ? 'animate-marquee-up' : 'animate-marquee-down'}`}
                  >
                    {/* Duplicate 3 times for seamless loop */}
                    {[...col, ...col, ...col].map((skill, i) => {
                      const Icon = getIcon(skill.icon);
                      return (
                        <div 
                          key={`${skill.name}-${i}`}
                          className="flex items-center gap-4 p-6 bg-white dark:bg-[#0f0f0f] border border-slate-200 dark:border-white/5 rounded-2xl shadow-sm hover:border-primary/50 transition-colors"
                        >
                          <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-xl text-primary">
                            <Icon size={24} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-sans">{skill.name}</h3>
                            <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">{skill.category}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
       </div>
    </div>
  );
};

export default Marquee;