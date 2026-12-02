import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Users, Briefcase, Wifi, ShieldCheck, Check } from 'lucide-react';
import fleetData from '../data/fleet.json';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { LiquidButton } from '../components/LiquidButton';
import type { Vehicle } from '../types';

const allVehicles = fleetData as Vehicle[];

export const VehicleDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const { navigate, lang, formatPrice } = useApp();
  const vehicle = allVehicles.find((v) => v.id === id) || allVehicles[0];

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImage, setActiveImage] = useState(vehicle.image);

  const handleColorSelect = (idx: number) => {
    setSelectedColorIdx(idx);
    const col = vehicle.colors[idx];
    if (col?.image) setActiveImage(col.image);
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      <button
        type="button"
        onClick={() => navigate({ page: 'fleet' })}
        className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#9C9EA6] hover:text-[#1A1A1A] dark:hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Fleet</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Gallery, Swatch Picker, Specs & Rate Table */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-5 sm:p-7 space-y-5">
            <div className="relative aspect-[16/10] rounded-[28px] overflow-hidden bg-[#ECECEF] dark:bg-[#141518]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full"
                >
                  <SafeImage
                    src={activeImage}
                    alt={vehicle.name}
                    priority
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Thumbnail Strip & Color Swatches */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {vehicle.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-14 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImage === img
                        ? 'border-[#1A1A1A] dark:border-white'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${vehicle.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {vehicle.colors.length > 0 && (
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8A8A8F]">
                    {vehicle.colors[selectedColorIdx]?.name}
                  </span>
                  <div className="flex items-center gap-2">
                    {vehicle.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => handleColorSelect(idx)}
                        aria-label={`Exterior finish ${c.name}`}
                        className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                          idx === selectedColorIdx
                            ? 'ring-2 ring-[#1A1A1A] dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-[#1B1C20] scale-110'
                            : 'opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Specifications Tile */}
          <div className="rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-9 space-y-6">
            <h2 className="font-mono-tech text-lg text-[#1A1A1A] dark:text-white">
              Vehicle Specifications & Inclusions
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-[22px] bg-[#F1F1F2] dark:bg-[#24262B]">
                <Users className="w-4 h-4 text-[#8FA3BD] mb-2" />
                <span className="block text-xs text-[#8A8A8F]">Passengers</span>
                <span className="font-medium text-sm tabular-nums">Up to {vehicle.passengers}</span>
              </div>
              <div className="p-4 rounded-[22px] bg-[#F1F1F2] dark:bg-[#24262B]">
                <Briefcase className="w-4 h-4 text-[#8FA3BD] mb-2" />
                <span className="block text-xs text-[#8A8A8F]">Luggage</span>
                <span className="font-medium text-sm tabular-nums">{vehicle.luggage} Suitcases</span>
              </div>
              <div className="p-4 rounded-[22px] bg-[#F1F1F2] dark:bg-[#24262B]">
                <Wifi className="w-4 h-4 text-[#7FBFAE] mb-2" />
                <span className="block text-xs text-[#8A8A8F]">Connectivity</span>
                <span className="font-medium text-sm">5G Cabin Wi-Fi</span>
              </div>
              <div className="p-4 rounded-[22px] bg-[#F1F1F2] dark:bg-[#24262B]">
                <ShieldCheck className="w-4 h-4 text-[#7FBFAE] mb-2" />
                <span className="block text-xs text-[#8A8A8F]">Chauffeur</span>
                <span className="font-medium text-sm">RTA Certified</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
              <div className="space-y-2.5">
                <p className="text-[#6E6E73] dark:text-[#9C9EA6]">
                  <strong className="text-[#1A1A1A] dark:text-white font-medium">Powertrain:</strong>{' '}
                  {vehicle.specs.engine}
                </p>
                <p className="text-[#6E6E73] dark:text-[#9C9EA6]">
                  <strong className="text-[#1A1A1A] dark:text-white font-medium">Interior:</strong>{' '}
                  {vehicle.specs.cabin}
                </p>
                <p className="text-[#6E6E73] dark:text-[#9C9EA6]">
                  <strong className="text-[#1A1A1A] dark:text-white font-medium">Protocol:</strong>{' '}
                  {vehicle.specs.chauffeur}
                </p>
              </div>
              <ul className="space-y-2">
                {vehicle.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-[#1A1A1A] dark:text-[#E5E5EA]">
                    <Check className="w-4 h-4 text-[#7FBFAE] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Transparent Rate Table */}
          <div className="rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-9">
            <h2 className="font-mono-tech text-lg mb-5">Transparent Dubai Rates</h2>
            <div className="divide-y divide-black/8 dark:divide-white/10 text-sm tabular-nums">
              {[
                { label: 'Hourly Hire (min. 3 hours)', value: `${formatPrice(vehicle.hourlyAed)} / hr` },
                { label: 'DXB Airport Transfer (All-inclusive)', value: formatPrice(vehicle.transferAed) },
                { label: 'Half-Day Executive Standby (5 hours)', value: formatPrice(Math.round(vehicle.hourlyAed * 4.6)) },
                { label: 'Full-Day Dubai Chauffeur (10 hours)', value: formatPrice(vehicle.dailyAed) },
              ].map((row) => (
                <div key={row.label} className="py-3.5 flex items-center justify-between gap-4">
                  <span className="text-[#6E6E73] dark:text-[#9C9EA6]">{row.label}</span>
                  <span className="font-mono-tech font-medium text-[#1A1A1A] dark:text-white">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sticky "Book this car" Panel */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-7 sm:p-8 space-y-6">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8FA3BD]">
              {vehicle.brand} · {vehicle.category}
            </p>
            <h1 className="font-display text-3xl font-light text-[#1A1A1A] dark:text-[#F4F4F6] mt-1">
              {lang === 'ar' ? vehicle.nameAr : vehicle.name}
            </h1>
            <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] mt-2 leading-relaxed">
              {lang === 'ar' ? vehicle.taglineAr : vehicle.tagline}
            </p>
          </div>

          <div className="p-5 rounded-[26px] bg-[#F1F1F2] dark:bg-[#24262B] space-y-2 tabular-nums">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-[#6E6E73] dark:text-[#9C9EA6]">Hourly rate</span>
              <span className="font-display text-2xl font-medium text-[#1A1A1A] dark:text-white">
                {formatPrice(vehicle.hourlyAed)}
                <span className="text-xs font-normal text-[#8A8A8F]">/hr</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
              <span>DXB Transfer</span>
              <span className="font-mono-tech">{formatPrice(vehicle.transferAed)}</span>
            </div>
          </div>

          <ul className="space-y-2 text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
            <li>• Fuel, UAE Salik tolls & 5% VAT included</li>
            <li>• 60 min complimentary airport arrival wait</li>
            <li>• Free rescheduling up to 6 hours before pickup</li>
          </ul>

          <LiquidButton
            label="BOOK THIS CAR"
            className="w-full justify-center"
            onClick={() => navigate({ page: 'booking', preselectVehicleId: vehicle.id })}
          />
        </aside>
      </div>
    </div>
  );
};
