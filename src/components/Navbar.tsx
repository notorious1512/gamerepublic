/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Gamepad2, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'PC Builder', href: '#pc-builder' },
    { name: 'Requirements', href: '#game-requirements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-18">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-purple-600 rounded flex items-center justify-center glow-purple">
              <span className="font-black text-xl text-white">G</span>
            </div>
            <span className="text-xl font-display font-bold tracking-tighter uppercase italic bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent">
              GameRepublic
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-zinc-400 hover:text-purple-400 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <button className="ml-4 px-6 py-2 border border-purple-500/50 rounded-full text-[10px] font-black hover:bg-purple-500/20 uppercase tracking-widest transition-all">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-zinc-900 border-b border-purple-500/20"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-purple-400 block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
