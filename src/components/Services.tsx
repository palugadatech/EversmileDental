import React from 'react';
import { Baby, Sparkles, Shield, Smile, Coffee, Plus } from 'lucide-react';

const services = [
  {
    title: "Kids Dentistry",
    description: "Cabut dan tambal gigi anak tanpa drama, sabar, telaten, dan berhadiah mainan.",
    icon: <Baby size={28} />,
    color: "bg-pink-100 text-pink-500",
    accent: "bg-pink-400"
  },
  {
    title: "Dental Scaling",
    description: "Pembersihan karang gigi yang bersih, nyaman, dan minim rasa ngilu.",
    icon: <Sparkles size={28} />,
    color: "bg-emerald-100 text-emerald-500",
    accent: "bg-emerald-400"
  },
  {
    title: "Esthetic Filling",
    description: "Penambalan gigi berlubang yang rapi dengan hasil natural menyatu dengan gigi asli.",
    icon: <Shield size={28} />,
    color: "bg-blue-100 text-blue-500",
    accent: "bg-blue-400"
  },
  {
    title: "Veneer Aesthetic",
    description: "Solusi senyum rapi dan putih cemerlang dengan teknik estetik terbaru.",
    icon: <Smile size={28} />,
    color: "bg-amber-100 text-amber-500",
    accent: "bg-amber-400"
  },
  {
    title: "Dental Spa",
    description: "Relaksasi dan pembersihan menyeluruh untuk kesehatan gigi dan mulut optimal.",
    icon: <Coffee size={28} />,
    color: "bg-purple-100 text-purple-500",
    accent: "bg-purple-400"
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="section-padding bg-slate-50">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl space-y-4">
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm">Our Services</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800">Perawatan Lengkap Untuk <br />Seluruh Keluarga</h2>
          </div>
          <p className="text-lg text-slate-500 font-nunito max-w-sm">
            Kami menyediakan solusi kesehatan gigi modern dengan teknologi terbaru dan pendekatan personal.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white p-10 rounded-[2.5rem] shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 {service.icon}
              </div>
              
              <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-slate-900">{service.title}</h3>
              <p className="text-slate-500 font-nunito leading-relaxed mb-8">{service.description}</p>
              
              <button className="flex items-center gap-2 text-sm font-bold text-slate-400 group-hover:text-slate-800 transition-colors">
                <Plus size={18} className={`${service.accent} text-white rounded-full p-0.5`} />
                Learn More
              </button>
            </div>
          ))}
          
          <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-soft flex flex-col justify-between text-white relative overflow-hidden group">
             <div className="relative z-10">
               <h3 className="text-2xl font-bold mb-4">Konsultasi Khusus?</h3>
               <p className="text-slate-400 font-nunito leading-relaxed">
                 Tanyakan apapun tentang kesehatan gigi Anda melalui WhatsApp Fast Response kami.
               </p>
             </div>
             <a 
              href="https://wa.me/6282361636161"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold text-center group-hover:bg-brand-rose transition-colors"
             >
               Chat Sekarang
             </a>
             {/* Decorative abstract */}
             <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
