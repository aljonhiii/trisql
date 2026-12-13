import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ApproachSection } from './components/ApproachSection';
import { PlatformSection } from './components/PlatformSection';
import { StrengthsSection } from './components/StrengthsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { ConnectFooterSection } from './components/ConnectFooterSection';
import { ContactModal } from './components/ContactModal';
import { SLIDE_LABELS } from './data/content';

const TOTAL_SLIDES = SLIDE_LABELS.length;
const SNAP_LOCK_MS = 780;

export function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const activeSlideRef = useRef(0);
  const isLockedRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);

  const goToSlide = useCallback((targetIndex: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, targetIndex));
    const container = containerRef.current;
    if (!container) return;

    const sections = container.querySelectorAll<HTMLElement>('.snap-section');
    const targetEl = sections[clamped];
    if (!targetEl) return;

    activeSlideRef.current = clamped;
    setActiveSlide(clamped);

    isLockedRef.current = true;
    if (lockTimerRef.current) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      isLockedRef.current = false;
    }, SNAP_LOCK_MS);

    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Strict One-Snap-Scroll Wheel Engine (1 gesture = 1 section)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (isContactOpen) return;

      // On narrow mobile or very short windows, let native scrolling flow naturally
      if (window.innerWidth < 768 || window.innerHeight < 620) return;

      // Let horizontal trackpad gestures inside the carousel work naturally
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      // Ignore tiny sub-threshold noise
      if (Math.abs(e.deltaY) < 8) return;

      e.preventDefault();

      if (isLockedRef.current) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const next = activeSlideRef.current + direction;
      if (next >= 0 && next < TOTAL_SLIDES) {
        goToSlide(next);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [goToSlide, isContactOpen]);

  // Keyboard One-Snap Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isContactOpen) {
        if (e.key === 'Escape') setIsContactOpen(false);
        return;
      }

      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToSlide(activeSlideRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(activeSlideRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSlide, isContactOpen]);

  // Sync activeSlide cleanly on native touch/scrollbar scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>('.snap-section')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (isLockedRef.current) return;
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio)
          ) {
            bestEntry = entry;
          }
        }
        if (bestEntry) {
          const idx = sections.indexOf(bestEntry.target as HTMLElement);
          if (idx !== -1 && idx !== activeSlideRef.current) {
            activeSlideRef.current = idx;
            setActiveSlide(idx);
          }
        }
      },
      {
        root: container,
        threshold: [0.45, 0.65],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Dark full-bleed slides where right-edge indicators switch to crisp white
  const isDarkSlide = activeSlide === 0 || activeSlide === 4;

  return (
    <div className="relative h-full w-full bg-white">
      {/* Main One-Snap-Scroll Viewport Container */}
      <main ref={containerRef} className="snap-container">
        <HeroSection
          isActive={activeSlide === 0}
          activeSlide={activeSlide}
          onNavigate={goToSlide}
          onOpenContact={() => setIsContactOpen(true)}
        />
        <AboutSection
          isActive={activeSlide === 1}
          onNavigate={goToSlide}
        />
        <ApproachSection
          isActive={activeSlide === 2}
          onNavigate={goToSlide}
        />
        <PlatformSection isActive={activeSlide === 3} />
        <StrengthsSection isActive={activeSlide === 4} />
        <LeadershipSection isActive={activeSlide === 5} />
        <ConnectFooterSection
          isActive={activeSlide === 6}
          onNavigate={goToSlide}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </main>

      {/* Discreet Vertical One-Snap Slide Progress Rail */}
      <aside
        aria-label="Section progress"
        className="hidden lg:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 pointer-events-auto"
      >
        {SLIDE_LABELS.map((label, idx) => {
          const isCurrent = activeSlide === idx;
          return (
            <button
              key={label}
              onClick={() => goToSlide(idx)}
              aria-label={`Jump to ${label}`}
              className="group flex items-center gap-2.5 py-0.5 cursor-pointer focus:outline-none"
            >
              <span
                className={`text-[10px] font-medium tracking-wider uppercase transition-all duration-200 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 ${
                  isDarkSlide ? 'text-white/90' : 'text-[#3B312B]'
                }`}
              >
                {label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? isDarkSlide
                      ? 'w-[3px] h-6 bg-white'
                      : 'w-[3px] h-6 bg-[#3B312B]'
                    : isDarkSlide
                    ? 'w-[3px] h-2 bg-white/35 group-hover:bg-white/75'
                    : 'w-[3px] h-2 bg-[#3B312B]/25 group-hover:bg-[#3B312B]/65'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Interactive Contact Dialog */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

export default App;
