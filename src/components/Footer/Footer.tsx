import React from 'react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full py-12 px-6 flex flex-col items-center border-t border-white/5 z-10 bg-background">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
        className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Aarohan Prasad. All rights reserved.
        </div>
        
        <div className="text-xl font-medium tracking-wide">
          Let's Build the <span className="text-accent neon-text">Future</span> Together.
        </div>

        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="px-6 py-2 border border-white/10 rounded hover:bg-white/5 transition-colors text-sm text-gray-300"
        >
          Back to Top
        </button>
      </motion.div>
    </footer>
  );
};
