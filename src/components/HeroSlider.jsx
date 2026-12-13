import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goToNext, 5000);
    return () => clearInterval(timer);
  }, [goToNext, isPaused, activeIndex]);

  const handleCtaClick = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault();
      const id = to.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate(to);
      }
    }
  };

  return (
    <section
      aria-label="SRYN Media Featured Services Showcase"
      className="relative w-full overflow-hidden bg-brand-navy"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides Container */}
      <div className="relative min-h-[540px] sm:min-h-[590px] lg:min-h-[640px] w-full">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
              }`}
            >
              {/* Background Photograph */}
              <img
                src={slide.image}
                alt={slide.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />

              {/* Dark Transparent Overlay for Crisp Text Contrast */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0A2242]/90 via-[#123B72]/75 to-[#123B72]/40"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A2242]/65 via-transparent to-[#0A2242]/20"
                aria-hidden="true"
              />

              {/* Slide Content */}
              <div className="relative z-10 flex h-full items-center">
                <div className="container-agency pt-12 pb-20 sm:py-20 lg:py-24">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                      <span className="h-2 w-2 rounded-full bg-brand-orange" />
                      <span>{slide.badge}</span>
                    </div>

                    {index === 0 ? (
                      <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.5rem]">
                        {slide.headline}
                      </h1>
                    ) : (
                      <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.5rem]">
                        {slide.headline}
                      </h2>
                    )}

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100/95 sm:text-lg">
                      {slide.subheading}
                    </p>

                    <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                      <Link
                        to={slide.primaryCta.to}
                        onClick={(e) => handleCtaClick(e, slide.primaryCta.to)}
                        className="btn-primary px-7 py-4 text-sm sm:text-base"
                      >
                        <span>{slide.primaryCta.label}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={slide.secondaryCta.to}
                        onClick={(e) => handleCtaClick(e, slide.secondaryCta.to)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white hover:text-brand-navy sm:text-base"
                      >
                        {slide.secondaryCta.label}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Previous & Next Arrows */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 justify-between px-4 md:flex lg:px-8">
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous slide"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0A2242]/50 text-white backdrop-blur-sm transition-all hover:border-brand-orange hover:bg-brand-orange focus:outline-none focus:ring-2 focus:ring-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next slide"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0A2242]/50 text-white backdrop-blur-sm transition-all hover:border-brand-orange hover:bg-brand-orange focus:outline-none focus:ring-2 focus:ring-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom Controls: 3 Pagination Dots + Mobile Arrows */}
      <div className="absolute inset-x-0 bottom-6 z-20">
        <div className="container-agency flex items-center justify-between">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to slide ${idx + 1}: ${slide.badge}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-10 bg-brand-orange'
                      : 'w-2.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#0A2242]/60 text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#0A2242]/60 text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
