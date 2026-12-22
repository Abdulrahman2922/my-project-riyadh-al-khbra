import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/heroSlides';
import { LangCode, TranslationDict } from '../i18n/translations';

import { HeroOverrides } from '../utils/siteContentStore';

interface HeroSlideshowProps {
  t: TranslationDict;
  lang: LangCode;
  isRtl: boolean;
  heroOverrides?: HeroOverrides | null;
}

export function HeroSlideshow({ t, lang, isRtl, heroOverrides }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  // Auto-advance every 3 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Preload all slideshow images so transitions stay smooth
  useEffect(() => {
    HERO_SLIDES.forEach((slide, idx) => {
      if (idx === 0) return;
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative overflow-hidden bg-[#1A1816]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label={t.heroTitle}
    >
      {/* Crossfading background slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.caption[lang]}
            loading={idx === 0 ? 'eager' : 'lazy'}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full object-cover ${slide.positionClass} transition-all duration-1000 ease-out ${
              isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04] pointer-events-none'
            }`}
          />
        );
      })}

      {/* Rich directional gradient scrim for crisp contrast on bright & dark photos */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(16,14,12,0.88) 0%, rgba(16,14,12,0.52) 48%, rgba(16,14,12,0.28) 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 min-h-[500px] md:min-h-[580px] flex flex-col justify-end py-14 md:py-18">
        <div className="max-w-2xl">
          <p className="text-xs md:text-sm font-medium text-[#F5D7A4] mb-3 tracking-wide">
            {heroOverrides?.kicker || t.heroEyebrow}
          </p>
          <h1 className="text-[clamp(3rem,6.5vw,5.25rem)] font-bold text-white leading-[1.08] mb-5 drop-shadow-sm">
            {heroOverrides?.title || t.heroTitle}
          </h1>
          <p className="text-base md:text-lg text-white/92 leading-relaxed max-w-xl mb-8">
            {heroOverrides?.lead || t.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#news"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-md transition-colors whitespace-nowrap"
            >
              <span>{t.heroCtaPrimary}</span>
              <DirArrow className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#landmarks"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/35 rounded-md transition-colors whitespace-nowrap"
            >
              {t.heroCtaSecondary}
            </a>
          </div>
        </div>

        {/* Slide caption + discreet controls & 7 progress dots */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-white/80 font-medium tabular-nums">
            0{activeIndex + 1} / 0{HERO_SLIDES.length} · {activeSlide.caption[lang]}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={slide.caption[lang]}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-7 bg-[#F5D7A4]' : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 border border-white/25 text-white backdrop-blur-xs transition-colors cursor-pointer"
              >
                <PrevIcon className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 border border-white/25 text-white backdrop-blur-xs transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 border border-white/25 text-white backdrop-blur-xs transition-colors cursor-pointer"
              >
                <NextIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
