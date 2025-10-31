import { X, ExternalLink, MapPin, Calendar, Award } from 'lucide-react';
import { Brand } from '../data/brands';
import { useEffect } from 'react';

interface BrandModalProps {
  brand: Brand | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BrandModal({ brand, isOpen, onClose }: BrandModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !brand) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-[#f8f5ed] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Border */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#b8985f] via-[#d4af6a] to-[#b8985f]"></div>
          <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#b8985f] via-[#d4af6a] to-[#b8985f]"></div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#666] hover:text-[#b8985f] transition-colors z-10 bg-white rounded-full p-2 shadow-lg"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8 md:p-12">
          {/* Header Section */}
          <div className="text-center mb-8 pb-8">
            <div className="flex items-center justify-center mb-4">
              {brand.logoText === 'LV' ? (
                <div>
                  <div className="text-7xl font-bold tracking-tight text-[#5d4e37]">
                    {brand.logoText}
                  </div>
                  <div className="flex justify-center mt-2">
                    <div className="h-1 w-16 bg-[#002395]"></div>
                    <div className="h-1 w-16 bg-white border-y border-[#002395]"></div>
                    <div className="h-1 w-16 bg-[#ED2939]"></div>
                  </div>
                </div>
              ) : brand.logoText === 'DIOR' ? (
                <div className="text-6xl font-serif tracking-tight text-[#b8985f]">
                  {brand.logoText}
                </div>
              ) : brand.logoText === 'HERMÈS' ? (
                <div>
                  <div className="text-5xl font-serif tracking-tight text-[#e66b3b] mb-2">
                    {brand.logoText}
                  </div>
                  <div className="flex justify-center space-x-2">
                    <div className="w-10 h-10 border-2 border-[#e66b3b] rounded-full flex items-center justify-center">
                      <div className="w-5 h-5 rounded-full border-2 border-[#e66b3b]"></div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-5xl font-bold tracking-tight text-[#333]">
                  {brand.logoText}
                </div>
              )}
            </div>
            <h2 id="modal-title" className="text-3xl font-serif tracking-wider text-[#333] mb-2">
              {brand.name}
            </h2>
            <div className="flex items-center justify-center space-x-6 text-sm text-[#666]">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-[#b8985f]" />
                <span>Founded {brand.foundedYear}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-[#b8985f]" />
                <span>{brand.headquarters}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-2xl font-serif text-[#333] mb-4">
              Heritage
            </h3>
            <p className="text-[#555] leading-relaxed text-lg">
              {brand.description}
            </p>
          </div>

          {/* Specialties */}
          <div className="mb-8">
            <h3 className="text-2xl font-serif text-[#333] mb-4">
              Specialties
            </h3>
            <div className="flex flex-wrap gap-3">
              {brand.specialties.map((specialty, index) => (
                <span
                  key={index}
                  className="bg-white border border-[#b8985f] text-[#666] px-4 py-2 text-sm tracking-wide"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="mb-8">
            <h3 className="text-2xl font-serif text-[#333] mb-4">
              Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {brand.achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 bg-white p-4 border-l-4 border-[#b8985f]"
                >
                  <Award className="w-5 h-5 text-[#b8985f] flex-shrink-0 mt-1" />
                  <span className="text-[#555] text-sm">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer with CTA */}
          <div className="pt-8 text-center">
            <a
              href={`https://${brand.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-[#b8985f] text-white px-8 py-3 hover:bg-[#9a7a4f] transition-colors text-sm tracking-wider"
            >
              <span>DISCOVER COLLECTION</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="mt-4 text-sm text-[#666]">{brand.website}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
