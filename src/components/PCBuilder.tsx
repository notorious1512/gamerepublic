/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Cpu, Monitor, Zap, CheckCircle2, AlertCircle, TrendingUp, Gamepad } from 'lucide-react';
import { COMPONENTS, GAMES } from '../constants';

export default function PCBuilder() {
  const [selections, setSelections] = useState({
    CPU: '',
    GPU: '',
    RAM: '',
    Storage: '',
  });
  const [targetGame, setTargetGame] = useState('');

  const cpus = useMemo(() => COMPONENTS.filter((c) => c.type === 'CPU'), []);
  const gpus = useMemo(() => COMPONENTS.filter((c) => c.type === 'GPU'), []);
  const rams = useMemo(() => COMPONENTS.filter((c) => c.type === 'RAM'), []);
  const storages = useMemo(() => COMPONENTS.filter((c) => c.type === 'Storage'), []);

  const handleChange = (type: string, id: string) => {
    setSelections((prev) => ({ ...prev, [type]: id }));
  };

  const performanceRating = useMemo(() => {
    if (!selections.CPU || !selections.GPU || !selections.RAM) return null;
    
    const cpu = COMPONENTS.find(c => c.id === selections.CPU)?.score || 0;
    const gpu = COMPONENTS.find(c => c.id === selections.GPU)?.score || 0;
    const ram = COMPONENTS.find(c => c.id === selections.RAM)?.score || 0;
    
    const avg = (cpu + gpu + ram) / 3;
    
    if (avg >= 8) return { label: 'High-End Beast', color: 'text-purple-400', score: avg };
    if (avg >= 5) return { label: 'Mid-Range Warrior', color: 'text-blue-400', score: avg };
    return { label: 'Entry-Level Basic', color: 'text-zinc-400', score: avg };
  }, [selections]);

  const gameCheck = useMemo(() => {
    if (!targetGame || !performanceRating) return null;
    const game = GAMES.find(g => g.id === targetGame);
    if (!game) return null;

    const score = performanceRating.score;
    
    if (score >= (game as any).recScore) {
      return { status: 'OPTIMAL', message: `Your build exceeds recommended specs for ${game.title}. Ultra settings ready!`, color: 'text-green-400' };
    }
    if (score >= (game as any).minScore) {
      return { status: 'PLAYABLE', message: `Your build meets minimum specs. You can run ${game.title} on low-medium settings.`, color: 'text-yellow-400' };
    }
    return { status: 'NOT ENOUGH', message: `Your build falls behind minimum specs for ${game.title}. Consider upgrading your GPU or CPU.`, color: 'text-red-400' };
  }, [targetGame, performanceRating]);

  const allSelected = selections.CPU && selections.GPU && selections.RAM && selections.Storage;

  return (
    <section id="pc-builder" className="py-24 bg-[#050505] relative overflow-hidden px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-2 h-8 bg-purple-500 rounded-full"></div>
          <h2 className="text-2xl font-display font-black uppercase tracking-tighter italic text-white">PC Builder Pro</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Builder Panel */}
          <div className="lg:col-span-7 bg-zinc-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">Processor (CPU)</label>
                <select
                  className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-zinc-300 focus:ring-1 focus:ring-purple-500 outline-none transition-all appearance-none"
                  value={selections.CPU}
                  onChange={(e) => handleChange('CPU', e.target.value)}
                >
                  <option value="">Select Part</option>
                  {cpus.map((cpu) => (
                    <option key={cpu.id} value={cpu.id}>{cpu.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">Graphics Card (GPU)</label>
                <select
                  className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-zinc-300 focus:ring-1 focus:ring-purple-500 outline-none transition-all appearance-none"
                  value={selections.GPU}
                  onChange={(e) => handleChange('GPU', e.target.value)}
                >
                  <option value="">Select Part</option>
                  {gpus.map((gpu) => (
                    <option key={gpu.id} value={gpu.id}>{gpu.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">Memory (RAM)</label>
                <select
                  className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-zinc-300 focus:ring-1 focus:ring-purple-500 outline-none transition-all appearance-none"
                  value={selections.RAM}
                  onChange={(e) => handleChange('RAM', e.target.value)}
                >
                  <option value="">Select Part</option>
                  {rams.map((ram) => (
                    <option key={ram.id} value={ram.id}>{ram.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">Storage</label>
                <select
                  className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-zinc-300 focus:ring-1 focus:ring-purple-500 outline-none transition-all appearance-none"
                  value={selections.Storage}
                  onChange={(e) => handleChange('Storage', e.target.value)}
                >
                  <option value="">Select Part</option>
                  {storages.map((st) => (
                    <option key={st.id} value={st.id}>{st.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="h-px bg-zinc-800 my-8" />

            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-1">Target Game (Simulation)</label>
              <select
                className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-zinc-300 focus:ring-1 focus:ring-purple-500 outline-none transition-all appearance-none"
                value={targetGame}
                onChange={(e) => setTargetGame(e.target.value)}
              >
                <option value="">Select Game to Test Compatibility</option>
                {GAMES.map((game) => (
                  <option key={game.id} value={game.id}>{game.title}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Compatibility Sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {performanceRating && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-zinc-900 border border-white/10 rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-5 h-5 text-purple-500" />
                  <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Build Performance</h3>
                </div>
                <div className={`text-xl font-display font-black italic uppercase tracking-tighter ${performanceRating.color}`}>
                  {performanceRating.label}
                </div>
                <div className="mt-4 w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${performanceRating.score * 10}%` }}
                    className="h-full bg-purple-600 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                  />
                </div>
              </motion.div>
            )}

            {gameCheck && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-zinc-900 border border-white/10 rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Gamepad className="w-5 h-5 text-pink-500" />
                  <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Game Compatibility</h3>
                </div>
                <div className={`text-xl font-display font-black italic uppercase tracking-tighter ${gameCheck.color} mb-2`}>
                  {gameCheck.status}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-bold">
                  {gameCheck.message}
                </p>
              </motion.div>
            )}

            {!performanceRating && (
              <div className="border border-dashed border-zinc-800 rounded-2xl p-8 flex-1 flex flex-col items-center justify-center text-center opacity-50">
                <Zap className="w-10 h-10 text-zinc-700 mb-4" />
                <p className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.2em]">Awaiting Component Selection</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
