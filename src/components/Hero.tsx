import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useState, useMemo, useEffect } from "react";
import profilePic from "../assets/images/profile_pic.jpg";

function SequentialTypewriter() {
  const lines = useMemo(() => [
    { text: "CRAFTING", className: "" },
    { text: "DIGITAL", className: "text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-violet-500 to-brand-blue animate-gradient-x drop-shadow-[0_0_20px_rgba(239,68,68,0.3)]" },
    { text: "EXPERIENCES", className: "" }
  ], []);
  
  const [displayedTexts, setDisplayedTexts] = useState<string[]>(["", "", ""]);
  const [phase, setPhase] = useState<'typing' | 'waiting' | 'deleting'>('typing');
  const [activeLine, setActiveLine] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    let timer: any;

    const tick = () => {
      if (phase === 'typing') {
        if (charIndex < lines[activeLine].text.length) {
          setDisplayedTexts(prev => {
            const next = [...prev];
            next[activeLine] = lines[activeLine].text.slice(0, charIndex + 1);
            return next;
          });
          setCharIndex(prev => prev + 1);
        } else {
          if (activeLine < lines.length - 1) {
            setActiveLine(prev => prev + 1);
            setCharIndex(0);
          } else {
            setPhase('waiting');
          }
        }
      } else if (phase === 'deleting') {
        if (charIndex > 0) {
          setDisplayedTexts(prev => {
            const next = [...prev];
            next[activeLine] = lines[activeLine].text.slice(0, charIndex - 1);
            return next;
          });
          setCharIndex(prev => prev - 1);
        } else {
          if (activeLine > 0) {
            setActiveLine(prev => prev - 1);
            setCharIndex(lines[activeLine - 1].text.length);
          } else {
            setPhase('typing');
            setActiveLine(0);
            setCharIndex(0);
          }
        }
      }
    };

    if (phase === 'waiting') {
      timer = setTimeout(() => {
        setPhase('deleting');
        setActiveLine(lines.length - 1);
        setCharIndex(lines[lines.length - 1].text.length);
      }, 5000);
    } else {
      timer = setTimeout(tick, phase === 'typing' ? 100 : 50);
    }

    return () => clearTimeout(timer);
  }, [phase, activeLine, charIndex, lines]);

  return (
    <>
      {lines.map((line, i) => (
        <span 
          key={i} 
          className={`block relative ${line.className}`}
        >
          {displayedTexts[i]}
          {((activeLine === i && phase !== 'waiting') || (phase === 'waiting' && i === lines.length - 1)) && (
            <motion.span 
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="inline-block w-1 h-12 md:h-16 bg-red-500 ml-1 mb-[-4px]"
            />
          )}
        </span>
      ))}
    </>
  );
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null!);
  
  const sphere = useMemo(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const r = 1.5;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

const stats = [
  { label: "Projects", value: "3+" },
  { label: "CGPA", value: "8.00" },
  { label: "Hackathon", value: "Top 5K" },
  { label: "Days Code", value: "100" },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10 bg-surface-base">
        <div className="glow-mesh opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/5 via-transparent to-brand-blue/5" />
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ParticleField />
        </Canvas>
        
        {/* Cinematic Scanlines */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_2px,3px_100%] z-10" />
        
        {/* Floating Ember Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: "110%", 
                opacity: 0,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                y: "-10%", 
                opacity: [0, 0.4, 0],
                x: (Math.random() * 100 - 10) + "%"
              }}
              transition={{ 
                duration: Math.random() * 10 + 5, 
                repeat: Infinity, 
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute w-1 h-1 bg-red-500 rounded-full blur-[1px] shadow-[0_0_10px_#ef4444]"
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ y: y1, opacity }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-blue/5 border border-brand-blue/20 rounded-full mb-8 backdrop-blur-md"
            >
              <Sparkles size={14} className="text-brand-blue animate-pulse" />
              <span className="text-[10px] font-bold text-brand-blue tracking-[0.2em] uppercase">
                Currently building the future
              </span>
            </motion.div>

            <h1 className="font-display text-6xl md:text-8xl font-bold text-text-highlight mb-8 leading-[0.95] tracking-tighter">
              <SequentialTypewriter />
            </h1>

            <div className="flex flex-col gap-4 mb-10">
              <p className="text-xl md:text-2xl font-medium text-text-highlight/80 max-w-xl">
                Shashi Kumar — Full Stack Developer specializing in intelligent systems and high-performance web architecture.
              </p>
              <p className="text-text-main text-lg max-w-lg leading-relaxed">
                Transforming complex problems into elegant, user-centric solutions with a focus on AI integration and scalable backend systems.
              </p>
            </div>

            <div className="flex flex-wrap gap-5 mb-16">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-text-highlight text-surface-base px-10 py-5 rounded-2xl font-bold hover:bg-brand-blue hover:text-white transition-all duration-500 flex items-center gap-3 shadow-2xl shadow-white/5"
              >
                Explore Works
                <ArrowRight size={20} />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-surface-elevated/50 backdrop-blur-md text-text-highlight border border-border-subtle px-10 py-5 rounded-2xl font-bold hover:bg-surface-elevated transition-all duration-500"
              >
                Get in Touch
              </motion.a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-12 pt-10 border-t border-border-subtle">
              {stats.map((stat) => (
                <div key={stat.label} className="group">
                  <div className="text-3xl font-display font-bold text-text-highlight group-hover:text-brand-blue transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-text-main uppercase tracking-[0.2em] font-black mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Profile Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "circOut", delay: 0.2 }}
            className="relative hidden lg:block"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              e.currentTarget.style.setProperty("--x", `${x * 20}px`);
              e.currentTarget.style.setProperty("--y", `${y * 20}px`);
            }}
          >
            <motion.div 
              style={{ x: "var(--x)", y: "var(--y)" }}
              className="relative aspect-[4/5] rounded-[2rem] glass-card p-3 group transition-transform duration-200 ease-out"
            >
              <div className="absolute inset-3 rounded-[1.5rem] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-blue/5 to-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.1),transparent_70%)] z-10" />
                
                {/* AI Scanning Bar */}
                <motion.div 
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-px bg-brand-blue/50 shadow-[0_0_15px_#3b82f6] z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <img
                  src={profilePic}
                  alt="Shashi Kumar"
                  className="w-full h-full object-cover object-top rounded-[1.5rem] grayscale-[0.2] transition-all duration-1000 ease-out group-hover:grayscale-0 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Digital Grid Overlay */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-0 group-hover:opacity-10 transition-opacity z-10 pointer-events-none mix-blend-overlay" />
              </div>

              {/* Floating Tech Badges */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 glass-card p-6 shadow-2xl backdrop-blur-xl border-brand-blue/30 z-30"
              >
                <div className="flex items-center gap-4 text-brand-blue">
                  < Sparkles size={24} />
                  <div className="text-left">
                    <div className="text-[10px] uppercase font-black tracking-widest leading-none mb-1 opacity-50">Status</div>
                    <div className="text-sm font-bold text-text-highlight leading-none">Open for Work</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-6 -left-6 glass-card p-5 flex flex-col gap-5 shadow-2xl backdrop-blur-xl z-30"
              >
                <a href="https://github.com/shashi00013" target="_blank" className="text-text-main hover:text-brand-blue transition-colors">
                  <Github size={22} />
                </a>
                <a href="https://linkedin.com/in/shashi0013" target="_blank" className="text-text-main hover:text-brand-blue transition-colors">
                  <Linkedin size={22} />
                </a>
                <a href="mailto:sk5251476@gmail.com" className="text-text-main hover:text-brand-blue transition-colors">
                  <Mail size={22} />
                </a>
              </motion.div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-40 h-40 bg-brand-blue/10 blur-[100px] rounded-full -z-10" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-brand-green/5 blur-[120px] rounded-full -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] font-bold text-text-main uppercase tracking-[0.4em] origin-center rotate-90 translate-y-8">Scroll</span>
        <div className="w-px h-24 bg-gradient-to-b from-text-main/20 via-text-main/50 to-transparent" />
      </motion.div>
    </section>
  );
}
