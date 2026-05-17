
import { motion } from 'motion/react';
import { Translation } from '../translations';
import { Briefcase } from 'lucide-react';

interface ExperienceProps {
  t: Translation['experience'];
}

export default function Experience({ t }: ExperienceProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl lg:text-5xl font-black text-white mb-20 text-center">{t.title}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {t.items.map((item, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col h-full bg-white/5 p-10 rounded-[3rem] border border-white/10 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.5)] hover:bg-[#629FAD]/10 hover:border-[#629FAD]/40 hover:-translate-y-2 transition-all group"
          >
            <div className="w-16 h-16 bg-[#629FAD]/10 rounded-2xl flex items-center justify-center mb-10 text-[#629FAD] group-hover:bg-[#629FAD] group-hover:text-[#0C2C55] transition-all shadow-xl shadow-black/20">
              <Briefcase size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#629FAD] transition-colors uppercase tracking-tight leading-tight">{item.title}</h3>
            <p className="text-[#629FAD] font-bold mb-6 text-lg">{item.company}</p>
            
            {/* The mt-auto pushes this container to the bottom so badges align horizontally across varying text heights */}
            <div className="mt-auto pt-6">
              <span className="inline-block px-5 py-2 bg-white/5 text-[#EDEDCE] rounded-full text-xs font-black uppercase tracking-widest border border-white/10 shadow-inner">
                {item.period}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
