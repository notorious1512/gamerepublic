/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Gamepad2, Twitter, Github, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="px-8 py-8 border-t border-white/5 bg-black/40 flex flex-col md:flex-row items-center justify-between text-[11px] text-zinc-500 font-black uppercase tracking-widest gap-8 md:gap-4">
      <div className="text-center md:text-left">
        &copy; 2026 GAMEREPUBLIC. ALL RIGHTS RESERVED.
      </div>
      
      <div className="flex gap-8">
        <a href="#" className="hover:text-purple-400 transition-colors">Discord</a>
        <a href="#" className="hover:text-purple-400 transition-colors">Twitter</a>
        <a href="#" className="hover:text-purple-400 transition-colors">Youtube</a>
        <a href="#" className="hover:text-purple-400 transition-colors">Privacy</a>
      </div>
    </footer>
  );
}
