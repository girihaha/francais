import { ChevronDown, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-100"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/2422259/pexels-photo-2422259.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          transform: `translateY(${scrollY * 0.5}px) scale(${1 + scrollY * 0.0001})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-[#b8985f]/30 via-transparent to-[#9a7a4f]/30"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
        }}></div>
      </div>

      <div className="absolute top-20 left-10 w-40 h-40 border-t-2 border-l-2 border-gold/60 rounded-tl-[4rem]" style={{ boxShadow: '0 0 40px rgba(212, 175, 55, 0.4)' }}></div>
      <div className="absolute top-20 right-10 w-40 h-40 border-t-2 border-r-2 border-gold/60 rounded-tr-[4rem]" style={{ boxShadow: '0 0 40px rgba(212, 175, 55, 0.4)' }}></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 border-b-2 border-l-2 border-gold/60 rounded-bl-[4rem]" style={{ boxShadow: '0 0 40px rgba(212, 175, 55, 0.4)' }}></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 border-b-2 border-r-2 border-gold/60 rounded-br-[4rem]" style={{ boxShadow: '0 0 40px rgba(212, 175, 55, 0.4)' }}></div>

      <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-gold/80 rounded-full animate-pulse" style={{ boxShadow: '0 0 15px rgba(212, 175, 55, 0.8)', animationDuration: '3s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-gold/70 rounded-full animate-pulse" style={{ boxShadow: '0 0 12px rgba(212, 175, 55, 0.7)', animationDelay: '1s', animationDuration: '4s' }}></div>
      <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-gold/60 rounded-full animate-pulse" style={{ boxShadow: '0 0 18px rgba(212, 175, 55, 0.6)', animationDelay: '2s', animationDuration: '5s' }}></div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div className="mb-12 relative">
          <Sparkles className="absolute -top-8 -left-8 w-8 h-8 text-gold/70 animate-pulse" style={{ animationDuration: '2s' }} />
          <Sparkles className="absolute -top-6 -right-6 w-6 h-6 text-gold/50 animate-pulse" style={{ animationDuration: '3s', animationDelay: '1s' }} />

          <h1 className="text-7xl md:text-[10rem] font-serif text-ivory mb-6 tracking-[0.3em]" style={{
            textShadow: '0 0 50px rgba(255, 255, 240, 0.4), 0 5px 15px rgba(0, 0, 0, 0.6)',
            fontWeight: 300,
            letterSpacing: '0.3em'
          }}>
            BIENVENUE
          </h1>
          <h2 className="text-3xl md:text-5xl font-serif text-gold tracking-[0.2em] italic" style={{
            textShadow: '0 0 35px rgba(212, 175, 55, 0.6), 0 3px 8px rgba(0, 0, 0, 0.5)',
            fontWeight: 300
          }}>
            dans le monde du luxe
          </h2>
        </div>

        <div className="relative my-10">
          <div className="bg-gradient-to-r from-transparent via-gold to-transparent w-48 h-0.5" style={{ boxShadow: '0 0 25px rgba(212, 175, 55, 0.7)' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gold rounded-full" style={{ boxShadow: '0 0 20px rgba(212, 175, 55, 0.9)' }}></div>
        </div>

        <p className="text-ivory/95 text-2xl md:text-3xl font-light tracking-[0.15em] max-w-4xl mb-16 leading-relaxed" style={{
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
          fontWeight: 300
        }}>
          Une tradition d'excellence française depuis 1924
        </p>

        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="relative">
            <ChevronDown className="w-12 h-12 text-gold" style={{ filter: 'drop-shadow(0 0 25px rgba(212, 175, 55, 0.9))' }} />
            <div className="absolute inset-0 rounded-full animate-ping opacity-75">
              <ChevronDown className="w-12 h-12 text-gold/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
