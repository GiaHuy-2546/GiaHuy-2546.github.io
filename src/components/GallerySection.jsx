import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const AUTOPLAY_MS = 5000;

export default function GallerySection({ copy, lang }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);

  const total = GALLERY_ITEMS.length;
  const current = GALLERY_ITEMS[activeIndex];
  const autoRunning = isPlaying && !isHovered && !lightboxOpen;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!autoRunning) return undefined;
    const timer = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [autoRunning, goNext, activeIndex]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      else if (event.key === 'ArrowRight') goNext();
      else if (event.key === 'ArrowLeft') goPrev();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, goNext, goPrev]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <section id="moments" className="border-b border-slate-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index={copy.gallery.index}
            title={copy.gallery.title}
          />
        </Reveal>

        <Reveal delay={80}>
          <div
            className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_30px_rgb(15,23,42,0.04)]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Main Photo Frame */}
            <div
              className="group relative aspect-[4/3] w-full overflow-hidden bg-slate-100 sm:aspect-[16/10]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Soft blurred ambient background for portrait/different aspect photos */}
              <img
                src={current.src}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl transition-opacity duration-500"
              />

              {/* Crisp full photo (never cropped awkwardly) */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="relative z-10 flex h-full w-full cursor-zoom-in items-center justify-center p-2 sm:p-4"
                aria-label={`${copy.gallery.zoom}: ${current.title[lang]}`}
              >
                <img
                  key={current.id}
                  src={current.src}
                  alt={current.title[lang]}
                  className="max-h-full max-w-full rounded-xl object-contain shadow-sm transition-all duration-500"
                />
              </button>

              {/* Top-left index badge */}
              <div className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-2">
                <span className="rounded-lg border border-slate-200/80 bg-white/90 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 backdrop-blur-xs">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <span className="rounded-lg border border-slate-200/80 bg-white/90 px-2.5 py-1 font-mono text-xs font-medium text-blue-700 backdrop-blur-xs">
                  {current.tag[lang]}
                </span>
              </div>

              {/* Top-right controls: Play/Pause & Zoom */}
              <div className="absolute right-4 top-4 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-2.5 text-xs font-medium text-slate-700 backdrop-blur-xs transition-colors hover:bg-white hover:text-slate-900"
                  aria-label={isPlaying ? copy.gallery.pause : copy.gallery.play}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{copy.gallery.pause}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{copy.gallery.play}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200/80 bg-white/90 text-slate-700 backdrop-blur-xs transition-colors hover:bg-white hover:text-slate-900"
                  aria-label={copy.gallery.zoom}
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Left / Right Navigation Arrows */}
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-xs backdrop-blur-xs transition-all hover:bg-white hover:text-slate-900 sm:left-4"
                aria-label={copy.gallery.prev}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-xs backdrop-blur-xs transition-all hover:bg-white hover:text-slate-900 sm:right-4"
                aria-label={copy.gallery.next}
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Auto-advance progress hairline */}
              <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-slate-200/70">
                {autoRunning && (
                  <div
                    key={`${activeIndex}-running`}
                    className="animate-gallery-progress h-full bg-blue-600"
                  />
                )}
              </div>
            </div>

            {/* Caption Bar */}
            <div className="border-t border-slate-100 bg-white px-5 py-5 sm:px-7 sm:py-6">
              <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                {current.title[lang]}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {current.caption[lang]}
              </p>

              {/* Thumbnail Strip for instant selection */}
              <div
                className="mt-5 grid grid-cols-6 gap-2 sm:gap-3"
                role="tablist"
                aria-label="Gallery thumbnails"
              >
                {GALLERY_ITEMS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={item.title[lang]}
                      onClick={() => setActiveIndex(idx)}
                      className={`group/thumb relative aspect-[16/10] cursor-pointer overflow-hidden rounded-lg border transition-all ${
                        isActive
                          ? 'border-blue-600 ring-2 ring-blue-600/25'
                          : 'border-slate-200 opacity-65 hover:border-slate-300 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.title[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={current.title[lang]}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label={copy.gallery.close}
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            aria-label={copy.gallery.prev}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            aria-label={copy.gallery.next}
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="flex max-h-[82vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.title[lang]}
              className="max-h-[70vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 max-w-2xl text-center">
              <p className="font-mono text-xs text-slate-400">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} •{' '}
                {current.tag[lang]}
              </p>
              <h3 className="mt-1 text-base font-semibold text-white sm:text-lg">
                {current.title[lang]}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{current.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
