import React from 'react';
import { MessageCircle } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-rose to-baby-blue rounded-[3rem] p-12 md:p-20 text-center shadow-lg relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/20 rounded-full translate-x-1/4 translate-y-1/4"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-8 max-w-3xl mx-auto leading-tight">
              Gigi Sehat, Senyum Ceria Tanpa Takut. <br className="hidden md:block" />
              <span className="text-rose-dark">Jadwalkan Kedatangan Anda Sekarang!</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-700 font-nunito mb-10 max-w-2xl mx-auto">
              Konsultasikan kesehatan gigi Anda dan buah hati bersama dokter kami yang ramah dan berpengalaman.
            </p>
            <a
              href="https://wa.me/6282361636161"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <MessageCircle size={28} />
              Booking via WhatsApp
            </a>
            <p className="mt-6 text-sm text-gray-500 font-nunito">
              Fast Response: Senin - Sabtu (Sesuai Perjanjian)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
