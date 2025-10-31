import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heritageData, HeritageArtifact } from '../data/heritage';
import LoupeModal from './LoupeModal';

gsap.registerPlugin(ScrollTrigger);

export default function HeritageSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedArtifact, setSelectedArtifact] = useState<HeritageArtifact | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const slides = gsap.utils.toArray('.heritage-slide') as HTMLElement[];

    const scrollTween = gsap.to(slides, {
      xPercent: -100 * (slides.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => `+=${section.offsetWidth * (slides.length - 1)}`,
      },
    });

    return () => {
      scrollTween.scrollTrigger?.kill();
      scrollTween.kill();
    };
  }, []);

  return (
    <>
      <div ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-[#f5f1e8]">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative h-full w-full flex">
          {heritageData.map((era, index) => (
            <div
              key={era.year}
              className="heritage-slide flex-shrink-0 w-full h-full flex items-center justify-center px-8 md:px-16"
            >
              <div className="max-w-7xl w-full h-full flex flex-col md:flex-row items-center gap-8 md:gap-16">
                <div className="flex-1 relative h-[400px] md:h-[500px] w-full">
                  {era.artifacts.map((artifact) => (
                    <div
                      key={artifact.id}
                      className="absolute cursor-pointer transition-all duration-300 hover:z-50"
                      style={{
                        top: artifact.position.top,
                        left: artifact.position.left,
                        right: artifact.position.right,
                        bottom: artifact.position.bottom,
                        transform: `rotate(${artifact.rotation}deg) scale(${artifact.scale})`,
                        zIndex: artifact.zIndex,
                        width: '280px',
                        height: '320px',
                      }}
                      onClick={() => setSelectedArtifact(artifact)}
                    >
                      <img
                        src={artifact.src}
                        alt={artifact.alt}
                        className="w-full h-full object-cover shadow-2xl border-8 border-white transition-transform duration-300 hover:scale-110"
                        style={{
                          boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 1px rgba(0,0,0,0.1)',
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex-1 relative">
                  <div
                    className="absolute top-0 left-0 text-[180px] md:text-[220px] font-serif font-bold text-[#b8985f] opacity-10 leading-none pointer-events-none"
                    style={{ transform: 'translateY(-20%)' }}
                  >
                    {era.year}
                  </div>

                  <div className="relative z-10">
                    <div className="text-sm tracking-[0.3em] text-[#b8985f] mb-4 uppercase font-light">
                      {era.year}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#333] leading-tight">
                      {era.title}
                    </h2>
                    <p className="text-base md:text-lg text-[#666] leading-relaxed max-w-md">
                      {era.copy}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedArtifact && (
        <LoupeModal
          artifact={selectedArtifact}
          onClose={() => setSelectedArtifact(null)}
        />
      )}
    </>
  );
}
