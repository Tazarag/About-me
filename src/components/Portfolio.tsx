
import { motion } from 'motion/react';
import { Translation } from '../translations';
import { ExternalLink, Tag } from 'lucide-react';
import webThumb from '../assets/images/fotobanana.png';
import mobileThumb from '../assets/images/mobile.png';
import movieThumb from '../assets/images/thumb1.png';

interface PortfolioProps {
  t: Translation['portfolio'];
}

export default function Portfolio({ t }: PortfolioProps) {
  const projectImages = [
    webThumb,
    mobileThumb,
    movieThumb,
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div>
           <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 uppercase tracking-tight">{t.title}</h2>
           <p className="text-slate-400 font-medium text-lg border-l-4 border-emerald-500 pl-6">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {t.projects.map((project, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <div className="relative overflow-hidden rounded-[2.5rem] mb-8 aspect-[4/3] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/5">
              <img
                src={projectImages[index]}
                alt={project.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale-[30%] group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                 <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest flex items-center hover:bg-emerald-500 transition-colors shadow-2xl shadow-emerald-900/50">
                   {t.viewBtn} <ExternalLink className="w-4 h-4 ml-3" />
                 </button>
              </div>
            </div>
            
            <div className="px-4">
              <h3 className="text-2xl font-black text-white mb-3 group-hover:text-emerald-400 transition-colors tracking-tight">
                {project.name}
              </h3>
              <p className="text-slate-400 mb-6 line-clamp-2 font-medium leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.split(',').map((tag) => (
                  <span 
                    key={tag}
                    className="flex items-center px-4 py-1.5 bg-white/5 border border-white/10 text-slate-300 rounded-full text-[10px] font-black uppercase tracking-widest group-hover:border-emerald-500/30 group-hover:text-emerald-400 transition-all"
                  >
                    <Tag className="w-3 h-3 mr-2" />
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
