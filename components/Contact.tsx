import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SOCIAL_LINKS } from '../constants';
import { Mail, ArrowRight, MapPin, Clock, Calendar, MessageSquare, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
   return (
      <SectionWrapper className="py-32">
         {/* 1. Hero */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
            >
               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-8">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Open for opportunities</span>
               </div>

               <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display text-slate-900 dark:text-white mb-8">
                  Let's build <br /> something <span className="text-slate-400 dark:text-slate-600">new.</span>
               </h1>
               <p className="text-xl text-slate-600 dark:text-gray-400 leading-relaxed mb-12 max-w-lg">
                  I'm currently available for freelance projects and consulting. If you have a project that needs a creative touch, get in touch.
               </p>

               <div className="space-y-6">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-900 dark:text-white">
                        <Mail size={20} />
                     </div>
                     <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-500">Email Me</p>
                        <a href="mailto:sofian@example.com" className="text-lg font-medium text-slate-900 dark:text-white hover:text-primary transition-colors">sofian@example.com</a>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-900 dark:text-white">
                        <MapPin size={20} />
                     </div>
                     <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-500">Location</p>
                        <p className="text-lg font-medium text-slate-900 dark:text-white">Dubai, UAE</p>
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* 2. Contact Form */}
            <motion.div
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.2 }}
               className="bg-white dark:bg-[#151515] p-8 md:p-12 rounded-[2.5rem] shadow-xl dark:shadow-none border border-slate-100 dark:border-white/5"
            >
               <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send a Message</h3>
               <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-500">Name</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-500">Email</label>
                        <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-500">Subject</label>
                     <select className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                        <option>Project Inquiry</option>
                        <option>Freelance Work</option>
                        <option>Speaking Request</option>
                        <option>Other</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-gray-500">Message</label>
                     <textarea rows={4} placeholder="Tell me about your project..." className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors"></textarea>
                  </div>
                  <button className="w-full bg-slate-900 dark:bg-white text-white dark:text-black py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-primary dark:hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                     Send Message <Send size={18} />
                  </button>
               </form>
            </motion.div>
         </div>

         {/* 3. Socials & FAQ */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
               <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Connect</h3>
               <div className="grid grid-cols-2 gap-4">
                  {SOCIAL_LINKS.map(link => (
                     <a key={link.platform} href={link.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-white dark:hover:bg-white/10 hover:shadow-lg transition-all group">
                        <div className="p-2 bg-white dark:bg-black rounded-lg text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                           <link.icon size={20} />
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white">{link.platform}</span>
                        <ArrowRight size={16} className="ml-auto text-slate-400 group-hover:translate-x-1 transition-transform" />
                     </a>
                  ))}
               </div>
            </div>

            <div>
               <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">FAQ</h3>
               <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                     <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2"><MessageSquare size={16} className="text-primary" /> What is your hourly rate?</h4>
                     <p className="text-slate-600 dark:text-gray-400 text-sm">I typically work on a project-basis or retainer model. However, for consulting, my rates start at $100/hr.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                     <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2"><Clock size={16} className="text-primary" /> What is your typical timeline?</h4>
                     <p className="text-slate-600 dark:text-gray-400 text-sm">A standard portfolio website takes 2-4 weeks. Complex web applications can take 2-6 months depending on scope.</p>
                  </div>
               </div>
            </div>
         </div>
      </SectionWrapper>
   );
};

export default Contact;