import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Code2, BrainCircuit, Eye, Terminal, Github, ExternalLink, ArrowUpRight, Smartphone, Zap, Bot, Globe } from "lucide-react";
import { useRef, useState } from "react";

const services = [
  {
    title: "Intelligence & AI",
    description: "Developing custom NLP pipelines, LLM-powered applications, and visual recognition systems that solve real-world complexities.",
    icon: <Bot className="w-8 h-8" />,
    skills: ["Google Gemini", "spaCy", "scikit-learn", "OpenCV"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Strategic Engineering",
    description: "Architecting high-performance full-stack ecosystems with React, Node.js, and distributed database systems.",
    icon: <Globe className="w-8 h-8" />,
    skills: ["React 19", "Node.js", "Express", "Distributed DB"],
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Product Experience",
    description: "Engineering immersive, smooth-scrolling visual experiences with motion design and precision-focused UI performance.",
    icon: <Zap className="w-8 h-8" />,
    skills: ["Framer Motion", "GSAP", "Three.js", "Motion Design"],
    color: "from-amber-500/20 to-orange-500/20",
  },
];

const projects = {
  featured: {
    title: "AI Resume Intelligence",
    subtitle: "Enterprise-grade NLP platform",
    description: "A sophisticated NLP-powered engine that transforms static resumes into actionable intelligence. Optimized for high-volume recruitment with advanced skill extraction and career path predictive modeling.",
    impact: "85% reduction in manual screening time",
    stack: ["Python", "Gemini AI", "spaCy", "Streamlit", "SQLite"],
    image: "https://images.unsplash.com/photo-1586281380349-631531a744c2?q=80&w=2070&auto=format&fit=crop",
    terminal: [
      "$ resume-scan --deep-analyze",
      "✓ Entropy: 0.84 (High Compatibility)",
      "✓ Keywords: Distributed Systems, Cloud Architecture",
      "✓ Score: 94/100",
    ],
  },
  others: [
    {
      title: "Vision Attendance",
      category: "Computer Vision",
      description: "Autonomous biometric identification system utilizing facial geometry analysis for contactless entry management.",
      stack: ["Flask", "OpenCV", "Face-Rec", "Pandas"],
      image: "https://images.unsplash.com/photo-1551135049-8a33b5883817?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Placement Portal",
      category: "Full Stack",
      description: "A centralized recruitment hub managing the end-to-end placement lifecycle for 5000+ stakeholders.",
      stack: ["React", "Express", "MongoDB", "Redux"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    },
  ],
};

function TerminalWindow({ lines }: { lines: string[] }) {
  return (
    <div className="terminal-mockup border-border-subtle bg-surface-elevated/80 backdrop-blur-md">
      <div className="flex gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500/30" />
        <div className="w-3 h-3 rounded-full bg-amber-500/30" />
        <div className="w-3 h-3 rounded-full bg-emerald-500/30" />
      </div>
      <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
        {lines.map((line, i) => (
          <div key={i} className={line.startsWith("✓") ? "text-brand-green/80" : "text-text-main"}>
            <span className="text-brand-blue/40 mr-3">{i + 1}</span>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col mb-20">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-brand-blue text-xs font-black uppercase tracking-[0.4em] mb-4"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
          >
            Transforming vision into<br />scalable reality
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-full"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700`} />
              <div className="glass-card p-10 h-full flex flex-col hover:border-brand-blue/30 transition-all duration-500 relative bg-surface-base/50">
                <div className="mb-10 text-brand-blue group-hover:scale-110 transition-transform duration-500 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-text-highlight mb-4 group-hover:text-brand-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-text-main leading-relaxed mb-10 flex-grow opacity-80">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.skills.map((skill) => (
                    <span key={skill} className="text-[10px] uppercase font-bold tracking-widest text-text-highlight/50 bg-surface-elevated/50 border border-border-subtle px-3 py-1.5 rounded-lg whitespace-nowrap">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const containerRef = useRef(null);
  
  return (
    <section id="projects" className="py-32 bg-surface-dim/20" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-24 gap-8">
          <div className="flex flex-col">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-blue text-xs font-black uppercase tracking-[0.4em] mb-4"
            >
              Showcase
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-title"
            >
              Selected Archives
            </motion.h2>
          </div>
          <motion.a 
            href="https://github.com/shashi00013" 
            whileHover={{ scale: 1.05 }}
            className="hidden sm:flex items-center gap-3 text-sm font-bold text-text-main hover:text-white py-4 px-8 border border-border-subtle rounded-2xl backdrop-blur-md transition-all"
          >
            Explore All Systems <Github size={20} />
          </motion.a>
        </div>

        {/* Cinematic Featured Project */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] overflow-hidden group mb-20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent z-10" />
          <img 
            src={projects.featured.image} 
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.6] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2000ms] ease-out" 
          />
          
          <div className="relative z-20 grid lg:grid-cols-2 min-h-[600px] items-center p-8 lg:p-20">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-[1px] bg-brand-blue" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-blue">
                  Case Study Highlight
                </span>
              </div>
              <h3 className="text-4xl lg:text-6xl font-bold text-text-highlight mb-6 tracking-tighter">
                {projects.featured.title}
              </h3>
              <p className="text-text-main text-lg lg:text-xl mb-10 leading-relaxed font-medium">
                {projects.featured.description}
              </p>
              
              <div className="flex items-center gap-6 mb-12 border-l border-brand-blue/30 pl-6">
                <div className="text-sm">
                  <div className="text-brand-blue font-black uppercase text-[9px] tracking-widest mb-1">Impact</div>
                  <div className="text-text-highlight font-bold">{projects.featured.impact}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 items-center">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-brand-blue text-white px-10 py-5 rounded-2xl font-bold text-sm shadow-2xl shadow-brand-blue/30 flex items-center gap-3"
                >
                  Deep Dive <ArrowUpRight size={20} />
                </motion.button>
                <div className="flex items-center gap-4">
                  {projects.featured.stack.slice(0,3).map((s) => (
                    <span key={s} className="text-[10px] uppercase font-bold tracking-widest text-text-main">{s}</span>
                  ))}
                </div>
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="hidden lg:block lg:ml-auto w-full max-w-md"
            >
              <TerminalWindow lines={projects.featured.terminal} />
            </motion.div>
          </div>
        </motion.div>

        {/* Secondary Projects Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {projects.others.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
                e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
              }}
            >
              <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-8 border border-border-subtle shadow-2xl transition-all duration-700 group-hover:border-brand-blue/30 group-hover:shadow-brand-blue/10">
                {/* Cinematic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 group-hover:from-brand-blue/40 transition-colors duration-700" />
                <div 
                  className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.15), transparent 80%)`
                  }}
                />
                
                <img 
                  src={project.image} 
                  className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] brightness-90 group-hover:grayscale-0 group-hover:brightness-110 group-hover:scale-110 transition-all duration-1000 ease-out" 
                />

                <div className="absolute bottom-6 left-6 z-30 flex gap-2">
                  {project.stack.slice(0,2).map(s => (
                    <span key={s} className="px-4 py-2 bg-surface-elevated/40 backdrop-blur-xl rounded-xl text-[10px] font-black uppercase tracking-widest text-text-highlight border border-border-subtle group-hover:border-brand-blue/50 transition-colors duration-500">
                      {s}
                    </span>
                  ))}
                </div>
                
                {/* Scanning line for project cards */}
                <motion.div 
                  animate={{ left: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/5 to-transparent z-20 skew-x-[-20deg] pointer-events-none"
                />
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-blue mb-2">
                    {project.category}
                  </div>
                  <h4 className="text-3xl font-bold text-text-highlight mb-4 group-hover:text-brand-blue transition-colors tracking-tight">
                    {project.title}
                  </h4>
                  <p className="text-text-main font-medium leading-relaxed max-w-md opacity-70">
                    {project.description}
                  </p>
                </div>
                <div className="w-12 h-12 bg-surface-elevated/50 rounded-2xl flex items-center justify-center text-text-main group-hover:bg-brand-blue group-hover:text-white transition-all duration-500 border border-border-subtle">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
