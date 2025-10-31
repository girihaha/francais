import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div
      onClick={() => onClick(product)}
      className="bg-white border-2 border-[#b8985f] overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-2 group"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(product);
        }
      }}
      aria-label={`View details for ${product.name}`}
    >
      <div className="relative h-80 overflow-hidden bg-[#f5f1e8]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
        />
        <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-[#b8985f] opacity-70 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
        <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-[#b8985f] opacity-70 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
        <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-[#b8985f] opacity-70 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>
        <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-[#b8985f] opacity-70 transition-all duration-300 group-hover:w-12 group-hover:h-12"></div>

        <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#b8985f] z-20">
          <span className="text-xs tracking-wider font-serif transition-colors duration-300 text-[#b8985f] group-hover:text-white">{product.heritage.era}</span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6 bg-[#f8f5ed]">
        <h3 className="text-xl font-serif text-[#333] mb-2 line-clamp-2 group-hover:text-[#b8985f] transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-[#666] mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-serif text-[#b8985f]">€{product.price.toLocaleString()}</span>
          <span className="text-xs text-[#666] tracking-wider uppercase">{product.brand}</span>
        </div>
      </div>
    </div>
  );
}
