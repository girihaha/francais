import { useEffect } from 'react';
import { X } from 'lucide-react';
import { HeritageArtifact } from '../data/heritage';

interface LoupeModalProps {
  artifact: HeritageArtifact;
  onClose: () => void;
}

export default function LoupeModal({ artifact, onClose }: LoupeModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-90 animate-fadeIn"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-[#b8985f] transition-colors z-10"
        aria-label="Close modal"
      >
        <X size={32} />
      </button>

      <div
        className="relative max-w-5xl max-h-[90vh] p-4 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={artifact.src}
          alt={artifact.alt}
          className="w-full h-full object-contain shadow-2xl"
        />
        <p className="text-white text-center mt-4 text-sm tracking-wider uppercase">
          {artifact.alt}
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </div>
  );
}
