import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { BrandWordmark } from './MarqueeLogos';

interface ConnectFooterSectionProps {
  isActive: boolean;
  onNavigate: (slideIndex: number) => void;
  onOpenContact: () => void;
}

export const ConnectFooterSection: React.FC<ConnectFooterSectionProps> = ({
  isActive,
  onNavigate,
  onOpenContact,
}) => {
  return (
    <section
      id="contact"
      className="snap-section bg-white p-3 sm:p-4 lg:p-5 flex flex-col gap-3.5 sm:gap-4"
    >
      {/* Top Half: Rounded Photographic "Let's Connect" Banner using Real Team Work Photo */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 12 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex-1 min-h-[290px] sm:min-h-[330px] rounded-[20px] md:rounded-[24px] overflow-hidden flex flex-col items-center justify-center bg-[#1F1C19]"
      >
        <img
          src="/images/team-candid-work.jpg"
          alt="TRISQL team members collaborating together in Western Mindanao State University uniforms"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.76] contrast-[1.06] saturate-[0.82]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,14,12,0.42) 0%, rgba(16,14,12,0.58) 55%, rgba(12,10,9,0.72) 100%)',
          }}
        />

        {/* Signature Horizontal White Hairline across Lower Third */}
        <div className="absolute inset-x-0 bottom-[22%] border-t border-white/25 pointer-events-none" />

        {/* Centered Display CTA */}
        <div className="relative z-10 text-center px-6">
          <h2 className="text-[38px] sm:text-[50px] lg:text-[62px] font-normal tracking-[-0.025em] text-white leading-none">
            Let&apos;s Connect
          </h2>
          <button
            onClick={onOpenContact}
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-2.5 text-[13px] font-medium hover:bg-[#D6D6D6] transition-colors duration-300 shadow-md cursor-pointer"
          >
            <span>Get in Touch</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45"
              strokeWidth={1.8}
            />
          </button>
        </div>
      </motion.div>

      {/* Bottom Half: Pure Pitch-Black Rounded Footer Card */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 12 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[24px] bg-black text-white px-7 sm:px-10 lg:px-12 py-7 sm:py-9 shrink-0"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* Left Statement & Warm --cream (#F1E8D9) Pill CTA */}
          <div className="lg:col-span-5">
            <p className="text-[13.5px] sm:text-[14px] text-white/85 leading-[1.6] max-w-[280px]">
              TRISQL builds reliable academic evaluation platforms and
              full-stack student technology from WMSU.
            </p>
            <button
              onClick={onOpenContact}
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#F1E8D9] hover:bg-[#C9C0B1] text-black px-5 py-2.5 text-[12.5px] font-medium transition-colors duration-300 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45"
                strokeWidth={1.8}
              />
            </button>
          </div>

          {/* Nav Column with Signature --sand (#C29E77) Active Home Link */}
          <div className="lg:col-span-2">
            <ul className="space-y-2 text-[12.5px] text-white/80">
              <li>
                <button
                  onClick={() => onNavigate(0)}
                  className="inline-flex items-center gap-2 text-[#C29E77] hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C29E77]/80" />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(1)}
                  className="hover:text-[#C29E77] transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(2)}
                  className="hover:text-[#C29E77] transition-colors cursor-pointer"
                >
                  Our Approach
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(3)}
                  className="hover:text-[#C29E77] transition-colors cursor-pointer"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate(5)}
                  className="hover:text-[#C29E77] transition-colors cursor-pointer"
                >
                  Leadership Team
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Founder Portfolios Column */}
          <div className="lg:col-span-2">
            <ul className="space-y-2 text-[12.5px] text-white/80">
              <li>
                <a
                  href="https://aljonreyes-portfolio.freedev.app/?i=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C29E77] transition-colors"
                >
                  Aljon Reyes Portfolio
                </a>
              </li>
              <li>
                <a
                  href="https://nitanportfolio.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C29E77] transition-colors"
                >
                  Neithan Gula Portfolio
                </a>
              </li>
              <li>
                <a
                  href="https://johan-resume.page.gd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C29E77] transition-colors"
                >
                  Johan Buenaventura
                </a>
              </li>
              <li>
                <a
                  href="https://www.sapientrina.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C29E77] transition-colors"
                >
                  www.sapientrina.com
                </a>
              </li>
            </ul>
          </div>

          {/* Right Contact & Location Column */}
          <div className="lg:col-span-3 lg:text-right text-[12.5px] text-white/80 space-y-1.5">
            <p className="text-white">Western Mindanao State University</p>
            <p className="text-white/65">Normal Road, Baliwasan</p>
            <p className="text-white/65">Zamboanga City, Philippines</p>
          </div>
        </div>

        {/* Footer Bottom Row: Wordmark | Copyright & Photo Credit | Back to Top */}
        <div className="mt-7 sm:mt-8 pt-5 border-t border-white/[0.09] flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <button
            onClick={() => onNavigate(0)}
            className="text-left focus:outline-none cursor-pointer"
            aria-label="Back to TRISQL top"
          >
            <BrandWordmark light compact />
          </button>

          <p className="text-[11px] text-white/45">
            &copy; 2026 TRISQL. All Rights Reserved. &middot; WMSU Campus photo:
            Patrickroque01 (CC BY-SA 4.0)
          </p>

          <button
            onClick={() => onNavigate(0)}
            className="inline-flex items-center gap-2 text-[12.5px] text-white/85 hover:text-[#C29E77] transition-colors cursor-pointer group"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </motion.footer>
    </section>
  );
};
