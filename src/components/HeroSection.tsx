import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { NAV_ITEMS } from '../data/content';
import { BrandWordmark } from './MarqueeLogos';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroSectionProps {
  isActive: boolean;
  activeSlide: number;
  onNavigate: (slideIndex: number) => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isActive,
  activeSlide,
  onNavigate,
  onOpenContact,
}) => {
  return (
    <section
      id="home"
      className="snap-section bg-white p-3 sm:p-4 lg:p-5 flex flex-col"
    >
      <div className="relative flex-1 w-full rounded-[20px] md:rounded-[24px] overflow-hidden flex flex-col justify-between bg-[#1D1815]">
        {/* Authentic Western Mindanao State University (WMSU) Campus Photograph */}
        <motion.img
          src="/images/wmsu-campus-hero.jpg"
          alt="Western Mindanao State University heritage campus building along Normal Road, Baliwasan, Zamboanga City"
          initial={{ scale: 1.07 }}
          animate={{ scale: isActive ? 1.01 : 1.06 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none brightness-[0.82] contrast-[1.06] saturate-[0.88] sepia-[0.12]"
        />

        {/* Warm Architectural Editorial Scrim for Crisp White Typography */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(18,14,11,0.52) 0%, rgba(18,14,11,0.22) 38%, rgba(18,14,11,0.50) 68%, rgba(12,9,7,0.86) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(62% 60% at 14% 86%, rgba(12,9,7,0.68) 0%, rgba(12,9,7,0) 76%)',
          }}
        />

        {/* Floating Top Navigation Bar */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex items-center justify-between px-6 sm:px-9 lg:px-12 pt-5 sm:pt-7"
        >
          <button
            onClick={() => onNavigate(0)}
            className="text-left focus:outline-none cursor-pointer"
            aria-label="TRISQL Home"
          >
            <BrandWordmark light />
          </button>

          {/* Center Signature --sand (#C29E77) Floating Capsule Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-[#C29E77]/80 backdrop-blur-md border border-white/22 px-2 py-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.16)]"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSlide === item.slideIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.slideIndex)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'bg-white text-black shadow-sm'
                      : 'text-white/95 hover:text-white hover:bg-white/14'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right White Pill CTA with signature -45deg arrow flip */}
          <button
            onClick={onOpenContact}
            className="group inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-[13px] font-medium hover:bg-[#D6D6D6] transition-colors duration-300 shadow-sm cursor-pointer"
          >
            <span>Get in Touch</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45"
              strokeWidth={1.8}
            />
          </button>
        </motion.header>

        {/* Bottom Editorial Content & Floating Glass Metric Card */}
        <div className="relative z-20 px-6 sm:px-9 lg:px-12 pb-7 sm:pb-10 lg:pb-11 pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Left Headline & Actions */}
          <div className="max-w-[680px]">
            <h1 className="text-[36px] sm:text-[48px] lg:text-[60px] xl:text-[66px] font-normal leading-[1.08] tracking-[-0.025em] text-white">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={isActive ? { y: 0, opacity: 1 } : { y: '18%', opacity: 0.4 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Where Idea Meets
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={isActive ? { y: 0, opacity: 1 } : { y: '18%', opacity: 0.4 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Innovation in Learning
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 8 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[13.5px] sm:text-[15px] text-white/85 max-w-[500px] leading-[1.58] font-normal"
            >
              TRISQL is a Computer Science innovation team from Western Mindanao
              State University building SapienTrina—helping students evaluate
              online resources and study collaboratively.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 8 }}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={onOpenContact}
                className="group inline-flex items-center gap-2 rounded-full bg-white text-black px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] font-medium hover:bg-[#D6D6D6] transition-colors duration-300 cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45"
                  strokeWidth={1.8}
                />
              </button>

              <button
                onClick={() => onNavigate(3)}
                className="inline-flex items-center gap-2 rounded-full bg-[#EBEEEF]/[0.14] backdrop-blur-[15px] border border-white/[0.20] text-white px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] font-medium hover:bg-white/22 transition-colors duration-300 cursor-pointer"
              >
                <span>Our Portfolio</span>
              </button>
            </motion.div>
          </div>

          {/* Right Frosted Stat Card + Scroll Cue */}
          <div className="flex flex-row lg:flex-col items-end justify-between lg:justify-end gap-6 lg:gap-11">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={
                isActive
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0.3, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[20px] bg-black/35 backdrop-blur-[20px] border border-white/[0.18] px-6 sm:px-7 py-5 sm:py-6 min-w-[215px] sm:min-w-[248px] shadow-[0_12px_40px_rgba(0,0,0,0.22)]"
            >
              <div className="text-[34px] sm:text-[42px] font-normal tracking-[-0.025em] text-white leading-none">
                <AnimatedCounter
                  startFrom={4}
                  target={12}
                  suffix="+"
                  active={isActive}
                  duration={1350}
                />
              </div>
              <p className="mt-2 text-[12px] sm:text-[13px] text-white/80 font-normal">
                Real systems built at WMSU
              </p>
            </motion.div>

            <motion.button
              onClick={() => onNavigate(1)}
              initial={{ opacity: 0 }}
              animate={{ opacity: isActive ? 0.92 : 0.3 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="inline-flex items-center gap-1.5 text-[12.5px] text-white/85 hover:text-white transition-colors cursor-pointer group"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
