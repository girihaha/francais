import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[100] w-[95%] max-w-7xl transition-all duration-500">
        <div className="bg-white/70 backdrop-blur-3xl shadow-xl border border-white/40 px-6 sm:px-8 lg:px-10 relative rounded-[24px] overflow-hidden" style={{ backdropFilter: 'blur(32px) saturate(180%)', WebkitBackdropFilter: 'blur(32px) saturate(180%)' }}>
          {/* Subtle gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/20 pointer-events-none"></div>

          {/* Inner shadow for depth */}
          <div className="absolute inset-0 shadow-inner pointer-events-none rounded-[24px]" style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.5), inset 0 -1px 2px rgba(0,0,0,0.05)' }}></div>
          <div className="flex items-center justify-between h-16 relative z-10">
            <div className="flex items-center">
              <div
                className="flex h-10 w-14 cursor-pointer transition-all duration-500 hover:scale-110 hover:rotate-2 rounded-xl overflow-hidden shadow-md"
                onClick={() => onNavigate('home')}
              >
                <div className="w-1/3 bg-[#002395]"></div>
                <div className="w-1/3 bg-white border-x border-[#e5dcc8]"></div>
                <div className="w-1/3 bg-[#ED2939]"></div>
              </div>
            </div>

            <div
              className="absolute left-1/2 transform -translate-x-1/2 text-center cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
              <div className="flex items-center justify-center mb-0.5">
                <div className="w-7 h-7 border-2 border-[#b8985f] rounded-full flex items-center justify-center mr-2 transition-all duration-500 group-hover:border-[#9a7a4f] group-hover:rotate-[360deg] group-hover:shadow-lg group-hover:shadow-[#b8985f]/30 backdrop-blur-sm bg-white/40">
                  <span className="text-[#b8985f] text-sm font-serif font-bold group-hover:text-[#9a7a4f] transition-all duration-500">M</span>
                </div>
                <span className="text-[#7d6247] text-xl font-serif tracking-wider transition-all duration-500 group-hover:text-[#b8985f] group-hover:tracking-widest drop-shadow-sm">MAISON DE LUXE</span>
              </div>
              <div className="text-[#b8985f] text-[10px] tracking-[0.3em] font-light transition-all duration-500 group-hover:text-[#9a7a4f] group-hover:tracking-[0.4em] drop-shadow-sm">PARIS</div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative group p-2.5 rounded-full hover:bg-white/50 transition-all duration-300 backdrop-blur-sm"
              >
                <ShoppingBag className="w-5 h-5 text-[#7d6247] cursor-pointer hover:text-[#b8985f] transition-all duration-500 group-hover:scale-110 group-hover:-rotate-12" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-br from-[#b8985f] to-[#9a7a4f] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-lg">0</span>
              </button>
              <button onClick={() => setIsSearchOpen(true)} className="group p-2.5 rounded-full hover:bg-white/50 transition-all duration-300 backdrop-blur-sm">
                <Search className="w-5 h-5 text-[#7d6247] cursor-pointer hover:text-[#b8985f] transition-all duration-500 group-hover:scale-110 group-hover:rotate-12" />
              </button>
              <button onClick={() => setIsMenuOpen(true)} className="group p-2.5 rounded-full hover:bg-white/50 transition-all duration-300 backdrop-blur-sm">
                <Menu className="w-5 h-5 text-[#7d6247] cursor-pointer hover:text-[#b8985f] transition-all duration-500 group-hover:scale-110" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-8 pb-4 relative z-10">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm tracking-wider font-semibold transition-all duration-500 relative group px-4 py-2 rounded-full ${
                currentPage === 'home'
                  ? 'text-white bg-gradient-to-r from-[#b8985f] to-[#9a7a4f] shadow-lg shadow-[#b8985f]/30'
                  : 'text-[#333] hover:text-[#b8985f] hover:bg-[#b8985f]/5'
              }`}
            >
              HOME
            </button>
            <button
              onClick={() => onNavigate('brands')}
              className={`text-sm tracking-wider font-semibold transition-all duration-500 relative group px-4 py-2 rounded-full ${
                currentPage === 'brands'
                  ? 'text-white bg-gradient-to-r from-[#b8985f] to-[#9a7a4f] shadow-lg shadow-[#b8985f]/30'
                  : 'text-[#333] hover:text-[#b8985f] hover:bg-[#b8985f]/5'
              }`}
            >
              BRANDS
            </button>
            <button
              onClick={() => onNavigate('collections')}
              className={`text-sm tracking-wider font-semibold transition-all duration-500 relative group px-4 py-2 rounded-full ${
                currentPage === 'collections'
                  ? 'text-white bg-gradient-to-r from-[#b8985f] to-[#9a7a4f] shadow-lg shadow-[#b8985f]/30'
                  : 'text-[#333] hover:text-[#b8985f] hover:bg-[#b8985f]/5'
              }`}
            >
              COLLECTIONS
            </button>
            <button
              onClick={() => onNavigate('heritage')}
              className={`text-sm tracking-wider font-semibold transition-all duration-500 relative group px-4 py-2 rounded-full ${
                currentPage === 'heritage'
                  ? 'text-white bg-gradient-to-r from-[#b8985f] to-[#9a7a4f] shadow-lg shadow-[#b8985f]/30'
                  : 'text-[#333] hover:text-[#b8985f] hover:bg-[#b8985f]/5'
              }`}
            >
              HERITAGE
            </button>
          </div>
        </div>
      </nav>

      {isSearchOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center pt-32 animate-fadeIn"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="bg-white/95 backdrop-blur-xl w-full max-w-3xl mx-4 p-10 shadow-2xl rounded-3xl border border-[#e5dcc8]/50 animate-slideDown"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-serif text-[#333]">Search</h2>
              <button onClick={() => setIsSearchOpen(false)}>
                <X className="w-6 h-6 text-[#b8985f] hover:text-[#9a7a4f] transition-colors" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Search for products, brands, collections..."
              className="w-full border-b-2 border-[#e5dcc8] focus:border-[#b8985f] outline-none py-3 text-lg transition-all duration-300 bg-transparent"
              autoFocus
            />
            <div className="mt-8 text-sm text-[#666] tracking-wide">
              <p className="mb-2">POPULAR SEARCHES</p>
              <div className="flex flex-wrap gap-2">
                {['Handbags', 'Watches', 'Accessories', 'New Arrivals'].map((term) => (
                  <span
                    key={term}
                    className="px-5 py-2.5 bg-[#f5f1e8] hover:bg-[#b8985f] hover:text-white rounded-full cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-end animate-fadeIn"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="bg-white/95 backdrop-blur-xl h-full w-full max-w-md shadow-2xl animate-slideLeft overflow-y-auto rounded-l-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-serif text-[#333]">Shopping Bag</h2>
                <button onClick={() => setIsCartOpen(false)}>
                  <X className="w-6 h-6 text-[#b8985f] hover:text-[#9a7a4f] transition-colors" />
                </button>
              </div>

              <div className="flex flex-col items-center justify-center py-16 text-center">
                <ShoppingBag className="w-16 h-16 text-[#e5dcc8] mb-4" />
                <p className="text-[#666] mb-2">Your shopping bag is empty</p>
                <p className="text-sm text-[#999]">Add items to get started</p>
              </div>

              <div className="mt-auto pt-8 border-t border-[#e5dcc8]">
                <button
                  className="w-full bg-gradient-to-r from-[#b8985f] to-[#9a7a4f] text-white py-4 hover:shadow-2xl hover:shadow-[#b8985f]/50 transition-all duration-500 tracking-wider font-semibold rounded-2xl hover:scale-105"
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigate('collections');
                  }}
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] flex items-center justify-end animate-fadeIn"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="bg-gradient-to-b from-[#faf8f3] to-white h-full w-full max-w-md shadow-2xl animate-slideLeft overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-10">
              <div className="flex items-center justify-between mb-16">
                <div className="flex items-center">
                  <div className="w-8 h-8 border-2 border-[#b8985f] rounded-full flex items-center justify-center mr-2.5">
                    <span className="text-[#b8985f] text-sm font-serif font-bold">M</span>
                  </div>
                  <div>
                    <span className="text-[#7d6247] text-base font-serif tracking-wider block">MAISON DE LUXE</span>
                    <span className="text-[#7d6247]/60 text-[9px] tracking-[0.3em] font-light">PARIS</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2.5 hover:bg-white/80 rounded-full transition-all duration-300 group"
                >
                  <X className="w-5 h-5 text-[#7d6247] group-hover:text-[#b8985f] transition-colors" />
                </button>
              </div>

              <nav className="space-y-1 mb-16">
                {[
                  { label: 'Home', page: 'home' },
                  { label: 'Brands', page: 'brands' },
                  { label: 'Collections', page: 'collections' },
                  { label: 'Heritage', page: 'heritage' },
                ].map((item, index) => (
                  <button
                    key={item.page}
                    onClick={() => {
                      onNavigate(item.page);
                      setIsMenuOpen(false);
                    }}
                    className={`block w-full text-left text-2xl font-light text-[#7d6247] hover:text-[#b8985f] transition-all duration-300 py-4 px-5 rounded-xl hover:bg-white/70 hover:translate-x-2 ${
                      currentPage === item.page ? 'text-[#b8985f] bg-white/70' : ''
                    }`}
                    style={{
                      transitionDelay: `${index * 50}ms`
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="space-y-8">
                <div className="p-6 bg-white/50 rounded-2xl backdrop-blur-sm">
                  <p className="text-[10px] text-[#7d6247]/50 mb-4 tracking-[0.2em] font-medium">FOLLOW US</p>
                  <div className="flex gap-3">
                    {['Instagram', 'Facebook', 'Twitter'].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="flex-1 text-center py-3 px-4 bg-white rounded-xl text-sm text-[#b8985f] hover:bg-[#b8985f] hover:text-white transition-all duration-300 hover:shadow-md hover:scale-105"
                      >
                        {social.slice(0, 1)}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-white/50 rounded-2xl backdrop-blur-sm">
                  <p className="text-[10px] text-[#7d6247]/50 mb-4 tracking-[0.2em] font-medium">CUSTOMER SERVICE</p>
                  <div className="space-y-2">
                    {['Contact Us', 'Shipping Info', 'Returns', 'FAQ'].map((link) => (
                      <a
                        key={link}
                        href="#"
                        className="block text-sm text-[#7d6247] hover:text-[#b8985f] transition-all duration-300 py-2 px-3 rounded-lg hover:bg-white/70 hover:translate-x-1"
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-[#e5dcc8]/30 text-center">
                <p className="text-xs text-[#7d6247]/40 font-light">123 Rue Saint-Honoré, Paris</p>
                <p className="text-xs text-[#7d6247]/40 font-light mt-1">+33 1 42 60 00 00</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
