import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, ArrowUpRight, Layers, Layout, Box, GitBranch } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
   return (
      <SectionWrapper className="py-32">
         {/* 1. Intro Section */}
         <div className="mb-24">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-8"
            >
               <span className="w-2 h-2 rounded-full bg-accent"></span>
               <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Portfolio</span>
            </motion.div>

            <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-6xl md:text-8xl lg:text-9xl font-bold text-slate-900 dark:text-white mb-8 font-display"
            >
               Selected <span className="text-slate-300 dark:text-white/20">Works.</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 max-w-3xl leading-relaxed">
               A curation of digital products built with precision. Each project is a unique problem solved through design thinking and code.
            </p>
         </div>

         {/* 2. Featured Case Study */}
         <div className="mb-32">
            <div className="flex items-center gap-4 mb-8">
               <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-gray-500">Featured Case Study</h3>
               <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10"></div>
            </div>

            <div className="bg-black text-white rounded-[2.5rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl">
               <div className="p-8 md:p-16 flex flex-col justify-center relative z-10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
                  <span className="text-primary font-mono text-sm mb-4">FinTech Dashboard</span>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6">Nexus Financial</h2>
                  <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                     A high-frequency trading dashboard featuring sub-millisecond data updates, WebGL charting, and institutional-grade security protocols.
                     Handled state for 10,000+ data points per second using Rust/WASM web workers.
                  </p>
                  <div className="flex flex-wrap gap-3 mb-10">
                     <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">React 18</span>
                     <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">TypeScript</span>
                     <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">Rust (WASM)</span>
                     <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">WebGL</span>
                  </div>
                  <div className="flex gap-4">
                     <button className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors">View Case Study</button>
                     <button className="p-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors"><ExternalLink /></button>
                  </div>
               </div>
               <div className="h-full min-h-[400px] bg-slate-800 relative">
                  <img src="https://picsum.photos/id/48/800/800" className="w-full h-full object-cover opacity-80" alt="Nexus Financial" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
               </div>
            </div>
         </div>

         {/* 3. Main Project List */}
         <div className="space-y-32">
            {PROJECTS.map((project, index) => (
               <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.8 }}
                  className="group"
               >
                  {/* Project Header */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-slate-200 dark:border-white/10 pb-8">
                     <div>
                        <span className="text-primary font-mono text-sm font-bold mb-2 block tracking-wider">0{index + 1} — {project.category}</span>
                        <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white">{project.title}</h2>
                     </div>
                     <div className="flex gap-4 mt-6 md:mt-0">
                        <a href={project.link} className="px-6 py-3 rounded-full border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all flex items-center gap-2 font-medium">
                           Live Demo <ArrowUpRight className="w-4 h-4" />
                        </a>
                        {project.github && (
                           <a href={project.github} className="p-3 rounded-full border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                              <Github className="w-5 h-5" />
                           </a>
                        )}
                     </div>
                  </div>

                  {/* Project Content */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                     <div className="lg:col-span-8">
                        <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-100 dark:bg-[#1a1a1a] shadow-2xl dark:shadow-none border border-slate-200 dark:border-white/5 group-hover:shadow-primary/10 transition-shadow duration-500">
                           <img
                              src={project.imageUrl}
                              alt={project.title}
                              className="w-full h-full object-cover opacity-90 dark:opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </div>
                     </div>

                     <div className="lg:col-span-4 flex flex-col justify-between">
                        <div className="space-y-8">
                           <p className="text-slate-600 dark:text-gray-400 text-lg leading-relaxed">
                              {project.description}
                           </p>

                           <div>
                              <h4 className="text-slate-900 dark:text-white font-bold mb-4 flex items-center gap-2">
                                 <Layers className="w-4 h-4 text-primary" /> Tech Stack
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                 {project.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg text-xs font-medium text-slate-700 dark:text-gray-300">
                                       {tag}
                                    </span>
                                 ))}
                              </div>
                           </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/10 grid grid-cols-2 gap-4">
                           <div>
                              <span className="text-slate-500 dark:text-gray-500 text-xs uppercase tracking-wider font-bold">Year</span>
                              <p className="text-slate-900 dark:text-white font-medium">{project.year}</p>
                           </div>
                           <div>
                              <span className="text-slate-500 dark:text-gray-500 text-xs uppercase tracking-wider font-bold">Role</span>
                              <p className="text-slate-900 dark:text-white font-medium">Lead Developer</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </motion.div>
            ))}
         </div>

         {/* 4. Open Source & Experiments */}
         <div className="mt-32">
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 font-display">Experiments & Open Source</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <div className="p-8 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-6">
                     <Box className="w-8 h-8 text-primary" />
                     <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">React Scroll Parallax</h4>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">A lightweight library for parallax effects in React apps.</p>
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                     <span className="flex items-center gap-1"><GitBranch size={12} /> 342 Stars</span>
                     <span>TypeScript</span>
                  </div>
               </div>

               <div className="p-8 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-6">
                     <Layout className="w-8 h-8 text-accent" />
                     <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-accent transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Glassmorphism UI</h4>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">A CSS-in-JS component kit for glass effects.</p>
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                     <span className="flex items-center gap-1"><GitBranch size={12} /> 128 Stars</span>
                     <span>React</span>
                  </div>
               </div>

               <div className="p-8 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-6">
                     <Layers className="w-8 h-8 text-green-500" />
                     <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-green-500 transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Three.js Starter</h4>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">Boilerplate for high-performance 3D web scenes.</p>
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                     <span className="flex items-center gap-1"><GitBranch size={12} /> 89 Stars</span>
                     <span>WebGL</span>
                  </div>
               </div>
            </div>
         </div>

         {/* 5. CTA */}
         <div className="mt-32 p-12 bg-slate-900 dark:bg-[#1a1a1a] rounded-[2.5rem] text-center shadow-2xl relative overflow-hidden border border-slate-800 dark:border-white/10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="relative z-10">
               <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Have a project in mind?</h2>
               <p className="text-slate-300 dark:text-gray-400 mb-8 max-w-xl mx-auto">I'm always open to discussing product design work or partnership opportunities.</p>
               <button className="px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
                  Start a Conversation
               </button>
            </div>
         </div>
      </SectionWrapper>
   );
};

export default Projects;