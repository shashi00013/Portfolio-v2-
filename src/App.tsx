/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { Services, Projects } from "./components/Projects";
import { Skills, Achievements } from "./components/Career";
import { Education, Contact, Footer } from "./components/ContactSection";
import Chatbot from "./components/Chatbot";
import Lenis from "lenis";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";

function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center p-12"
    >
      <div className="w-full max-w-sm space-y-8">
        <div className="flex justify-between items-end">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-2xl font-black text-text-highlight tracking-widest"
          >
            SHASHI<span className="text-brand-blue">KUMAR</span>
          </motion.div>
          <div className="text-brand-blue font-mono font-bold text-sm tracking-widest">
            {Math.floor(progress)}%
          </div>
        </div>
        
        <div className="h-px w-full bg-white/10 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-brand-blue"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-widest text-text-main/50">
          <span>Booting Systems...</span>
          <span>Core v4.1.0</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);


    return () => {
      lenis.destroy();
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);



  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
      ) : (
        <motion.main 
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-surface-base selection:bg-brand-blue/30 overflow-x-hidden min-h-screen transition-colors duration-500 relative"
        >
          <div className="noise-overlay" />
          <motion.div 
            className="cursor-follower hidden md:block" 
            style={{
              left: cursorXSpring,
              top: cursorYSpring,
            }}
          />
          
          <Navbar />
          
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <Hero />
          </motion.div>
          
          <div className="space-y-32 md:space-y-64 pb-32">
            <Services />
            <Projects />
            <Skills />
            <Achievements />
            <Education />
            <Contact />
          </div>
          
          <Footer />
          <Chatbot />
        </motion.main>
      )}
    </AnimatePresence>
  );
}

