import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowUpRight } from 'lucide-react';
import servicesData from '../data/services.json';
import routesData from '../data/routes.json';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { LiquidButton, SectionDivider } from '../components/LiquidButton';
import type { RouteRate, ServiceItem } from '../types';

const services = servicesData as ServiceItem[];
const routes = routesData as RouteRate[];

export const ServicesPage: React.FC = () => {
  const { navigate, lang, formatPrice } = useApp();

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-10">
      {/* Header */}
      <section className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-12">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8A8A8F]">
          TAILORED MOBILITY ACROSS THE UAE
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-extralight tracking-[-0.03em] text-[#1A1A1A] dark:text-[#F4F4F6] mt-3">
          {lang === 'ar' ? 'خدمات صُممت لراحتك.' : 'bespoke chauffeur services.'}
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] max-w-2xl mt-4 leading-relaxed">
          From private aviation transfers at DXB and DWC to multi-day DIFC roadshows and serene intercity journeys to Abu Dhabi—every ride operates with calm precision.
        </p>
      </section>

      {/* Alternating Image / Text Service Cards */}
      <div className="space-y-6">
        {services.map((srv, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <motion.section
              key={srv.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              className="rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="aspect-[16/10] rounded-[28px] overflow-hidden bg-[#ECECEF] dark:bg-[#141518]">
                  <SafeImage
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#8FA3BD]">
                    0{idx + 1}. {lang === 'ar' ? srv.titleAr : srv.title}
                  </span>
                  <span className="font-mono-tech text-xs text-[#6E6E73] dark:text-[#9C9EA6] tabular-nums">
                    From {formatPrice(srv.startingAed)} {srv.unit}
                  </span>
                </div>

                {/* Highlighted-word editorial statement */}
                <h2 className="font-display text-2xl sm:text-3xl font-light leading-[1.3] uppercase text-[#1A1A1A] dark:text-[#F4F4F6]">
                  {srv.statementBefore}{' '}
                  <span className="inline-block px-3.5 py-0.5 rounded-full border border-[#1A1A1A]/30 dark:border-white/30 font-normal mx-0.5">
                    {srv.statementHighlight1}
                  </span>{' '}
                  {srv.statementMiddle}{' '}
                  <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#8FA3BD]/25 dark:bg-[#8FA3BD]/30 font-normal mx-0.5">
                    {srv.statementHighlight2}
                  </span>{' '}
                  {srv.statementAfter}
                </h2>

                <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] leading-relaxed">
                  {lang === 'ar' ? srv.descriptionAr : srv.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {srv.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-[#1A1A1A] dark:text-[#E5E5EA]">
                      <Check className="w-4 h-4 text-[#7FBFAE] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <LiquidButton
                    label="RESERVE SERVICE"
                    onClick={() =>
                      navigate({ page: 'booking', preselectService: srv.title })
                    }
                  />
                </div>
              </div>
            </motion.section>
          );
        })}
      </div>

      {/* Transparent Pricing Table (8 UAE Routes) */}
      <section>
        <SectionDivider
          label="TRANSFER RATES BY ROUTE"
          onAction={() => navigate({ page: 'booking' })}
          actionAriaLabel="Book a route transfer"
        />

        <div className="rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 sm:p-10 overflow-x-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-mono-tech text-xl text-[#1A1A1A] dark:text-white">
                Fixed UAE Transfer Rates
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#9C9EA6] mt-1">
                All-inclusive of fuel, UAE Salik highway tolls, airport parking, and 5% VAT.
              </p>
            </div>
          </div>

          <table className="w-full text-start border-collapse min-w-[700px] tabular-nums">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/10 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#8A8A8F]">
                <th className="py-3.5 text-start font-normal">Route</th>
                <th className="py-3.5 text-start font-normal">Distance / Est.</th>
                <th className="py-3.5 text-end font-normal">Executive Sedan</th>
                <th className="py-3.5 text-end font-normal">Luxury SUV</th>
                <th className="py-3.5 text-end font-normal">Maybach / VIP</th>
                <th className="py-3.5 text-end font-normal">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/8 text-sm">
              {routes.map((r) => (
                <tr
                  key={r.id}
                  className="hover:bg-[#F1F1F2]/60 dark:hover:bg-[#24262B]/60 transition-colors"
                >
                  <td className="py-4 pe-4">
                    <span className="font-medium text-[#1A1A1A] dark:text-[#F4F4F6] block">
                      {lang === 'ar' ? r.fromAr : r.from}
                    </span>
                    <span className="text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                      → {lang === 'ar' ? r.toAr : r.to}
                    </span>
                  </td>
                  <td className="py-4 text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                    {r.distanceKm} km · ~{r.durationMin} min
                  </td>
                  <td className="py-4 text-end font-mono-tech font-medium">
                    {formatPrice(r.sedanAed)}
                  </td>
                  <td className="py-4 text-end font-mono-tech font-medium">
                    {formatPrice(r.suvAed)}
                  </td>
                  <td className="py-4 text-end font-mono-tech font-medium text-[#1A1A1A] dark:text-white">
                    {formatPrice(r.luxuryAed)}
                  </td>
                  <td className="py-4 text-end">
                    <button
                      type="button"
                      onClick={() =>
                        navigate({ page: 'booking', preselectRoute: r.id })
                      }
                      className="h-9 px-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-[#111214] text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Book</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
