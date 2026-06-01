import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const heroImageUrl = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070";

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-mint">
      {/* Background elements - more subtle and modern */}
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[60%] bg-brand-rose-dark/30 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[50%] bg-brand-blue-dark/20 rounded-full blur-[100px]"></div>

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-3/5 text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-white/50 shadow-soft animate-fade-in">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-bold text-slate-600 tracking-wide uppercase">Open Appointment</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-slate-800 tracking-tight">
              Senyum Sehat <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">Dimulai Dari Sini.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-500 max-w-xl font-nunito leading-relaxed">
              Klinik Gigi Eversmile menghadirkan pengalaman perawatan gigi modern yang nyaman, estetik, dan ramah anak di pusat kota Bandung.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
              <a
                href="https://wa.me/6282361636161"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 bg-slate-900 text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all hover:bg-slate-800 shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                Booking Jadwal
                <MessageCircle size={22} className="group-hover:rotate-12 transition-transform" />
              </a>
              <a href="#services" className="flex items-center gap-2 font-bold text-slate-600 hover:text-slate-900 transition-colors group">
                Lihat Layanan 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="pt-8 flex items-center gap-6 text-sm font-medium text-slate-400">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-brand-rose-dark flex items-center justify-center text-[10px] text-white font-bold">
                    DR
                  </div>
                ))}
              </div>
              <p>Dipercaya oleh 1000+ pasien di Bandung</p>
            </div>
          </div>

          <div className="lg:w-2/5 relative animate-float">
            <div className="relative z-10 w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl bg-white p-4">
              <img src={heroImageUrl} alt="Modern Dental Care" className="w-full h-full object-cover rounded-[2.5rem]" />
            </div>
            {/* Decorative card */}
            <div className="absolute -bottom-10 -left-10 z-20 glass p-6 rounded-3xl shadow-soft max-w-[240px] hidden md:block">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-2 bg-pink-100 rounded-xl text-pink-500">
                  <span className="font-bold text-xl">4.9</span>
                </div>
                <div className="text-xs font-bold text-slate-500">Google Review Rating</div>
              </div>
              <p className="text-sm text-slate-400 font-nunito leading-tight italic">
                "Dokternya sabar banget, anak aku jadi nggak takut lagi!"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
