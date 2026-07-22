import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section className="relative w-full min-h-[150vh] flex flex-col items-center pt-32 pb-32">
      <div className="sticky top-1/3 w-full max-w-4xl px-6 flex flex-col items-center text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-12"
        >
          I don't just learn technology.<br />
          <span className="text-accent neon-text">I build the future with it.</span>
        </motion.h2>

        <div className="space-y-6 text-xl md:text-2xl text-gray-300">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Hi, I'm Aarohan Prasad.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Currently studying at UpGrad School of Technology.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            I believe Artificial Intelligence is more than a tool—it's the foundation of tomorrow.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Every day I learn, build, experiment and create projects that solve real-world problems.
          </motion.p>
        </div>
      </div>
    </section>
  );
};
