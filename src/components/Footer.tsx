
import { Translation } from '../translations';
import { Github, Instagram } from 'lucide-react';
import footer1 from '../assets/images/footer1.jpg';
import footer2 from '../assets/images/footer2.jpg';
import footer3 from '../assets/images/footer3.JPG';

interface FooterProps {
  t: Translation['footer'];
}

export default function Footer({ t }: FooterProps) {
  const projectPhotos = [
    footer1,
    footer2,
    footer3,
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/5 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1 text-center md:text-left">
            <h3 className="text-4xl font-black text-emerald-400 mb-8 tracking-tighter">Tazar.</h3>
            <p className="text-slate-400 font-medium mb-10 max-w-xs mx-auto md:mx-0">
              {t.description}
            </p>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a 
                href="https://github.com/Tazarag" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#629FAD] hover:bg-[#629FAD] hover:text-[#0C2C55] transition-all transform hover:rotate-6 border border-white/5 shadow-xl hover:shadow-[0_0_20px_rgba(98,159,173,0.5)]"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://instagram.com/tazarag_" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#629FAD] hover:bg-[#629FAD] hover:text-[#0C2C55] transition-all transform hover:-rotate-6 border border-white/5 shadow-xl hover:shadow-[0_0_20px_rgba(98,159,173,0.5)]"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
             <div className="grid grid-cols-3 gap-6">
               {projectPhotos.map((src, i) => (
                  <div key={i} className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-white/5 group">
                    <img 
                      src={src} 
                      alt={`Project space ${i+1}`} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
               ))}
             </div>
             <p className="text-center text-slate-700 text-[10px] uppercase font-black tracking-[0.4em] mt-8">Gallery Feed</p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 text-center text-slate-500 text-xs font-black uppercase tracking-[0.2em]">
          {t.rights}
        </div>
      </div>
    </footer>
  );
}
