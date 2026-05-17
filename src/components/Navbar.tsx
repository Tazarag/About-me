
import { motion, AnimatePresence } from 'motion/react';
import { Translation, Language } from '../translations';
import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
  t: Translation['nav'];
}

export default function Navbar({ currentLang, setLang, t }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: t.about, href: '#about' },
    { name: t.skills, href: '#skills' },
    { name: t.experience, href: '#experience' },
    { name: t.portfolio, href: '#portfolio' },
    { name: t.contact, href: '#contact' },
  ];

  const langs: { id: Language; label: string }[] = [
    { id: 'en', label: 'EN' },
    { id: 'jp', label: 'JP' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-200 bg-clip-text text-transparent"
          >
            Tazar.
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <div className="flex items-center space-x-2 bg-white/5 p-1 rounded-full px-2 border border-white/10">
              <Globe className="w-4 h-4 text-slate-500" />
              {langs.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`text-xs font-bold px-2 py-1 rounded-full transition-all ${
                    currentLang === l.id
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center space-x-4">
             <div className="flex items-center space-x-1 bg-white/5 p-1 rounded-full border border-white/10">
              {langs.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`text-[10px] font-bold px-2 py-1 rounded-full transition-all ${
                    currentLang === l.id
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-500'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-emerald-400 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-300 hover:text-emerald-400 hover:bg-white/5 rounded-lg transition-all"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
