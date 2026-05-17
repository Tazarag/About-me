
import { motion } from 'motion/react';
import { Translation } from '../translations';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

interface ContactProps {
  t: Translation['contact'];
}

export default function Contact({ t }: ContactProps) {
  const contactInfo = [
    { icon: <Mail />, label: 'Email', value: 'papatazar@gmail.com', href: 'mailto:papatazar@gmail.com' },
    { icon: <MessageCircle />, label: 'WhatsApp', value: '085198507385', href: 'https://wa.me/6285198507385' },
    { icon: <MapPin />, label: 'Location', value: 'Yogyakarta, Indonesia', href: '#' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-24">
        <div className="lg:w-1/3">
          <h2 className="text-4xl lg:text-5xl font-black mb-10 tracking-tight text-white">{t.title}</h2>
          <p className="text-slate-400 text-xl font-medium leading-relaxed mb-16 max-w-sm">
            {t.description}
          </p>

          <div className="space-y-10">
            {contactInfo.map((info, index) => (
              <a 
                key={index}
                href={info.href}
                className="flex items-center group"
              >
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[1.5rem] flex items-center justify-center mr-8 group-hover:bg-emerald-500 group-hover:border-emerald-400 group-hover:text-white transition-all shadow-xl">
                  {info.icon}
                </div>
                <div>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-2">{info.label}</p>
                  <p className="text-white font-bold text-xl group-hover:text-emerald-400 transition-colors">{info.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="flex-1 relative">
          <motion.form 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative z-10 p-12 lg:p-16 rounded-[3rem] text-slate-100 backdrop-blur-2xl bg-white/[0.02] border-t border-l border-white/20 border-r border-b border-white/5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
            onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get('name') as string;
              const email = formData.get('email') as string;
              const message = formData.get('message') as string;

              const subject = encodeURIComponent(`Message from ${name || 'Portfolio Visitor'}`);
              const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
              
              window.location.href = `mailto:papatazar@gmail.com?subject=${subject}&body=${body}`;
            }}
          >
            {/* Glossy top highlight */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-50" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] px-2">{t.nameLabel}</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-5 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 focus:border-white/30 transition-all duration-300 font-medium placeholder:text-slate-400 text-white"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] px-2">{t.emailLabel}</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-5 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 focus:border-white/30 transition-all duration-300 font-medium placeholder:text-slate-400 text-white"
                  placeholder="Your Email"
                />
              </div>
            </div>
            <div className="space-y-3 mb-12">
              <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] px-2">{t.messageLabel}</label>
              <textarea 
                name="message"
                required
                rows={5}
                className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-5 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 focus:border-white/30 transition-all duration-300 font-medium resize-none placeholder:text-slate-400 text-white"
                placeholder="How can I help you?"
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-black py-6 rounded-[2rem] hover:bg-white/20 hover:border-white/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center uppercase tracking-[0.2em] text-sm group shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
              {t.sendBtn}
              <Send className="ml-4 w-5 h-5 flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
