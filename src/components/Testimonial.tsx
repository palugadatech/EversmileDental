import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Leny",
    rating: 5,
    text: "Cabut gigi susu anak disini, alhamdulillah lancar & pengerjaannya relatif cepat. Dokternya juga sabar dan sangat ramah 🫶🏻",
    bg: "bg-rose",
  },
  {
    name: "Ina",
    rating: 5,
    text: "BAGUS BGT!! Dr silvie the best, anak aku 4,5 tahun gigi belakang nya bolong, dibersihin dan di tambal sama dr silvie mau dan ga nangis sama sekali.",
    bg: "bg-mint",
  },
  {
    name: "Merlina Saputra",
    rating: 5,
    text: "Buat orang yg takut ke dokter gigi, TOP pokonya. Untuk anak dan dewasa recommended bgt deh. Saya dipegang oleh Drg. Audrey, baik bgttttt mw ngertiin pasien.",
    bg: "bg-baby-blue",
  },
];

const Testimonial: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-mint">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Apa Kata Mereka?</h2>
          <p className="text-lg text-gray-600 font-nunito max-w-2xl mx-auto">
            Ulasan jujur dari pasien kami yang telah merasakan kenyamanan di Eversmile Dental.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className={`${t.bg} p-8 rounded-3xl shadow-sm relative flex flex-col`}
            >
              <Quote className="absolute top-4 right-4 text-white/50" size={40} />
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 font-nunito italic mb-6 flex-grow">"{t.text}"</p>
              <div className="font-bold text-gray-800">— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
