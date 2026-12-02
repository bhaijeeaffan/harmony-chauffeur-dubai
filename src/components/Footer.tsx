import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Linkedin, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HarmonyWaveMark } from './LiquidButton';

export const Footer: React.FC = () => {
  const { navigate, lang, toggleLang, currency, toggleCurrency, theme, toggleTheme } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-24 md:pb-12">
      <div className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/10 p-7 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="inline-flex items-center gap-3 cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] inline-flex items-center justify-center">
                <HarmonyWaveMark className="w-5 h-5" />
              </span>
              <span className="font-display text-2xl font-light tracking-tight">harmony.</span>
            </button>
            <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed max-w-xs">
              {lang === 'ar'
                ? 'خدمة سائق خاص فاخرة في دبي والإمارات. سيارات مرسيدس مايباخ ورولز رويس وسائقون معتمدون من هيئة الطرق والمواصلات.'
                : 'Quiet, tailored luxury chauffeur service across Dubai and all Emirates. Flagship Maybach, Rolls-Royce, and electric fleet available day and night.'}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harmony Chauffeur Instagram"
                className="w-10 h-10 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-[#111214] transition-colors inline-flex items-center justify-center"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harmony Chauffeur LinkedIn"
                className="w-10 h-10 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-[#111214] transition-colors inline-flex items-center justify-center"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/97145128800"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harmony Chauffeur WhatsApp"
                className="w-10 h-10 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] hover:bg-[#7FBFAE] hover:text-[#111214] transition-colors inline-flex items-center justify-center"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8A8A8F]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Our Fleet', page: 'fleet' as const },
                { label: 'Services & Rates', page: 'services' as const },
                { label: 'Book a Chauffeur', page: 'booking' as const },
                { label: 'Cabin Features', page: 'features' as const },
                { label: 'About Harmony', page: 'about' as const },
                { label: 'Dubai Journal', page: 'blog' as const },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: link.page })}
                    className="text-[#1A1A1A] dark:text-[#E5E5EA] hover:text-[#8FA3BD] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Dubai Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8A8A8F]">
              Dubai Concierge
            </h3>
            <div className="space-y-3 text-sm text-[#6E6E73] dark:text-[#9C9EA6]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#8FA3BD]" />
                <span>Boulevard Plaza Tower 1, Downtown Dubai, United Arab Emirates</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#8FA3BD]" />
                <a href="tel:+97145128800" className="hover:text-[#1A1A1A] dark:hover:text-white transition-colors tabular-nums">
                  +971 4 512 8800
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 shrink-0 text-[#7FBFAE]" />
                <a
                  href="https://wa.me/971505128800"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1A1A1A] dark:hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp +971 50 512 8800
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#8FA3BD]" />
                <a
                  href="mailto:concierge@harmonychauffeur.ae"
                  className="hover:text-[#1A1A1A] dark:hover:text-white transition-colors"
                >
                  concierge@harmonychauffeur.ae
                </a>
              </p>
            </div>
          </div>

          {/* Newsletter Pill Input */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8A8A8F]">
              Private Dispatch
            </h3>
            <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6]">
              Seasonal UAE aviation guides, new fleet arrivals, and corporate rate cards.
            </p>
            {subscribed ? (
              <div className="h-12 px-5 rounded-full bg-[#7FBFAE]/20 text-[#1A1A1A] dark:text-[#F4F4F6] text-xs font-medium inline-flex items-center gap-2">
                <Check className="w-4 h-4 text-[#7FBFAE]" />
                Subscribed to Harmony Dispatch.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="w-full h-12 ps-5 pe-14 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] border border-transparent focus:border-[#8FA3BD] text-sm outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute end-1.5 w-9 h-9 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] inline-flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
              <button
                type="button"
                onClick={toggleCurrency}
                className="hover:text-[#1A1A1A] dark:hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Currency: {currency}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={toggleLang}
                className="hover:text-[#1A1A1A] dark:hover:text-white underline underline-offset-4 cursor-pointer"
              >
                {lang === 'en' ? 'العربية' : 'English'}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="hover:text-[#1A1A1A] dark:hover:text-white underline underline-offset-4 cursor-pointer"
              >
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & License Line */}
        <div className="mt-12 pt-6 border-t border-black/8 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} HARMONY CHAUFFEUR LLC</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech">RTA Permit #DXB-88412</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech">DED Trade License #942180</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono-tech uppercase tracking-wider text-[#1A1A1A] dark:text-[#F4F4F6]">
              Available 24/7
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigate({ page: 'account' })}
              className="hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
            >
              My Bookings
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigate({ page: 'contact' })}
              className="hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
