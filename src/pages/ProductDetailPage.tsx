import { X, ShoppingCart } from 'lucide-react';
import { Product } from '../data/products';
import Navbar from '../components/Navbar';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (page: string) => void;
  onClose: () => void;
}

export default function ProductDetailPage({ product, onNavigate, onClose }: ProductDetailPageProps) {
  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      <Navbar currentPage="collections" onNavigate={onNavigate} />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center space-x-2 text-sm text-[#666]">
          <div className="flex h-6 w-8">
            <div className="w-1/3 bg-[#002395]"></div>
            <div className="w-1/3 bg-white border-x border-[#002395]"></div>
            <div className="w-1/3 bg-[#ED2939]"></div>
          </div>
          <button onClick={() => onNavigate('home')} className="hover:text-[#b8985f]">
            ACCUEIL
          </button>
          <span>›</span>
          <button onClick={() => onNavigate('collections')} className="hover:text-[#b8985f]">
            COLLECTIONS
          </button>
          <span>›</span>
          <span className="text-[#b8985f] uppercase">{product.category === 'women' ? 'Femmes' : 'Hommes'}</span>
          <span>›</span>
          <span className="text-[#333]">{product.name}</span>
        </div>
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left Column - Product Display (Modern) */}
          <div className="bg-white p-8 border-2 border-[#b8985f] shadow-lg">
            {/* Ornate corner decorations */}
            <div className="relative">
              {/* Top corners */}
              <svg className="absolute -top-2 -left-2 w-16 h-16 text-[#b8985f]" viewBox="0 0 100 100">
                <path d="M0,0 Q30,0 50,20 Q70,40 100,50 L100,0 Z" fill="currentColor" opacity="0.3"/>
                <path d="M0,0 L0,100 Q0,70 20,50 Q40,30 50,0 Z" fill="currentColor" opacity="0.3"/>
              </svg>
              <svg className="absolute -top-2 -right-2 w-16 h-16 text-[#b8985f] transform scale-x-[-1]" viewBox="0 0 100 100">
                <path d="M0,0 Q30,0 50,20 Q70,40 100,50 L100,0 Z" fill="currentColor" opacity="0.3"/>
                <path d="M0,0 L0,100 Q0,70 20,50 Q40,30 50,0 Z" fill="currentColor" opacity="0.3"/>
              </svg>

              {/* Product Image */}
              <div className="mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[500px] object-cover"
                />
              </div>

              {/* Bottom corners */}
              <svg className="absolute -bottom-2 -left-2 w-16 h-16 text-[#b8985f] transform scale-y-[-1]" viewBox="0 0 100 100">
                <path d="M0,0 Q30,0 50,20 Q70,40 100,50 L100,0 Z" fill="currentColor" opacity="0.3"/>
                <path d="M0,0 L0,100 Q0,70 20,50 Q40,30 50,0 Z" fill="currentColor" opacity="0.3"/>
              </svg>
              <svg className="absolute -bottom-2 -right-2 w-16 h-16 text-[#b8985f] transform scale-[-1]" viewBox="0 0 100 100">
                <path d="M0,0 Q30,0 50,20 Q70,40 100,50 L100,0 Z" fill="currentColor" opacity="0.3"/>
                <path d="M0,0 L0,100 Q0,70 20,50 Q40,30 50,0 Z" fill="currentColor" opacity="0.3"/>
              </svg>
            </div>

            {/* Product Info */}
            <div className="border-t-2 border-[#b8985f] pt-6">
              <h1 className="text-3xl font-serif text-[#b8985f] mb-4 tracking-wide">
                {product.name}
              </h1>
              <div className="text-4xl font-serif text-[#333] mb-6">€{product.price.toLocaleString()}</div>

              {/* Size Selection */}
              <div className="mb-6">
                <label className="block text-sm tracking-wider text-[#666] mb-3 uppercase">Taille</label>
                <div className="flex space-x-2">
                  {product.details.sizes.map((size) => (
                    <button
                      key={size}
                      className="w-12 h-12 border-2 border-[#b8985f] text-[#333] hover:bg-[#b8985f] hover:text-white transition-colors flex items-center justify-center"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart Button */}
              <button className="w-full bg-[#b8985f] text-white py-4 hover:bg-[#9a7a4f] transition-colors flex items-center justify-center space-x-3 text-sm tracking-wider uppercase">
                <ShoppingCart className="w-5 h-5" />
                <span>Ajouter au Panier</span>
              </button>
            </div>
          </div>

          {/* Right Column - Heritage Manuscript Style */}
          <div className="relative">
            {/* Aged paper effect with curled edges */}
            <div className="relative bg-[#f4ecd8] p-12 shadow-2xl"
                 style={{
                   backgroundImage: `
                     linear-gradient(0deg, rgba(139,119,101,0.03) 1px, transparent 1px),
                     linear-gradient(90deg, rgba(139,119,101,0.03) 1px, transparent 1px),
                     radial-gradient(ellipse at top left, rgba(139,119,101,0.1) 0%, transparent 50%),
                     radial-gradient(ellipse at top right, rgba(139,119,101,0.1) 0%, transparent 50%)
                   `,
                   backgroundSize: '20px 20px, 20px 20px, 100% 100%, 100% 100%'
                 }}>

              {/* Paper curl effect - top right */}
              <div className="absolute -top-1 -right-1 w-24 h-24 bg-[#e8ddc0] shadow-lg"
                   style={{
                     clipPath: 'polygon(100% 0, 100% 100%, 0 0)',
                     transform: 'perspective(100px) rotateX(-5deg) rotateY(5deg)'
                   }}></div>

              {/* Decorative flourish top */}
              <div className="absolute top-8 left-0 right-0 flex justify-center">
                <svg className="w-32 h-12 text-[#b8985f]" viewBox="0 0 200 50">
                  <path d="M10,25 Q50,5 100,25 T190,25" stroke="currentColor" strokeWidth="1" fill="none"/>
                  <circle cx="10" cy="25" r="3" fill="currentColor"/>
                  <circle cx="190" cy="25" r="3" fill="currentColor"/>
                  <path d="M95,25 L100,15 L105,25 L100,20 Z" fill="currentColor"/>
                </svg>
              </div>

              {/* Title */}
              <div className="text-center mt-8 mb-8">
                <h2 className="text-4xl font-serif text-[#b8985f] italic mb-2"
                    style={{ fontFamily: 'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif' }}>
                  Héritage & Tradition
                </h2>
              </div>

              {/* Heritage Description in italicized script */}
              <div className="mb-8 text-[#4a4038] leading-relaxed italic text-center px-4"
                   style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '15px' }}>
                {product.heritage.inspiration}
              </div>

              {/* Decorative divider */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-px bg-[#b8985f]"></div>
              </div>

              {/* Heritage Sections */}
              <div className="space-y-6 text-[#4a4038]">
                {/* Era */}
                <div className="border-l-4 border-[#b8985f] pl-4">
                  <h3 className="text-lg font-serif text-[#b8985f] mb-2 tracking-wide uppercase text-sm">
                    Époque
                  </h3>
                  <p className="text-sm leading-relaxed">{product.heritage.era}</p>
                </div>

                {/* Craftsmanship */}
                <div className="border-l-4 border-[#b8985f] pl-4">
                  <h3 className="text-lg font-serif text-[#b8985f] mb-2 tracking-wide uppercase text-sm">
                    Savoir-Faire
                  </h3>
                  <p className="text-sm leading-relaxed">{product.heritage.craftsmanship}</p>
                </div>

                {/* Cultural Significance */}
                <div className="border-l-4 border-[#b8985f] pl-4">
                  <h3 className="text-lg font-serif text-[#b8985f] mb-2 tracking-wide uppercase text-sm">
                    Signification Culturelle
                  </h3>
                  <p className="text-sm leading-relaxed">{product.heritage.culturalSignificance}</p>
                </div>

                {/* Materials */}
                <div className="border-l-4 border-[#b8985f] pl-4">
                  <h3 className="text-lg font-serif text-[#b8985f] mb-2 tracking-wide uppercase text-sm">
                    Matériaux Nobles
                  </h3>
                  <ul className="text-sm space-y-1">
                    {product.details.materials.map((material, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-[#b8985f] mr-2">•</span>
                        <span>{material}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Decorative flourish bottom */}
              <div className="absolute bottom-8 left-0 right-0 flex justify-center">
                <svg className="w-32 h-12 text-[#b8985f]" viewBox="0 0 200 50">
                  <path d="M10,25 Q50,45 100,25 T190,25" stroke="currentColor" strokeWidth="1" fill="none"/>
                  <circle cx="10" cy="25" r="3" fill="currentColor"/>
                  <circle cx="190" cy="25" r="3" fill="currentColor"/>
                  <path d="M95,25 L100,35 L105,25 L100,30 Z" fill="currentColor"/>
                </svg>
              </div>

              {/* Wax seal effect */}
              <div className="absolute bottom-4 right-8 w-16 h-16 rounded-full bg-[#b8985f] opacity-70 shadow-lg flex items-center justify-center">
                <span className="text-white font-serif text-2xl">M</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Care Instructions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border-2 border-[#b8985f] p-8">
          <h3 className="text-2xl font-serif text-[#333] mb-4">Instructions d'Entretien</h3>
          <p className="text-[#666] leading-relaxed">{product.details.care}</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-[#e5dcc8] py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#666] tracking-wide">© 2024 MAISON DE PARIS. TOUS DROITS RÉSERVÉS.</p>
            <div className="flex space-x-4">
              <div className="w-6 h-6 rounded-full bg-[#b8985f] flex items-center justify-center cursor-pointer hover:bg-[#9a7a4f] transition-colors">
                <span className="text-white text-xs">T</span>
              </div>
              <div className="w-6 h-6 rounded-full bg-[#b8985f] flex items-center justify-center cursor-pointer hover:bg-[#9a7a4f] transition-colors">
                <span className="text-white text-xs">G</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
