import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  Plus,
  ChevronLeft,
  ChevronRight,
  Plane,
  Clock,
  Briefcase,
  Sparkles,
  Compass,
  MapPin,
} from 'lucide-react';
import fleetData from '../data/fleet.json';
import servicesData from '../data/services.json';
import { CAR_HOTSPOTS, COPY, PARTNER_HOTELS, TESTIMONIALS } from '../data/content';
import { useApp } from '../context/AppContext';
import {
  HarmonyWaveMark,
  LiquidButton,
  RotatingPlayBadge,
  SectionDivider,
} from '../components/LiquidButton';
import { SafeImage } from '../components/SafeImage';
import type { ServiceItem, Vehicle } from '../types';

const vehicles = fleetData as Vehicle[];
const services = servicesData as ServiceItem[];
const heroVehicles = vehicles.filter((v) => v.featured);

const SWATCH_KEYS: ('silver' | 'blue' | 'sage')[] = ['silver', 'blue', 'sage'];
const SWATCH_META = {
  silver: { hex: '#C9CED6', label: 'Silver' },
  blue: { hex: '#8FA3BD', label: 'Slate Blue' },
  sage: { hex: '#7FBFAE', label: 'Sage Mint' },
};

const SERVICE_ICONS = [Plane, Clock, Briefcase, Sparkles, Compass, MapPin];

