import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Check,
  ChevronDown,
  Clock,
} from 'lucide-react';
import { FAQS } from '../data/content';
import { useApp } from '../context/AppContext';
import { SectionDivider } from '../components/LiquidButton';

export const ContactPage: React.FC = () => {
  const { lang } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please share a brief note about your itinerary or inquiry.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-10">
      {/* Header */}
      <section className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-12">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8A8A8F]">
          24/7 DUBAI CONCIERGE DESK
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-extralight tracking-[-0.03em] mt-3">
          {lang === 'ar' ? 'تواصل مع فريقنا.' : 'speak with concierge.'}
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] max-w-2xl mt-4">
          Corporate roadshow proposals, diplomatic delegations, hotel partnerships, or instant last-minute airport pickups—our Downtown Dubai desk replies within minutes.
        </p>
      </section>

      {/* Form + Dubai Office Map */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-10">
          {submitted ? (
            <div className="h-full flex flex-col justify-center items-start space-y-4 py-8">
              <span className="w-12 h-12 rounded-full bg-[#7FBFAE]/25 text-[#1A1A1A] dark:text-[#7FBFAE] inline-flex items-center justify-center">
                <Check className="w-6 h-6" />
              </span>
              <h2 className="font-display text-3xl font-light">Message received.</h2>
              <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] max-w-md">
                Thank you, {name}. A Harmony Concierge specialist in Downtown Dubai will respond to {email} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="h-11 px-6 rounded-full border border-black/15 dark:border-white/15 font-mono-tech text-xs uppercase tracking-wider cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-mono-tech text-lg mb-2">Direct Concierge Inquiry</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-12 px-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none border border-transparent focus:border-[#8FA3BD]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 000 0000"
                    className="w-full h-12 px-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none border border-transparent focus:border-[#8FA3BD]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.ae"
                  className="w-full h-12 px-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none border border-transparent focus:border-[#8FA3BD]"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                  Itinerary or Request *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share dates, flight numbers, fleet count, or corporate requirements..."
                  className="w-full p-5 rounded-[24px] bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none border border-transparent focus:border-[#8FA3BD] resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="h-12 px-8 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-[0.14em] cursor-pointer hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
                <a
                  href="https://wa.me/971505128800"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-6 rounded-full bg-[#7FBFAE]/25 text-[#1A1A1A] dark:text-[#E8FAF4] font-mono-tech text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-[#7FBFAE]/40 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Now
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Dubai Office Details + Stylized Interactive Map */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 space-y-4">
            <h2 className="font-mono-tech text-sm uppercase tracking-[0.18em] text-[#8A8A8F]">
              Downtown Dubai Headquarters
            </h2>
            <div className="space-y-3 text-sm text-[#6E6E73] dark:text-[#9C9EA6]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8FA3BD] shrink-0 mt-1" />
                <span>Boulevard Plaza Tower 1, Level 14, Sheikh Mohammed bin Rashid Blvd, Downtown Dubai, UAE</span>
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Phone className="w-4 h-4 text-[#8FA3BD] shrink-0" />
                <a href="tel:+97145128800" className="hover:text-[#1A1A1A] dark:hover:text-white">
                  +971 4 512 8800
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#8FA3BD] shrink-0" />
                <a href="mailto:concierge@harmonychauffeur.ae" className="hover:text-[#1A1A1A] dark:hover:text-white">
                  concierge@harmonychauffeur.ae
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#7FBFAE] shrink-0" />
                <span>Dispatch Operations: Open 24/7, 365 days</span>
              </p>
            </div>
          </div>

          {/* Architectural Stylized Dubai Map Tile */}
          <div className="flex-1 min-h-[240px] rounded-[36px] bg-[#E6E8ED] dark:bg-[#24262B] border border-black/8 dark:border-white/10 relative overflow-hidden p-6 flex flex-col justify-between">
            <svg
              viewBox="0 0 400 240"
              className="absolute inset-0 w-full h-full opacity-45 dark:opacity-25 pointer-events-none"
              aria-hidden="true"
            >
              <path d="M-20 180 Q 120 140 220 90 T 420 20" stroke="#8FA3BD" strokeWidth="5" fill="none" />
              <path d="M40 250 L 180 120 L 360 175" stroke="#1A1A1A" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
              <circle cx="210" cy="112" r="52" stroke="#8FA3BD" strokeWidth="1" fill="none" />
              <circle cx="210" cy="112" r="90" stroke="#7FBFAE" strokeWidth="1" fill="none" opacity="0.6" />
              <path d="M0 60 H400 M0 120 H400 M0 180 H400 M100 0 V240 M200 0 V240 M300 0 V240" stroke="currentColor" strokeOpacity="0.08" />
            </svg>

            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-[#6E6E73] dark:text-[#B4B6BE]">
              <span>25.1972° N, 55.2744° E</span>
              <span>DXB · 15 MIN</span>
            </div>

            <div className="relative z-10 self-center my-4 flex flex-col items-center">
              <span className="w-11 h-11 rounded-full bg-[#1A1A1A] dark:bg-white text-white dark:text-[#111214] inline-flex items-center justify-center shadow-lg">
                <MapPin className="w-5 h-5" />
              </span>
              <span className="mt-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-[#1B1C20]/90 backdrop-blur-md text-xs font-medium shadow-xs">
                Harmony Dubai Office · Downtown
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-[#6E6E73] dark:text-[#B4B6BE]">
              <span>BURJ KHALIFA · 2 MIN</span>
              <span>DIFC · 6 MIN</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section>
        <SectionDivider label="FREQUENTLY ASKED QUESTIONS" />

        <div className="rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 divide-y divide-black/8 dark:divide-white/10 px-6 sm:px-10 py-2">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-start cursor-pointer"
                >
                  <span className="font-display text-lg sm:text-xl font-normal text-[#1A1A1A] dark:text-[#F4F4F6]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#8A8A8F] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed max-w-3xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
