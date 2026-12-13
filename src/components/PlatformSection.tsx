import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import { PORTFOLIO_CARDS } from '../data/content';

interface PlatformSectionProps {
  isActive: boolean;
}

const CARD_ICONS = [Code2, Cpu, Layers, Sparkles];

/* Subtle corner geometric artwork motifs matching the 4 reference card variants */
const CardWatermark: React.FC<{ variant: number }> = ({ variant }) => {
  if (variant === 0) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -top-8 -right-8 w-44 h-44 text-white/15"
        fill="none"
      >
        <circle cx="90" cy="90" r="32" stroke="currentColor" strokeWidth="1" />
        <circle cx="90" cy="90" r="56" stroke="currentColor" strokeWidth="1" />
        <circle cx="90" cy="90" r="80" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute top-4 right-4">
        <div className="w-24 h-24 rounded-full bg-white/[0.06] border border-white/10" />
        <div className="w-12 h-12 rounded-full bg-white/[0.08] border border-white/12 -mt-7 -ml-4" />
      </div>
    );
  }
  if (variant === 2) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute top-5 right-5">
        <div className="w-20 h-20 rounded-full bg-white/[0.12] border border-white/18" />
        <div className="w-10 h-10 rounded-full bg-white/[0.14] border border-white/20 -mt-5 ml-12" />
      </div>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 120"
      className="pointer-events-none absolute top-6 right-0 w-60 h-28 text-white/16"
      fill="none"
    >
      <path
        d="M0 40C55 5 110 75 165 40C205 15 235 30 260 50"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M0 64C55 29 110 99 165 64C205 39 235 54 260 74"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M0 88C55 53 110 123 165 88C205 63 235 78 260 98"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
};

