import React from 'react';
import { Heart, Sparkles, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image Grid - Responsive order and sizing */}
          <div className="lg:w-1/2 order-2 lg:order-1 w-full">
            <div className="grid grid-cols-2 gap-4 md:gap-6 relative max-w-lg mx-auto lg:max-w-none">
              <div className="space-y-4 md:space-y-6">
                <div className="h-40 md:h-64 rounded-[2rem] bg-brand-rose-dark/40 overflow-hidden shadow-soft flex items-center justify-center transition-transform hover:scale-[1.02]">
                  <div className="text-pink-400 opacity-60">
                    <Heart size={48} className="md:size-16" />
                  </div>
                </div>
                <div className="h-32 md:h-48 rounded-[2rem] bg-brand-mint-dark/50 overflow-hidden shadow-soft flex items-center justify-center transition-transform hover:scale-[1.02]">
                  <div className="text-emerald-400 opacity-60">
                    <Sparkles size={32} className="md:size-12" />
                  </div>
                </div>
              </div>
              <div className="space-y-4 md:space-y-6 pt-8 md:pt-12">
                <div className="h-32 md:h-48 rounded-[2rem] bg-brand-blue-dark/50 overflow-hidden shadow-soft flex items-center justify-center transition-transform hover:scale-[1.02]">
                  <div className="text-blue-400 opacity-60">
                    <ShieldCheck size={32} className="md:size-12" />
                  </div>
                </div>
                <div className="h-40 md:h-64 rounded-[2rem] bg-slate-100 overflow-hidden shadow-soft flex items-center justify-center transition-transform hover:scale-[1.02]">
                   <span className="font-bold text-slate-300 tracking-widest uppercase text-[10px] md:text-xs">Eversmile Clinic</span>
                </div>
              </div>
              
              {/* Abstract decorative shape */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-rose/40 rounded-full blur-[60px] md:blur-[80px]"></div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="lg:w-1/2 order-1 lg:order-2 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-pink-400 font-bold uppercase tracking-widest text-xs md:text-sm">About Eversmile</h3>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight text-slate-800">
                Klinik Gigi yang Mengerti <br />
                <span className="text-slate-400 italic font-medium">Kenyamanan Anda.</span>
              </h2>
            </div>
            
            <p className="text-base md:text-lg text-slate-500 font-nunito leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Kami percaya bahwa kunjungan ke dokter gigi tidak harus menakutkan. Di Eversmile, kami menciptakan lingkungan yang menenangkan dengan sentuhan desain modern dan fasilitas ramah anak.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 pt-4 text-left">
              <div className="space-y-3 p-5 md:p-6 rounded-3xl bg-brand-rose hover:bg-brand-rose-dark/30 transition-all duration-300">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-2xl shadow-soft flex items-center justify-center text-pink-400">
                  <Heart size={20} className="md:size-24" />
                </div>
                <h4 className="text-lg md:text-xl font-bold text-slate-800">Kids Friendly</h4>
                <p className="text-xs md:text-sm text-slate-500 font-nunito leading-relaxed">Playground mini & screen film untuk distraksi positif saat tindakan.</p>
              </div>
              
              <div className="space-y-3 p-5 md:p-6 rounded-3xl bg-brand-mint hover:bg-brand-mint-dark/30 transition-all duration-300">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-2xl shadow-soft flex items-center justify-center text-emerald-400">
                  <Sparkles size={20} className="md:size-24" />
                </div>
                <h4 className="text-lg md:text-xl font-bold text-slate-800">Estetik & Higienis</h4>
                <p className="text-xs md:text-sm text-slate-500 font-nunito leading-relaxed">Standar medis tinggi dengan interior yang nyaman & modern.</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <div className="bg-slate-900 text-white p-3 rounded-2xl shadow-lg">
                  <ShieldCheck size={24} />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-slate-800 font-bold text-sm md:text-base">Terpercaya & Berpengalaman</p>
                  <p className="text-slate-500 text-xs md:text-sm font-nunito">Dilayani oleh tim dokter yang sabar dan telaten.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
