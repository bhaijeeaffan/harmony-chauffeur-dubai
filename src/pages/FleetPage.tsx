import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Users, Briefcase, Plus, ArrowUpDown } from 'lucide-react';
import fleetData from '../data/fleet.json';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { SectionDivider } from '../components/LiquidButton';
import type { Vehicle, VehicleCategory } from '../types';

const allVehicles = fleetData as Vehicle[];
const CATEGORIES: ('All' | VehicleCategory)[] = ['All', 'Sedan', 'SUV', 'Van', 'Luxury', 'Electric'];

export const FleetPage: React.FC = () => {
  const { navigate, lang, formatPrice, setCursorMode } = useApp();
  const [category, setCategory] = useState<'All' | VehicleCategory>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'capacity'>('featured');

  const filtered = useMemo(() => {
    const list =
      category === 'All'
        ? [...allVehicles]
        : allVehicles.filter((v) => v.category === category);

    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => a.hourlyAed - b.hourlyAed);
      case 'price-desc':
        return list.sort((a, b) => b.hourlyAed - a.hourlyAed);
      case 'capacity':
        return list.sort((a, b) => b.passengers - a.passengers);
      default:
        return list;
    }
  }, [category, sortBy]);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      {/* Header Tile */}
      <section className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-12">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8A8A8F]">
          {lang === 'ar' ? 'الأسطول الفاخر في دبي' : 'STUDIO FLEET COLLECTION · 12 MODELS'}
        </p>
        <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 className="font-display text-4xl sm:text-6xl font-extralight tracking-[-0.03em] text-[#1A1A1A] dark:text-[#F4F4F6]">
            {lang === 'ar' ? 'اختر سيارتك.' : 'select your sanctuary.'}
          </h1>
          <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#9C9EA6] max-w-md">
            Every vehicle in our Dubai fleet is model-year 2025–2026, studio-maintained daily, and includes an RTA-licensed executive chauffeur.
          </p>
        </div>

        {/* Filter Pills & Sort */}
        <div className="mt-8 pt-6 border-t border-black/8 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter fleet by vehicle class">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`h-10 px-5 rounded-full text-xs font-mono-tech uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214]'
                      : 'bg-[#F1F1F2] dark:bg-[#24262B] text-[#6E6E73] dark:text-[#B4B6BE] hover:text-[#1A1A1A] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ArrowUpDown className="w-4 h-4 text-[#8A8A8F]" />
            <label htmlFor="fleet-sort" className="sr-only">
              Sort vehicles
            </label>
            <select
              id="fleet-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-10 px-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-xs font-medium text-[#1A1A1A] dark:text-[#F4F4F6] border border-transparent focus:border-[#8FA3BD] outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="capacity">Passenger Capacity</option>
            </select>
          </div>
        </div>
      </section>

      <SectionDivider
        label={`${filtered.length} VEHICLES AVAILABLE`}
        onAction={() => navigate({ page: 'booking' })}
        actionAriaLabel="Go to booking configurator"
      />

      {/* Vehicle Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vehicle, idx) => (
          <motion.article
            key={vehicle.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
            whileHover={{ y: -5 }}
            onMouseEnter={() => setCursorMode('view')}
            onMouseLeave={() => setCursorMode(null)}
            onClick={() => navigate({ page: 'vehicle', id: vehicle.id })}
            className="group rounded-[34px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 flex flex-col justify-between cursor-pointer transition-colors hover:border-[#8FA3BD]/60"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                <span className="font-mono-tech uppercase tracking-[0.16em]">
                  {vehicle.category}
                </span>
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {vehicle.passengers}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    {vehicle.luggage}
                  </span>
                </div>
              </div>

              <h2 className="font-display text-xl font-medium text-[#1A1A1A] dark:text-[#F4F4F6] mt-2">
                {lang === 'ar' ? vehicle.nameAr : vehicle.name}
              </h2>
              <p className="text-xs text-[#6E6E73] dark:text-[#9C9EA6] mt-1 line-clamp-1">
                {lang === 'ar' ? vehicle.taglineAr : vehicle.tagline}
              </p>

              <div className="my-5 aspect-[16/10] rounded-[24px] overflow-hidden bg-[#ECECEF] dark:bg-[#141518]">
                <SafeImage
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-black/6 dark:border-white/8 flex items-center justify-between gap-3">
              <div className="space-y-0.5 tabular-nums">
                <p className="font-mono-tech text-sm font-medium text-[#1A1A1A] dark:text-white">
                  {formatPrice(vehicle.hourlyAed)}/hr
                </p>
                <p className="text-[11px] text-[#8A8A8F]">
                  Transfer from {formatPrice(vehicle.transferAed)}
                </p>
              </div>

              <button
                type="button"
                aria-label={`Book ${vehicle.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCursorMode(null);
                  navigate({ page: 'booking', preselectVehicleId: vehicle.id });
                }}
                className="w-11 h-11 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] inline-flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
};
