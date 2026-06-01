import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { 
      title: "Kids Area", 
      url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000",
      span: "md:col-span-2 md:row-span-2" 
    },
    { 
      title: "Clinic Interior", 
      url: "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=1000",
      span: "" 
    },
    { 
      title: "Operation Room", 
      url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1000",
      span: "" 
    },
    { 
      title: "Aesthetic Corner", 
      url: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=1000",
      span: "md:col-span-2" 
    },
  ];

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl space-y-4">
            <h3 className="text-pink-400 font-bold uppercase tracking-widest text-sm">Our Space</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800">Suasana Nyaman <br />Untuk Ketenangan Anda</h2>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
          {images.map((img, index) => (
            <div 
              key={index} 
              className={`${img.span} rounded-[2.5rem] overflow-hidden relative group cursor-pointer shadow-soft hover:shadow-hover transition-all duration-700`}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-700"></div>
              <div className="absolute bottom-8 left-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="text-slate-800 font-bold text-xl px-4 py-2 glass rounded-2xl block">
                  {img.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
