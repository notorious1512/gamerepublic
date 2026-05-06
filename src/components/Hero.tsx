/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[85vh] flex items-center pt-24 overflow-hidden px-8">
      {/* Background Atmosphere */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-display font-black italic uppercase leading-[0.9] tracking-tighter text-white mb-6">
            Elevate Your <br />
            <span className="text-purple-500">Gaming</span> Experience
          </h1>
          
          <p className="text-zinc-400 text-base md:text-lg max-w-lg mb-10 leading-relaxed font-medium">
            The ultimate ecosystem for hardcore gamers. Build your dream rig, 
            check game benchmarks, and join the elite republic.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-xl text-sm font-black uppercase tracking-widest transition-all glow-button shrink-0">
              Generate Quote
            </button>
            <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
              <div className="w-10 h-px bg-zinc-800" />
              Over 50k+ Build Configs
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
