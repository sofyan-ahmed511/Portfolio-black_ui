import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, Github, Linkedin, Twitter } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { PageType } from '../types';

interface SidebarProps {
  isDark: boolean;
  toggleTheme: () => void;
  activePage: PageType;
  setPage: (page: PageType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isDark, toggleTheme, activePage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Horizontal Utility Bar (Matches Navbar Style) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="hidden md:flex flex-row items-center px-4 bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-lg rounded-full gap-4 ring-1 ring-black/5 dark:ring-white/5 pointer-events-auto h-[60px]"
      >
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors relative"
          aria-label="Toggle Theme"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isDark ? 'moon' : 'sun'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {isDark ? <Moon size={18} className="text-white" /> : <Sun size={18} className="text-slate-900" />}
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Vertical Separator */}
        <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/20" />

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all">
            <Linkedin size={18} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all">
            <Twitter size={18} />
          </a>
        </div>
      </motion.div>

      {/* Mobile Controls (Menu + Theme) */}
      <div className="md:hidden pointer-events-auto flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-3 bg-white/80 dark:bg-black/60 backdrop-blur-xl rounded-full shadow-lg text-slate-900 dark:text-white border border-slate-200 dark:border-white/10"
        >
          {isDark ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 bg-white/80 dark:bg-black/60 backdrop-blur-xl rounded-full shadow-lg text-slate-900 dark:text-white border border-slate-200 dark:border-white/10"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Full Screen Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: { clipPath: "circle(150% at calc(100% - 40px) 40px)" },
          closed: { clipPath: "circle(0% at calc(100% - 40px) 40px)" }
        }}
        transition={{ type: "spring", stiffness: 20, damping: 10 }}
        className="fixed inset-0 z-[60] bg-white dark:bg-black md:hidden flex flex-col items-center justify-center pointer-events-auto"
      >
        <div className="flex flex-col gap-8 text-center">
          {NAV_LINKS.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                setPage(link.id);
                setIsOpen(false);
              }}
              className={`text-4xl font-bold font-display ${activePage === link.id ? 'text-primary' : 'text-slate-900 dark:text-white'}`}
            >
              {link.name}
            </button>
          ))}

          <div className="w-12 h-[1px] bg-slate-200 dark:bg-white/20 mx-auto my-4"></div>

          <div className="flex gap-8 mt-4">
            <a href="https://github.com/sofyan-ahmed511" className="text-slate-600 dark:text-slate-400 hover:text-primary"><Github size={28} /></a>
            <a href="https://www.linkedin.com/in/sofyan-ahmed-20404b279/" className="text-slate-600 dark:text-slate-400 hover:text-primary"><Linkedin size={28} /></a>
            <a href="https://twitter.com" className="text-slate-600 dark:text-slate-400 hover:text-primary"><Twitter size={28} /></a>
          </div>
        </div>

        <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-white/10 rounded-full">
          <X size={24} className="text-slate-900 dark:text-white" />
        </button>
      </motion.div>
    </>
  );
};

export default Sidebar;