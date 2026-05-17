import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Award, Trophy, Zap, GraduationCap, Flame, Star, CheckCircle2, Cpu, Shield, Globe, Layers, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

const skillCategories = [
  { name: "Languages", skills: ["C++", "Java", "JS", "Python"] },
  { name: "AI/Vision", skills: ["spaCy", "NLTK", "OpenCV", "Scikit"] },
  { name: "Backend", skills: ["Node", "Express", "Flask", "Django"] },
  { name: "Frontend", skills: ["React", "HTML", "CSS", "Next.js"] },
  { name: "Systems", skills: ["MongoDB", "MySQL", "AWS", "Git"] },
];

const achievements = [
  {
    year: "2026",
    title: "Build With India Grand Finale",
    desc: "Top 5,000 of 25,000 global teams. Shortlisted by Google for Bangalore finalists.",
    tag: "National Runner-up",
    icon: <Trophy />,
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    year: "2025",
    title: "Prime Code Champ Rank #327",
    desc: "Achieved elite status in TechGig's national coding marathon among thousands of developers.",
    tag: "Rank 327",
    icon: <Zap />,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    year: "2025",
    title: "Smart India Hackathon",
    desc: "Chosen to represent the engineering core at the national level hackathon (SIH).",
    tag: "National Finalist",
    icon: <Award />,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    year: "2025",
    title: "100 Days of Code",
    desc: "Completed extreme programming challenge with the CCE ACM Student Chapter.",
    tag: "Excellence Badge",
    icon: <Flame />,
    color: "bg-orange-500/10 text-orange-500",
  },
];

const certifications = [
  { title: "AWS Academy Graduate", issuer: "Cloud Foundations", date: "26", icon: <Globe size={18} /> },
  { title: "Ethical Hacker", issuer: "Cisco Networking", date: "25", icon: <Shield size={18} /> },
  { title: "CyberSecurity", issuer: "Cisco Networking", date: "25", icon: <Cpu size={18} /> },
  { title: "LaTeX Specialist", issuer: "IIT Bombay", date: "24", icon: <Layers size={18} /> },
];

function PhysicsSkills() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);

  useEffect(() => {
    if (!sceneRef.current) return;

    const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter;
    const engine = Engine.create();
    engineRef.current = engine;
    const world = engine.world;
    world.gravity.y = 0;

    const width = sceneRef.current.clientWidth;
    const height = 400;

    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width,
        height,
        wireframes: false,
        background: 'transparent',
      }
    });

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Walls
    const wallOptions = { isStatic: true, render: { visible: false } };
    Composite.add(world, [
      Bodies.rectangle(width / 2, -10, width, 20, wallOptions),
      Bodies.rectangle(width / 2, height + 10, width, 20, wallOptions),
      Bodies.rectangle(-10, height / 2, 20, height, wallOptions),
      Bodies.rectangle(width + 10, height / 2, 20, height, wallOptions),
    ]);

    // Create Balls
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
    const allSkills = skillCategories.flatMap(c => c.skills);
    
    allSkills.forEach((skill, i) => {
      const radius = 35 + skill.length * 2;
      const x = Math.random() * (width - 100) + 50;
      const y = Math.random() * (height - 100) + 50;
      
      const ball = Bodies.circle(x, y, radius, {
        restitution: 0.8,
        friction: 0.1,
        render: {
          fillStyle: 'rgba(24, 24, 27, 0.8)',
          strokeStyle: colors[i % colors.length],
          lineWidth: 2,
        },
      });

      // Simple label drawing would need canvas context, 
      // but Matter renderer doesn't natively support text well.
      // We'll use a hidden overlay or just rely on visual balls.
      // Better strategy: Use React for the UI and Matter just for the coords.
      Composite.add(world, ball);
    });

    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });

    Composite.add(world, mouseConstraint);

    return () => {
      Render.stop(render);
      Engine.clear(engine);
      runner.enabled = false;
      Render.stop(render);
      if (render.canvas) render.canvas.remove();
    };
  }, []);

  return (
    <div className="relative group">
      <div ref={sceneRef} className="w-full h-[400px] bg-surface-elevated/10 rounded-3xl border border-border-subtle overflow-hidden" />
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <span className="text-[10px] uppercase font-black tracking-[1em] text-text-main opacity-20">Interactive Physics Domain</span>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-blue text-xs font-black uppercase tracking-[0.4em] mb-4 block"
            >
              Technical Core
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-title mb-8"
            >
              Building with a precision mindset
            </motion.h2>
            <p className="text-text-main text-lg mb-12 max-w-lg leading-relaxed">
              My technical arsenal is carefully curated to bridge the gap between heavy automation and high-performance user interfaces.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              {skillCategories.slice(0, 4).map((cat, idx) => (
                <div key={cat.name} className="group">
                  <div className="text-[9px] uppercase font-black tracking-widest text-brand-blue mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                    {cat.name}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <span key={s} className="text-xs font-bold text-text-highlight">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <PhysicsSkills />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="py-32 bg-surface-dim/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-blue text-xs font-black uppercase tracking-[0.4em] mb-4"
          >
            Milestones
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
          >
            Career Trajectory
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Achievements Timeline */}
          <div className="space-y-6">
            {achievements.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-10 hover:border-brand-blue/40 transition-all duration-500 group relative bg-surface-elevated/50 backdrop-blur-3xl border-border-subtle overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute top-10 right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                  <div className="text-8xl font-black">{item.year}</div>
                </div>
                <div className="flex items-start gap-8 relative z-10">
                  <div className={`mt-1 p-5 rounded-[1.25rem] ${item.color} group-hover:scale-110 transition-transform duration-500 shadow-2xl`}>
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-blue opacity-50 mb-2 block">{item.tag}</span>
                    <h3 className="text-2xl font-bold text-text-highlight mb-4 group-hover:text-brand-blue transition-colors duration-300">{item.title}</h3>
                    <p className="text-text-main leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications Grid */}
          <div className="space-y-12">
            <h3 className="text-2xl font-bold text-text-highlight flex items-center gap-4">
              Strategic Certifications
              <span className="h-px bg-border-subtle flex-grow" />
            </h3>
            
            <div className="grid grid-cols-2 gap-6">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-8 hover:bg-surface-elevated/50 hover:border-brand-blue/30 transition-all duration-500 border-border-subtle bg-surface-elevated/50 backdrop-blur-2xl group flex flex-col h-full"
                >
                  <div className="text-brand-blue mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    {cert.icon}
                  </div>
                  <h4 className="font-bold text-text-highlight mb-2 leading-tight group-hover:text-brand-blue transition-colors">{cert.title}</h4>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border-subtle opacity-60 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] uppercase font-black tracking-[0.2em] text-text-main">{cert.issuer}</span>
                    <span className="text-[10px] font-mono text-brand-blue font-bold">20{cert.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
               whileHover={{ x: 10, backgroundColor: "rgba(16, 185, 129, 0.1)" }}
               className="glass-card p-10 mt-10 border-brand-green/20 bg-brand-green/5 backdrop-blur-2xl flex items-center justify-between cursor-pointer group transition-all duration-500"
            >
              <div>
                <h4 className="text-xl font-bold text-text-highlight mb-2">View Technical Stack</h4>
                <p className="text-sm text-text-main">See my 20+ specialized development credentials</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all">
                <ArrowRight size={24} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
