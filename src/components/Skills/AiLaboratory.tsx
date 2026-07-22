import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  "Python", "JavaScript", "TypeScript", "React", "Next.js", 
  "Node.js", "Tailwind CSS", "Framer Motion", "Three.js", 
  "React Three Fiber", "OpenAI APIs", "LangChain", 
  "Generative AI", "Prompt Engineering", "Git & GitHub"
];

export const AiLaboratory: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen py-32 px-6 flex flex-col items-center">
      <div className="text-center mb-24 z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">AI <span className="text-accent">Laboratory</span></h2>
        <p className="text-gray-400">Core Technologies & Proficiencies</p>
      </div>

      <div className="relative w-full max-w-6xl mx-auto flex flex-wrap justify-center gap-6 z-10">
        {skills.map((skill, index) => {
          // Calculate random floating values
          const floatDelay = Math.random() * 2;
          const floatDuration = 3 + Math.random() * 2;
          const yOffset = 10 + Math.random() * 15;

          return (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <motion.div
                animate={{ y: [0, -yOffset, 0] }}
                transition={{ 
                  duration: floatDuration, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: floatDelay
                }}
                className="glass-panel px-6 py-4 cursor-pointer transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(0,245,255,0.6)] hover:border-accent"
              >
                <span className="text-lg font-medium text-white group-hover:text-accent transition-colors">
                  {skill}
                </span>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