const HotelLogo: React.FC<{ hotel: string }> = ({ hotel }) => {
  if (hotel === 'Burj Al Arab') {
    return (
      <div className="hotel-logo" aria-label="Burj Al Arab">
        <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9">
          <path d="M22 3c8 7 9 16 4 24-3 5-2 9 3 12H14c5-7 4-12 1-18C12 16 14 8 22 3Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M22 3c-1 10 1 21 6 36M21 9c-4 5-5 10-4 15" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="leading-[0.86]">BURJ AL ARAB</span>
      </div>
    );
  }

  if (hotel === 'Atlantis The Royal') {
    return (
      <div className="hotel-logo" aria-label="Atlantis The Royal">
        <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9">
          <path d="M22 5v29M22 12c-5-5-9-5-12-2 5 1 8 4 12 8M22 12c5-5 9-5 12-2-5 1-8 4-12 8M22 20c-7-4-12-2-14 2 6 0 10 2 14 6M22 20c7-4 12-2 14 2-6 0-10 2-14 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M15 37h14" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="leading-tight">ATLANTIS <small>THE ROYAL</small></span>
      </div>
    );
  }

  if (hotel === 'Armani Hotel Dubai') {
    return (
      <div className="hotel-logo hotel-logo-wide" aria-label="Armani Hotel Dubai">
        <span className="tracking-[0.24em] text-[13px]">GA</span>
        <span className="leading-none border-t border-current pt-1 text-[9px] tracking-[0.34em]">ARMANI HOTEL</span>
      </div>
    );
  }

  if (hotel === 'One&Only The Palm') {
    return (
      <div className="hotel-logo hotel-logo-serif" aria-label="One and Only The Palm">
        <span className="text-[17px] tracking-[0.08em]">ONE&amp;ONLY</span>
        <small className="text-[7px] tracking-[0.42em]">THE PALM</small>
      </div>
    );
  }

  if (hotel === 'Bulgari Resort') {
    return (
      <div className="hotel-logo hotel-logo-wide hotel-logo-serif" aria-label="Bulgari Resort Dubai">
        <span className="text-[15px] tracking-[0.28em]">BVLGARI</span>
        <small className="text-[7px] tracking-[0.38em]">RESORT DUBAI</small>
      </div>
    );
  }

  return (
    <div className="hotel-logo" aria-label="Address Downtown">
      <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9">
        <circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M13 30V16h18v14M17 30V20h10v10M22 20v10M13 16l9-7 9 7" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span className="leading-none text-[11px] tracking-[0.16em]">ADDRESS<br /><small>DOWNTOWN</small></span>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const { navigate, lang, formatPrice, setCursorMode, setVideoModalOpen } = useApp();
  const t = COPY[lang];

  const [swatchKey, setSwatchKey] = useState<'silver' | 'blue' | 'sage'>('silver');
  const [activeHotspot, setActiveHotspot] = useState<string>('leather');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const carParallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const wordParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const activeVehicle =
    heroVehicles.find((v) => v.heroSwatchKey === swatchKey) || heroVehicles[0];
  const heroWord = t.hero.words[swatchKey];

  const prevTestimonial = () =>
    setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextTestimonial = () =>
    setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length);

  const nextHeroSlide = () =>
    setSwatchKey((key) => {
      const currentIndex = SWATCH_KEYS.indexOf(key);
      return SWATCH_KEYS[(currentIndex + 1) % SWATCH_KEYS.length];
    });
  const prevHeroSlide = () =>
    setSwatchKey((key) => {
      const currentIndex = SWATCH_KEYS.indexOf(key);
      return SWATCH_KEYS[(currentIndex - 1 + SWATCH_KEYS.length) % SWATCH_KEYS.length];
    });

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(nextHeroSlide, 5200);
    return () => window.clearInterval(timer);
  }, [heroPaused]);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 md:space-y-16">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        className="relative rounded-[36px] md:rounded-[48px] bg-[#ECECEF] dark:bg-[#1B1C20] border border-black/6 dark:border-white/8 overflow-hidden px-6 sm:px-10 lg:px-14 pt-8 sm:pt-12 pb-8 sm:pb-12 min-h-[600px] lg:min-h-[680px] flex flex-col justify-between"
      >
        {/* Top meta line inside hero */}
        <div className="flex flex-wrap items-center justify-between gap-4 z-20">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#6E6E73] dark:text-[#9C9EA6]">
            {lang === 'ar' ? 'دبي · الإمارات العربية المتحدة · 24/7' : 'DUBAI · UNITED ARAB EMIRATES · 24/7'}
          </p>
          <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#9C9EA6] max-w-md text-end hidden md:block">
            {t.hero.subtitle}
          </p>
        </div>

        {/* Center Stage: Giant lowercase headline in front of the rotating fleet */}
        <div className="relative my-6 lg:my-4 flex flex-col items-center justify-center">
          {/* Giant lowercase display headline */}
          <motion.div
            style={{ y: wordParallaxY }}
            className="absolute inset-x-0 top-[8%] sm:top-[12%] lg:top-[16%] w-full text-center select-none pointer-events-none z-30"
          >
            <AnimatePresence mode="wait">
              <motion.h1
                key={heroWord}
                initial={{ opacity: 0, y: 18, scale: 0.96, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, scale: 1.02, filter: 'blur(6px)' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="hero-headline font-display font-extralight tracking-[-0.045em] leading-[0.88] text-[#1A1A1A] dark:text-[#F4F4F6] text-[clamp(4rem,14vw,11.5rem)]"
              >
                {heroWord}
              </motion.h1>
            </AnimatePresence>
          </motion.div>

          {/* Luxury car overlapping lower part of the giant text */}
          <motion.div
            style={{ y: carParallaxY }}
            className="relative z-10 mt-28 sm:mt-20 md:mt-24 lg:mt-28 w-full max-w-[820px] mx-auto"
          >
            <div className="relative flex flex-col md:flex-row items-center justify-center">
              {/* Glassy Color Swatch Picker */}
              <div
                aria-label="Select vehicle finish"
                className="hidden md:absolute md:start-0 md:top-1/2 md:-translate-y-1/2 z-20 md:mb-0 md:flex md:flex-col items-center gap-2.5 p-2.5 rounded-full bg-white/75 dark:bg-[#111214]/75 backdrop-blur-xl border border-black/10 dark:border-white/15 shadow-sm"
              >
                {SWATCH_KEYS.map((key) => {
                  const active = key === swatchKey;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSwatchKey(key)}
                      aria-label={`Select ${SWATCH_META[key].label}`}
                      title={SWATCH_META[key].label}
                      className={`w-7 h-7 rounded-full transition-transform cursor-pointer flex items-center justify-center ${
                        active
                          ? 'scale-110 ring-2 ring-[#1A1A1A] dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-[#1B1C20]'
                          : 'opacity-80 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ backgroundColor: SWATCH_META[key].hex }}
                    />
                  );
                })}
              </div>

              {/* Cross-fading Studio Car Image */}
              <div className="w-full max-w-[740px] aspect-[16/9] rounded-[28px] overflow-hidden animate-float-gentle">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeVehicle.id}
                    initial={{ opacity: 0, scale: 0.97, x: 18 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.98, x: -18 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <SafeImage
                      src={activeVehicle.image}
                      alt={activeVehicle.name}
                      priority
                      className="w-full h-full object-cover dark:brightness-95 mix-blend-multiply dark:mix-blend-normal"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Hero carousel controls */}
          <div className="relative z-40 mt-3 flex items-center justify-center gap-2 sm:absolute sm:end-0 sm:bottom-6 sm:mt-0">
            <button
              type="button"
              onClick={prevHeroSlide}
              aria-label="Previous hero vehicle"
              className="hero-carousel-arrow w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 dark:bg-[#24262B]/90 backdrop-blur-xl border border-black/10 dark:border-white/15 text-[#1A1A1A] dark:text-white inline-flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1 px-2 sm:gap-1.5 sm:px-3 h-9 sm:h-11 rounded-full bg-white/85 dark:bg-[#24262B]/90 backdrop-blur-xl border border-black/10 dark:border-white/15 shadow-sm">
              {SWATCH_KEYS.map((key, index) => (
                <button
                  type="button"
                  key={key}
                  onClick={() => setSwatchKey(key)}
                  aria-label={`Show slide ${index + 1}: ${SWATCH_META[key].label}`}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    key === swatchKey
                      ? 'w-6 sm:w-7 h-2 bg-[#1A1A1A] dark:bg-white'
                      : 'w-2 h-2 bg-[#A4A6AA] hover:bg-[#6E6E73]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextHeroSlide}
              aria-label="Next hero vehicle"
              className="hero-carousel-arrow w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 dark:bg-[#24262B]/90 backdrop-blur-xl border border-black/10 dark:border-white/15 text-[#1A1A1A] dark:text-white inline-flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Hero Bar: Play badge on left, Selected Car + Price + Liquid Book Now on right */}
        <div className="relative z-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-4">
          <div className="flex items-center gap-5">
            <RotatingPlayBadge
              text={t.hero.watchFilm}
              onClick={() => setVideoModalOpen(true)}
            />
            <div className="max-w-[230px]">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#9C9EA6]">
                {lang === 'ar' ? 'فيلم الرحلة' : 'BRAND FILM · 01:20'}
              </p>
              <p className="text-xs text-[#6E6E73] dark:text-[#9C9EA6] mt-1 leading-relaxed">
                {lang === 'ar'
                  ? 'اكتشف تفاصيل الضيافة والهدوء داخل أسطول هارموني.'
                  : 'Experience curbside DXB arrivals and whisper-quiet cabins.'}
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row sm:items-end justify-between md:justify-end gap-5 sm:gap-8 bg-white/80 dark:bg-[#24262B]/85 backdrop-blur-xl border border-black/8 dark:border-white/10 rounded-[28px] p-5 sm:px-7">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#9C9EA6]">
                {activeVehicle.brand}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-medium text-[#1A1A1A] dark:text-[#F4F4F6] mt-0.5">
                {lang === 'ar' ? activeVehicle.nameAr : activeVehicle.name}
              </h2>
              <div className="flex items-baseline gap-2.5 mt-1.5 tabular-nums">
                <span className="text-sm font-semibold text-[#1A1A1A] dark:text-white">
                  {t.hero.from} {formatPrice(activeVehicle.hourlyAed)}
                  {t.hero.perHour}
                </span>
                {activeVehicle.oldHourlyAed && (
                  <span className="text-xs text-[#8A8A8F] line-through">
                    {formatPrice(activeVehicle.oldHourlyAed)}
                  </span>
                )}
              </div>
            </div>

            <LiquidButton
              label={t.hero.bookNow}
              onClick={() =>
                navigate({ page: 'booking', preselectVehicleId: activeVehicle.id })
              }
            />
          </div>
        </div>
      </section>

      {/* 2. FLEET SHOWCASE (3 Large Rounded Cards, Middle Highlighted) */}
      <section>
        <SectionDivider
          label={t.sections.fleet}
          onAction={() => navigate({ page: 'fleet' })}
          actionAriaLabel="View complete fleet"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {heroVehicles.map((vehicle, index) => {
            const isMiddle = index === 1;
            return (
              <motion.article
                key={vehicle.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, rotate: isMiddle ? 0 : index === 0 ? -0.6 : 0.6 }}
                onMouseEnter={() => setCursorMode('view')}
                onMouseLeave={() => setCursorMode(null)}
                onClick={() => navigate({ page: 'vehicle', id: vehicle.id })}
                className={`group relative rounded-[36px] p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-colors border ${
                  isMiddle
                    ? 'bg-[#E4E6EB] dark:bg-[#24262B] border-black/10 dark:border-white/12'
                    : 'bg-white dark:bg-[#1B1C20] border-black/8 dark:border-white/8'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#9C9EA6]">
                        {vehicle.category} · {vehicle.passengers} Guests
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-medium mt-1 text-[#1A1A1A] dark:text-[#F4F4F6]">
                        {lang === 'ar' ? vehicle.nameAr : vehicle.name}
                      </h3>
                    </div>
                  </div>

                  <div className="my-6 aspect-[16/10] rounded-[24px] overflow-hidden bg-[#ECECEF] dark:bg-[#16171A]">
                    <SafeImage
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Interlocking pill notch base with price & circular book icon */}
                <div className="flex items-center justify-between gap-3 pt-2">
                  <div className="tabular-nums">
                    <span className="block text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                      {lang === 'ar' ? 'السعر بالساعة' : 'Chauffeured rate'}
                    </span>
                    <span className="font-mono-tech text-base font-medium text-[#1A1A1A] dark:text-white">
                      {formatPrice(vehicle.hourlyAed)}/hr
                    </span>
                  </div>

                  <div
                    className={`flex items-center gap-1.5 p-1.5 rounded-full ${
                      isMiddle
                        ? 'bg-white/80 dark:bg-[#1B1C20]'
                        : 'bg-[#F1F1F2] dark:bg-[#24262B]'
                    }`}
                  >
                    <span className="ps-3 pe-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6]">
                      Book
                    </span>
                    <button
                      type="button"
                      aria-label={`Book ${vehicle.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCursorMode(null);
                        navigate({ page: 'booking', preselectVehicleId: vehicle.id });
                      }}
                      className="w-10 h-10 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] inline-flex items-center justify-center group-hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 3. SERVICES DIVIDER + "Feel the comfort" + SPEC GRID */}
      <section>
        <SectionDivider
          label={t.sections.services}
          onAction={() => navigate({ page: 'services' })}
          actionAriaLabel="Explore all services"
        />

        <div className="rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] inline-flex items-center justify-center text-[#1A1A1A] dark:text-white">
                  <HarmonyWaveMark className="w-5 h-5" />
                </span>
                <h2 className="font-mono-tech text-2xl sm:text-3xl font-normal tracking-tight text-[#1A1A1A] dark:text-[#F4F4F6]">
                  {t.sections.feelComfort}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed max-w-md">
                {lang === 'ar'
                  ? 'كل تفصيلة داخل مركباتنا مصممة لتمنحك هدوءاً مطلقاً بين المطار واجتماعاتك ومنزلك في دبي.'
                  : 'Every vehicle is prepared to a 40-point sensory checklist—cabin temperature calibrated to 21°C, acoustic glass sealed, and your chauffeur positioned 15 minutes early.'}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-6 pt-2 lg:pt-0 lg:border-s border-black/8 dark:border-white/10 lg:ps-10">
              {t.specs.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <span className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8A8A8F]">
                    {spec.label}
                  </span>
                  <span className="block text-base font-medium text-[#1A1A1A] dark:text-[#F4F4F6] tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ASYMMETRIC BENTO FEATURE GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tile 1: Car image with interactive "+" hotspots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="lg:col-span-7 relative rounded-[36px] md:rounded-[44px] bg-[#E8E9EC] dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 overflow-hidden min-h-[380px] sm:min-h-[440px]"
        >
          <SafeImage
            src="/src/assets/images/cabin_interior_detail_1796162311454.webp"
            alt="Harmony Chauffeur executive cabin interior with interactive hotspots"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

          {/* Interactive "+" Hotspots */}
          {CAR_HOTSPOTS.map((spot) => {
            const isActive = activeHotspot === spot.id;
            return (
              <div
                key={spot.id}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <button
                  type="button"
                  onClick={() => setActiveHotspot(spot.id)}
                  onMouseEnter={() => setActiveHotspot(spot.id)}
                  aria-label={spot.title}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg ${
                    isActive
                      ? 'bg-[#7FBFAE] text-[#111214] scale-110 ring-4 ring-white/40'
                      : 'bg-white/90 text-[#1A1A1A] hover:scale-110'
                  }`}
                >
                  <Plus className={`w-4 h-4 transition-transform ${isActive ? 'rotate-45' : ''}`} />
                </button>
              </div>
            );
          })}

          {/* Active Hotspot Popover Card anchored cleanly at bottom */}
          <div className="absolute bottom-5 inset-x-5 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            {(() => {
              const current =
                CAR_HOTSPOTS.find((h) => h.id === activeHotspot) || CAR_HOTSPOTS[0];
              return (
                <div className="max-w-md rounded-[24px] bg-white/92 dark:bg-[#1B1C20]/92 backdrop-blur-xl p-4 sm:p-5 border border-white/40 dark:border-white/15 shadow-lg">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6E6E73] dark:text-[#9C9EA6]">
                    CABIN DETAIL · TAP + TO INSPECT
                  </p>
                  <h3 className="font-display text-lg font-medium text-[#1A1A1A] dark:text-white mt-0.5">
                    {lang === 'ar' ? current.titleAr : current.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#B4B6BE] mt-1 leading-relaxed">
                    {lang === 'ar' ? current.detailAr : current.detail}
                  </p>
                </div>
              );
            })()}
          </div>
        </motion.div>

        {/* Tile 2: Close-up interior detail with notched "Smart Screen" tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.08 }}
          onMouseEnter={() => setCursorMode('view')}
          onMouseLeave={() => setCursorMode(null)}
          onClick={() => navigate({ page: 'features' })}
          className="lg:col-span-5 relative rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 overflow-hidden min-h-[360px] flex flex-col justify-between p-6 sm:p-8 cursor-pointer group"
        >
          <div className="flex items-center justify-between gap-3 z-10">
            <span className="px-4 py-2 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1A1A1A] dark:text-[#F4F4F6]">
              Smart Screen
            </span>
            <span className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 inline-flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#111214] transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <div className="my-5 aspect-[4/3] rounded-[26px] overflow-hidden">
            <SafeImage
              src="/src/assets/images/dubai_chauffeur_skyline_1796162313072.webp"
              alt="Chauffeur welcoming guest in Downtown Dubai"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6]">
              Live flight arrival status, cabin ambience, and route ETA in one touch.
            </p>
          </div>
        </motion.div>

        {/* Tile 3: Highlighted-word statement card + BOOK NOW & VIEW FLEET */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="lg:col-span-7 rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8"
        >
          <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-light leading-[1.32] tracking-tight text-[#1A1A1A] dark:text-[#F4F4F6] uppercase">
            THE MOST SEAMLESS AND{' '}
            <span className="inline-block px-4 py-0.5 rounded-full border border-[#1A1A1A]/35 dark:border-white/35 font-normal mx-1 align-baseline">
              THOUGHTFUL
            </span>{' '}
            CHAUFFEUR SERVICE THAT{' '}
            <span className="inline-block px-4 py-0.5 rounded-full bg-[#7FBFAE]/35 dark:bg-[#7FBFAE]/25 text-[#1A1A1A] dark:text-[#E8FAF4] font-normal mx-1 align-baseline">
              INSPIRES
            </span>{' '}
            CONFIDENCE ACROSS DUBAI.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <LiquidButton
              label={t.hero.bookNow}
              onClick={() => navigate({ page: 'booking' })}
            />
            <button
              type="button"
              onClick={() => navigate({ page: 'fleet' })}
              className="h-11 px-6 rounded-full border border-[#1A1A1A]/20 dark:border-white/20 text-[#1A1A1A] dark:text-[#F4F4F6] font-mono-tech text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-[#111214] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>VIEW FLEET</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Tile 4: Tall car image bleeding off the right edge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.08 }}
          onMouseEnter={() => setCursorMode('view')}
          onMouseLeave={() => setCursorMode(null)}
          onClick={() => navigate({ page: 'vehicle', id: 'rolls-royce-ghost' })}
          className="lg:col-span-5 relative rounded-[36px] md:rounded-[44px] bg-[#E5E8EC] dark:bg-[#24262B] border border-black/8 dark:border-white/8 overflow-hidden min-h-[300px] lg:min-h-[340px] cursor-pointer group"
        >
          <div className="p-6 sm:p-8 relative z-10">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#6E6E73] dark:text-[#9C9EA6]">
              SIGNATURE ARRIVAL
            </p>
            <h3 className="font-display text-2xl font-light text-[#1A1A1A] dark:text-white mt-1">
              Rolls-Royce Ghost
            </h3>
          </div>
          <div className="absolute -end-10 bottom-0 w-[108%] h-[74%]">
            <SafeImage
              src="/src/assets/images/hero_ghost_sage_1796162309807.webp"
              alt="Rolls-Royce Ghost Extended studio profile"
              className="w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </section>

      {/* 5. SERVICE TYPES STRIP (6 Services) */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((srv, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => navigate({ page: 'services' })}
                className="text-start group rounded-[30px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 hover:border-[#8FA3BD] transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] inline-flex items-center justify-center text-[#1A1A1A] dark:text-white">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-mono-tech text-xs text-[#6E6E73] dark:text-[#9C9EA6] tabular-nums">
                    {formatPrice(srv.startingAed)}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium text-[#1A1A1A] dark:text-[#F4F4F6] group-hover:text-[#8FA3BD] transition-colors">
                    {lang === 'ar' ? srv.titleAr : srv.title}
                  </h3>
                  <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] mt-1 leading-relaxed">
                    {lang === 'ar' ? srv.shortDescAr : srv.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. HOW IT WORKS (3 Numbered Rounded Cards) */}
      <section>
        <SectionDivider
          label={t.sections.howItWorks}
          onAction={() => navigate({ page: 'booking' })}
          actionAriaLabel="Start booking"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08 }}
              className="rounded-[34px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[#8FA3BD]">
                  {step.num}
                </span>
                <span className="h-px w-12 bg-black/10 dark:bg-white/10" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-normal text-[#1A1A1A] dark:text-[#F4F4F6]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] mt-2 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS SLIDER & PARTNER HOTELS STRIP */}
      <section className="space-y-6">
        <div className="rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-10 lg:p-12">
          <div className="flex items-center justify-between gap-4 mb-8">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8A8A8F]">
              {t.sections.testimonials}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 inline-flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-[#111214] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 inline-flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-[#111214] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={TESTIMONIALS[testimonialIdx].id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
            >
              <blockquote className="lg:col-span-8 font-display text-2xl sm:text-3xl font-light leading-snug text-[#1A1A1A] dark:text-[#F4F4F6]">
                “{TESTIMONIALS[testimonialIdx].quote}”
              </blockquote>
              <div className="lg:col-span-4 lg:text-end space-y-1">
                <p className="font-medium text-base text-[#1A1A1A] dark:text-white">
                  {TESTIMONIALS[testimonialIdx].name}
                </p>
                <p className="text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                  {TESTIMONIALS[testimonialIdx].role}
                </p>
                <p className="font-mono-tech text-[11px] text-[#8FA3BD] pt-1">
                  {TESTIMONIALS[testimonialIdx].trip}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Partner / Hotel Logos Strip */}
        <div className="rounded-[32px] bg-[#E8E9EC]/80 dark:bg-[#1B1C20] border border-black/6 dark:border-white/8 px-6 sm:px-10 py-6">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8A8A8F] text-center mb-5">
            {t.sections.partners}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center text-center">
            {PARTNER_HOTELS.map((hotel) => (
              <div
                key={hotel}
                className="hotel-logo-cell min-h-[76px] flex items-center justify-center rounded-[18px] text-[#74777D] dark:text-[#AEB1B8] hover:text-[#1A1A1A] dark:hover:text-white transition-all duration-300"
              >
                <HotelLogo hotel={hotel} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA ("your ride awaits.") */}
      <section className="rounded-[36px] md:rounded-[48px] bg-[#E8E9EC] dark:bg-[#1B1C20] border border-black/6 dark:border-white/8 px-6 sm:px-12 py-14 sm:py-20 text-center flex flex-col items-center justify-center gap-8">
        <h2 className="font-display font-extralight tracking-[-0.04em] leading-[0.95] text-[#1A1A1A] dark:text-[#F4F4F6] text-[clamp(3rem,9vw,7.5rem)] text-balance">
          {t.sections.finalCta}
        </h2>
        <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] max-w-lg">
          {lang === 'ar'
            ? 'حجز فوري على مدار الساعة مع تسعير شفاف بالدرهم الإماراتي وتأكيد مباشر عبر واتساب والبريد.'
            : 'Instant 24/7 reservations with transparent fixed AED fares, flight monitoring, and complimentary 60-minute DXB airport wait.'}
        </p>
        <LiquidButton
          label={t.hero.bookNow}
          onClick={() => navigate({ page: 'booking' })}
        />
      </section>
    </div>
  );
};
