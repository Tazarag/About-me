/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language } from './translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];

  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-emerald-500 selection:text-white">
      {/* 4-Color Motif Background */}
      <div className="fixed inset-0 z-0 bg-[#0C2C55] overflow-hidden">
        {/* Color 2: #296374 */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#296374] rounded-full blur-[120px] opacity-60 animate-[pulse_8s_ease-in-out_infinite]" />
        {/* Color 3: #629FAD */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#629FAD] rounded-full blur-[150px] opacity-40 animate-[pulse_10s_ease-in-out_infinite_reverse]" />
        {/* Color 4: #EDEDCE */}
        <div className="absolute top-[30%] right-[20%] w-[30vw] h-[30vw] bg-[#EDEDCE] rounded-full blur-[100px] opacity-10 animate-[bounce_15s_ease-in-out_infinite]" />
        {/* Texture Overlay (Optional subtle pattern) */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMTBoNDBNMTAgMHY0ME0wIDIwaDQwTTIwIDB2NDBNMCAzMGg0ME0zMCAwdjQwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3N2Zz4=')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="relative z-10">
        <Navbar currentLang={lang} setLang={setLang} t={t.nav} />
        
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <section id="hero" className="bg-transparent">
                <Hero t={t.hero} />
              </section>

              <section id="about" className="py-20 lg:py-32 overflow-hidden bg-white/5 backdrop-blur-[2px] border-y border-white/5">
                <About t={t.about} />
              </section>

              <section id="skills" className="py-20 lg:py-32 bg-transparent">
                <Skills t={t.skills} />
              </section>

              <section id="experience" className="py-20 lg:py-32 bg-white/5 backdrop-blur-[2px] border-y border-white/5">
                <Experience t={t.experience} />
              </section>

              <section id="portfolio" className="py-20 lg:py-32 bg-transparent">
                <Portfolio t={t.portfolio} />
              </section>

              <section id="certifications" className="py-20 bg-white/5 backdrop-blur-[2px] border-y border-white/5">
                <Certifications t={t.certifications} />
              </section>

              <section id="contact" className="py-20 lg:py-32 bg-transparent">
                <Contact t={t.contact} />
              </section>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer t={t.footer} />
      </div>
    </div>
  );
}
