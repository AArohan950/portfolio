import React from 'react';
import { motion } from 'framer-motion';

export const Vision: React.FC = () => {
  return (
    <section className="relative w-full h-[120vh] flex flex-col justify-center items-center py-32 px-6">
      <div className="sticky top-1/3 text-center max-w-4xl z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold mb-8"
        >
          The Future Belongs to Those Who <br/>
          <span className="text-accent neon-text">Build With AI</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xl md:text-2xl text-gray-300"
        >
          I aspire to create intelligent products that blend creativity, engineering and artificial intelligence to solve meaningful problems at global scale.
        </motion.p>
      </div>
    </section>
  );
};
