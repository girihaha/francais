import { useEffect, useRef, useState } from 'react';

interface BrandShowcaseProps {
  onNavigate: (page: string) => void;
}

const brands = [
  { name: 'CHANEL', logo: 'CC', established: '1910', color: '#3d2817' },
  { name: 'DIOR', logo: 'DIOR', established: '1946', color: '#5c4033' },
  { name: 'LOUIS VUITTON', logo: 'LV', established: '1854', color: '#5d4e37' },
  { name: 'HERMÈS', logo: 'H', established: '1837', color: '#d4af37' },
  { name: 'YVES SAINT LAURENT', logo: 'YSL', established: '1961', color: '#3d2817' },
  { name: 'GIVENCHY', logo: 'G', established: '1952', color: '#5c4033' },
];

export default function BrandShowcase({ onNavigate }: BrandShowcaseProps) {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setVisibleCards((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-ivory via-[#fffff5] to-[#faf8f0] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(212, 175, 55, 0.4) 0%, transparent 60%)' }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-warm-brown mb-4" style={{ textShadow: '0 2px 4px rgba(92, 64, 51, 0.1)' }}>
            Maisons de Prestige
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8 rounded-full" style={{ boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)' }}></div>
          <p className="text-warm-brown/70 text-lg tracking-wide">
            Les plus grandes maisons de couture française
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              ref={(el) => (cardsRef.current[index] = el)}
              onClick={() => onNavigate('brands')}
              className={`brand-card relative bg-gradient-to-br from-beige to-[#f0ebdd] border-2 border-gold/40 rounded-3xl p-12 cursor-pointer group transition-all duration-500 hover:shadow-2xl hover:shadow-gold/30 hover:-translate-y-3 hover:border-gold/70 hover:rotate-1 ${
                visibleCards.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 0.15}s`, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-3xl"></div>
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: 'inset 0 0 60px rgba(212, 175, 55, 0.2)' }}></div>

              <div className="absolute top-4 right-4 px-3 py-1 bg-white/50 backdrop-blur-sm rounded-full text-xs text-warm-brown/60 tracking-widest font-semibold border border-gold/20 group-hover:bg-gold/20 group-hover:text-warm-brown transition-all duration-500">
                EST. {brand.established}
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center min-h-[200px]">
                <div className="mb-8 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3">
                  <div
                    className="text-7xl font-bold tracking-tight transition-all duration-500"
                    style={{ color: brand.color, filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15))' }}
                  >
                    {brand.logo}
                  </div>
                </div>

                <h3 className="text-xl font-serif text-warm-brown mb-8 tracking-wider text-center transition-all duration-500 group-hover:text-gold group-hover:scale-105">
                  {brand.name}
                </h3>

                <div className="relative overflow-hidden rounded-full">
                  <button className="text-warm-brown border-2 border-warm-brown px-10 py-3 text-sm tracking-widest font-semibold transition-all duration-500 group-hover:text-ivory relative z-10 rounded-full">
                    DÉCOUVRIR
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-r from-warm-brown to-deep-brown transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 rounded-full" style={{ boxShadow: '0 0 20px rgba(92, 64, 51, 0.5)' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
