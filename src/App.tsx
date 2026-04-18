/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Cpu, 
  Globe, 
  ShieldCheck, 
  Terminal, 
  ArrowRight,
  BookOpen,
  Github,
  Zap
} from 'lucide-react';
import { transpile, QAMANI_KEYWORDS } from './qamani-service';

export default function App() {
  const [qamaniCode, setQamaniCode] = useState<string>(
    `## QAMANI Sovereign Example\n` +
    `legacy greet(name):\n` +
    `    display("Welcome to the Empire, " + name)\n\n` +
    `مهمة تحية(الاسم):\n` +
    `    اطبع("مرحباً بك في المنظومة، " + الاسم)\n\n` +
    `formula truth:\n` +
    `    greet("Sovereign User")\n` +
    `    تحية("المستخدم القماني")`
  );
  
  const [pythonCode, setPythonCode] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'editor' | 'blueprint'>('editor');

  useEffect(() => {
    setPythonCode(transpile(qamaniCode));
  }, [qamaniCode]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* Header */}
      <header className="border-b border-[#D4AF37]/20 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#D4AF37] flex items-center justify-center rounded-none transform rotate-45 shadow-lg shadow-[#D4AF37]/20">
            <Cpu className="text-black transform -rotate-45" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tighter text-[#D4AF37]">
              QAMANI <span className="text-white">SOVEREIGN</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.3em] opacity-60">Linguistic Engine v1.0 / @qamani/core</p>
          </div>
        </div>

        <nav className="flex gap-1 bg-white/5 p-1 rounded-sm border border-white/10">
          <button 
            onClick={() => setActiveTab('editor')}
            className={`px-4 py-1.5 text-xs uppercase tracking-widest transition-all ${activeTab === 'editor' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/10'}`}
          >
            Playground
          </button>
          <button 
            onClick={() => setActiveTab('blueprint')}
            className={`px-4 py-1.5 text-xs uppercase tracking-widest transition-all ${activeTab === 'blueprint' ? 'bg-[#D4AF37] text-black font-bold' : 'hover:bg-white/10'}`}
          >
            Blueprint
          </button>
        </nav>

        <div className="flex gap-4">
          <a href="#" className="flex items-center gap-2 text-xs opacity-60 hover:opacity-100 transition-opacity">
            <Github size={16} />
            <span>GITHUB</span>
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'editor' ? (
            <motion.div 
              key="editor"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[70vh]"
            >
              {/* QAMANI Editor */}
              <div className="flex flex-col gap-4 border border-white/10 bg-white/5 p-1">
                <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                  <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest opacity-70">
                    <Terminal size={14} className="text-[#D4AF37]" />
                    QAMANI Source (.qamani)
                  </div>
                  <Zap size={14} className="text-[#D4AF37] animate-pulse" />
                </div>
                <textarea
                  value={qamaniCode}
                  onChange={(e) => setQamaniCode(e.target.value)}
                  spellCheck={false}
                  className="flex-1 w-full bg-transparent p-6 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30 transition-shadow leading-relaxed"
                  placeholder="Enter QAMANI code..."
                />
              </div>

              {/* Python Output */}
              <div className="flex flex-col gap-4 border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-1">
                <div className="flex items-center justify-between px-4 py-2 bg-[#D4AF37]/10 border-b border-[#D4AF37]/20">
                  <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">
                    <Globe size={14} />
                    Transpiled Python (.py)
                  </div>
                  <div className="text-[10px] bg-[#D4AF37] text-black px-2 py-0.5 font-bold">SOVEREIGN MODE</div>
                </div>
                <div className="flex-1 relative overflow-hidden group">
                  <pre className="p-6 font-mono text-sm h-full overflow-auto text-emerald-400 opacity-90">
                    {pythonCode}
                  </pre>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none" />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="blueprint"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white/5 border border-white/10 p-8 rounded-none max-w-4xl mx-auto"
            >
              <h2 className="text-3xl font-light mb-8 flex items-center gap-4">
                <ShieldCheck className="text-[#D4AF37]" size={32} />
                DICTIONARY OF SOVEREIGNTY
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <section>
                  <h3 className="text-xs font-bold tracking-[0.3em] uppercase opacity-40 mb-6 border-b border-white/10 pb-2">Imperial (English)</h3>
                  <div className="grid grid-cols-2 gap-y-3 font-mono text-sm">
                    {Object.entries(QAMANI_KEYWORDS).slice(0, 11).map(([q, p]) => (
                      <React.Fragment key={q}>
                        <div className="text-[#D4AF37]">{q}</div>
                        <div className="opacity-40"><ArrowRight size={12} className="inline mr-2"/>{p}</div>
                      </React.Fragment>
                    ))}
                  </div>
                </section>
                <section>
                  <h3 className="text-xs font-bold tracking-[0.3em] uppercase opacity-40 mb-6 border-b border-white/10 pb-2 text-right italic">Eternal (Arabic)</h3>
                  <div className="grid grid-cols-2 gap-y-3 font-mono text-sm text-right">
                    {Object.entries(QAMANI_KEYWORDS).slice(11).map(([q, p]) => (
                      <React.Fragment key={q}>
                        <div className="opacity-40 text-left"><ArrowRight size={12} className="inline mr-2"/>{p}</div>
                        <div className="text-[#D4AF37]">{q}</div>
                      </React.Fragment>
                    ))}
                  </div>
                </section>
              </div>
              <div className="mt-12 p-6 bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                <p className="text-sm italic opacity-80 leading-relaxed font-serif">
                  "Sovereignty starts with language. If you cannot code in your own tongue, you are forever building on another man's foundation. QAMANI ends this dependency."
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full border-t border-white/5 p-4 bg-[#0A0A0A]/80 backdrop-blur-md flex justify-between items-center px-12">
        <div className="flex gap-6 items-center">
          <BookOpen size={14} className="opacity-40" />
          <span className="text-[10px] tracking-widest opacity-40 font-bold uppercase">System Authority : QAMANI Tech</span>
        </div>
        <div className="text-[10px] tracking-[0.4em] opacity-40 font-bold">
          © 2026 THE SOVEREIGN ENGINE
        </div>
      </footer>
    </div>
  );
}
