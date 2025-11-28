import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Code, Layout, Braces, Sparkles, ChevronDown } from 'lucide-react';
import { PageType } from '../types';

interface HeroProps {
  setPage: (page: PageType) => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col pt-32 md:pt-40 pb-12 px-6 md:px-12 lg:px-16 max-w-[1920px] mx-auto">

      {/* Grid on Desktop, Stack on Mobile */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 min-h-0">

        {/* Left Column - Typography & Main Content */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-8 h-full relative z-10 justify-center">
          {/* Hero Text */}
          <div className="flex flex-col relative">
            {/* Background Decoration */}
            <div className="absolute -top-32 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 w-fit mb-8 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">Front-end Engineer</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-slate-900 dark:text-white leading-[1.05] tracking-tight font-sans mb-8"
            >
              Building <br />
              <span className="relative inline-block">
                Interfaces
                <svg className="absolute w-full h-3 md:h-4 -bottom-1 left-0 text-primary opacity-60" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 2.99995 83.25 0.250005 200 2.50005" stroke="currentColor" strokeWidth="3"></path></svg>
              </span> <br />
              That Breathe.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed mb-10"
            >
              I craft high-performance digital experiences with React, TypeScript, and WebGL. Focusing on micro-interactions and pixel-perfect design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => setPage('projects')}
                className="h-14 px-8 bg-slate-900 dark:bg-white text-white dark:text-black rounded-full text-sm font-bold tracking-widest uppercase hover:bg-primary dark:hover:bg-slate-200 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                View Projects
              </button>
              <button
                onClick={() => setPage('about')}
                className="h-14 px-8 rounded-full border border-slate-200 dark:border-white/20 flex items-center gap-3 group hover:border-primary dark:hover:border-white transition-colors bg-white/50 dark:bg-white/5 backdrop-blur-sm"
              >
                <span className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest">About Me</span>
                <ArrowRight className="w-4 h-4 text-slate-900 dark:text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Feature Cards Bottom Row - Stack on Mobile, Grid on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 md:mt-auto pb-8 md:pb-0">
            {[
              {
                id: '01',
                title: 'UI Architecture',
                desc: 'Scalable Design Systems',
                icon: Layout
              },
              {
                id: '02',
                title: 'Motion',
                desc: 'GSAP & Framer',
                icon: Play
              },
              {
                id: '03',
                title: 'Performance',
                desc: 'Core Web Vitals',
                icon: Code
              }
            ].map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="bg-white/60 dark:bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 transition-colors group shadow-sm hover:shadow-lg"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-100 dark:bg-white/10 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <item.icon size={18} className="text-slate-900 dark:text-white group-hover:text-white" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600">/{item.id}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column - Image & Visuals */}
        <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-6 h-full min-h-[500px] mb-8 md:mb-0">

          {/* Main Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 bg-slate-200 dark:bg-[#151515] rounded-[2rem] relative overflow-hidden group shadow-2xl dark:shadow-black/50 border border-slate-200 dark:border-white/5 min-h-[400px]"
          >
            {/* The Image - Fixed for Light Mode */}
            <img
              src="https://i.ibb.co/yF3TSf5F/ss-dark.png"
              alt="Sofian Ahmed"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter saturate-[1.1] contrast-[1.1] dark:opacity-80 dark:mix-blend-overlay"
            />

            {/* Gradient Overlays for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80 dark:opacity-100"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent dark:from-transparent opacity-50 mix-blend-overlay"></div>

            {/* Floating UI Elements (Front-end Specific) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-xl shadow-lg"
            >
              <Code className="w-6 h-6 text-white" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-32 left-8 bg-black/80 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-lg shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
                <span className="text-[10px] font-mono text-gray-300 ml-2">git commit -m "feat: init"</span>
              </div>
            </motion.div>

            {/* Name Tag */}
            <div className="absolute bottom-8 left-8 text-white z-20">
              <div className="overflow-hidden">
                <motion.h3
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-4xl font-display font-bold"
                >
                  Sofyan Ahmed
                </motion.h3>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 mt-2"
              >
                <span className="w-8 h-[1px] bg-primary"></span>
                <p className="text-white/90 text-sm tracking-widest uppercase font-medium">Egypt Minya</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats / Years of Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-40 bg-slate-900 dark:bg-[#1a1a1a] rounded-[2rem] p-8 relative overflow-hidden flex items-center justify-between border border-slate-800 dark:border-white/5"
          >
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 blur-[60px] rounded-full"></div>

            <div className="relative z-10">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Experience</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-display font-bold text-white">8</span>
                <span className="text-primary text-3xl font-bold">+</span>
              </div>
              <p className="text-slate-500 text-xs mt-1">Years working with React & UI</p>
            </div>

            <div className="h-full w-[1px] bg-white/10 mx-4"></div>

            <div className="relative z-10 flex flex-col items-center justify-center gap-2">
              <Braces className="w-8 h-8 text-slate-300" />
              <span className="text-xs font-mono text-slate-400">{'<Dev />'}</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="flex justify-center pt-8 opacity-50 absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <ChevronDown size={24} className="text-slate-400" />
      </motion.div>
    </div>
  );
};

export default Hero;