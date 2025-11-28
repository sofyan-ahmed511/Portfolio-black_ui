import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  useEffect(() => {
    // Text animation timeline:
    // 0s - 1.6s: Entrance (Grow in)
    // 1.6s - 3.2s: Hold
    // 3.2s - 4.0s: Exit (Blur out)

    // We trigger onComplete at 3.5s. 
    // This is whilst the text is fading out, but before it's gone.
    // This allows the black background to start fading out (0.5s duration),
    // creating a seamless blend where the text vanishes just as the hero appears.
    const timer = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
    >
      <div className="relative z-10 flex flex-col items-center">
        {/* Brand Logo Animation */}
        <motion.div
          initial={{ scale: 0.1, opacity: 0, y: 50 }}
          animate={{
            scale: [0.1, 1.1, 1.1, 1.5], // Start tiny (0.1), grow to 1.1, hold, then grow out
            opacity: [0, 1, 1, 0],       // Fade in, hold, fade out
            y: [50, 0, 0, -20],          // Slide up gently
            filter: ["blur(20px)", "blur(0px)", "blur(0px)", "blur(20px)"]
          }}
          transition={{
            duration: 4,
            times: [0, 0.4, 0.8, 1], // 40% enter, 40% hold, 20% exit
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <h1 className="text-7xl md:text-9xl font-display italic font-bold text-white tracking-tighter">
            Sofyan<span className="text-primary not-italic">.</span>
          </h1>
          <motion.div
            className="h-1 bg-white/20 mt-4 rounded-full mx-auto"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, delay: 1 }}
          />
        </motion.div>
      </div>

      {/* Cinematic Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-slate-900 to-black pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full pointer-events-none opacity-50" />
    </motion.div>
  );
};

export default Preloader;