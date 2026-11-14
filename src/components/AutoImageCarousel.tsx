import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryCarouselSlide } from '../data/beautyContent';
import { EditorialImage } from './EditorialImage';

interface AutoImageCarouselProps {
  slides: GalleryCarouselSlide[];
  fallbackLabel: string;
  intervalMs?: number;
  onImageClick?: (currentIndex: number) => void;
}

export function AutoImageCarousel({
  slides,
  fallbackLabel,
  intervalMs = 3500,
  onImageClick,
}: AutoImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs, isPaused]);

  const goToPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#F3EFEA]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label={fallbackLabel}
    >
      {/* Crossfade Slides */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onImageClick?.(activeIndex)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onImageClick?.(activeIndex);
          }
        }}
        aria-label={`Ampliar foto ${activeIndex + 1} de ${slides.length} de ${fallbackLabel}`}
        className="relative h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
      >
        {slides.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <div
              key={slide.src}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 h-full w-full transition-opacity duration-500 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <EditorialImage
                src={slide.src}
                alt={slide.alt}
                fallbackLabel={fallbackLabel}
                className="h-full w-full object-cover"
              />
            </div>
          );
        })}

        {/* Measured Bottom Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
        />
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1C1917] shadow-sm transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Próxima foto"
            className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1C1917] shadow-sm transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Bottom Progress Indicators + Counter */}
          <div className="absolute inset-x-4 bottom-3 z-30 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Selecionar foto">
              {slides.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Ir para foto ${idx + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      active ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-xs font-medium tabular-nums text-white/95">
              {activeIndex + 1} / {slides.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
