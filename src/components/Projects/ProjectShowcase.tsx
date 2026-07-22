import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Gesture Controlled Fruit Ninja",
    tagline: "Slice fruits using real-time hand tracking.",
    description: "Computer Vision game using MediaPipe, OpenCV and Python. Real-time interaction without touching the screen.",
    tech: ["Python", "OpenCV", "MediaPipe", "CVZone"],
    github: "#",
    demo: "#"
  },
  {
    title: "Gesture Controlled Cycling Game",
    tagline: "3D cycling game controlled entirely with hand gestures.",
    description: "Built using AI and computer vision to translate body movements into in-game actions.",
    tech: ["Python", "AI", "Computer Vision", "Unity"],
    github: "#",
    demo: "#"
  },
  {
    title: "Birthday Scroll Website",
    tagline: "Interactive cinematic storytelling.",
    description: "Interactive cinematic storytelling website featuring scroll-driven animations and premium motion design.",
    tech: ["React", "GSAP", "Tailwind CSS", "Framer Motion"],
    github: "#",
    demo: "#"
  },
  {
    title: "Future AI Projects",
    tagline: "Next-generation applications.",
    description: "Upcoming Generative AI, SaaS, Robotics and AI Automation projects.",
    tech: ["GenAI", "LLMs", "Robotics", "SaaS"],
    github: "#",
    demo: "#"
  }
];

export const ProjectShowcase: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen py-32 px-6 flex flex-col items-center">
      <div className="text-center mb-24 z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Cinematic <span className="text-accent">Showcase</span></h2>
        <p className="text-gray-400">Innovation Lab</p>
      </div>

      <div className="w-full max-w-7xl mx-auto space-y-32 z-10">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative glass-panel overflow-hidden group min-h-[60vh] flex flex-col md:flex-row border border-white/5 hover:border-accent/30 transition-colors duration-500"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-2 text-white group-hover:text-accent transition-colors duration-300">{project.title}</h3>
              <p className="text-xl text-secondary mb-6">{project.tagline}</p>
              <p className="text-gray-300 mb-8 leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-10">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 text-sm bg-white/10 rounded-full border border-white/10 text-gray-200">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-auto">
                <a href={project.github} className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-lg transition-all flex items-center gap-2">
                  <span>GitHub</span>
                </a>
                <a href={project.demo} className="px-6 py-3 bg-accent/10 hover:bg-accent/20 border border-accent/30 hover:border-accent rounded-lg text-accent transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(0,245,255,0.1)] hover:shadow-[0_0_20px_rgba(0,245,255,0.4)]">
                  <span>Live Demo</span>
                </a>
              </div>
            </div>

            {/* Project Image Placeholder */}
            <div className="w-full md:w-1/2 min-h-[300px] md:min-h-full bg-black/50 relative overflow-hidden flex items-center justify-center border-l border-white/5 group-hover:border-accent/20 transition-colors duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-32 h-32 rounded-full border border-white/10 flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-700">
                 <span className="text-gray-500 text-sm">Media Placeholder</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
