import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FiMail, FiDownload } from 'react-icons/fi';

export const ContactTerminal: React.FC = () => {
  const [text, setText] = useState('');
  const [phase, setPhase] = useState(0);
  
  const fullText = "> connect aarohan";
  const logs = [
    "Initializing secure connection...",
    "Authenticating credentials...",
    "Connection established."
  ];

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    if (phase === 0) {
      if (text.length < fullText.length) {
        timeout = setTimeout(() => {
          setText(fullText.slice(0, text.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setPhase(1), 500);
      }
    } else if (phase < 4) {
      timeout = setTimeout(() => setPhase(p => p + 1), 800);
    }
    
    return () => clearTimeout(timeout);
  }, [text, phase]);

  const links = [
    { name: 'LinkedIn', icon: <FaLinkedin size={20} />, url: '#' },
    { name: 'GitHub', icon: <FaGithub size={20} />, url: '#' },
    { name: 'Email', icon: <FiMail size={20} />, url: 'mailto:#' },
    { name: 'Instagram', icon: <FaInstagram size={20} />, url: '#' },
    { name: 'Resume', icon: <FiDownload size={20} />, url: '#' },
  ];

  return (
    <section className="relative w-full min-h-[80vh] py-32 px-6 flex flex-col items-center justify-center z-10">
      <div className="w-full max-w-3xl glass-panel p-1 border-t-accent/50 overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center px-4 py-2 bg-black/40 border-b border-white/10">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="mx-auto text-xs text-gray-400 font-mono">terminal - bash - 80x24</div>
        </div>
        
        {/* Terminal Body */}
        <div className="p-6 md:p-10 font-mono text-sm md:text-base min-h-[400px] flex flex-col">
          <div className="text-accent mb-4 flex items-center">
            <span>{text}</span>
            <motion.span 
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="inline-block w-2 h-5 bg-accent ml-1"
            />
          </div>
          
          <div className="space-y-2 text-gray-300 mb-8 flex-1">
            {phase >= 1 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{logs[0]}</motion.div>}
            {phase >= 2 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{logs[1]}</motion.div>}
            {phase >= 3 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-400">{logs[2]}</motion.div>}
          </div>

          {/* Links Section */}
          {phase >= 4 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-4 mt-auto"
            >
              {links.map((link, i) => (
                <a 
                  key={i} 
                  href={link.url}
                  className="group relative px-6 py-3 bg-white/5 hover:bg-accent/10 border border-white/20 hover:border-accent/80 rounded transition-all duration-300 flex items-center gap-3 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-accent/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 text-white group-hover:text-accent transition-colors">{link.icon}</span>
                  <span className="relative z-10 text-white font-sans">{link.name}</span>
                </a>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
