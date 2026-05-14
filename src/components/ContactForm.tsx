import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import emailjs from '@emailjs/browser';

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [selectedCategory, setSelectedCategory] = useState('General Say Hi');

  const categories = ['Project Inquiry', 'Job Opportunity', 'Technical Question', 'General Say Hi'];

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // IMPORTANT: Replace these with your real EmailJS IDs
    emailjs.sendForm(
      'YOUR_SERVICE_ID', 
      'YOUR_TEMPLATE_ID', 
      form.current!, 
      'YOUR_PUBLIC_KEY'
    )
      .then(() => {
        setStatus('success');
        form.current?.reset();
        setTimeout(() => setStatus('idle'), 5000);
      }, (error) => {
        console.error('EmailJS Error:', error);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      });
  };

  return (
    <motion.section 
      id="contact-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full max-w-4xl mx-auto mt-20 mb-40 px-8"
    >
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[3rem] blur-3xl opacity-50 group-hover:opacity-100 transition duration-1000" />
        
        <div className="relative glass-panel rounded-[3rem] p-12 overflow-hidden">
          <div className="flex flex-col md:flex-row gap-12">
            
            {/* Left Side: Info */}
            <div className="md:w-1/3">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                  <Mail size={20} />
                </div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Connect</h2>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed font-light mb-8 italic">
                Ready to start a new project or discuss opportunities? Let's build something extraordinary.
              </p>
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono font-black tracking-[0.3em] text-zinc-600 uppercase mb-1">Response Time</span>
                  <span className="text-xs font-bold text-zinc-300 tracking-widest">&lt; 24 Hours</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono font-black tracking-[0.2em] text-zinc-600 uppercase mb-1">Status</span>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-emerald-500 tracking-widest uppercase italic">Accepting Inquiries</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <form ref={form} onSubmit={sendEmail} className="md:w-2/3 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-black tracking-[0.3em] text-zinc-600 uppercase ml-4">Full Name</label>
                  <input 
                    required 
                    name="user_name"
                    placeholder="John Doe"
                    className="w-full h-14 bg-white/5 border border-white/5 rounded-2xl px-6 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-blue-500/40 focus:ring-4 focus:ring-blue-500/5 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-black tracking-[0.3em] text-zinc-600 uppercase ml-4">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    name="user_email"
                    placeholder="john@example.com"
                    className="w-full h-14 bg-white/5 border border-white/5 rounded-2xl px-6 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-blue-500/40 focus:ring-4 focus:ring-blue-500/5 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono font-black tracking-[0.3em] text-zinc-600 uppercase ml-4">Purpose / Category</label>
                <div className="flex flex-wrap gap-2 p-2 rounded-2xl bg-white/5 border border-white/5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all border ${
                        selectedCategory === cat 
                        ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/20' 
                        : 'bg-zinc-950/40 border-white/5 text-zinc-500 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                  <input type="hidden" name="category" value={selectedCategory} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono font-black tracking-[0.3em] text-zinc-600 uppercase ml-4">Transmission</label>
                <textarea 
                  required 
                  name="message"
                  rows={4}
                  placeholder="Enter your message sequence..."
                  className="w-full bg-white/5 border border-white/5 rounded-2xl p-6 text-sm text-white placeholder:text-zinc-700 focus:outline-none focus:border-blue-500/40 focus:ring-4 focus:ring-blue-500/5 transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full h-14 rounded-2xl bg-blue-600 text-white font-black tracking-[0.3em] uppercase text-xs flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20 hover:bg-blue-500 transition-all disabled:opacity-50"
              >
                {status === 'sending' ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                    <AlertCircle size={18} />
                  </motion.div>
                ) : status === 'success' ? (
                  <div className="flex items-center gap-2">
                    <span>Transmitted</span>
                    <CheckCircle2 size={18} />
                  </div>
                ) : status === 'error' ? (
                  <div className="flex items-center gap-2">
                    <span>Transmission Failed</span>
                    <AlertCircle size={18} />
                  </div>
                ) : (
                  <>
                    <span>Execute Send</span>
                    <Send size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </div>

          <AnimatePresence>
            {status === 'success' && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-x-0 bottom-0 p-4 bg-emerald-500 text-white text-[10px] font-black tracking-[0.5em] text-center uppercase"
              >
                Message Received by SANTOS CORE ENGINE // Secure Channel Established
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
