import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/content';

interface LeadershipSectionProps {
  isActive: boolean;
}

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({ isActive }) => {
  return (
    <section
      id="team"
      className="snap-section bg-white flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-10"
    >
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Centered Editorial Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 10 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 lg:mb-10"
        >
          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-normal tracking-[-0.025em] text-black">
            Our Leadership Team
          </h2>
          <p className="mt-2 text-[12.5px] sm:text-[13.5px] text-black/60">
            TRISQL Co-Founders • Western Mindanao State University (WMSU), Zamboanga City
          </p>
        </motion.div>

        {/* Three Warm Linen (--cream #F1E8D9) Founder Cards with Real High-Res Portraits */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 26 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.2, y: 16 }}
              transition={{
                duration: 0.8,
                delay: 0.1 + idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[20px] bg-[#F1E8D9] p-5 sm:p-6 lg:p-7 flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_14px_38px_rgba(78,57,46,0.08)]"
            >
              {/* Top Portrait + Identity Split */}
              <div>
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-[86px] h-[110px] sm:w-[96px] sm:h-[122px] rounded-[14px] overflow-hidden shrink-0 bg-[#1F2123]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[19px] sm:text-[21px] font-normal tracking-[-0.02em] text-black leading-tight">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[11.5px] text-black/70 font-normal min-h-[2.15rem]">
                      {member.role}
                    </p>

                    {/* Signature --sand (#C29E77) Vertical Left Quote Accent Bar */}
                    <p className="mt-2.5 pl-3 border-l-2 border-[#C29E77] text-[11.5px] text-black/80 leading-[1.46] min-h-[3.5rem]">
                      {member.tagline}
                    </p>

                    {/* Clickable Sand Pill Linking Directly to Each Co-Founder's Live Portfolio */}
                    <a
                      href={member.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex items-center gap-1 rounded-full bg-[#C29E77] hover:bg-[#9A764F] transition-colors text-white text-[11px] font-medium px-3.5 py-1 tracking-wide"
                    >
                      <span>{member.portfolioLabel}</span>
                      <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Structured Bullet List with Real Credentials & Projects */}
                <ul className="mt-5 pt-4 border-t border-black/[0.08] space-y-2.5">
                  {member.highlights.map((bullet) => (
                    <li
                      key={bullet.label}
                      className="flex items-start gap-2.5 text-[11.5px] sm:text-[12px] leading-[1.5] text-black/85"
                    >
                      <span className="mt-[6px] w-1 h-1 rounded-full bg-[#4E392E] shrink-0" />
                      <span>
                        <strong className="font-medium text-black">
                          {bullet.label}:
                        </strong>{' '}
                        {bullet.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
