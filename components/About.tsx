import React from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';
import { Code, Cpu, Globe, Zap, Coffee, Award, Book, Monitor, PenTool } from 'lucide-react';

const About: React.FC = () => {
   const experiences = [
      { year: '2022 - Present', role: 'Senior Frontend Engineer', company: 'TechCorp Solutions', desc: 'Leading the frontend architecture for enterprise-scale React applications. Migrated legacy codebases to Next.js 14, improving TTI by 40%.' },
      { year: '2019 - 2022', role: 'UI/UX Developer', company: 'Creative Agency X', desc: 'Bridging the gap between design and code. Delivered award-winning immersive web experiences for Fortune 500 clients using WebGL.' },
      { year: '2017 - 2019', role: 'Frontend Developer', company: 'StartUp Inc', desc: 'Employee #3. Built the MVP from scratch and scaled the product to 100k+ active users. Managed the entire CI/CD pipeline.' },
   ];

   return (
      <SectionWrapper className="py-32">
         {/* 1. Hero / Intro Section */}
         <div className="mb-32">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-8"
            >
               <span className="w-2 h-2 rounded-full bg-primary"></span>
               <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">The Story So Far</span>
            </motion.div>

            <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-6xl md:text-8xl lg:text-9xl font-bold text-slate-900 dark:text-white mb-8 font-display tracking-tight"
            >
               About <span className="text-slate-300 dark:text-white/20">Me.</span>
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
               <div className="md:col-span-8">
                  <motion.p
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     transition={{ delay: 0.2 }}
                     className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 leading-relaxed"
                  >
                     I am Sofian Ahmed, a developer who believes that <span className="text-slate-900 dark:text-white font-bold">code is poetry</span> and interface is the stage. My mission is to build digital products that are not only functional but emotionally resonant.
                  </motion.p>
                  <p className="mt-6 text-lg text-slate-500 dark:text-gray-500 leading-relaxed">
                     With over 8 years of experience in the field, I have transitioned from slicing PSDs to architecting complex distributed systems. I specialize in the React ecosystem, but my true passion lies in the intersection of Design Engineering and Performance Optimization.
                  </p>
               </div>
               <div className="md:col-span-4 flex items-start justify-end">
                  <div className="p-6 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 w-full">
                     <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">8+</div>
                        <div>
                           <h4 className="font-bold text-slate-900 dark:text-white">Years Exp.</h4>
                           <p className="text-xs text-slate-500 dark:text-gray-500">Since 2016</p>
                        </div>
                     </div>
                     <div className="h-[1px] w-full bg-slate-200 dark:bg-white/10 my-4"></div>
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl">50+</div>
                        <div>
                           <h4 className="font-bold text-slate-900 dark:text-white">Projects</h4>
                           <p className="text-xs text-slate-500 dark:text-gray-500">Delivered</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* 2. Philosophy & Stats */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-32">
            <motion.div
               whileInView={{ opacity: 1, x: 0 }}
               initial={{ opacity: 0, x: -20 }}
               viewport={{ once: true }}
               className="bg-slate-900 dark:bg-[#151515] p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-white"
            >
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full"></div>
               <h3 className="text-3xl font-bold mb-6 relative z-10">The Philosophy</h3>
               <p className="text-gray-300 leading-relaxed mb-6 relative z-10 text-lg">
                  In a world cluttered with noise, I strive for clarity. I specialize in stripping away the non-essential to reveal the core utility and beauty of a product. Good design is invisible; it just works.
               </p>
               <ul className="space-y-4 relative z-10 mt-8">
                  <li className="flex items-center gap-3">
                     <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                     <span className="font-mono text-sm text-gray-400">User Experience First</span>
                  </li>
                  <li className="flex items-center gap-3">
                     <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                     <span className="font-mono text-sm text-gray-400">Performance as a Feature</span>
                  </li>
                  <li className="flex items-center gap-3">
                     <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                     <span className="font-mono text-sm text-gray-400">Accessible by Default</span>
                  </li>
               </ul>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
               {[
                  { icon: Cpu, label: 'Performance', sub: '60fps guaranteed', color: 'text-primary' },
                  { icon: Globe, label: 'Accessibility', sub: 'For everyone', color: 'text-blue-500' },
                  { icon: Code, label: 'Clean Code', sub: 'Scalable Arch', color: 'text-green-500' },
                  { icon: Zap, label: 'Interaction', sub: 'Micro-animations', color: 'text-yellow-500' }
               ].map((item, i) => (
                  <motion.div
                     key={i}
                     whileInView={{ opacity: 1, y: 0 }}
                     initial={{ opacity: 0, y: 20 }}
                     transition={{ delay: i * 0.1 }}
                     viewport={{ once: true }}
                     className="bg-white dark:bg-[#1a1a1a] p-6 rounded-[2rem] flex flex-col justify-between hover:bg-slate-50 dark:hover:bg-[#222] transition-colors border border-slate-100 dark:border-white/5"
                  >
                     <item.icon className={`w-8 h-8 ${item.color} mb-4`} />
                     <div>
                        <h4 className="text-slate-900 dark:text-white font-bold">{item.label}</h4>
                        <p className="text-xs text-slate-500 dark:text-gray-500 mt-1">{item.sub}</p>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>

         {/* 3. Detailed Services */}
         <div className="mb-32">
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 font-display">What I Do</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="group p-8 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 bg-white dark:bg-black rounded-xl flex items-center justify-center shadow-sm mb-6 text-primary">
                     <Monitor size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Frontend Development</h4>
                  <p className="text-slate-600 dark:text-gray-400 leading-relaxed mb-6">
                     Building complex single-page applications with React, Next.js, and TypeScript. Focusing on scalability, maintainability, and testing.
                  </p>
                  <ul className="text-sm text-slate-500 dark:text-gray-500 space-y-2">
                     <li>• React / Next.js Architecture</li>
                     <li>• State Management (Zustand/Redux)</li>
                     <li>• Unit & E2E Testing</li>
                  </ul>
               </div>

               <div className="group p-8 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 bg-white dark:bg-black rounded-xl flex items-center justify-center shadow-sm mb-6 text-accent">
                     <PenTool size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4">UI/UX Engineering</h4>
                  <p className="text-slate-600 dark:text-gray-400 leading-relaxed mb-6">
                     Translating design concepts into pixel-perfect, responsive interfaces. Implementing design systems and component libraries.
                  </p>
                  <ul className="text-sm text-slate-500 dark:text-gray-500 space-y-2">
                     <li>• Design Systems (Storybook)</li>
                     <li>• Animation (Framer Motion/GSAP)</li>
                     <li>• Accessibility (WCAG 2.1)</li>
                  </ul>
               </div>

               <div className="group p-8 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 bg-white dark:bg-black rounded-xl flex items-center justify-center shadow-sm mb-6 text-green-500">
                     <Cpu size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Creative Coding</h4>
                  <p className="text-slate-600 dark:text-gray-400 leading-relaxed mb-6">
                     Creating immersive 3D experiences and interactive visuals using WebGL, Three.js, and shaders.
                  </p>
                  <ul className="text-sm text-slate-500 dark:text-gray-500 space-y-2">
                     <li>• Three.js / R3F</li>
                     <li>• Custom Shaders (GLSL)</li>
                     <li>• Canvas Interactions</li>
                  </ul>
               </div>
            </div>
         </div>

         {/* 4. Timeline */}
         <div className="max-w-4xl mx-auto mb-32">
            <h3 className="text-4xl text-slate-900 dark:text-white font-bold mb-16 font-display text-center">Career Journey</h3>
            <div className="border-l-2 border-slate-200 dark:border-white/10 pl-8 space-y-16">
               {experiences.map((exp, i) => (
                  <motion.div
                     key={i}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="relative group"
                  >
                     <div className="absolute -left-[43px] top-2 w-6 h-6 rounded-full bg-white dark:bg-[#111] border-4 border-primary shadow-sm group-hover:scale-110 transition-transform"></div>
                     <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <h4 className="text-2xl text-slate-900 dark:text-white font-bold">{exp.role}</h4>
                        <span className="text-primary text-sm font-mono font-bold bg-primary/10 px-3 py-1 rounded-full w-fit mt-2 md:mt-0">{exp.year}</span>
                     </div>
                     <p className="text-xl text-slate-700 dark:text-white/80 font-medium mb-4">{exp.company}</p>
                     <p className="text-slate-600 dark:text-gray-400 leading-relaxed max-w-2xl">{exp.desc}</p>
                  </motion.div>
               ))}
            </div>
         </div>

         {/* 5. Hardware / Gear */}
         <div className="bg-slate-900 dark:bg-[#151515] rounded-[2.5rem] p-12 text-white overflow-hidden relative">
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-accent/20 blur-[120px] rounded-full pointer-events-none"></div>
            <h3 className="text-3xl font-bold mb-8 relative z-10">The Arsenal</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
               <div>
                  <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Hardware</h4>
                  <ul className="space-y-2 text-sm text-gray-200">
                     <li>MacBook Pro M3 Max</li>
                     <li>Apple Studio Display</li>
                     <li>Keychron Q1 Pro</li>
                     <li>MX Master 3S</li>
                  </ul>
               </div>
               <div>
                  <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Coding</h4>
                  <ul className="space-y-2 text-sm text-gray-200">
                     <li>VS Code (Night Owl)</li>
                     <li>iTerm2 + Oh My Zsh</li>
                     <li>Fira Code Nerd Font</li>
                     <li>Git / GitHub</li>
                  </ul>
               </div>
               <div>
                  <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Design</h4>
                  <ul className="space-y-2 text-sm text-gray-200">
                     <li>Figma</li>
                     <li>Blender 3D</li>
                     <li>Adobe Photoshop</li>
                     <li>Protopie</li>
                  </ul>
               </div>
               <div>
                  <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Productivity</h4>
                  <ul className="space-y-2 text-sm text-gray-200">
                     <li>Notion</li>
                     <li>Linear</li>
                     <li>Slack</li>
                     <li>Raycast</li>
                  </ul>
               </div>
            </div>
         </div>
      </SectionWrapper>
   );
};

export default About;