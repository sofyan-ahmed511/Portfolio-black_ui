import React from 'react';
import { motion } from 'framer-motion';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, className = '', id = '' }) => {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={`w-full py-20 md:py-32 px-6 sm:px-8 lg:px-12 relative ${className}`}
    >
      <div className="max-w-[1920px] mx-auto h-full w-full">
        {children}
      </div>
    </motion.div>
  );
};

export default SectionWrapper;