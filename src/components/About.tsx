
import { motion } from 'motion/react';
import { Translation } from '../translations';
import { Target, MapPin, GraduationCap, Calendar, Sparkles } from 'lucide-react';

interface AboutProps {
  t: Translation['about'];
}

export default function About({ t }: AboutProps) {
  const icons = [
    <MapPin className="w-6 h-6" />,
    <GraduationCap className="w-6 h-6" />,
    <Target className="w-6 h-6" />,
    <Calendar className="w-6 h-6" />,
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-16">
        {/* Top Section: Title and About Text */}
        <div className="max-w-3xl">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-8 flex items-center">
              <span className="w-16 h-2 bg-emerald-500 rounded-full mr-6" />
              {t.title}
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              {t.content}
            </p>
          </motion.div>
        </div>

        {/* Middle Section: Main Info Grid - Broadened and highlighted */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.details.map((detail, index) => (
            <motion.div 
              key={index}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_40px_-10px_rgba(41,99,116,0.4)] hover:bg-emerald-500/10 hover:border-[#629FAD]/50 transition-all group"
            >
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-[#EDEDCE] shadow-inner group-hover:bg-[#629FAD] group-hover:text-[#0C2C55] transition-all">
                {icons[index]}
              </div>
              <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-2">{detail.label}</p>
              <p className="text-xl font-bold text-white group-hover:text-[#629FAD] transition-colors leading-tight">{detail.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section: Passion & Creative Cards - Repositioned below info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
            className="bg-gradient-to-br from-emerald-500/20 to-transparent p-10 rounded-[3rem] border border-emerald-500/20 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)] relative overflow-hidden group hover:shadow-[0_20px_50px_-10px_rgba(41,99,116,0.3)] transition-shadow duration-500"
          >
            <Sparkles className="absolute -top-4 -right-4 w-32 h-32 text-emerald-500/5 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <p className="text-sm font-black text-emerald-400 uppercase tracking-[0.2em] mb-4">{t.coreFocusTitle}</p>
              <h3 className="text-3xl font-black text-white mb-4">{t.coreFocusSubtitle}</h3>
              <p className="text-slate-400 font-medium">{t.coreFocusContent}</p>
            </div>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 30 }}
            className="bg-gradient-to-br from-amber-500/20 to-transparent p-10 rounded-[3rem] border border-amber-500/20 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)] relative overflow-hidden group hover:shadow-[0_20px_50px_-10px_rgba(237,237,206,0.15)] transition-shadow duration-500"
          >
            <Sparkles className="absolute -top-4 -right-4 w-32 h-32 text-amber-500/5 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <p className="text-sm font-black text-amber-400 uppercase tracking-[0.2em] mb-4">{t.creativeEyeTitle}</p>
              <h3 className="text-3xl font-black text-white mb-4">{t.creativeEyeSubtitle}</h3>
              <p className="text-slate-400 font-medium">{t.creativeEyeContent}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
