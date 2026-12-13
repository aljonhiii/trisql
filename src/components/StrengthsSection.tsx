import React from 'react';
import { motion } from 'framer-motion';
import { STRENGTH_PRINCIPLES } from '../data/content';

interface StrengthsSectionProps {
  isActive: boolean;
}

export const StrengthsSection: React.FC<StrengthsSectionProps> = ({ isActive }) => {
  return (
    <section
      id="principles"
      className="snap-section bg-white p-3 sm:p-4 lg:p-5 flex flex-col"
    >
      <div
        className="relative flex-1 w-full rounded-[20px] md:rounded-[26px] overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-12 lg:py-14"
        style={{
          background:
            'radial-gradient(85% 95% at 8% 6%, #88A0B0 0%, #446E8C 28%, #163B57 62%, #071928 100%)',
        }}
      >
        {/* Pure-Vector Sculptural Coastal Silk Waves (Zero AI / Zero Copyright, Razor-Sharp 4K) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        >
          <defs>
            <linearGradient id="silk1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9DB3C2" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#2E5B7A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#071826" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="silk2" x1="15%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#A9BECB" stopOpacity="0.32" />
              <stop offset="50%" stopColor="#1C4968" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#05131F" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="silkHighlight" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C9CB0" stopOpacity="0" />
              <stop offset="50%" stopColor="#C8DBE6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7C9CB0" stopOpacity="0" />
            </linearGradient>
            <filter id="silkBlur">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>

          <path
            d="M-80 280 C 260 120, 520 420, 880 240 C 1140 110, 1340 200, 1520 90 L 1520 960 L -80 960 Z"
            fill="url(#silk1)"
            filter="url(#silkBlur)"
          />
          <path
            d="M-100 540 C 220 340, 540 580, 920 380 C 1180 240, 1360 360, 1540 240 L 1540 960 L -100 960 Z"
            fill="url(#silk2)"
            filter="url(#silkBlur)"
          />
          <path
            d="M-60 760 C 310 560, 680 740, 1080 540 C 1290 435, 1420 510, 1540 460 L 1540 960 L -60 960 Z"
            fill="#061724"
            fillOpacity="0.72"
            filter="url(#silkBlur)"
          />
          {/* Silky crest light highlights */}
          <path
            d="M-60 320 C 280 160, 540 440, 900 260 C 1150 135, 1340 215, 1520 120"
            fill="none"
            stroke="url(#silkHighlight)"
            strokeWidth="28"
            filter="url(#silkBlur)"
          />
          <path
            d="M-60 590 C 260 390, 560 610, 950 410 C 1190 285, 1360 375, 1540 280"
            fill="none"
            stroke="url(#silkHighlight)"
            strokeWidth="22"
            filter="url(#silkBlur)"
          />
        </svg>

        {/* Top-Center Eyebrow & Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 10 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center pt-2"
        >
          <div className="inline-flex items-center gap-2 text-[12px] text-white/85 font-normal tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-white/90" />
            <span>Why TRISQL</span>
          </div>
          <h2 className="mt-3 text-[32px] sm:text-[40px] lg:text-[48px] font-normal tracking-[-0.028em] text-white leading-[1.12]">
            Key Strengths and Principles
          </h2>
        </motion.div>

        {/* Staggered Descending Diagonal Frosted Glass Cards */}
        <div className="relative z-10 w-full max-w-[1160px] mx-auto my-auto pt-8 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7 items-start">
            {STRENGTH_PRINCIPLES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 34 }}
                animate={
                  isActive
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.18, y: 20 }
                }
                transition={{
                  duration: 0.85,
                  delay: 0.14 + idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${item.offsetClass} rounded-[20px] bg-[#EBEEEF]/[0.08] backdrop-blur-[25px] border border-white/[0.16] px-7 py-8 lg:px-8 lg:py-9 min-h-[164px] lg:min-h-[184px] flex items-center shadow-[0_18px_48px_rgba(8,22,36,0.22)] hover:bg-[#EBEEEF]/[0.13] transition-colors duration-300`}
              >
                <p className="text-[14.5px] sm:text-[15.5px] lg:text-[16.5px] font-normal leading-[1.58] text-white/95">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
