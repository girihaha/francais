import { useState } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { productsData, Product } from '../data/products';

interface CollectionsPageProps {
  onNavigate: (page: string) => void;
  onProductSelect: (product: Product) => void;
}

export default function CollectionsPage({ onNavigate, onProductSelect }: CollectionsPageProps) {
  const [expandedSection, setExpandedSection] = useState<'women' | 'men' | 'kids' | 'accessories' | null>(null);

  const womenProducts = productsData.filter(p => p.category === 'women');
  const menProducts = productsData.filter(p => p.category === 'men');
  const kidsProducts = productsData.filter(p => p.category === 'kids');
  const accessoriesProducts = productsData.filter(p => p.category === 'accessories');

  const getDisplayProducts = (products: Product[], section: 'women' | 'men' | 'kids' | 'accessories') => {
    if (expandedSection === section) {
      return products;
    }
    return products.slice(0, 3);
  };

  return (
    <div className="min-h-screen bg-[#faf8f3]">
      <Navbar currentPage="collections" onNavigate={onNavigate} />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 bg-[#faf8f3] mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 text-center">
          <h1 className="text-6xl md:text-7xl font-serif font-light text-[#7d6247] mb-4">
            Collections
          </h1>
          <p className="text-[#7d6247]/60 text-base font-light tracking-wide">
            Héritage & Élégance Intemporelle
          </p>
        </div>
      </section>

      {/* Golden Divider */}
      <div className="flex items-center justify-center my-16">
        <div className="flex items-center">
          <div className="h-px bg-gradient-to-r from-transparent to-[#b8985f]/40 w-32"></div>
          <div className="mx-4 flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-[#b8985f] rounded-full"></div>
            <div className="w-8 h-8 border border-[#b8985f]/40 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-[#b8985f] rounded-full"></div>
            </div>
            <div className="w-1.5 h-1.5 bg-[#b8985f] rounded-full"></div>
          </div>
          <div className="h-px bg-gradient-to-l from-transparent to-[#b8985f]/40 w-32"></div>
        </div>
      </div>

      {/* Women's Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-serif font-light text-[#7d6247] mb-4">Femmes</h2>
          <p className="text-[#7d6247]/60 max-w-2xl mx-auto leading-relaxed font-light">
            Discover our women's collection inspired by the great ladies of French history—from royal courts to the salons of the Belle Époque.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {getDisplayProducts(womenProducts, 'women').map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductSelect}
            />
          ))}
        </div>

        {womenProducts.length > 3 && (
          <div className="text-center">
            <button
              onClick={() => setExpandedSection(expandedSection === 'women' ? null : 'women')}
              className="border border-[#7d6247]/30 text-[#7d6247] px-10 py-3 hover:border-[#7d6247] hover:bg-[#7d6247] hover:text-white transition-all duration-300 text-xs tracking-wider font-light"
            >
              {expandedSection === 'women' ? 'VOIR MOINS' : 'VOIR TOUTE LA COLLECTION'}
            </button>
          </div>
        )}
      </section>

      {/* Golden Divider */}
      <div className="flex items-center justify-center my-20">
        <div className="h-px bg-gradient-to-r from-transparent via-[#b8985f]/30 to-transparent w-64"></div>
        <div className="mx-8 flex items-center space-x-3">
          <div className="w-2 h-2 border border-[#b8985f] rotate-45"></div>
          <div className="text-[#b8985f] text-sm font-serif">✦</div>
          <div className="w-2 h-2 border border-[#b8985f] rotate-45"></div>
        </div>
        <div className="h-px bg-gradient-to-r from-[#b8985f]/30 to-transparent w-64"></div>
      </div>

      {/* Men's Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-serif font-light text-[#7d6247] mb-4">Hommes</h2>
          <p className="text-[#7d6247]/60 max-w-2xl mx-auto leading-relaxed font-light">
            Our men's collection honors the distinguished tradition of French tailoring, from the Sun King's court to the refined dandies of Paris.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {getDisplayProducts(menProducts, 'men').map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductSelect}
            />
          ))}
        </div>

        {menProducts.length > 3 && (
          <div className="text-center">
            <button
              onClick={() => setExpandedSection(expandedSection === 'men' ? null : 'men')}
              className="border border-[#7d6247]/30 text-[#7d6247] px-10 py-3 hover:border-[#7d6247] hover:bg-[#7d6247] hover:text-white transition-all duration-300 text-xs tracking-wider font-light"
            >
              {expandedSection === 'men' ? 'VOIR MOINS' : 'VOIR TOUTE LA COLLECTION'}
            </button>
          </div>
        )}
      </section>

      {/* Golden Divider */}
      <div className="flex items-center justify-center my-20">
        <div className="h-px bg-gradient-to-r from-transparent via-[#b8985f]/30 to-transparent w-64"></div>
        <div className="mx-8 flex items-center space-x-3">
          <div className="w-2 h-2 border border-[#b8985f] rotate-45"></div>
          <div className="text-[#b8985f] text-sm font-serif">✦</div>
          <div className="w-2 h-2 border border-[#b8985f] rotate-45"></div>
        </div>
        <div className="h-px bg-gradient-to-r from-[#b8985f]/30 to-transparent w-64"></div>
      </div>

      {/* Kids Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-serif font-light text-[#7d6247] mb-4">Enfants</h2>
          <p className="text-[#7d6247]/60 max-w-2xl mx-auto leading-relaxed font-light">
            Our children's collection introduces young ones to the art of French elegance, combining comfort with timeless style and quality craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {getDisplayProducts(kidsProducts, 'kids').map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductSelect}
            />
          ))}
        </div>

        {kidsProducts.length > 3 && (
          <div className="text-center">
            <button
              onClick={() => setExpandedSection(expandedSection === 'kids' ? null : 'kids')}
              className="border border-[#7d6247]/30 text-[#7d6247] px-10 py-3 hover:border-[#7d6247] hover:bg-[#7d6247] hover:text-white transition-all duration-300 text-xs tracking-wider font-light"
            >
              {expandedSection === 'kids' ? 'VOIR MOINS' : 'VOIR TOUTE LA COLLECTION'}
            </button>
          </div>
        )}
      </section>

      {/* Golden Divider */}
      <div className="flex items-center justify-center my-20">
        <div className="h-px bg-gradient-to-r from-transparent via-[#b8985f]/30 to-transparent w-64"></div>
        <div className="mx-8 flex items-center space-x-3">
          <div className="w-2 h-2 border border-[#b8985f] rotate-45"></div>
          <div className="text-[#b8985f] text-sm font-serif">✦</div>
          <div className="w-2 h-2 border border-[#b8985f] rotate-45"></div>
        </div>
        <div className="h-px bg-gradient-to-r from-[#b8985f]/30 to-transparent w-64"></div>
      </div>

      {/* Accessories Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-serif font-light text-[#7d6247] mb-4">Accessoires</h2>
          <p className="text-[#7d6247]/60 max-w-2xl mx-auto leading-relaxed font-light">
            Discover our curated selection of accessories, each piece a testament to French craftsmanship and the art of refined finishing touches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {getDisplayProducts(accessoriesProducts, 'accessories').map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductSelect}
            />
          ))}
        </div>

        {accessoriesProducts.length > 3 && (
          <div className="text-center">
            <button
              onClick={() => setExpandedSection(expandedSection === 'accessories' ? null : 'accessories')}
              className="border border-[#7d6247]/30 text-[#7d6247] px-10 py-3 hover:border-[#7d6247] hover:bg-[#7d6247] hover:text-white transition-all duration-300 text-xs tracking-wider font-light"
            >
              {expandedSection === 'accessories' ? 'VOIR MOINS' : 'VOIR TOUTE LA COLLECTION'}
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#e5dcc8]/30 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#7d6247]/50 tracking-wide font-light">© 2024 MAISON DE LUXE. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-3">
              <div className="w-8 h-8 border border-[#b8985f]/30 flex items-center justify-center cursor-pointer hover:border-[#b8985f] hover:bg-[#b8985f] transition-all duration-300 group">
                <span className="text-[#b8985f] text-xs group-hover:text-white transition-colors">I</span>
              </div>
              <div className="w-8 h-8 border border-[#b8985f]/30 flex items-center justify-center cursor-pointer hover:border-[#b8985f] hover:bg-[#b8985f] transition-all duration-300 group">
                <span className="text-[#b8985f] text-xs group-hover:text-white transition-colors">F</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
