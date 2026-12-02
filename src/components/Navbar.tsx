import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarCheck, Menu, X, Sun, Moon, Globe, User, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COPY } from '../data/content';
import { HarmonyWaveMark } from './LiquidButton';
import type { AppRoute } from '../types';

export const Navbar: React.FC = () => {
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

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks: { label: string; target: AppRoute; match: string[] }[] = [
    { label: t.home, target: { page: 'home' }, match: ['home'] },
    { label: t.fleet, target: { page: 'fleet' }, match: ['fleet', 'vehicle'] },
    { label: t.services, target: { page: 'services' }, match: ['services'] },
    { label: t.features, target: { page: 'features' }, match: ['features'] },
    { label: t.contact, target: { page: 'contact' }, match: ['contact'] },
  ];

  const handleNav = (target: AppRoute) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#F1F1F2]/80 dark:bg-[#111214]/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Small circular logo button + clean brand wordmark */}
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            aria-label="HARMONY CHAUFFEUR Home"
            className="flex items-center gap-3 group cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="w-11 h-11 rounded-full bg-white/90 dark:bg-[#1B1C20]/90 backdrop-blur-md border border-black/8 dark:border-white/10 inline-flex items-center justify-center text-[#1A1A1A] dark:text-[#F4F4F6] shadow-xs group-hover:scale-105 transition-transform">
              <HarmonyWaveMark className="w-5 h-5" />
            </span>
            <span className="font-display text-lg font-medium tracking-tight text-[#1A1A1A] dark:text-[#F4F4F6] hidden sm:inline">
              harmony.
            </span>
          </button>

          {/* Zone 2: Floating translucent pill nav (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/75 dark:bg-[#1B1C20]/80 backdrop-blur-xl border border-black/8 dark:border-white/10 shadow-xs"
          >
            {navLinks.map((item) => {
              const active = item.match.includes(route.page);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#1A1A1A] dark:text-white'
                      : 'text-[#6E6E73] dark:text-[#9C9EA6] hover:text-[#1A1A1A] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="harmonyNavIndicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[#1A1A1A] dark:bg-white"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Circular dark Book icon button + mobile trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav({ page: 'booking' })}
              aria-label={t.book}
              title={t.book}
              className="w-11 h-11 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] inline-flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-sm"
            >
              <CalendarCheck className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden w-11 h-11 rounded-full bg-white/90 dark:bg-[#1B1C20] border border-black/8 dark:border-white/10 text-[#1A1A1A] dark:text-[#F4F4F6] inline-flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen light/dark overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#F1F1F2] dark:bg-[#111214] flex flex-col justify-between p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/10 inline-flex items-center justify-center">
                  <HarmonyWaveMark className="w-5 h-5" />
                </span>
                <span className="font-display text-lg font-medium">harmony.</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/10 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-3">
              {[
                { label: t.home, target: { page: 'home' } as AppRoute },
                { label: t.fleet, target: { page: 'fleet' } as AppRoute },
                { label: t.services, target: { page: 'services' } as AppRoute },
                { label: t.features, target: { page: 'features' } as AppRoute },
                { label: t.about, target: { page: 'about' } as AppRoute },
                { label: t.blog, target: { page: 'blog' } as AppRoute },
                { label: t.contact, target: { page: 'contact' } as AppRoute },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className="flex items-center justify-between py-3 px-4 rounded-2xl text-left text-2xl font-display font-light text-[#1A1A1A] dark:text-[#F4F4F6] hover:bg-white dark:hover:bg-[#1B1C20] transition-colors cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-45" />
                </button>
              ))}
            </nav>

            <div className="space-y-4 pt-4 border-t border-black/10 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleCurrency}
                  className="h-10 px-4 rounded-full bg-white dark:bg-[#1B1C20] border border-black/10 dark:border-white/10 font-mono-tech text-xs cursor-pointer"
                >
                  {currency}
                </button>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="h-10 px-4 rounded-full bg-white dark:bg-[#1B1C20] border border-black/10 dark:border-white/10 font-mono-tech text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  {lang === 'en' ? 'العربية' : 'English'}
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="h-10 px-4 rounded-full bg-white dark:bg-[#1B1C20] border border-black/10 dark:border-white/10 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  {theme === 'light' ? 'Dark' : 'Light'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    if (user) navigate({ page: 'account' });
                    else setAuthModalOpen(true);
                  }}
                  className="h-10 px-4 rounded-full bg-white dark:bg-[#1B1C20] border border-black/10 dark:border-white/10 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  {user ? t.account : 'Sign In'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleNav({ page: 'booking' })}
                className="w-full h-12 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
              >
                {t.book}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
