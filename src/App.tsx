import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { Canvas } from '@react-three/fiber';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Philosophy } from './components/Philosophy';
import { AiLaboratory } from './components/Skills';
import { ProjectShowcase } from './components/Projects';
import { Vision } from './components/Vision';
import { ContactTerminal } from './components/Contact';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-screen bg-background">
      {/* 3D Canvas Background (Fixed) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#00F5FF" wireframe />
          </mesh>
        </Canvas>
      </div>

      {/* Scrollable DOM Overlay */}
      <main className="relative z-10 w-full flex flex-col">
        <Hero />
        <About />
        <Education />
        <Philosophy />
        <AiLaboratory />
        <ProjectShowcase />
        <Vision />
        <ContactTerminal />
        <Footer />
      </main>
    </div>
  );
}

export default App;
