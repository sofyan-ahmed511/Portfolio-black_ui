import React, { useState, useEffect } from 'react';
import { Heart, ArrowUpRight, MapPin, Mail, Phone, Globe } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
   const [time, setTime] = useState('');

   useEffect(() => {
      const updateTime = () => {
         const now = new Date();
         setTime(now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            timeZoneName: 'short'
         }));
      };
      updateTime();
      const interval = setInterval(updateTime, 1000);
      return () => clearInterval(interval);
   }, []);

   return (
      <footer className="w-full bg-slate-900 dark:bg-black text-white pt-24 pb-12 relative overflow-hidden">
         {/* Background Gradient */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>

         <div className="max-w-[1920px] mx-auto px-6 md:px-12 relative z-10">

            {/* Top Section: Giant CTA */}
            <div className="mb-24 flex flex-col items-start border-b border-white/10 pb-24">
               <h2 className="text-6xl md:text-9xl font-bold font-display tracking-tighter mb-12">
                  Let's work <br />
                  <span className="text-slate-600">together.</span>
               </h2>
               <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                  <a
                     href="mailto:sofian@example.com"
                     className="group relative flex items-center gap-4 px-8 py-4 md:px-12 md:py-6 bg-white text-black rounded-full text-lg md:text-xl font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300"
                  >
                     Start a Project
                     <div className="bg-black text-white rounded-full p-1 group-hover:rotate-45 transition-transform duration-300">
                        <ArrowUpRight size={20} />
                     </div>
                  </a>
                  <a
                     href="mailto:sofian@example.com"
                     className="text-slate-400 hover:text-white transition-colors text-lg font-mono flex items-center gap-2"
                  >
                     hello@sofyan.dev
                  </a>
               </div>
            </div>

            {/* Middle Section: Links & Info */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
               {/* Column 1: Brand & Time */}
               <div className="md:col-span-4 flex flex-col justify-between h-full">
                  <div className="mb-8">
                     <span className="text-2xl font-display font-bold">Sofyan Ahmed.</span>
                     <p className="mt-4 text-slate-400 max-w-sm leading-relaxed">
                        Senior Frontend Engineer specializing in high-performance interfaces and immersive web experiences.
                     </p>
                  </div>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/5 w-fit">
                     <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">Local Time</p>
                     <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xl font-mono font-bold text-white">{time}</span>
                     </div>
                  </div>
               </div>

               {/* Column 2: Sitemap */}
               <div className="md:col-span-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-8">Sitemap</h4>
                  <ul className="space-y-4">
                     {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((item) => (
                        <li key={item}>
                           <a href={`#`} className="text-lg text-slate-300 hover:text-primary transition-colors hover:pl-2 duration-300 block">
                              {item}
                           </a>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Column 3: Socials */}
               <div className="md:col-span-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-8">Socials</h4>
                  <ul className="space-y-4">
                     {SOCIAL_LINKS.map((link) => (
                        <li key={link.platform}>
                           <a href={link.url} target="_blank" rel="noreferrer" className="text-lg text-slate-300 hover:text-primary transition-colors flex items-center gap-2 group">
                              {link.platform}
                              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                           </a>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Column 4: Location */}
               <div className="md:col-span-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-8">Location</h4>
                  <div className="space-y-6">
                     <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/5 rounded-full text-white">
                           <MapPin size={20} />
                        </div>
                        <div>
                           <p className="font-bold text-white">Dubai, United Arab Emirates</p>
                           <p className="text-slate-400 text-sm mt-1">Available for remote work globally.</p>
                        </div>
                     </div>
                     <div className="h-[1px] bg-white/10 w-full"></div>
                     <div className="flex items-center gap-4">
                        <Globe className="text-slate-500" />
                        <p className="text-slate-400 text-sm">Working with clients worldwide.</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Bottom Section: Copyright */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-slate-500">
               <p>© {new Date().getFullYear()} Sofian Ahmed. All rights reserved.</p>
               <div className="flex items-center gap-8 mt-4 md:mt-0">
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                  <p className="flex items-center gap-1">
                     Made with <Heart size={12} className="text-red-500 fill-red-500" /> by Sofian
                  </p>
               </div>
            </div>
         </div>
      </footer>
   );
};

export default Footer;