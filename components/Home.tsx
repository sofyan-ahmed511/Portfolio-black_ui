import React from 'react';
import Hero from './Hero';
import Marquee from './Marquee';
import Gallery from './Gallery';
import SectionWrapper from './SectionWrapper';
import { PROJECTS } from '../constants';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageType } from '../types';

interface HomeProps {
   setPage: (page: PageType) => void;
}

const Home: React.FC<HomeProps> = ({ setPage }) => {
   return (
      <div className="flex flex-col w-full">
         {/* 1. Hero Section */}
         <Hero setPage={setPage} />

         {/* 2. Infinite Skills Marquee */}
         <Marquee />

         {/* 3. Selected Projects Preview */}
         <SectionWrapper className="bg-white dark:bg-[#0a0a0a] !py-32">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6">
               <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-6">
                     <Star className="w-4 h-4 text-primary fill-primary" />
                     <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Selected Work</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold font-display text-slate-900 dark:text-white">Recent <span className="text-slate-300 dark:text-white/20">Works.</span></h2>
               </div>
               <button
                  onClick={() => setPage('projects')}
                  className="group flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white hover:text-primary transition-colors pb-2 border-b-2 border-slate-200 dark:border-white/10 hover:border-primary"
               >
                  View All Projects <ArrowRight className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
               {PROJECTS.slice(0, 2).map((project, i) => (
                  <motion.div
                     key={project.id}
                     initial={{ opacity: 0, y: 50 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.2 }}
                     className="group cursor-pointer"
                     onClick={() => setPage('projects')}
                  >
                     <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 shadow-lg border border-slate-200 dark:border-white/5">
                        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <div className="px-6 py-3 bg-white text-black rounded-full font-bold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform">
                              View Case Study
                           </div>
                        </div>
                     </div>
                     <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
                     <p className="text-slate-500 dark:text-gray-400">{project.category} — {project.year}</p>
                  </motion.div>
               ))}
            </div>
         </SectionWrapper>

         {/* 4. Interactive Carousel (Gallery) */}
         <Gallery />

         {/* 5. CTA Section */}
         <SectionWrapper className="!py-0 !pb-20">
            <div className="bg-slate-900 dark:bg-[#111] rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden border border-slate-800 dark:border-white/10">
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
               <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[150px] rounded-full pointer-events-none"></div>

               <div className="relative z-10">
                  <h2 className="text-4xl md:text-7xl font-bold font-display text-white mb-8">Ready to start?</h2>
                  <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12">
                     Whether you need a complete branding overhaul or a high-performance web application, I'm here to help.
                  </p>
                  <button
                     onClick={() => setPage('contact')}
                     className="px-10 py-5 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors shadow-2xl hover:scale-105 active:scale-95 duration-300"
                  >
                     Let's Talk
                  </button>
               </div>
            </div>
         </SectionWrapper>
      </div>
   );
};

export default Home;