export const PlatformSection: React.FC<PlatformSectionProps> = ({ isActive }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.22);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setScrollProgress(0.18 + ratio * 0.82);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollToStep = useCallback((direction: 'prev' | 'next', wrap = false) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    const anchors = Array.from(
      el.querySelectorAll<HTMLElement>('[data-pair-start="true"]')
    ).map((node) => Math.min(node.offsetLeft, maxScroll));

    if (direction === 'next') {
      const nextTarget = anchors.find((pos) => pos > el.scrollLeft + 24);
      if (nextTarget !== undefined) {
        el.scrollTo({ left: nextTarget, behavior: 'smooth' });
      } else if (wrap) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      }
    } else {
      const prevAnchors = anchors.filter((pos) => pos < el.scrollLeft - 24);
      const prevTarget = prevAnchors[prevAnchors.length - 1];
      if (prevTarget !== undefined) {
        el.scrollTo({ left: prevTarget, behavior: 'smooth' });
      } else if (wrap) {
        el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      }
    }
  }, []);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    setInteractionTick((t) => t + 1);
    scrollToStep(direction, true);
  };

  // Automatic smooth swiping while Portfolio section is active (pauses on hover/touch)
  useEffect(() => {
    if (!isActive || isPaused) return;

    const intervalId = window.setInterval(() => {
      scrollToStep('next', true);
    }, 3600);

    return () => window.clearInterval(intervalId);
  }, [isActive, isPaused, interactionTick, scrollToStep]);

  return (
    <section
      id="portfolio"
      className="snap-section bg-white flex flex-col justify-center py-10 sm:py-12"
    >
      <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Top Split Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 lg:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-[32px] sm:text-[38px] lg:text-[44px] font-normal leading-[1.15] tracking-[-0.025em] text-black max-w-[490px]"
          >
            A Growing Portfolio of
            <br />
            Engineering &amp; Ventures
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 10 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[320px]"
          >
            <p className="text-[13.5px] text-black/75 leading-[1.58]">
              Explore the live developer portfolios of our three TRISQL
              co-founders alongside our flagship SapienTrina venture.
            </p>
            <button
              onClick={() => scrollCarousel('next')}
              className="group mt-4 inline-flex items-center gap-2 rounded-full bg-[#787878] hover:bg-[#505050] text-white px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 cursor-pointer"
            >
              <span>Explore Our Portfolio</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45"
                strokeWidth={1.8}
              />
            </button>
          </motion.div>
        </div>

        {/* Alternating Colored Card + Live Portfolio Screenshot Horizontal Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 14 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          ref={trackRef}
          onScroll={updateScrollState}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="relative flex items-stretch gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-2 cursor-grab active:cursor-grabbing"
        >
          {PORTFOLIO_CARDS.map((card, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            const previewInner = (
              <div
                className={`relative w-[390px] sm:w-[592px] lg:w-[648px] h-[250px] sm:h-[375px] lg:h-[410px] rounded-[20px] overflow-hidden shrink-0 border border-black/[0.07] group ${
                  card.photoContain
                    ? 'bg-[#F5F4F0] flex items-center justify-center p-10'
                    : 'bg-[#17181B]'
                }`}
              >
                <img
                  src={card.photoSrc}
                  alt={card.photoAlt}
                  className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                    card.photoContain
                      ? 'max-h-[82%] max-w-[85%] object-contain drop-shadow-[0_22px_38px_rgba(30,24,42,0.18)]'
                      : 'w-full h-full object-cover object-top'
                  }`}
                />
                {card.url && (
                  <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md text-white px-4 py-2 text-[11.5px] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>Open Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );

            return (
              <React.Fragment key={card.id}>
                {/* Colored Editorial Info Card */}
                <div
                  data-pair-start="true"
                  style={{ backgroundColor: card.bgColor }}
                  className="relative overflow-hidden w-[295px] sm:w-[335px] lg:w-[365px] h-[335px] sm:h-[375px] lg:h-[410px] rounded-[20px] p-6 sm:p-7 flex flex-col justify-between text-white shrink-0 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <CardWatermark variant={idx % 4} />

                  {/* Top-Left Minimalist Label */}
                  <div className="relative z-10 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-white" strokeWidth={1.7} />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white">
                        {card.tagTop}
                      </span>
                      <span className="text-[8.5px] font-medium tracking-[0.2em] uppercase text-white/80 mt-1">
                        {card.tagBottom}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Title, Real Description & Live Link */}
                  <div className="relative z-10">
                    <h3 className="text-[20px] sm:text-[22px] font-normal tracking-[-0.015em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[12px] sm:text-[12.5px] text-white/90 leading-[1.58]">
                      {card.description}
                    </p>
                    {card.url && (
                      <a
                        href={card.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/18 hover:bg-white hover:text-black border border-white/25 px-4 py-1.5 text-[11.5px] font-medium text-white transition-all duration-200"
                      >
                        <span>{card.linkLabel || 'Visit Portfolio'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Paired Wide Live Portfolio Screenshot / Brand Prism Card */}
                {card.url ? (
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${card.title}`}
                    className="shrink-0 focus:outline-none"
                  >
                    {previewInner}
                  </a>
                ) : (
                  previewInner
                )}
              </React.Fragment>
            );
          })}
        </motion.div>

        {/* Bottom Progress Track & Circular Espresso-Brown (#4E392E) Arrow Controls */}
        <div className="mt-7 flex items-center justify-between gap-6">
          <div className="flex-1 max-w-[82%] h-[2px] bg-[#E5E5E5] rounded-full overflow-hidden">
            <div
              className="h-full bg-black rounded-full transition-all duration-300 ease-out"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => scrollCarousel('prev')}
              aria-label="Previous portfolio item"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-[#4E392E] text-white hover:bg-[#3F2C22] transition-colors duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
            </button>
            <button
              onClick={() => scrollCarousel('next')}
              aria-label="Next portfolio item"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-[#4E392E] text-white hover:bg-[#3F2C22] transition-colors duration-200 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
