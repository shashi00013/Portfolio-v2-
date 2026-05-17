import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { GraduationCap, Calendar, MapPin, Mail, Phone, Github, Linkedin, Send, Sparkles, Command, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState, useRef } from "react";

const education = [
  {
    period: "2024 – 2027",
    degree: "B.Tech in Computer Science & Engineering",
    school: "Chandigarh College of Engineering, Jhanjeri",
    result: "CGPA: 8.00",
    location: "Mohali, Punjab",
    details: "Focusing on Intelligent Systems, Cloud Architecture, and Enterprise Web Scalability.",
  },
  {
    period: "2021 – 2024",
    degree: "Diploma in Civil Engineering",
    school: "Govt Polytechnic College, Barauni",
    result: "CGPA: 7.77",
    location: "Begusarai, Bihar",
    details: "Solid foundation in engineering principles and structural design logic.",
  },
  {
    period: "2021",
    degree: "Secondary School Examination",
    school: "Mahnar St Joseph's School",
    result: "Percentage: 75.8%",
    location: "Vaishali, Bihar",
    details: "Distinguished academic record with honors in Mathematics and Science.",
  },
];

export function Education() {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-blue text-xs font-black uppercase tracking-[0.4em] mb-4"
          >
            Academic Foundation
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
          >
            Evolution of expertise
          </motion.h2>
        </div>

        <div className="space-y-12">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-border-subtle group-hover:bg-brand-blue transition-colors duration-500" />
              <div className="glass-card ml-8 p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 group-hover:bg-surface-elevated/30 transition-all border-border-subtle">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 text-brand-blue text-[10px] font-black uppercase tracking-widest mb-4">
                    <Calendar size={14} /> {edu.period}
                  </div>
                  <h3 className="text-3xl font-bold text-text-highlight mb-4 group-hover:text-brand-blue transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-3 text-text-main font-bold mb-6 text-lg">
                    {edu.school} <span className="w-1 h-1 rounded-full bg-text-main/20" /> 
                    <span className="text-text-main/60 text-sm font-medium flex items-center gap-2">
                       <MapPin size={14} /> {edu.location}
                    </span>
                  </div>
                  <p className="text-text-main leading-relaxed opacity-70 border-l-2 border-brand-blue/20 pl-6 mt-4">
                    {edu.details}
                  </p>
                </div>
                <div className="lg:text-right shrink-0">
                  <div className="inline-flex flex-col px-8 py-4 bg-brand-blue/5 rounded-2xl border border-brand-blue/20">
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-blue opacity-50 mb-1">Result</span>
                    <span className="text-3xl font-display font-black text-text-highlight">{edu.result}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const contactLinks = [
  { label: "Direct Email", value: "sk5251476@gmail.com", href: "mailto:sk5251476@gmail.com", icon: <Mail /> },
  { label: "Voice/WhatsApp", value: "+91 6205900381", href: "tel:+916205900381", icon: <Phone /> },
  { label: "GitHub Systems", value: "github.com/shashi00013", href: "https://github.com/shashi00013", icon: <Github /> },
  { label: "LinkedIn Feed", value: "linkedin.com/in/shashi0013", href: "https://linkedin.com/in/shashi0013", icon: <Linkedin /> },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 2000);
  };

  return (
    <section id="contact" className="py-32 bg-surface-base relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-blue text-xs font-black uppercase tracking-[0.4em] mb-4 block"
            >
              Collaborate
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="section-title mb-8"
            >
              Ready to build the<br />next generation?
            </motion.h2>
            <p className="text-text-main text-lg mb-16 max-w-lg leading-relaxed font-medium">
              I'm actively seeking strategic internships and associate engineering roles where AI and modern full-stack architecture converge.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pb-12">
              {contactLinks.map((link) => (
                <motion.a 
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  className="glass-card p-6 border-border-subtle hover:border-brand-blue/30 group"
                >
                  <div className="w-12 h-12 bg-surface-elevated/50 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all">
                    {link.icon}
                  </div>
                  <div className="text-[9px] font-black uppercase tracking-widest text-text-main opacity-50 mb-1">{link.label}</div>
                  <div className="text-sm font-bold text-text-highlight truncate">{link.value}</div>
                </motion.a>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-blue to-brand-green opacity-20 blur-2xl -z-10" />
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="glass-card p-10 lg:p-16 border-border-subtle"
            >
              <form className="space-y-10" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-blue opacity-60">Identity</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full bg-surface-elevated/20 border-b border-border-subtle px-0 py-4 text-text-highlight focus:border-brand-blue outline-none transition-all placeholder:text-text-main/30 font-bold"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-blue opacity-60">Protocol</label>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full bg-surface-elevated/20 border-b border-border-subtle px-0 py-4 text-text-highlight focus:border-brand-blue outline-none transition-all placeholder:text-text-main/30 font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-blue opacity-60">Transmission</label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your mission..."
                    className="w-full bg-surface-elevated/20 border-b border-border-subtle px-0 py-4 text-text-highlight focus:border-brand-blue outline-none transition-all resize-none placeholder:text-text-main/30 font-bold"
                  />
                </div>

                <motion.button 
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                   className="w-full bg-brand-blue text-white py-6 rounded-[1.25rem] font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-4 shadow-2xl shadow-brand-blue/40 disabled:opacity-50 group overflow-hidden relative"
                   disabled={status !== "idle"}
                >
                  <AnimatePresence mode="wait">
                    {status === "idle" && (
                      <motion.div 
                        key="idle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center gap-4"
                      >
                        Execute Transmission <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </motion.div>
                    )}
                    {status === "sending" && (
                      <motion.div 
                        key="sending"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center gap-4"
                      >
                        Encrypting... <div className="w-5 h-5 border-2 border-border-subtle border-t-white rounded-full animate-spin" />
                      </motion.div>
                    )}
                    {status === "sent" && (
                      <motion.div 
                        key="sent"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center gap-4 text-brand-green"
                      >
                        Sent Successfully <Sparkles size={20} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-20 bg-surface-dim relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-20 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="font-display text-2xl font-black text-text-highlight tracking-widest block mb-8">
              SHASHI<span className="text-brand-blue">KUMAR</span>
            </a>
            <p className="text-text-main font-medium leading-relaxed max-w-sm mb-10 opacity-60">
              Architecting high-performance digital systems with intelligence and precision. Focused on the intersection of AI and scalable web infrastructure.
            </p>
            <div className="flex gap-4">
               {['GitHub', 'LinkedIn', 'X', 'Mail'].map(item => (
                 <a key={item} href="#" className="text-[10px] font-black uppercase tracking-widest text-text-main hover:text-brand-blue transition-colors">
                   {item}
                 </a>
               ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 col-span-2">
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-text-highlight mb-10">Navigation</h4>
              <ul className="space-y-6">
                {['Experience', 'Projects', 'Academic', 'Capabilities'].map(item => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-text-main hover:text-brand-blue transition-colors font-bold text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-text-highlight mb-10">System Status</h4>
              <div className="glass-card p-8 bg-surface-dim/50 border-border-subtle space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-text-main opacity-50 uppercase">Network</span>
                  <span className="flex items-center gap-2 text-[10px] font-black text-brand-green uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" /> Operational
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-text-main opacity-50 uppercase">Region</span>
                  <span className="text-[10px] font-black text-text-main uppercase tracking-widest">IN-NORTH-1</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-text-main opacity-50 uppercase">Version</span>
                  <span className="text-[10px] font-black text-text-main uppercase tracking-widest">4.1.0-STABLE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-20 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-text-main opacity-30">© 2026 Shashi Kumar</span>
            <div className="w-10 h-px bg-surface-elevated/50" />
            <span className="text-[10px] font-black uppercase tracking-widest text-text-main opacity-30">Handcrafted with precision</span>
          </div>
          
          <div className="flex items-center gap-4 text-text-main/20 text-[10px] font-black uppercase tracking-[0.4em]">
             Built for performance <Command size={14} className="text-brand-blue" />
          </div>
        </div>
      </div>
    </footer>
  );
}
