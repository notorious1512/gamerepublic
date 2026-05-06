/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#050505] px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-display font-black text-white mb-6 uppercase italic tracking-tighter leading-none">Stay In <span className="text-purple-500">Touch</span></h2>
            <p className="text-zinc-400 mb-10 text-base font-medium leading-relaxed max-w-md">
              Have questions about your build? Or need high-performance optimization tips? 
              Our team of legendary engineers is ready to help.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group cursor-default">
                <div className="w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-purple-500 group-hover:bg-purple-600 transition-all group-hover:text-white glow-purple">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Email</p>
                  <p className="text-white font-bold text-sm">contact@gamerepublic.io</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-default">
                <div className="w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 transition-all group-hover:text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Phone</p>
                  <p className="text-white font-bold text-sm">+1 (555) 000-GAMER</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-1">Name</label>
                  <input type="text" className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-white focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-zinc-700" placeholder="CYBER_PUNK_99" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-1">Email</label>
                  <input type="email" className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-white focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-zinc-700" placeholder="NEON@GRID.NET" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-1">Message</label>
                <textarea rows={4} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-xs text-white focus:ring-1 focus:ring-purple-500 outline-none transition-all resize-none placeholder:text-zinc-700" placeholder="INITIATING TRANSMISSION..."></textarea>
              </div>

              <button className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all glow-button">
                Send Transmission <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
