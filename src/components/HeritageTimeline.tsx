import { useEffect, useRef } from 'react';

const eras = [
  {
    year: '1924',
    title: 'La Fondation',
    description: 'Naissance de la maison au cœur de Paris, rue Saint-Honoré',
    image: 'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    year: '1956',
    title: "L'Âge d'Or",
    description: 'Expansion internationale et reconnaissance mondiale',
    image: 'https://images.pexels.com/photos/1148957/pexels-photo-1148957.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    year: '1972',
    title: 'Évolution Moderne',
    description: 'Innovation audacieuse tout en honorant la tradition',
    image: 'https://images.pexels.com/photos/5698852/pexels-photo-5698852.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    year: '1988',
    title: 'Expansion Mondiale',
    description: 'Ouverture de boutiques phares à travers le monde',
    image: 'https://images.pexels.com/photos/6046231/pexels-photo-6046231.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    year: '2003',
    title: 'Renaissance Numérique',
    description: 'Adoption des technologies tout en préservant les valeurs',
    image: 'https://images.pexels.com/photos/5886041/pexels-photo-5886041.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    year: '2015',
    title: 'Luxe Durable',
    description: 'Leadership dans les pratiques éthiques et durables',
    image: 'https://images.pexels.com/photos/7679581/pexels-photo-7679581.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    year: "Aujourd'hui",
    title: "L'Héritage Continue",
    description: "Un siècle d'excellence guide notre avenir",
    image: 'https://images.pexels.com/photos/8148586/pexels-photo-8148586.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function HeritageTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const cards = scrollRef.current.querySelectorAll('.timeline-card');
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect();
          const isVisible = rect.left < window.innerWidth && rect.right > 0;
          if (isVisible) {
            card.classList.add('visible');
          }
        });
      }
    };

    const scrollContainer = scrollRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      handleScroll();
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-beige via-[#f5f1e8] to-[#ede8db] overflow-hidden relative">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.3) 0%, transparent 50%)' }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <h2 className="text-5xl md:text-6xl font-serif text-warm-brown text-center mb-4" style={{ textShadow: '0 2px 4px rgba(92, 64, 51, 0.1)' }}>
          Notre Héritage
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8 rounded-full" style={{ boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)' }}></div>
        <p className="text-center text-warm-brown/70 text-lg tracking-wide">
          Sept décennies d'excellence parisienne
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-8 scrollbar-elegant snap-x snap-mandatory relative z-10"
        style={{ scrollbarWidth: 'thin' }}
      >
        {eras.map((era, index) => (
          <div
            key={era.year}
            className="timeline-card flex-shrink-0 w-[400px] snap-center group"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.6s ease-out' }}
          >
            <div className="relative h-[500px] bg-ivory border-2 border-gold/40 rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gold/30 hover:-translate-y-2 hover:border-gold/70" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)' }}>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-deep-brown/85"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-[#b8985f]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <img
                src={era.image}
                alt={era.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
              />

              <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-deep-brown/85 via-deep-brown/60 to-transparent rounded-t-3xl">
                <div className="text-6xl font-serif text-gold mb-2 transition-all duration-500 group-hover:scale-110 group-hover:text-shadow" style={{ textShadow: '0 0 30px rgba(212, 175, 55, 0.6)' }}>{era.year}</div>
                <div className="w-16 h-1 bg-gradient-to-r from-gold to-transparent rounded-full group-hover:w-24 transition-all duration-500" style={{ boxShadow: '0 0 10px rgba(212, 175, 55, 0.8)' }}></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 rounded-b-3xl bg-gradient-to-t from-deep-brown/95 via-deep-brown/70 to-transparent">
                <h3 className="text-2xl font-serif text-ivory mb-3 transition-all duration-500 group-hover:text-gold group-hover:translate-x-2" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)' }}>{era.title}</h3>
                <p className="text-ivory/90 text-sm leading-relaxed tracking-wide transition-all duration-500 group-hover:text-ivory">{era.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8 relative z-10">
        <p className="text-warm-brown/50 text-sm tracking-widest animate-pulse">← FAITES DÉFILER →</p>
      </div>
    </section>
  );
}
