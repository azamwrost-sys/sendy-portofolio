import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../data/portfolio';

export const BrandMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
    <img
      src={PORTFOLIO_ASSETS.personalLogo}
      alt="Sendy personal logo"
      referrerPolicy="no-referrer"
      className="h-7 w-7 shrink-0 rounded-[2px] border border-[#E11D2E]/75 bg-[#050203] object-contain p-0.5 shadow-[0_0_12px_rgba(217,20,36,0.35)]"
    />
    <span className="font-display text-lg font-bold tracking-[0.12em] text-[#F7F3EA]">
      Sendy
    </span>
  </span>
);

export const ImperialSeal: React.FC<{ char?: string; className?: string }> = ({
  char = '秦',
  className = '',
}) => (
  <span
    aria-hidden="true"
    className={`inline-flex h-8 w-8 items-center justify-center border border-[#FF2436] bg-[#7A0913]/90 text-sm font-semibold text-[#F7F3EA] shadow-[0_0_18px_rgba(255,36,54,0.55)] ${className}`}
  >
    {char}
  </span>
);

/* Sharp angular glowing crimson laser corner brackets inspired by reference artwork */
export const MeanderCorners: React.FC<{ size?: number; className?: string }> = ({
  size = 18,
  className = 'text-[#FF2436]/75',
}) => {
  const path = 'M1 17V5L5 1H17';
  const diamond = 'M3.5 1.5L5.5 3.5L3.5 5.5L1.5 3.5Z';
  return (
    <>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 rotate-90 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 rotate-180 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
      <svg
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 -rotate-90 ${className}`}
      >
        <path d={path} stroke="currentColor" strokeWidth="1.4" />
        <path d={diamond} fill="currentColor" opacity="0.8" />
      </svg>
    </>
  );
};

export const ImperialDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D91424]/60 to-[#FF2436]" />
    <div className="flex items-center gap-2">
      <span className="h-1.5 w-1.5 rotate-45 bg-[#FF2436] shadow-[0_0_8px_#FF2436]" />
      <span className="h-2.5 w-2.5 rotate-45 border border-[#E6B84C] bg-[#050203] shadow-[0_0_8px_rgba(230,184,76,0.5)]" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#FF2436] shadow-[0_0_8px_#FF2436]" />
    </div>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D91424]/60 to-[#FF2436]" />
  </div>
);

interface ResilientImageProps {
  src: string;
  alt: string;
  titleFallback: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  titleFallback,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A060B] via-[#0A0305] to-[#2B080F] p-6 text-center">
        <Sparkles className="h-7 w-7 text-[#E6B84C]/80" aria-hidden="true" />
        <p className="font-display text-sm tracking-wider text-[#F7F3EA]/90">{titleFallback}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
