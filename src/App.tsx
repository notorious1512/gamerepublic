/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PCBuilder from './components/PCBuilder';
import GameRequirements from './components/GameRequirements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

/**
 * Main App component for GameRepublic website.
 * Features:
 * - Sticky navbar
 * - Hero section with animations
 * - PC Builder logic and compatibility
 * - Game Requirements showcase
 * - Contact section with form
 * - AI-powered RepublicBot chatbot
 */
export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500 selection:text-white font-sans overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* Home Section */}
        <Hero />

        {/* PC Builder Section */}
        <PCBuilder />

        {/* Game System Requirements Section */}
        <GameRequirements />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />

      {/* AI Chatbot UI (Floating) */}
      <Chatbot />
    </div>
  );
}
