import { useState } from 'react';
import Navbar from '../components/Navbar';
import BrandCard from '../components/BrandCard';
import BrandModal from '../components/BrandModal';
import { brandsData, Brand } from '../data/brands';

interface BrandsPageProps {
  onNavigate: (page: string) => void;
}

export default function BrandsPage({ onNavigate }: BrandsPageProps) {
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBrandClick = (brand: Brand) => {
    setSelectedBrand(brand);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedBrand(null), 300);
  };

  return (
    <div className="min-h-screen bg-[#faf8f3]">
      <Navbar currentPage="brands" onNavigate={onNavigate} />

      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pt-40 pb-20 text-center mt-8">
        <div className="flex items-center justify-center mb-6">
          <div className="h-0.5 w-16 bg-[#b8985f]"></div>
          <h1 className="text-5xl md:text-6xl font-serif tracking-wide text-[#333] mx-6">
            ICONIC FRENCH MAISONS
          </h1>
          <div className="h-0.5 w-16 bg-[#b8985f]"></div>
        </div>
        <div className="flex items-center justify-center mb-8">
          <div className="flex h-8 w-12">
            <div className="w-1/3 bg-[#002395]"></div>
            <div className="w-1/3 bg-white border-x border-[#002395]"></div>
            <div className="w-1/3 bg-[#ED2939]"></div>
          </div>
        </div>
        <p className="text-lg text-[#666] max-w-3xl mx-auto leading-relaxed">
          Discover the legendary French fashion houses that have shaped luxury and elegance for generations.
          Each maison represents the pinnacle of craftsmanship, innovation, and timeless style.
        </p>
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

      {/* Brands Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {brandsData.map((brand) => (
            <BrandCard
              key={brand.id}
              brand={brand}
              onClick={handleBrandClick}
            />
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-12">
        <div className="bg-white border-2 border-[#b8985f] p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-serif text-[#b8985f] mb-2">{brandsData.length}</div>
              <div className="text-sm tracking-wider text-[#666]">LUXURY MAISONS</div>
            </div>
            <div>
              <div className="text-5xl font-serif text-[#b8985f] mb-2">150+</div>
              <div className="text-sm tracking-wider text-[#666]">YEARS OF HERITAGE</div>
            </div>
            <div>
              <div className="text-5xl font-serif text-[#b8985f] mb-2">∞</div>
              <div className="text-sm tracking-wider text-[#666]">TIMELESS ELEGANCE</div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Modal */}
      <BrandModal
        brand={selectedBrand}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
