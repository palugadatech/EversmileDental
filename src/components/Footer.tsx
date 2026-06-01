import React from 'react';
import { Instagram, MapPin, Phone, Clock, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Eversmile <span className="text-pink-400">.</span></h2>
            <p className="text-slate-500 font-nunito leading-relaxed">
              Redefining dental experiences with modern aesthetics and compassionate care in Bandung.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/eversmile_dentalaesthetic" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all duration-300"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-slate-800">Visit Us</h3>
            <ul className="space-y-6 font-nunito text-slate-500">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-rose rounded-xl flex items-center justify-center text-pink-400 shrink-0">
                  <MapPin size={18} />
                </div>
                <span className="text-sm leading-relaxed">
                  Jl. Jamika No.99e, Babakan Tarogong, Kec. Bojongloa Kaler, Kota Bandung.
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-mint rounded-xl flex items-center justify-center text-emerald-400 shrink-0">
                  <Phone size={18} />
                </div>
                <span className="text-sm font-bold text-slate-700">+62 823-6163-6161</span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-slate-800">Open Hours</h3>
            <ul className="space-y-6 font-nunito text-slate-500">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-700">Mon — Sat</p>
                  <p className="text-xs">By Appointment Only</p>
                </div>
              </li>
              <li className="flex items-start gap-4 opacity-50">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-700">Sunday & Holidays</p>
                  <p className="text-xs">Closed</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-lg font-bold text-slate-800">Quick Location</h3>
            <div className="rounded-[2rem] overflow-hidden h-48 shadow-soft grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7516752000003!2d107.590132!3d-6.920215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6179374464b%3A0x6b83f0f7f1f3e7a!2sJl.%20Jamika%20No.99e%2C%20Babakan%20Tarogong%2C%20Kec.%20Bojongloa%20Kaler%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040231!5e0!3m2!1sen!2sid!4v1717210000000!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
              ></iframe>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-400 font-nunito tracking-widest uppercase">
            © 2026 Eversmile Dental. Minimalist Concept.
          </p>
          <div className="flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
