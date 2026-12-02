import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

interface LiquidButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline' | 'light';
  icon?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({
  label,
  onClick,
  variant = 'solid',
  icon,
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const isSolid = variant === 'solid';
  const isLight = variant === 'light';

  const pillClasses = isSolid
    ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214] group-hover:bg-[#2B2B2E] dark:group-hover:bg-white'
    : isLight
      ? 'bg-white text-[#1A1A1A] dark:bg-[#24262B] dark:text-[#F4F4F6] border border-black/10 dark:border-white/10'
      : 'bg-transparent text-[#1A1A1A] dark:text-[#F4F4F6] border border-[#1A1A1A]/25 dark:border-white/25 group-hover:bg-[#1A1A1A]/5 dark:group-hover:bg-white/5';

  const circleClasses = isSolid
    ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214]'
    : isLight
      ? 'bg-white text-[#1A1A1A] dark:bg-[#24262B] dark:text-[#F4F4F6] border border-black/10 dark:border-white/10'
      : 'bg-transparent text-[#1A1A1A] dark:text-[#F4F4F6] border border-[#1A1A1A]/25 dark:border-white/25';

  const bridgeColor = isSolid
    ? 'bg-[#1A1A1A] dark:bg-[#F4F4F6]'
    : isLight
      ? 'bg-white dark:bg-[#24262B]'
      : 'bg-transparent';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`liquid-btn group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shrink-0 ${className}`}
    >
      <span
        className={`liquid-btn-pill h-11 px-6 rounded-full inline-flex items-center justify-center text-xs font-mono-tech uppercase tracking-[0.14em] font-medium ${pillClasses}`}
      >
        {label}
      </span>
      {/* Subtle liquid tapered connector neck */}
      <span
        aria-hidden="true"
        className={`w-2.5 h-3.5 -mx-1.5 z-0 transition-transform duration-200 group-hover:scale-x-75 ${bridgeColor}`}
      />
      <span
        className={`liquid-btn-circle z-10 w-11 h-11 rounded-full inline-flex items-center justify-center ${circleClasses}`}
      >
        {icon || <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
      </span>
    </button>
  );
};

interface SectionDividerProps {
  label: string;
  onAction?: () => void;
  actionAriaLabel?: string;
  icon?: React.ReactNode;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  label,
  onAction,
  actionAriaLabel,
  icon,
}) => {
  return (
    <div className="flex items-center gap-4 w-full my-8 md:my-10">
      <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#9C9EA6] whitespace-nowrap shrink-0">
        {label}
      </span>
      <div className="h-px flex-1 bg-[#1A1A1A]/12 dark:bg-white/12" />
      <button
        type="button"
        onClick={onAction}
        aria-label={actionAriaLabel || `Explore ${label}`}
        className="w-9 h-9 rounded-full border border-[#1A1A1A]/15 dark:border-white/15 bg-white dark:bg-[#1B1C20] text-[#1A1A1A] dark:text-[#F4F4F6] inline-flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-[#F4F4F6] dark:hover:text-[#111214] transition-colors cursor-pointer shrink-0"
      >
        {icon || <ArrowUpRight className="w-4 h-4" />}
      </button>
    </div>
  );
};

interface RotatingPlayBadgeProps {
  text: string;
  onClick: () => void;
}

export const RotatingPlayBadge: React.FC<RotatingPlayBadgeProps> = ({ text, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Play Harmony Chauffeur film preview"
      className="group relative w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center cursor-pointer focus-visible:ring-2 focus-visible:ring-[#8FA3BD]"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow text-[#1A1A1A]/75 dark:text-[#F4F4F6]/80"
        aria-hidden="true"
      >
        <defs>
          <path
            id="harmonyCirclePath"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-mono-tech text-[9.5px] uppercase tracking-[0.22em]"
        >
          <textPath href="#harmonyCirclePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-white/90 dark:bg-[#1B1C20]/90 backdrop-blur-md border border-[#1A1A1A]/10 dark:border-white/15 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-[#1A1A1A] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#111214] transition-all duration-200">
        <Play className="w-4 h-4 fill-current translate-x-0.5" />
      </span>
    </button>
  );
};

export const HarmonyWaveMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 17.5C7.2 11.5 11.2 11.5 14.5 17.5C17.8 23.5 21.8 23.5 28 14.5"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M7 22C9.8 18 12.8 18 15.6 22C18.4 26 21.6 25.5 25 20.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);
