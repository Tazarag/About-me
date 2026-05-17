
import { motion } from 'motion/react';
import { Translation } from '../translations';
import { ChevronRight } from 'lucide-react';
import profileImg from '../assets/images/profilpic.JPG';

interface HeroProps {
  t: Translation['hero'];
}

export default function Hero({ t }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-950">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-950/20 clip-path-hero lg:block hidden border-l border-emerald-500/10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-emerald-400 font-bold tracking-[0.3em] uppercase text-xs mb-4">
                {t.role}
              </h2>
              <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.1] mb-8 tracking-tight">
                {t.greeting}
              </h1>
              <p className="text-xl text-slate-400 max-w-xl mb-12 leading-relaxed font-medium">
                {t.description}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                <a
                  href="#contact"
                  className="bg-emerald-600 text-white px-10 py-5 rounded-full font-black shadow-2xl shadow-emerald-900/50 hover:bg-emerald-500 hover:-translate-y-1 transition-all flex items-center group"
                >
                  {t.cta}
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#portfolio"
                  className="text-slate-300 font-bold px-8 py-4 hover:text-emerald-400 transition-colors flex items-center"
                >
                  {t.viewWork}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 relative"
          >
            <div className="relative z-10 w-full max-w-[520px] aspect-square rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.15)] border-[12px] border-white/5">
              <img
                src={profileImg}
                alt="Tazar Al Ghaffar"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Decor Elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/20 rounded-full blur-[80px] z-0" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-emerald-500/20 rounded-full blur-[100px] z-0" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
