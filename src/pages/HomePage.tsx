import Navbar from '../components/Navbar';
import { ChevronRight } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-[#faf8f3]">
      <Navbar currentPage="home" onNavigate={onNavigate} />

      <main className="pt-32 pb-20 relative z-0 overflow-hidden">
        {/* Hero Section with Full Impact */}
        <section className="relative min-h-screen flex items-center">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt="Luxury background"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#faf8f3] via-transparent to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 py-20">
            <div className="max-w-3xl">
              {/* Overline */}
              <div className="flex items-center gap-4 mb-8 animate-fadeIn">
                <div className="h-px w-16 bg-gradient-to-r from-[#b8985f] to-transparent"></div>
                <span className="text-[#b8985f] text-xs tracking-[0.3em] font-light">SINCE 1850</span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-white mb-8 leading-[1.05] animate-slideUp">
                <span className="block text-7xl sm:text-8xl lg:text-9xl font-light mb-4">Elegance</span>
                <span className="block text-5xl sm:text-6xl lg:text-7xl font-light mb-4 text-white/90">That Transcends</span>
                <span className="block text-7xl sm:text-8xl lg:text-9xl italic font-light text-[#d4af6a]">Time</span>
              </h1>

              {/* Description */}
              <p className="text-white/80 text-lg sm:text-xl leading-relaxed max-w-2xl mb-12 font-light animate-slideUp" style={{ animationDelay: '0.2s' }}>
                Experience the pinnacle of French luxury. Each piece in our collection tells a story of heritage, craftsmanship, and timeless sophistication.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-6 animate-slideUp" style={{ animationDelay: '0.4s' }}>
                <button
                  onClick={() => onNavigate('collections')}
                  className="group bg-[#b8985f] text-white px-10 py-4 hover:bg-[#d4af6a] transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <span className="text-sm tracking-[0.2em] font-light">EXPLORE COLLECTION</span>
                </button>
                <button
                  onClick={() => onNavigate('heritage')}
                  className="group border-2 border-white/30 text-white px-10 py-4 hover:bg-white hover:text-[#7d6247] transition-all duration-300 backdrop-blur-sm"
                >
                  <span className="text-sm tracking-[0.2em] font-light">OUR HERITAGE</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10 animate-float">
            <div className="flex flex-col items-center gap-2">
              <span className="text-white/60 text-xs tracking-wider">SCROLL</span>
              <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"></div>
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
          {/* Golden Divider */}
          <div className="flex items-center justify-center my-20">
            <div className="h-px bg-gradient-to-r from-transparent via-[#b8985f]/30 to-transparent w-32"></div>
            <div className="mx-6">
              <div className="w-3 h-3 border-2 border-[#b8985f] rotate-45"></div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-[#b8985f]/30 to-transparent w-32"></div>
          </div>

          <section className="mb-32 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#b8985f]/20 to-[#d4af6a]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative w-full max-w-[500px] mx-auto lg:ml-0">
                  <div className="absolute inset-0 border border-[#b8985f]/30 transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                  <img
                    src="https://images.pexels.com/photos/1927069/pexels-photo-1927069.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Luxury accessories"
                    className="w-full h-[600px] object-cover relative z-10"
                    style={{ objectPosition: 'center 20%' }}
                  />
                </div>
              </div>

              <div>
                <div className="inline-block mb-6">
                  <span className="text-[#b8985f] text-xs tracking-[0.3em] font-light">ARTISANAL EXCELLENCE</span>
                  <div className="h-px w-full bg-gradient-to-r from-[#b8985f] to-transparent mt-2"></div>
                </div>
                <h2 className="font-serif text-6xl sm:text-7xl text-[#7d6247] mb-8 leading-[0.95] font-light">
                  Refined
                  <br />
                  <span className="text-[#b8985f] italic font-normal">Craftsmanship</span>
                </h2>
                <p className="text-[#7d6247]/70 text-lg leading-relaxed max-w-lg mb-4 font-light">
                  Experience the pinnacle of French luxury. Our curated collection showcases exceptional pieces from the world's most prestigious heritage brands.
                </p>
                <p className="text-[#7d6247]/60 text-base leading-relaxed max-w-lg mb-10 font-light">
                  Each creation represents centuries of know-how, passed down through generations of master artisans.
                </p>
                <button
                  onClick={() => onNavigate('brands')}
                  className="group inline-flex items-center gap-3 border-b-2 border-[#7d6247]/20 hover:border-[#b8985f] transition-all duration-300 pb-2"
                >
                  <span className="text-sm tracking-[0.2em] font-light text-[#7d6247] group-hover:text-[#b8985f] transition-colors">
                    DISCOVER BRANDS
                  </span>
                  <ChevronRight className="w-5 h-5 text-[#7d6247] group-hover:text-[#b8985f] group-hover:translate-x-2 transition-all duration-300" />
                </button>
              </div>
            </div>
          </section>

          {/* Golden Divider with Ornament */}
          <div className="flex items-center justify-center my-24">
            <div className="flex items-center">
              <div className="h-px bg-gradient-to-r from-transparent to-[#b8985f]/40 w-48"></div>
              <div className="mx-4 flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-[#b8985f] rounded-full"></div>
                <div className="w-8 h-8 border border-[#b8985f]/40 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#b8985f] rounded-full"></div>
                </div>
                <div className="w-1.5 h-1.5 bg-[#b8985f] rounded-full"></div>
              </div>
              <div className="h-px bg-gradient-to-l from-transparent to-[#b8985f]/40 w-48"></div>
            </div>
          </div>

          <section className="py-32 text-center relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#b8985f]/5 to-transparent"></div>
            <div className="relative z-10">
              <span className="text-[#b8985f] text-xs tracking-[0.3em] font-light mb-6 block">CURATED COLLECTIONS</span>
              <h2 className="font-serif text-6xl sm:text-7xl text-[#7d6247] mb-8 font-light">
                Our Collection
              </h2>
              <p className="max-w-3xl mx-auto text-[#7d6247]/70 text-lg leading-relaxed mb-16 font-light">
                From haute joaillerie to exquisite timepieces, every item in our collection is meticulously
                selected for its unparalleled quality, distinctive design, and enduring value.
              </p>
              <button
                onClick={() => onNavigate('collections')}
                className="group inline-flex items-center gap-3 bg-[#7d6247] text-white px-12 py-4 hover:bg-[#b8985f] transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                <span className="text-sm tracking-[0.2em] font-light">VIEW ALL</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </section>

          {/* Golden Divider */}
          <div className="flex items-center justify-center my-20">
            <div className="h-px bg-gradient-to-r from-transparent via-[#b8985f]/30 to-transparent w-32"></div>
            <div className="mx-6">
              <div className="w-3 h-3 border-2 border-[#b8985f] rotate-45"></div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-[#b8985f]/30 to-transparent w-32"></div>
          </div>

          <section className="py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-block mb-6">
                  <span className="text-[#b8985f] text-xs tracking-[0.3em] font-light">NEW ARRIVALS</span>
                  <div className="h-px w-full bg-gradient-to-r from-[#b8985f] to-transparent mt-2"></div>
                </div>
                <h2 className="font-serif text-6xl sm:text-7xl text-[#7d6247] leading-[0.95] mb-6 font-light">
                  Latest
                  <br />
                  <span className="text-[#b8985f] italic font-normal">Arrivals</span>
                </h2>
                <p className="font-serif text-3xl text-[#7d6247]/80 italic leading-tight mb-8 font-light">
                  Timeless Luxury
                </p>
                <p className="text-[#7d6247]/70 text-lg leading-relaxed max-w-md mb-12 font-light">
                  Discover our latest collection of exquisite pieces, meticulously crafted to embody
                  timeless elegance and contemporary sophistication.
                </p>
                <button
                  onClick={() => onNavigate('collections')}
                  className="group inline-flex items-center gap-3 border-b-2 border-[#7d6247]/20 hover:border-[#b8985f] transition-all duration-300 pb-2"
                >
                  <span className="text-sm tracking-[0.2em] font-light text-[#7d6247] group-hover:text-[#b8985f] transition-colors">
                    DISCOVER NOW
                  </span>
                  <ChevronRight className="w-5 h-5 text-[#7d6247] group-hover:text-[#b8985f] group-hover:translate-x-2 transition-all duration-300" />
                </button>
              </div>

              <div className="relative group order-first lg:order-last">
                <div className="absolute -inset-4 bg-gradient-to-l from-[#b8985f]/20 to-[#d4af6a]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative w-full max-w-[500px] mx-auto lg:mr-0 lg:ml-auto">
                  <div className="absolute inset-0 border border-[#b8985f]/30 transform -translate-x-4 translate-y-4 transition-transform group-hover:-translate-x-2 group-hover:translate-y-2"></div>
                  <img
                    src="https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Luxury collection"
                    className="w-full h-[600px] object-cover relative z-10"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-gradient-to-b from-[#2d241f] to-[#1a1410] border-t border-[#b8985f]/20 py-24 mt-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #b8985f 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-2">
                <div className="w-8 h-8 border border-[#b8985f] rounded-full flex items-center justify-center mr-2">
                  <span className="text-[#b8985f] font-serif text-sm font-bold">M</span>
                </div>
                <span className="text-[#faf8f3] text-base font-serif tracking-wider">MAISON DE LUXE</span>
              </div>
              <p className="text-[#faf8f3]/40 text-[10px] tracking-[0.3em]">PARIS</p>
            </div>

            <div className="text-center">
              <p className="text-[#faf8f3]/50 text-xs mb-4">© 2024 Maison de Luxe</p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="w-9 h-9 rounded-full border border-[#b8985f]/30 flex items-center justify-center text-[#b8985f] hover:bg-[#b8985f] hover:text-[#2d241f] transition-all duration-300">
                  <span className="text-xs font-semibold">I</span>
                </a>
                <a href="#" className="w-9 h-9 rounded-full border border-[#b8985f]/30 flex items-center justify-center text-[#b8985f] hover:bg-[#b8985f] hover:text-[#2d241f] transition-all duration-300">
                  <span className="text-xs font-semibold">F</span>
                </a>
                <a href="#" className="w-9 h-9 rounded-full border border-[#b8985f]/30 flex items-center justify-center text-[#b8985f] hover:bg-[#b8985f] hover:text-[#2d241f] transition-all duration-300">
                  <span className="text-xs font-semibold">T</span>
                </a>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-[#faf8f3]/50 text-xs mb-1">123 Rue Saint-Honoré</p>
              <p className="text-[#faf8f3]/50 text-xs mb-1">75001 Paris, France</p>
              <p className="text-[#faf8f3]/50 text-xs">+33 1 42 60 00 00</p>
            </div>
          </div>

          <div className="pt-8 border-t border-[#4d3a28] flex flex-wrap justify-center gap-6 text-[#faf8f3]/40 text-xs">
            <a href="#" className="hover:text-[#b8985f] transition-colors duration-300">Privacy</a>
            <a href="#" className="hover:text-[#b8985f] transition-colors duration-300">Terms</a>
            <a href="#" className="hover:text-[#b8985f] transition-colors duration-300">Shipping</a>
            <a href="#" className="hover:text-[#b8985f] transition-colors duration-300">Returns</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
