import React from 'react';
import SectionWrapper from './SectionWrapper';
import { GALLERY_ITEMS } from '../constants';
import { motion } from 'framer-motion';

const Gallery: React.FC = () => {
  return (
    <SectionWrapper className="!px-0 !max-w-none overflow-hidden flex flex-col justify-center py-20 bg-slate-50 dark:bg-black/50 border-y border-slate-200 dark:border-white/5">
      <div className="px-4 sm:px-6 lg:px-12 max-w-[1920px] mx-auto w-full mb-12">
        <h2 className="text-4xl md:text-6xl font-bold font-display text-slate-900 dark:text-white mb-2">Life in Motion</h2>
        <p className="text-slate-600 dark:text-gray-400">Drag to explore the gallery.</p>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="relative w-full overflow-x-auto pb-12 hide-scrollbar cursor-grab active:cursor-grabbing">
        <div className="flex gap-6 md:gap-8 px-6 md:px-12 w-max">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              className="relative w-[280px] md:w-[400px] aspect-[3/4] rounded-2xl overflow-hidden shadow-xl group border border-slate-200 dark:border-white/5"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100">
                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                  <span className="text-5xl md:text-6xl font-bold text-white/10 absolute -top-8 left-6 select-none">
                    0{index + 1}
                  </span>
                  <div className="relative z-10">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{item.title}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-gray-300 text-xs md:text-sm">{item.description}</p>
                      <span className="text-[10px] font-mono text-primary bg-black/30 px-2 py-1 rounded border border-white/10">{item.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Gallery;