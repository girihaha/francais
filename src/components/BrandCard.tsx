import { Brand } from '../data/brands';

interface BrandCardProps {
  brand: Brand;
  onClick: (brand: Brand) => void;
}

export default function BrandCard({ brand, onClick }: BrandCardProps) {
  return (
    <div
      onClick={() => onClick(brand)}
      className="bg-[#f8f5ed] border-2 border-[#b8985f] p-8 cursor-pointer transform transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:-translate-y-2 group relative overflow-hidden"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(brand);
        }
      }}
      aria-label={`View details for ${brand.name}`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#b8985f] opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
      <div className="absolute inset-0 border-2 border-[#b8985f] scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500"></div>

      {/* Logo/Brand Name */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[200px]">
        <div className="mb-6">
          {brand.logoText === 'LV' ? (
            <div className="text-center">
              <div className="text-6xl font-bold tracking-tight text-[#5d4e37] relative">
                {brand.logoText}
              </div>
              <div className="flex justify-center mt-2">
                <div className="h-1 w-12 bg-[#002395]"></div>
                <div className="h-1 w-12 bg-white border-y border-[#002395]"></div>
                <div className="h-1 w-12 bg-[#ED2939]"></div>
              </div>
            </div>
          ) : brand.logoText === 'DIOR' ? (
            <div className="text-5xl font-serif tracking-tight text-[#b8985f]">
              {brand.logoText}
            </div>
          ) : brand.logoText === 'HERMÈS' ? (
            <div className="text-center">
              <div className="text-4xl font-serif tracking-tight text-[#e66b3b] mb-2">
                {brand.logoText}
              </div>
              <div className="flex justify-center space-x-2">
                <div className="w-8 h-8 border-2 border-[#e66b3b] rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full border-2 border-[#e66b3b]"></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-4xl font-bold tracking-tight text-[#333]">
              {brand.logoText}
            </div>
          )}
        </div>

        {/* Brand Name */}
        <h3 className="text-xl font-serif tracking-wider text-[#333] mb-6 text-center">
          {brand.name}
        </h3>

        <button className="text-[#b8985f] text-sm tracking-wider border border-[#b8985f] px-6 py-2 group-hover:bg-[#b8985f] group-hover:text-white transition-all duration-500 group-hover:px-8 group-hover:border-2 relative overflow-hidden">
          <span className="relative z-10">DISCOVER</span>
          <div className="absolute inset-0 bg-[#b8985f] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
        </button>
      </div>

      <div className="absolute top-4 right-4 text-xs text-[#b8985f] opacity-60 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
        EST. {brand.foundedYear}
      </div>
    </div>
  );
}
