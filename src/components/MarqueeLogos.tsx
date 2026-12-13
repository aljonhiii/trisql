import React from 'react';

export const BrandWordmark: React.FC<{ light?: boolean; compact?: boolean }> = ({
  light = true,
  compact = false,
}) => (
  <span
    className={`font-brand inline-block select-none leading-none font-bold uppercase tracking-[0.22em] ${
      compact
        ? 'text-[19px] sm:text-[21px]'
        : 'text-[22px] sm:text-[26px] lg:text-[28px]'
    } ${light ? 'text-white' : 'text-black'}`}
  >
    TRISQL
  </span>
);

interface MarqueeBadge {
  id: string;
  render: () => React.ReactNode;
}

export const MARQUEE_PARTNERS: MarqueeBadge[] = [
  {
    id: 'trisql',
    render: () => (
      <div className="flex items-center gap-2">
        <span className="inline-flex h-4 w-4 rounded-sm bg-gradient-to-br from-[#FACC15] to-[#2563EB]" />
        <span className="font-brand text-[16px] font-bold tracking-[0.2em] uppercase">
          <span className="text-[#EAB308]">TRI</span>
          <span className="text-[#2563EB]">SQL</span>
        </span>
      </div>
    ),
  },
  {
    id: 'wmsu',
    render: () => (
      <div className="flex items-center gap-2.5 text-[#C8102E]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#C8102E]">
          <path
            d="M12 2L20 6.5V17.5L12 22L4 17.5V6.5L12 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 7V17M7.5 9.5L16.5 14.5M16.5 9.5L7.5 14.5"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#C8102E]">
            WMSU
          </span>
          <span className="text-[8px] tracking-[0.18em] uppercase text-[#C8102E]/75 mt-0.5">
            ZAMBOANGA CITY
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'wadhwani',
    render: () => (
      <div className="flex flex-col items-start leading-none text-[#EA580C]">
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#EA580C]">
          Wadhwani
        </span>
        <span className="text-[8px] font-medium tracking-[0.24em] uppercase text-[#F97316] mt-0.5">
          FOUNDATION
        </span>
      </div>
    ),
  },
  {
    id: 'sapientrina',
    render: () => (
      <div className="flex items-center gap-1.5">
        <span className="text-[15px] font-semibold tracking-[-0.02em]">
          <span className="text-[#2563EB]">Sapien</span>
          <span className="text-[#EAB308]">Trina</span>
        </span>
        <span className="text-[9px] font-semibold tracking-[0.16em] uppercase text-[#2563EB] border-l border-[#FACC15] pl-2">
          EDTECH
        </span>
      </div>
    ),
  },
  {
    id: 'ccs',
    render: () => (
      <div className="flex items-center gap-2 text-[#16A34A]">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="text-[#16A34A]">
          <path
            d="M3 15L8 5L12 13L17 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-[13px] font-semibold tracking-[0.02em] text-[#15803D]">
          College of Computing Studies
        </span>
      </div>
    ),
  },
  {
    id: 'venture',
    render: () => (
      <div className="flex items-center gap-2 text-[#EA580C]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#EA580C]">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#EA580C]">
            VENTURE VIABILITY
          </span>
          <span className="text-[8px] tracking-[0.2em] uppercase text-[#F97316] mt-0.5">
            COMPUTER SCIENCE
          </span>
        </div>
      </div>
    ),
  },
];
