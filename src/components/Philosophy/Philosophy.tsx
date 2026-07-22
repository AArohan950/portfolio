import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Philosophy: React.FC = () => {
  return (
    <section className="relative w-full h-[150vh] flex flex-col justify-center items-center py-32 px-6">
      <div className="sticky top-1/3 text-center max-w-5xl">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold mb-12 tracking-tight"
        >
          <span className="text-gray-400">Technology changes the world.</span>
          <br />
          <span className="text-accent neon-text mt-4 inline-block">Builders change technology.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-xl md:text-3xl text-gray-300 leading-relaxed max-w-4xl mx-auto"
        >
          I want to build intelligent software that improves people's lives through Artificial Intelligence, creativity and innovation.
        </motion.p>
      </div>
    </section>
  );
};
