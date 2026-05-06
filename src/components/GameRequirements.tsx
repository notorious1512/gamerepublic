/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GAMES } from '../constants';

export default function GameRequirements() {
  return (
    <section id="game-requirements" className="py-24 bg-[#050505] px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-2xl font-display font-black uppercase tracking-tighter italic text-white">System Requirements</h2>
          <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest hidden sm:block">Real-time Benchmarks</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          {GAMES.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-zinc-900/40 border border-white/5 rounded-2xl p-6 flex flex-col sm:flex-row gap-8 hover:border-purple-500/30 transition-all backdrop-blur-sm"
            >
              <div className="w-full sm:w-24 h-24 bg-zinc-800 rounded-xl overflow-hidden shrink-0 border border-white/10 relative p-1">
                <img 
                  src={game.image} 
                  alt={game.title} 
                  className="w-full h-full object-cover rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-purple-600/10 group-hover:bg-transparent transition-all" />
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter mb-1">{game.title}</h3>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Optimal Configs Available</p>
                </div>

                <div>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-2">Minimum</p>
                  <p className="text-xs text-zinc-300 leading-relaxed max-w-xs">{game.minSpecs}</p>
                </div>

                <div>
                  <p className="text-[10px] text-purple-400 font-black uppercase tracking-widest mb-2">Recommended</p>
                  <p className="text-xs text-zinc-300 leading-relaxed max-w-xs">{game.recSpecs}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
