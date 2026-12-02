import React from 'react';
import { useApp } from '../context/AppContext';
import { LiquidButton } from '../components/LiquidButton';

export const NotFoundPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-14">
      <div className="rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 px-8 py-20 text-center space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#8FA3BD]">
          OFF-ROUTE · DUBAI DISPATCH
        </p>
        <h1 className="font-display text-[clamp(4.5rem,14vw,9rem)] font-extralight leading-none tracking-[-0.04em]">
          404.
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] max-w-md mx-auto">
          This destination isn’t on our route map. Let our concierge return you smoothly to the main showroom.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <LiquidButton label="RETURN HOME" onClick={() => navigate({ page: 'home' })} />
          <button
            type="button"
            onClick={() => navigate({ page: 'fleet' })}
            className="h-11 px-6 rounded-full border border-black/15 dark:border-white/15 font-mono-tech text-xs uppercase tracking-wider cursor-pointer"
          >
            Browse Fleet
          </button>
        </div>
      </div>
    </div>
  );
};
