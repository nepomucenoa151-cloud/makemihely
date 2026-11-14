import { useEffect, useState } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem, buildWhatsAppUrl } from '../data/beautyContent';
import { EditorialImage } from './EditorialImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ResultsLightboxModalProps {
  item: GalleryItem | null;
  initialSlideIndex?: number;
  onClose: () => void;
}

export function ResultsLightboxModal({
  item,
  initialSlideIndex = 0,
  onClose,
}: ResultsLightboxModalProps) {
  const [slideIndex, setSlideIndex] = useState(initialSlideIndex);

  useEffect(() => {
    setSlideIndex(initialSlideIndex);
  }, [item, initialSlideIndex]);

  useEffect(() => {
    if (!item) return;

    const slidesCount = item.carouselImages?.length ?? 1;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (slidesCount > 1 && event.key === 'ArrowRight') {
        setSlideIndex((prev) => (prev + 1) % slidesCount);
      } else if (slidesCount > 1 && event.key === 'ArrowLeft') {
        setSlideIndex((prev) => (prev - 1 + slidesCount) % slidesCount);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const slides =
    item.carouselImages && item.carouselImages.length > 0
      ? item.carouselImages
      : [{ src: item.image, alt: item.imageAlt }];

  const safeIndex = slideIndex % slides.length;
  const activeSlide = slides[safeIndex];

  const whatsappLink = buildWhatsAppUrl(
    `Olá Michelly! Vi o resultado "${item.title}" (${item.techniqueDetail}) no seu site e gostaria de agendar um horário.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-[#E5DDD3] bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1C1917] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-4/3 bg-[#F3EFEA] md:aspect-auto md:min-h-[380px]">
            <EditorialImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              fallbackLabel={item.title}
              className="h-full w-full object-cover"
            />

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1C1917] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
                  aria-label="Próxima foto"
                  className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#1C1917] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="absolute bottom-3 right-3 z-10 rounded-md bg-[#1C1917]/75 px-2.5 py-1 text-xs font-medium tabular-nums text-white">
                  {safeIndex + 1} / {slides.length}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#8C6D5A]">
                {item.categoryLabel}
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                {item.techniqueDetail}
              </p>

              <h3
                id="lightbox-title"
                className="mt-3 font-serif text-2xl font-semibold leading-tight text-[#1C1917] sm:text-3xl"
              >
                {item.title}
              </h3>

              <div className="mt-5 border-t border-[#E5DDD3] pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#57504B]">
                  Detalhes da transformação
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#57504B]">
                  {item.beforeAfterNote}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span className="whitespace-nowrap">Quero esse resultado</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
