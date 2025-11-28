import React from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../constants';
import { PageType } from '../types';

interface NavbarProps {
  activePage: PageType;
  setPage: (page: PageType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setPage }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="pointer-events-auto hidden md:block"
    >
      <nav className="flex items-center gap-1 bg-white/80 dark:bg-black/60 backdrop-blur-xl px-2 pl-3 md:pl-6 rounded-full border border-white/20 dark:border-white/10 shadow-lg ring-1 ring-black/5 dark:ring-white/5 h-[60px]">
        <ul className="flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => setPage(link.id)}
                className={`relative px-5 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                  activePage === link.id 
                    ? 'text-white' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {activePage === link.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full shadow-md"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            </li>
          ))}
        </ul>
        
        {/* Decorative divider */}
        <div className="mx-2 w-[1px] h-6 bg-slate-200 dark:bg-white/10"></div>
        
        {/* Status indicator */}
        <div className="flex items-center gap-2 pr-4 pl-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Available</span>
        </div>
      </nav>
    </motion.div>
  );
};

export default Navbar;