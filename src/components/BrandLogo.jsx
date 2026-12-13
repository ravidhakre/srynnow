import React from 'react';

export default function BrandLogo({ showSubtext = false, compact = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-xl bg-brand-navy shadow-sm ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
          <path d="M9 26.5L16.5 11.5H23L15.5 26.5H9Z" fill="#2468A8" />
          <path d="M16.5 29.5L24 11.5H30.5L23 29.5H16.5Z" fill="#FFFFFF" />
          <circle cx="29.5" cy="10.5" r="3.2" fill="#F58220" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          <span className="text-brand-navy">SRYN</span>{' '}
          <span className="text-brand-orange">Media</span>
        </span>
        {showSubtext && (
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
            SRYN MANAGEMENT PVT LTD
          </span>
        )}
      </div>
    </div>
  );
}
