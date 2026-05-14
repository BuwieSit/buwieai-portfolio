import { motion } from 'framer-motion';
import { Briefcase, Folder, Zap, ArrowRight, FileText, Download } from 'lucide-react';
import type { BioEntry } from '../types';

interface ResultCardProps {
  item: BioEntry;
  index: number;
  matches: readonly any[];
}

export function ResultCard({ item, index, matches }: ResultCardProps) {
  const icons = {
    role: <Briefcase className="w-4 h-4 text-blue-400" />,
    project: <Folder className="w-4 h-4 text-purple-400" />,
    skill: <Zap className="w-4 h-4 text-amber-400" />,
    resume: <FileText className="w-4 h-4 text-rose-400" />,
  };

  const highlight = (text: string, key: string) => {
    const match = matches.find((m) => m.key === key);
    if (!match || !match.indices) return text;

    const indices = match.indices;
    let highlightedText = [];
    let lastIndex = 0;

    indices.forEach(([start, end]: [number, number], i: number) => {
      highlightedText.push(text.slice(lastIndex, start));
      highlightedText.push(
        <span key={i} className="text-blue-400 underline decoration-blue-500/50 underline-offset-4 decoration-2">
          {text.slice(start, end + 1)}
        </span>
      );
      lastIndex = end + 1;
    });
    highlightedText.push(text.slice(lastIndex));
    return highlightedText;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: { delay: index * 0.03, type: "spring", damping: 25, stiffness: 200 }
      }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-3xl border border-white/5 bg-zinc-950/40 p-8 backdrop-blur-2xl transition-all duration-300 hover:border-white/10 hover:bg-zinc-900/40"
    >
      {/* Decorative Glow */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl transition-opacity group-hover:opacity-100" />
      
      <div className="relative z-10">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-white/5 transition-colors group-hover:bg-white/10">
              {icons[item.type]}
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold tracking-[0.3em] text-zinc-600 uppercase">
                {item.type}
              </span>
              <h3 className="text-lg font-bold tracking-tight text-white/90">
                {highlight(item.title, 'title')}
              </h3>
            </div>
          </div>
          <motion.div 
            whileHover={{ x: 3 }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/5 text-zinc-600 transition-colors group-hover:text-white"
          >
            <ArrowRight size={14} />
          </motion.div>
        </div>

        {item.organization && (
          <div className="mb-4 flex items-center gap-2">
            <span className="h-[1px] w-4 bg-zinc-800" />
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              {highlight(item.organization, 'organization')}
            </p>
          </div>
        )}

        <p className="mb-8 text-sm leading-relaxed text-zinc-400 font-light">
          {highlight(item.description, 'description')}
        </p>

        {item.url && (
          <motion.a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            download={item.type === 'resume'}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`mb-8 flex items-center justify-center gap-2 rounded-xl py-3 text-[10px] font-black tracking-[0.2em] uppercase border transition-all ${
              item.type === 'resume' 
              ? 'bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500/20 hover:border-rose-500/40' 
              : 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/40'
            }`}
          >
            {item.type === 'resume' ? (
              <>
                <span>Download Resume</span>
                <Download size={12} strokeWidth={3} />
              </>
            ) : (
              <>
                <span>Live Preview</span>
                <ArrowRight size={12} strokeWidth={3} />
              </>
            )}
          </motion.a>
        )}

        {item.tags && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-1 text-[10px] font-medium tracking-tight text-zinc-500 transition-colors hover:text-blue-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {item.period && (
        <div className="absolute bottom-8 right-8 text-[9px] font-mono tracking-widest text-zinc-700">
          [{item.period}]
        </div>
      )}
    </motion.div>
  );
}
