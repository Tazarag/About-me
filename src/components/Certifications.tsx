
import { motion } from 'motion/react';
import { Translation } from '../translations';
import { Award, CheckCircle } from 'lucide-react';

interface CertificationsProps {
  t: Translation['certifications'];
}

export default function Certifications({ t }: CertificationsProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="relative z-10 bg-white/[0.02] backdrop-blur-2xl border-t border-l border-white/20 border-r border-b border-white/5 rounded-[4rem] p-12 lg:p-24 overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
        {/* Glossy top highlight */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-50" />
        
        <Award className="absolute -top-20 -right-20 w-80 h-80 text-white/5 pointer-events-none rotate-12" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-8 tracking-tight">
              {t.title}
            </h2>
            <p className="text-slate-300 text-xl font-medium leading-relaxed max-w-md">
              {t.description}
            </p>
          </div>

          <div className="flex-1 w-full flex flex-col gap-6">
            {t.list.map((cert, index) => (
              <motion.div
                key={index}
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: 30 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center p-8 bg-white/5 backdrop-blur-md border-t border-l border-white/20 border-r border-b border-white/5 shadow-inner rounded-[2rem] text-white group hover:bg-white/10 hover:border-white/40 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-amber-300 to-amber-500 rounded-2xl flex items-center justify-center mr-8 text-amber-950 shadow-[0_10px_20px_-5px_rgba(251,191,36,0.5)] group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <span className="text-xl font-bold group-hover:translate-x-2 transition-transform tracking-tight">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
