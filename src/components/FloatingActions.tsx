import React from 'react';
import { MessageCircle, CalendarCheck, Sun, Moon, User, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COPY } from '../data/content';

export const FloatingActions: React.FC = () => {
  const {
    route,
    navigate,
    lang,
    toggleLang,
    currency,
    toggleCurrency,
    theme,
    toggleTheme,
    user,
    setAuthModalOpen,
  } = useApp();

  const t = COPY[lang].nav;

  return (
    <>
      {/* Discreet desktop bottom-left preference bar: Currency, EN/AR, Theme, Account */}
      <div className="hidden md:flex fixed bottom-6 start-6 z-30 items-center gap-1 p-1.5 rounded-full bg-white/85 dark:bg-[#1B1C20]/90 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-sm">
        <button
          type="button"
          onClick={toggleCurrency}
          aria-label={`Switch currency from ${currency}`}
          className="h-9 px-3 rounded-full font-mono-tech text-[11px] font-medium text-[#1A1A1A] dark:text-[#F4F4F6] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
        >
          {currency}
        </button>

        <span aria-hidden="true" className="w-px h-4 bg-black/10 dark:bg-white/10" />

        <button
          type="button"
          onClick={toggleLang}
          aria-label="Toggle English or Arabic language"
          className="h-9 px-3 rounded-full font-mono-tech text-[11px] font-medium text-[#1A1A1A] dark:text-[#F4F4F6] hover:bg-black/5 dark:hover:bg-white/10 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Globe className="w-3.5 h-3.5 opacity-70" />
          {lang === 'en' ? 'AR' : 'EN'}
        </button>

        <span aria-hidden="true" className="w-px h-4 bg-black/10 dark:bg-white/10" />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          className="w-9 h-9 rounded-full text-[#1A1A1A] dark:text-[#F4F4F6] hover:bg-black/5 dark:hover:bg-white/10 transition-colors inline-flex items-center justify-center cursor-pointer"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        <span aria-hidden="true" className="w-px h-4 bg-black/10 dark:bg-white/10" />

        <button
          type="button"
          onClick={() => (user ? navigate({ page: 'account' }) : setAuthModalOpen(true))}
          aria-label={user ? 'Open My Bookings' : 'Sign in to My Bookings'}
          className="h-9 px-3 rounded-full text-xs font-medium text-[#1A1A1A] dark:text-[#F4F4F6] hover:bg-black/5 dark:hover:bg-white/10 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <User className="w-3.5 h-3.5" />
          <span className="max-w-[90px] truncate">{user ? user.name.split(' ')[0] : t.account}</span>
        </button>
      </div>

      {/* Bottom-right floating Book Now pill + WhatsApp circular concierge button */}
      <div className="fixed bottom-5 end-4 sm:bottom-6 sm:end-6 z-30 flex items-center gap-2.5">
        <a
          href="https://wa.me/97145128800?text=Hello%20Harmony%20Chauffeur%20Dubai%2C%20I%20would%20like%20to%20inquire%20about%20a%20chauffeur."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Harmony Concierge on WhatsApp"
          className="w-11 h-11 rounded-full bg-[#7FBFAE] text-[#111214] shadow-md hover:scale-105 active:scale-95 transition-transform inline-flex items-center justify-center"
        >
          <MessageCircle className="w-5 h-5" />
        </a>

        {route.page !== 'booking' && (
          <button
            type="button"
            onClick={() => navigate({ page: 'booking' })}
            className="h-11 px-5 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] shadow-lg hover:scale-[1.03] active:scale-95 transition-transform inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] font-medium cursor-pointer whitespace-nowrap"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t.book}</span>
          </button>
        )}
      </div>
    </>
  );
};
