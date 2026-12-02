import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, ShieldCheck, Award, UserCheck, Headphones } from 'lucide-react';
import { CAR_HOTSPOTS, COPY } from '../data/content';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { LiquidButton, SectionDivider } from '../components/LiquidButton';

const STATS = [
  { value: '12+', label: 'Years Serving Dubai' },
  { value: '84,500+', label: 'Completed Journeys' },
  { value: '4,920+', label: 'Five-Star Guest Reviews' },
  { value: '54', label: 'Flagship Studio Vehicles' },
];

const SAFETY_PILLARS = [
  {
    icon: Award,
    title: 'RTA-Licensed Chauffeurs',
    desc: 'Every driver holds an active Dubai Roads & Transport Authority Limousine Permit and completes advanced defensive driving assessments.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Commercial Insurance',
    desc: 'Comprehensive UAE passenger and vehicle coverage across every emirate, backed by GPS fleet telemetry and strict maintenance logs.',
  },
  {
    icon: UserCheck,
    title: 'Background-Vetted Specialists',
    desc: 'Police-cleared, multilingual hospitality professionals bound by corporate NDA confidentiality and immaculate dress standards.',
  },
  {
    icon: Headphones,
    title: '24/7 Live Dispatch Concierge',
    desc: 'Human operations specialists in Downtown Dubai monitor flight schedules, traffic corridors, and instant WhatsApp changes around the clock.',
  },
];

export const FeaturesPage: React.FC = () => {
  const { navigate, lang } = useApp();
  const [activeSpot, setActiveSpot] = useState(CAR_HOTSPOTS[0].id);
  const current = CAR_HOTSPOTS.find((h) => h.id === activeSpot) || CAR_HOTSPOTS[0];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-10">
      {/* Header */}
      <section className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-12">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8A8A8F]">
          WHY HARMONY CHAUFFEUR
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-extralight tracking-[-0.03em] mt-3">
          {lang === 'ar' ? 'تفاصيل صُممت للسكينة.' : 'engineered for stillness.'}
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] max-w-2xl mt-4 leading-relaxed">
          Inspect the rear executive cabin below to explore how acoustic glazing, reclining Nappa leather, and live flight intelligence transform travel across Dubai.
        </p>
      </section>

      {/* Interactive Hotspot Interior Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 relative rounded-[36px] md:rounded-[44px] overflow-hidden min-h-[380px] sm:min-h-[480px] bg-[#E8E9EC] dark:bg-[#1B1C20] border border-black/8 dark:border-white/8">
          <SafeImage
            src="/src/assets/images/cabin_interior_detail_1796162311454.webp"
            alt="Interactive luxury rear cabin inspection"
            priority
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {CAR_HOTSPOTS.map((spot) => {
            const active = spot.id === activeSpot;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveSpot(spot.id)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                aria-label={spot.title}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg ${
                  active
                    ? 'bg-[#7FBFAE] text-[#111214] scale-115 ring-4 ring-white/50'
                    : 'bg-white/90 text-[#1A1A1A] hover:scale-110'
                }`}
              >
                <Plus className={`w-4 h-4 transition-transform ${active ? 'rotate-45' : ''}`} />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-4 rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-9 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8FA3BD]">
              INTERACTIVE CABIN SPEC
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-light text-[#1A1A1A] dark:text-white">
              {lang === 'ar' ? current.titleAr : current.title}
            </h2>
            <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed">
              {lang === 'ar' ? current.detailAr : current.detail}
            </p>
          </div>

          <div className="space-y-2">
            {CAR_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveSpot(spot.id)}
                className={`w-full text-start px-4 py-3 rounded-2xl text-xs font-mono-tech uppercase tracking-wider transition-colors cursor-pointer ${
                  spot.id === activeSpot
                    ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214]'
                    : 'bg-[#F1F1F2] dark:bg-[#24262B] text-[#6E6E73] dark:text-[#9C9EA6]'
                }`}
              >
                {lang === 'ar' ? spot.titleAr : spot.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Counters */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="rounded-[32px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 sm:p-8"
          >
            <p className="font-display text-4xl sm:text-5xl font-extralight tracking-tight text-[#1A1A1A] dark:text-white tabular-nums">
              {stat.value}
            </p>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8A8A8F] mt-2">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Technical Service Spec Grid */}
      <section className="rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {COPY[lang].specs.map((spec) => (
            <div key={spec.label} className="space-y-1">
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8A8A8F]">
                {spec.label}
              </span>
              <span className="block text-base font-medium tabular-nums">{spec.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Safety & Professionalism */}
      <section>
        <SectionDivider
          label="SAFETY & PROFESSIONALISM"
          onAction={() => navigate({ page: 'booking' })}
          actionAriaLabel="Book a licensed chauffeur"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SAFETY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[34px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-8 space-y-4"
              >
                <span className="w-11 h-11 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] inline-flex items-center justify-center text-[#1A1A1A] dark:text-white">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-display text-2xl font-normal">{item.title}</h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <LiquidButton
            label="EXPERIENCE HARMONY"
            onClick={() => navigate({ page: 'booking' })}
          />
        </div>
      </section>
    </div>
  );
};
