import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const milestones = [
  {
    title: "Started My AI Journey",
    description: "Began exploring programming, web development and AI.",
  },
  {
    title: "UpGrad School of Technology",
    description: "Currently pursuing software engineering with a strong focus on modern development and AI.",
  },
  {
    title: "Future Goal",
    description: "Become a world-class AI Engineer, Founder and Builder.",
  }
];

export const Education: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="relative w-full py-32 px-6 flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-20">Education <span className="text-accent">&</span> Timeline</h2>
      
      <div className="relative w-full max-w-3xl">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 rounded-full overflow-hidden">
          <motion.div 
            className="w-full bg-accent origin-top"
            style={{ scaleY }}
          />
        </div>

        {/* Timeline Nodes */}
        <div className="space-y-24">
          {milestones.map((milestone, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className={`relative flex items-center justify-between w-full ${
                i % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'
              } flex-row`}
            >
              <div className="hidden md:block w-5/12" />
              
              <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-background border-4 border-accent -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(0,245,255,0.5)]" />
              
              <div className="w-full md:w-5/12 pl-12 md:pl-0">
                <div className="glass-panel p-6 text-left hover:border-accent/50 transition-colors duration-300">
                  <h3 className="text-2xl font-bold mb-2 text-white">{milestone.title}</h3>
                  <p className="text-gray-400">{milestone.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
