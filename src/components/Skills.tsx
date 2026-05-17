
import { motion } from 'motion/react';
import { Translation } from '../translations';
import { Monitor, Code, Database } from 'lucide-react';

interface SkillsProps {
  t: Translation['skills'];
}

export default function Skills({ t }: SkillsProps) {
  const skills = [
    { name: t.editing, percent: 90, icon: <Monitor />, color: 'bg-[#629FAD]' },
    { name: t.frontend, percent: 80, icon: <Code />, color: 'bg-[#629FAD]' },
    { name: t.backend, percent: 70, icon: <Database />, color: 'bg-[#629FAD]' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <motion.h2 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          className="text-4xl lg:text-5xl font-black text-white"
        >
          {t.title}
        </motion.h2>
        <p className="mt-4 text-slate-400 font-medium uppercase tracking-widest text-xs">{t.proficiency}</p>
      </div>

      <div className="space-y-12">
        {skills.map((skill, index) => (
          <div key={index} className="group">
            <div className="flex justify-between items-end mb-4">
              <div className="flex items-center">
                <div className={`p-3 rounded-2xl text-[#0C2C55] mr-5 shadow-lg ${skill.color} group-hover:scale-110 transition-transform`}>
                  {skill.icon}
                </div>
                <div>
                   <span className="text-xl font-bold text-slate-100 group-hover:text-[#629FAD] transition-colors">{skill.name}</span>
                   <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">{t.level}</p>
                </div>
              </div>
              <span className="text-3xl font-black text-[#FACC15] drop-shadow-[0_0_15px_rgba(250,204,21,0.4)]">{skill.percent}%</span>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.percent}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={`h-full rounded-full ${skill.color} shadow-[0_0_20px_rgba(98,159,173,0.8)]`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
