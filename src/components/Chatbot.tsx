import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Bot, User, Loader2, Sparkles, Brain, Shrink } from "lucide-react";

interface Message {
  role: "user" | "bot";
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Yo! 👋 I'm Monkey D. Luffy, the Captain of this ship! I'm here at Shashi's port to help you navigate through our Digital Ocean. Shishishi!" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    // Format history for Gemini
    const history = messages.map(msg => ({
      role: msg.role === "bot" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history }),
      });

      const data = await response.json();
      if (data.response) {
        setMessages((prev) => [...prev, { role: "bot", content: data.response }]);
      } else {
        throw new Error(data.error || "Failed to get response");
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: "Protocol error. My neural core is resetting. Please retry." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, y: 50, filter: "blur(10px)" }}
            className="glass-card mb-6 w-[320px] h-[480px] flex flex-col shadow-[0_0_50px_rgba(59,130,246,0.15)] border-border-subtle overflow-hidden bg-surface-base/90 backdrop-blur-3xl"
          >
            {/* Pirate Header */}
            <div className="p-6 bg-gradient-to-r from-red-600/20 to-brand-green/10 border-b border-border-subtle flex items-center justify-between relative group overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-transparent to-transparent opacity-50" />
               <div className="flex items-center gap-4 relative z-10">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-red-600/20 flex items-center justify-center border border-red-600/30 overflow-hidden relative">
                    <img 
                      src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmwxamJhM2t4aDRmczE1cnk5Y3poZDFsbmp5d3E2eW9xZzg4am5rZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VApOqITOXZAd2/giphy.gif" 
                      alt="Monkey D. Luffy" 
                      className="w-full h-full object-contain scale-125"
                    />
                    <motion.div 
                      animate={{ y: [0, 48, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-x-0 h-px bg-red-500/50 shadow-[0_0_10px_#ef4444] z-20"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-brand-green rounded-full border-2 border-zinc-950 animate-pulse z-30" />
                </div>
                <div>
                  <div className="text-sm font-black text-text-highlight uppercase tracking-[0.2em] leading-none mb-1">MONKEY D. LUFFY</div>
                  <div className="text-[9px] text-red-500 uppercase font-bold tracking-widest flex items-center gap-2">
                    <Sparkles size={10} /> Captain Online
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-text-main/50 hover:text-white transition-colors p-2"
              >
                <Shrink size={18} />
              </button>
            </div>

            {/* Neural Feed */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar custom-scrollbar">
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {[
                    "One Piece found?",
                    "Analyze my Skills!",
                    "Who are you?",
                    "Meet the Crew"
                  ].map((action) => (
                    <button
                      key={action}
                      onClick={() => {
                        const fakeEvent = { preventDefault: () => {} } as FormEvent;
                        setInput(action);
                        setTimeout(() => handleSubmit(fakeEvent), 10);
                      }}
                      className="text-[10px] font-bold px-3 py-1.5 rounded-lg bg-red-600/10 text-red-500 border border-red-600/20 hover:bg-red-600/20 transition-colors"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-5 py-4 rounded-2xl text-[13px] leading-relaxed font-medium ${
                      msg.role === "user"
                        ? "bg-brand-blue text-white rounded-tr-none shadow-xl shadow-brand-blue/20"
                        : "glass-card bg-surface-elevated/50 text-text-main border-border-subtle rounded-tl-none"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-surface-elevated/50 px-5 py-4 rounded-2xl rounded-tl-none border border-border-subtle">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                          className="w-1.5 h-1.5 bg-brand-blue rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Cyber Input */}
            <form onSubmit={handleSubmit} className="p-6 pt-0 mt-auto">
              <div className="relative group">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask your guide..."
                  className="w-full bg-surface-elevated/50 border border-border-subtle rounded-2xl py-5 pl-6 pr-16 text-sm text-text-highlight focus:border-brand-blue/50 focus:bg-surface-elevated/50 outline-none transition-all placeholder:text-text-main/20 font-bold"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center hover:brightness-110 transition-all disabled:opacity-30 disabled:grayscale"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-4 text-[9px] font-black uppercase tracking-widest text-text-main opacity-20">
                <span>Shift + Enter for multi-line</span>
                <div className="w-1 h-1 rounded-full bg-text-main" />
                <span>Powered by Gemini 2.0</span>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-18 h-18 rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-500 relative group overflow-hidden border-2 ${
          isOpen ? "bg-white text-zinc-950 border-white" : "bg-red-600 text-white border-red-600/30"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? <X size={28} /> : (
          <img 
            src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmwxamJhM2t4aDRmczE1cnk5Y3poZDFsbmp5d3E2eW9xZzg4am5rZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VApOqITOXZAd2/giphy.gif" 
            alt="Luffy" 
            className="w-14 h-14 object-contain drop-shadow-lg scale-110"
          />
        )}
        {!isOpen && (
          <motion.span 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-brand-green rounded-full border-[3px] border-zinc-950" 
          />
        )}
      </motion.button>
    </div>
  );
}
