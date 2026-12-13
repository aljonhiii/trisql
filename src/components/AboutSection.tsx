import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_METRICS } from '../data/content';
import { MARQUEE_PARTNERS } from './MarqueeLogos';
import { AnimatedCounter } from './AnimatedCounter';

interface AboutSectionProps {
  isActive: boolean;
  onNavigate: (slideIndex: number) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  isActive,
  onNavigate,
}) => {
  return (
    <section
      id="about"
      className="snap-section bg-white ambient-curve-bg flex flex-col justify-between"
    >
      {/* Main Asymmetric Split Content */}
      <div className="flex-1 flex items-center w-full max-w-[1260px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch w-full">
          {/* Left Rounded Photo Card — Real Candid WMSU TRISQL Team Photo */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 14 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative rounded-[20px] overflow-hidden min-h-[330px] sm:min-h-[390px] lg:min-h-[450px] bg-[#241E1A]"
          >
            <img
              src="/images/team-candid-group.jpg"
              alt="TRISQL team members in Western Mindanao State University uniforms collaborating together"
              className="absolute inset-0 w-full h-full object-cover object-center contrast-[1.03] saturate-[0.92]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,16,13,0.06) 28%, rgba(20,16,13,0.42) 66%, rgba(14,11,9,0.86) 100%)',
              }}
            />

            {/* Bottom Frosted Glass Milestone Box */}
            <div className="absolute inset-x-4 bottom-4 rounded-[16px] bg-black/38 backdrop-blur-[18px] border border-white/[0.18] p-5 text-white">
              <p className="text-[14px] font-normal text-white/95 pb-2.5 border-b border-white/20">
                Our Venture Over Time
              </p>
              <div className="grid grid-cols-2 gap-5 pt-3">
                <div>
                  <div className="text-[24px] sm:text-[28px] font-normal tracking-[-0.02em] leading-none">
                    WMSU
                  </div>
                  <p className="mt-1.5 text-[11px] text-white/80">
                    Venture Viability (2025)
                  </p>
                </div>
                <div>
                  <div className="text-[24px] sm:text-[28px] font-normal tracking-[-0.02em] leading-none">
                    v1.0
                  </div>
                  <p className="mt-1.5 text-[11px] text-white/80">
                    SapienTrina Launch (2026)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Copy & Animated Espresso-Brown KPI Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1 lg:py-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 10 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-normal tracking-[-0.02em] leading-[1.22] text-black max-w-[540px]">
                A Student-Led Tech Venture Built on Credibility and Collaboration
              </h2>

              <p className="mt-5 text-[14px] sm:text-[15.5px] text-black/80 leading-[1.62] max-w-[510px]">
                Founded by Computer Science innovators at Western Mindanao State
                University (WMSU) in Zamboanga City, Philippines, TRISQL builds
                practical software and our flagship platform, SapienTrina—helping
                students evaluate online resources and study collaboratively.
              </p>

              <button
                onClick={() => onNavigate(2)}
                className="mt-7 inline-block text-[13px] font-medium text-black border-b border-black pb-1 hover:text-[#4E392E] hover:border-[#4E392E] transition-colors cursor-pointer"
              >
                More on Our Approach
              </button>
            </motion.div>

            {/* Three Large Animated Counter Metrics in exact --brown (#4E392E) */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 12 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-3 gap-5 sm:gap-8 mt-10 lg:mt-14 pt-6 border-t border-black/[0.08]"
            >
              {ABOUT_METRICS.map((metric, idx) => (
                <div key={metric.label}>
                  <div className="text-[36px] sm:text-[48px] lg:text-[58px] font-normal tracking-[-0.03em] text-[#4E392E] leading-none">
                    <AnimatedCounter
                      startFrom={Math.max(1, Math.floor(metric.value * 0.45))}
                      target={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                      active={isActive}
                      duration={1100 + idx * 180}
                    />
                  </div>
                  <p className="mt-2.5 text-[12px] sm:text-[13px] text-black/80 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Monochrome Ecosystem Marquee */}
      <div className="relative w-full py-6 sm:py-7 border-t border-black/[0.06] bg-white/85 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="animate-marquee flex items-center">
          {[0, 1, 2].map((loopIndex) => (
            <div
              key={loopIndex}
              className="flex items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20"
            >
              {MARQUEE_PARTNERS.map((partner) => (
                <div key={`${loopIndex}-${partner.id}`} className="shrink-0">
                  {partner.render()}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
