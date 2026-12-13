import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { APPROACH_PILLARS } from '../data/content';

interface ApproachSectionProps {
  isActive: boolean;
  onNavigate: (slideIndex: number) => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({
  isActive,
  onNavigate,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

  return (
    <section
      id="approach"
      className="snap-section bg-white flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-12"
    >
      {/* Subtle 3D Frosted Translucent Glass Orbs matching reference Section 4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[10%] left-[22%] w-40 h-40 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.95) 0%, rgba(235,231,225,0.55) 55%, rgba(210,206,200,0.18) 100%)',
          boxShadow: 'inset -10px -14px 26px rgba(0,0,0,0.03), 0 12px 32px rgba(0,0,0,0.03)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[8%] w-56 h-56 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(241,232,217,0.55) 52%, rgba(194,158,119,0.12) 100%)',
          boxShadow: 'inset -12px -16px 32px rgba(78,57,46,0.03), 0 18px 40px rgba(0,0,0,0.03)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[26%] right-[19%] w-24 h-24 rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle at 34% 30%, rgba(255,255,255,0.95) 0%, rgba(226,232,238,0.6) 60%, rgba(151,168,187,0.12) 100%)',
          boxShadow: '0 10px 24px rgba(0,0,0,0.03)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1220px] mx-auto">
        {/* Top Two-Tone Espresso-to-Sand Gradient Header + Right Caption & Grey Pill CTA */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-11 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-[36px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.15] tracking-[-0.025em]">
              <span className="block text-black">Reliable. Engaging.</span>
              <span className="block bg-gradient-to-r from-[#4E392E] via-[#C29E77] to-[#E2CDB4] bg-clip-text text-transparent">
                Built for Students.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 10 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[310px]"
          >
            <p className="text-[13.5px] sm:text-[14.5px] text-black/80 leading-[1.58]">
              We&apos;ve been in your shoes—our approach is grounded in real
              campus research and student collaboration.
            </p>
            <button
              onClick={() => onNavigate(3)}
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#787878] hover:bg-[#505050] text-white px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 cursor-pointer"
            >
              <span>Discover More</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45"
                strokeWidth={1.8}
              />
            </button>
          </motion.div>
        </div>

        {/* Interactive 4-Row Numbered List with Signature --blue (#97A8BB) Row Sweep */}
        <div
          className="divide-y divide-[#EAEAEA] border-t border-b border-[#EAEAEA]"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {APPROACH_PILLARS.map((item, idx) => {
            const isHighlighted = hoveredIdx === idx;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.2, y: 12 }}
                transition={{
                  duration: 0.65,
                  delay: 0.16 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
                className="relative py-1.5 cursor-pointer select-none"
              >
                <div
                  className={`relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-2 lg:gap-8 px-4 sm:px-6 py-5 sm:py-6 rounded-[14px] transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#97A8BB] text-white shadow-[0_10px_28px_rgba(151,168,187,0.32)]'
                      : 'bg-transparent text-black hover:bg-[#F7F6F4]'
                  }`}
                >
                  <div className="flex items-baseline sm:items-center gap-6 sm:gap-12">
                    <span
                      className={`text-[18px] sm:text-[22px] font-normal tabular-nums transition-colors duration-300 w-9 shrink-0 ${
                        isHighlighted ? 'text-white' : 'text-[#97A8BB]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <h3
                      className={`text-[17px] sm:text-[21px] lg:text-[23px] font-normal tracking-[-0.015em] transition-colors duration-300 ${
                        isHighlighted ? 'text-white' : 'text-black'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    className={`text-[12.5px] leading-relaxed max-w-[350px] lg:text-right transition-all duration-300 pl-15 sm:pl-21 lg:pl-0 ${
                      isHighlighted
                        ? 'text-white/95 opacity-100 translate-x-0'
                        : 'text-[#787878] opacity-0 lg:translate-x-2 pointer-events-none hidden lg:block'
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
