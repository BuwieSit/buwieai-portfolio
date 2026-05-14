import { useEffect, useRef, useState } from 'react';
import { Search, Terminal, Command, Clock, Wifi, Sparkles, MoveRight, Layers, Briefcase, Zap, FileText, Mail } from 'lucide-react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import { useSearch } from './hooks/useSearch';
import { ResultCard } from './components/ResultCard';
import { ContactForm } from './components/ContactForm';

function App() {
  const { query, setQuery, results } = useSearch();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(0, { stiffness: 1000, damping: 50 });
  const cursorY = useSpring(0, { stiffness: 1000, damping: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hasQuery = query.trim().length > 0;

  const suggestions = [
    { label: 'Projects', icon: <Layers size={14} />, color: 'text-purple-400' },
    { label: 'Roles', icon: <Briefcase size={14} />, color: 'text-blue-400' },
    { label: 'Skills', icon: <Zap size={14} />, color: 'text-amber-400' },
    { label: 'Resume', icon: <FileText size={14} />, color: 'text-rose-400' },
    { label: 'Connect', icon: <Mail size={14} />, color: 'text-emerald-400' },
  ];

  const scrollToContact = () => {
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen cursor-none overflow-x-hidden">
      <motion.div 
        className={`custom-cursor ${isHovering ? 'cursor-hover' : ''}`}
        style={{ x: cursorX, y: cursorY }}
      />

      <div className="aurora-container">
        <div className="aurora-blob" />
        <div className="aurora-blob aurora-blob-2" />
      </div>
      <div className="noise-overlay" />

      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-10 py-10 mix-blend-difference pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-5 pointer-events-auto"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-[1.2rem] bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            <Terminal size={24} strokeWidth={3} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black uppercase tracking-[-0.08em] text-white leading-none">Buhawie</span>
            <span className="text-[10px] font-mono font-black tracking-[0.5em] text-zinc-600 uppercase mt-1">Core Engine v4.0</span>
          </div>
        </motion.div>
        
        <div className="flex items-center gap-8 pointer-events-auto">
          <div className="hidden items-center gap-6 md:flex">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-zinc-500 uppercase">Local Time</span>
              <div className="flex items-center gap-2">
                <Clock size={12} strokeWidth={2.5} className="text-zinc-600" />
                <span className="text-xs font-bold text-white tracking-widest">{time}</span>
              </div>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-zinc-600 uppercase">Status</span>
              <div className="flex items-center gap-2">
                <Wifi size={12} strokeWidth={2.5} className="text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]" />
                <span className="text-xs font-bold text-white tracking-widest uppercase italic">Secure</span>
              </div>
            </div>
          </div>
          <button 
            onClick={() => searchInputRef.current?.focus()}
            className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/5 px-6 py-3 text-xs font-black tracking-widest text-zinc-400 backdrop-blur-3xl transition-all hover:bg-white/10 hover:border-white/20"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <Command size={14} strokeWidth={3} />
            <span>K</span>
          </button>
        </div>
      </nav>

      <main className="relative z-10 flex min-h-screen flex-col items-center pt-[32vh]">
        <motion.div 
          layout
          className="w-full max-w-5xl px-8"
          transition={{ type: "spring", damping: 40, stiffness: 250 }}
        >
          <motion.div 
            layout
            animate={{ 
              scale: hasQuery ? 0.9 : 1,
              opacity: hasQuery ? 0.3 : 1,
              y: hasQuery ? -100 : 0,
              filter: hasQuery ? "blur(10px)" : "blur(0px)"
            }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[10px] font-black tracking-[0.3em] uppercase mb-10"
            >
              <Sparkles size={14} />
              <span>Personal Knowledge Base v2026</span>
            </motion.div>
            <h1 className="mb-8 text-[clamp(4rem,14vw,12rem)] font-black leading-[0.75] tracking-[-0.08em] text-white">
              SANTOS<br/>
              <span className="bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-900 bg-clip-text text-transparent">INTERFACE</span>
            </h1>
          </motion.div>

          <div className="relative group mx-auto max-w-4xl">
            <div className="absolute -inset-[3px] rounded-[3rem] bg-gradient-to-r from-blue-600/0 via-blue-500/50 to-purple-600/0 opacity-0 blur-2xl transition-opacity duration-1000 group-focus-within:opacity-100" />
            <div className="relative flex items-center">
              <Search className="absolute left-10 text-zinc-700 transition-all duration-700 group-focus-within:text-blue-500 group-focus-within:scale-110" size={28} strokeWidth={3} />
              <input
                ref={searchInputRef}
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Query a role, skill, or project..."
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="h-28 w-full rounded-[2.8rem] border border-white/5 bg-zinc-950/40 px-24 text-3xl font-bold tracking-tighter text-white placeholder:text-zinc-800 focus:border-white/10 focus:outline-none focus:ring-[15px] focus:ring-blue-500/5 transition-all duration-700 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
              />
              <div className="absolute right-10 flex h-10 items-center gap-2 rounded-xl bg-white/5 px-4 text-[10px] font-black tracking-widest text-zinc-600 uppercase border border-white/5">
                <span>Enter</span>
                <MoveRight size={12} strokeWidth={3} />
              </div>
            </div>

            {/* Quick Suggestions - Shown when query is empty */}
            <AnimatePresence>
              {!hasQuery && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mt-12 flex flex-wrap justify-center gap-4 px-4"
                >
                  <span className="w-full text-center text-[10px] font-mono font-black tracking-[0.4em] text-zinc-700 uppercase mb-2">Suggested Queries</span>
                  {suggestions.map((s, i) => (
                    <motion.button
                      key={s.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={() => s.label === 'Connect' ? scrollToContact() : setQuery(s.label.toLowerCase())}
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                      className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/5 px-6 py-4 text-[11px] font-black tracking-widest text-zinc-400 uppercase transition-all hover:bg-white/10 hover:border-white/20 hover:text-white"
                    >
                      <span className={s.color}>{s.icon}</span>
                      {s.label}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <section className="mt-24 w-full max-w-7xl px-8 pb-40">
          <AnimatePresence mode="popLayout">
            {hasQuery && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3"
              >
                {results.length > 0 ? (
                  results.map((res, idx) => (
                    <div 
                      key={res.item.id} 
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    >
                      <ResultCard 
                        item={res.item} 
                        index={idx} 
                        matches={res.matches}
                      />
                    </div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="col-span-full flex flex-col items-center justify-center rounded-[4rem] border border-white/5 bg-white/[0.02] py-48 backdrop-blur-[100px]"
                  >
                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-zinc-800">
                      <Search size={32} strokeWidth={2.5} />
                    </div>
                    <p className="font-mono text-xs font-black tracking-[0.8em] text-zinc-700 uppercase">
                      No matching records found.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <ContactForm />
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between p-12 mix-blend-difference pointer-events-none">
        <div className="flex items-center gap-5">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-black tracking-[0.2em] text-zinc-600 uppercase">System Integrity</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="h-1 w-8 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
              <div className="h-1 w-8 rounded-full bg-zinc-800" />
              <div className="h-1 w-8 rounded-full bg-zinc-800" />
            </div>
          </div>
        </div>
        <div className="hidden text-[10px] font-mono font-black tracking-[0.6em] text-zinc-800 uppercase md:block italic">
          &bull; Built by Buhawie Santos &bull; MMXXVI
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-mono font-black tracking-[0.2em] text-zinc-600 uppercase">Architecture</span>
          <span className="text-xs font-bold text-zinc-500 mt-1 tracking-widest">TS-VITE-FMR</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
