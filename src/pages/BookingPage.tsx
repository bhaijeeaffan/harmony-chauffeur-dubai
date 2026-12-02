import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  MapPin,
  Calendar,
  Clock,
  Users,
  Briefcase,
  Plane,
  CreditCard,
  Smartphone,
  Banknote,
  ArrowLeft,
  ArrowRight,
  Copy,
  ShieldCheck,
} from 'lucide-react';
import fleetData from '../data/fleet.json';
import routesData from '../data/routes.json';
import { BOOKING_EXTRAS, DUBAI_PLACES } from '../data/content';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import type { BookingRecord, RouteRate, Vehicle } from '../types';

const vehicles = fleetData as Vehicle[];
const routes = routesData as RouteRate[];

const SERVICE_TYPES = [
  'Airport Transfer',
  'Hourly Hire',
  'Point-to-Point',
  'Intercity UAE',
] as const;

interface BookingPageProps {
  preselectVehicleId?: string;
  preselectService?: string;
  preselectRoute?: string;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  preselectVehicleId,
  preselectService,
  preselectRoute,
}) => {
  const { navigate, lang, formatPrice, addBooking, user } = useApp();

  const initialRouteObj = preselectRoute
    ? routes.find((r) => r.id === preselectRoute)
    : undefined;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Step 1 fields
  const [serviceType, setServiceType] = useState<string>(
    preselectService && SERVICE_TYPES.includes(preselectService as (typeof SERVICE_TYPES)[number])
      ? preselectService
      : initialRouteObj
        ? 'Airport Transfer'
        : 'Airport Transfer'
  );
  const [pickup, setPickup] = useState(
    initialRouteObj ? initialRouteObj.from : 'Dubai International Airport (DXB) — Terminal 3 Arrivals'
  );
  const [dropoff, setDropoff] = useState(
    initialRouteObj ? initialRouteObj.to : 'Burj Khalifa & Armani Hotel, Downtown Dubai'
  );
  const [pickupFocus, setPickupFocus] = useState(false);
  const [dropoffFocus, setDropoffFocus] = useState(false);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('14:00');
  const [hours, setHours] = useState(4);
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [flightNumber, setFlightNumber] = useState('EK 004');

  // Step 2: Vehicle
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    preselectVehicleId || vehicles[0].id
  );

  // Step 3: Extras & Passenger
  const [selectedExtras, setSelectedExtras] = useState<string[]>(['cabin-wifi', 'refreshments']);
  const [passengerName, setPassengerName] = useState(user?.name || '');
  const [passengerEmail, setPassengerEmail] = useState(user?.email || '');
  const [passengerPhone, setPassengerPhone] = useState(user?.phone || '+971 50 ');
  const [notes, setNotes] = useState('');

  // Step 4: Payment
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'driver'>('card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8841');
  const [cardExpiry, setCardExpiry] = useState('09 / 29');
  const [cardCvc, setCardCvc] = useState('842');
  const [errorMsg, setErrorMsg] = useState('');

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  const calcVehicleBaseAed = (v: Vehicle) => {
    if (serviceType === 'Hourly Hire') {
      return v.hourlyAed * hours;
    }
    if (serviceType === 'Intercity UAE') {
      return Math.round(v.transferAed * 1.95);
    }
    return v.transferAed;
  };

  const baseAed = calcVehicleBaseAed(selectedVehicle);
  const extrasAed = useMemo(
    () =>
      BOOKING_EXTRAS.filter((e) => selectedExtras.includes(e.id)).reduce(
        (sum, e) => sum + e.priceAed,
        0
      ),
    [selectedExtras]
  );
  const totalAed = baseAed + extrasAed;

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNextStep = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!pickup.trim()) {
        setErrorMsg('Please select or enter a pickup location in Dubai.');
        return;
      }
      if (serviceType !== 'Hourly Hire' && !dropoff.trim()) {
        setErrorMsg('Please enter your drop-off destination.');
        return;
      }
      if (!date || !time) {
        setErrorMsg('Please choose pickup date and time.');
        return;
      }
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (step === 2) {
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (step === 3) {
      if (passengerName.trim().length < 2) {
        setErrorMsg('Please enter the lead passenger name.');
        return;
      }
      if (!passengerEmail.includes('@')) {
        setErrorMsg('Please enter a valid email for your confirmation receipt.');
        return;
      }
      if (passengerPhone.trim().length < 7) {
        setErrorMsg('Please enter a reachable mobile or WhatsApp number.');
        return;
      }
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const reference = `HMC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const extraLabels = BOOKING_EXTRAS.filter((ex) => selectedExtras.includes(ex.id)).map(
      (ex) => ex.label
    );

    const record: BookingRecord = {
      reference,
      createdAt: new Date().toISOString(),
      status: 'upcoming',
      serviceType,
      pickup,
      dropoff: serviceType === 'Hourly Hire' ? `${hours} Hours Dubai Standby` : dropoff,
      date,
      time,
      hours: serviceType === 'Hourly Hire' ? hours : undefined,
      passengers,
      luggage,
      flightNumber: serviceType === 'Airport Transfer' ? flightNumber : undefined,
      vehicleId: selectedVehicle.id,
      vehicleName: selectedVehicle.name,
      vehicleImage: selectedVehicle.image,
      extras: extraLabels,
      passengerName: passengerName.trim(),
      passengerEmail: passengerEmail.trim(),
      passengerPhone: passengerPhone.trim(),
      paymentMethod,
      totalAed,
    };

    addBooking(record);
    setConfirmedBooking(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pickupSuggestions = DUBAI_PLACES.filter((p) =>
    p.toLowerCase().includes(pickup.toLowerCase().trim())
  ).slice(0, 6);

  const dropoffSuggestions = DUBAI_PLACES.filter((p) =>
    p.toLowerCase().includes(dropoff.toLowerCase().trim())
  ).slice(0, 6);

  // CONFIRMATION SCREEN
  if (confirmedBooking) {
    return (
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[40px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/10 p-8 sm:p-12 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="w-14 h-14 rounded-full bg-[#7FBFAE]/25 text-[#1A1A1A] dark:text-[#7FBFAE] inline-flex items-center justify-center">
              <Check className="w-7 h-7" />
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(confirmedBooking.reference);
                setCopiedRef(true);
                setTimeout(() => setCopiedRef(false), 2000);
              }}
              className="h-10 px-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] font-mono-tech text-xs inline-flex items-center gap-2 cursor-pointer self-start"
            >
              <span>REF: {confirmedBooking.reference}</span>
              <Copy className="w-3.5 h-3.5" />
              {copiedRef && <span className="text-[#7FBFAE]">Copied</span>}
            </button>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7FBFAE]">
              RESERVATION CONFIRMED
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extralight tracking-tight mt-2">
              your chauffeur is scheduled.
            </h1>
            <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6] mt-3 max-w-xl">
              Confirmation and live tracking instructions have been prepared for{' '}
              <span className="text-[#1A1A1A] dark:text-white font-medium">
                {confirmedBooking.passengerEmail}
              </span>
              . Your RTA-certified chauffeur details will arrive 60 minutes before pickup.
            </p>
          </div>

          <div className="rounded-[28px] bg-[#F1F1F2] dark:bg-[#24262B] p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
            <div>
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#8A8A8F]">
                VEHICLE
              </span>
              <span className="font-medium mt-0.5 block">{confirmedBooking.vehicleName}</span>
            </div>
            <div>
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#8A8A8F]">
                DATE & TIME
              </span>
              <span className="font-medium mt-0.5 block tabular-nums">
                {confirmedBooking.date} · {confirmedBooking.time} GST
              </span>
            </div>
            <div>
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#8A8A8F]">
                PICKUP
              </span>
              <span className="mt-0.5 block">{confirmedBooking.pickup}</span>
            </div>
            <div>
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#8A8A8F]">
                DESTINATION
              </span>
              <span className="mt-0.5 block">{confirmedBooking.dropoff}</span>
            </div>
            <div>
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#8A8A8F]">
                LEAD PASSENGER
              </span>
              <span className="mt-0.5 block">
                {confirmedBooking.passengerName} ({confirmedBooking.passengerPhone})
              </span>
            </div>
            <div>
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#8A8A8F]">
                TOTAL FARE (ALL-INCLUSIVE)
              </span>
              <span className="font-mono-tech text-lg font-semibold mt-0.5 block tabular-nums">
                {formatPrice(confirmedBooking.totalAed)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'account' })}
              className="h-12 px-7 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-[0.14em] cursor-pointer"
            >
              View in My Bookings
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="h-12 px-7 rounded-full border border-black/15 dark:border-white/15 font-mono-tech text-xs uppercase tracking-[0.14em] cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const STEPS = [
    { num: 1 as const, label: 'Journey' },
    { num: 2 as const, label: 'Vehicle' },
    { num: 3 as const, label: 'Extras & Guest' },
    { num: 4 as const, label: 'Payment' },
  ];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      {/* Floating Progress Indicator */}
      <div className="sticky top-[74px] z-30 flex justify-center">
        <div className="inline-flex items-center gap-1 sm:gap-2 p-1.5 rounded-full bg-white/90 dark:bg-[#1B1C20]/90 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-sm overflow-x-auto max-w-full">
          {STEPS.map((s) => {
            const active = step === s.num;
            const done = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num < step) setStep(s.num);
                }}
                disabled={s.num > step}
                className={`h-9 px-3.5 sm:px-4 rounded-full text-xs font-mono-tech inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214]'
                    : done
                      ? 'bg-[#7FBFAE]/25 text-[#1A1A1A] dark:text-white cursor-pointer'
                      : 'text-[#8A8A8F] cursor-not-allowed'
                }`}
              >
                <span>{done ? '✓' : `0${s.num}`}</span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Step Card */}
        <div className="lg:col-span-8 rounded-[36px] md:rounded-[44px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 sm:p-10">
          <AnimatePresence mode="wait">
            {/* STEP 1: JOURNEY */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8FA3BD]">
                    STEP 01 · JOURNEY DETAILS
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-light mt-1">
                    {lang === 'ar' ? 'أين نرافقك اليوم؟' : 'where shall we take you?'}
                  </h1>
                </div>

                {/* Service Type Segmented Pills */}
                <div className="flex flex-wrap gap-2">
                  {SERVICE_TYPES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setServiceType(st)}
                      className={`h-10 px-4 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                        serviceType === st
                          ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214]'
                          : 'bg-[#F1F1F2] dark:bg-[#24262B] text-[#6E6E73] dark:text-[#B4B6BE]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                {/* Pickup Autocomplete Input */}
                <div className="relative">
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                    Pickup Location (Dubai / UAE)
                  </label>
                  <div className="relative flex items-center">
                    <MapPin className="w-4 h-4 text-[#8FA3BD] absolute start-4 pointer-events-none" />
                    <input
                      type="text"
                      value={pickup}
                      onFocus={() => setPickupFocus(true)}
                      onBlur={() => setTimeout(() => setPickupFocus(false), 160)}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="Airport terminal, hotel, or Dubai address"
                      className="w-full h-12 ps-11 pe-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] border border-transparent focus:border-[#8FA3BD] text-sm outline-none"
                    />
                  </div>
                  {pickupFocus && pickupSuggestions.length > 0 && (
                    <div className="absolute z-20 mt-2 w-full rounded-[24px] bg-white dark:bg-[#24262B] border border-black/10 dark:border-white/10 shadow-xl py-2 overflow-hidden">
                      {pickupSuggestions.map((place) => (
                        <button
                          key={place}
                          type="button"
                          onMouseDown={() => setPickup(place)}
                          className="w-full text-start px-4 py-2.5 text-xs hover:bg-[#F1F1F2] dark:hover:bg-[#1B1C20] flex items-center gap-2 cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#8FA3BD] shrink-0" />
                          <span className="truncate">{place}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Dropoff or Duration */}
                {serviceType === 'Hourly Hire' ? (
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-2">
                      Chauffeur Standby Duration ({hours} Hours)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[3, 4, 5, 6, 8, 10, 12].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => setHours(h)}
                          className={`h-10 px-4 rounded-full font-mono-tech text-xs cursor-pointer transition-colors ${
                            hours === h
                              ? 'bg-[#8FA3BD] text-white'
                              : 'bg-[#F1F1F2] dark:bg-[#24262B] text-[#1A1A1A] dark:text-[#E5E5EA]'
                          }`}
                        >
                          {h} hrs
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                      Drop-Off Destination
                    </label>
                    <div className="relative flex items-center">
                      <MapPin className="w-4 h-4 text-[#7FBFAE] absolute start-4 pointer-events-none" />
                      <input
                        type="text"
                        value={dropoff}
                        onFocus={() => setDropoffFocus(true)}
                        onBlur={() => setTimeout(() => setDropoffFocus(false), 160)}
                        onChange={(e) => setDropoff(e.target.value)}
                        placeholder="Hotel, residence, DIFC, or Abu Dhabi destination"
                        className="w-full h-12 ps-11 pe-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] border border-transparent focus:border-[#8FA3BD] text-sm outline-none"
                      />
                    </div>
                    {dropoffFocus && dropoffSuggestions.length > 0 && (
                      <div className="absolute z-20 mt-2 w-full rounded-[24px] bg-white dark:bg-[#24262B] border border-black/10 dark:border-white/10 shadow-xl py-2 overflow-hidden">
                        {dropoffSuggestions.map((place) => (
                          <button
                            key={place}
                            type="button"
                            onMouseDown={() => setDropoff(place)}
                            className="w-full text-start px-4 py-2.5 text-xs hover:bg-[#F1F1F2] dark:hover:bg-[#1B1C20] flex items-center gap-2 cursor-pointer"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#7FBFAE] shrink-0" />
                            <span className="truncate">{place}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Date, Time, Flight Number */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                      Pickup Date
                    </label>
                    <div className="relative flex items-center">
                      <Calendar className="w-4 h-4 text-[#8A8A8F] absolute start-4 pointer-events-none" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full h-12 ps-11 pe-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                      Pickup Time (GST)
                    </label>
                    <div className="relative flex items-center">
                      <Clock className="w-4 h-4 text-[#8A8A8F] absolute start-4 pointer-events-none" />
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full h-12 ps-11 pe-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                      Flight Number (Optional)
                    </label>
                    <div className="relative flex items-center">
                      <Plane className="w-4 h-4 text-[#8A8A8F] absolute start-4 pointer-events-none" />
                      <input
                        type="text"
                        value={flightNumber}
                        onChange={(e) => setFlightNumber(e.target.value)}
                        placeholder="e.g. EK 004"
                        className="w-full h-12 ps-11 pe-4 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none uppercase"
                      />
                    </div>
                  </div>
                </div>

                {/* Passengers & Luggage Counters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="h-14 px-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-[#8FA3BD]" />
                      Passengers
                    </span>
                    <div className="flex items-center gap-3 tabular-nums">
                      <button
                        type="button"
                        onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                        aria-label="Decrease passengers"
                        className="w-8 h-8 rounded-full bg-white dark:bg-[#1B1C20] font-medium cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-4 text-center text-sm font-medium">{passengers}</span>
                      <button
                        type="button"
                        onClick={() => setPassengers((p) => Math.min(9, p + 1))}
                        aria-label="Increase passengers"
                        className="w-8 h-8 rounded-full bg-white dark:bg-[#1B1C20] font-medium cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="h-14 px-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm">
                      <Briefcase className="w-4 h-4 text-[#8FA3BD]" />
                      Suitcases
                    </span>
                    <div className="flex items-center gap-3 tabular-nums">
                      <button
                        type="button"
                        onClick={() => setLuggage((l) => Math.max(0, l - 1))}
                        aria-label="Decrease luggage"
                        className="w-8 h-8 rounded-full bg-white dark:bg-[#1B1C20] font-medium cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-4 text-center text-sm font-medium">{luggage}</span>
                      <button
                        type="button"
                        onClick={() => setLuggage((l) => Math.min(10, l + 1))}
                        aria-label="Increase luggage"
                        className="w-8 h-8 rounded-full bg-white dark:bg-[#1B1C20] font-medium cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: SELECT VEHICLE */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8FA3BD]">
                    STEP 02 · CHOOSE VEHICLE
                  </p>
                  <h2 className="font-display text-3xl font-light mt-1">
                    select your flagship cabin.
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {vehicles.map((v) => {
                    const isSelected = v.id === selectedVehicleId;
                    const price = calcVehicleBaseAed(v);
                    const fits = v.passengers >= passengers && v.luggage >= luggage;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVehicleId(v.id)}
                        className={`text-start rounded-[28px] p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                          isSelected
                            ? 'bg-[#F1F1F2] dark:bg-[#24262B] border-[#1A1A1A] dark:border-white ring-1 ring-[#1A1A1A] dark:ring-white'
                            : 'bg-white dark:bg-[#1B1C20] border-black/8 dark:border-white/10 hover:border-[#8FA3BD]'
                        }`}
                      >
                        <div className="aspect-[16/9] rounded-[20px] overflow-hidden bg-[#ECECEF] dark:bg-[#141518]">
                          <SafeImage src={v.image} alt={v.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] text-[#6E6E73] dark:text-[#9C9EA6]">
                            <span className="font-mono-tech uppercase">{v.category}</span>
                            <span className="tabular-nums">
                              {v.passengers} Pax · {v.luggage} Bags
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-medium text-[#1A1A1A] dark:text-white">
                            {v.name}
                          </h3>
                          {!fits && (
                            <p className="text-[11px] text-amber-600 dark:text-amber-400">
                              Recommended for up to {v.passengers} passengers / {v.luggage} bags
                            </p>
                          )}
                        </div>
                        <div className="pt-2 border-t border-black/6 dark:border-white/10 flex items-center justify-between tabular-nums">
                          <span className="font-mono-tech text-sm font-semibold">
                            {formatPrice(price)}
                          </span>
                          <span
                            className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-xs ${
                              isSelected
                                ? 'bg-[#1A1A1A] text-white dark:bg-white dark:text-[#111214]'
                                : 'bg-[#F1F1F2] dark:bg-[#24262B]'
                            }`}
                          >
                            {isSelected ? <Check className="w-3.5 h-3.5" /> : '+'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 3: EXTRAS & PASSENGER DETAILS */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="space-y-8"
              >
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8FA3BD]">
                    STEP 03 · CABIN EXTRAS & GUEST INFO
                  </p>
                  <h2 className="font-display text-3xl font-light mt-1">
                    personalize your cabin.
                  </h2>
                </div>

                {/* Extras list */}
                <div className="space-y-3">
                  {BOOKING_EXTRAS.map((extra) => {
                    const active = selectedExtras.includes(extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => toggleExtra(extra.id)}
                        className={`w-full text-start rounded-[24px] p-4 sm:p-5 border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                          active
                            ? 'bg-[#F1F1F2] dark:bg-[#24262B] border-[#1A1A1A] dark:border-white'
                            : 'border-black/8 dark:border-white/10 hover:border-[#8FA3BD]'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium text-[#1A1A1A] dark:text-white">
                            {lang === 'ar' ? extra.labelAr : extra.label}
                          </p>
                          <p className="text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                            {extra.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 tabular-nums">
                          <span className="font-mono-tech text-xs">
                            {extra.priceAed === 0 ? 'Complimentary' : `+${formatPrice(extra.priceAed)}`}
                          </span>
                          <span
                            className={`w-6 h-6 rounded-full inline-flex items-center justify-center ${
                              active
                                ? 'bg-[#7FBFAE] text-[#111214]'
                                : 'border border-black/20 dark:border-white/25'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Passenger Details */}
                <div className="pt-4 border-t border-black/8 dark:border-white/10 space-y-4">
                  <h3 className="font-mono-tech text-sm uppercase tracking-wider">
                    Lead Passenger Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={passengerName}
                        onChange={(e) => setPassengerName(e.target.value)}
                        placeholder="Sheikha Al-Maktoum / James Vance"
                        className="w-full h-12 px-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none border border-transparent focus:border-[#8FA3BD]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                        Mobile / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={passengerPhone}
                        onChange={(e) => setPassengerPhone(e.target.value)}
                        placeholder="+971 50 123 4567"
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
                      value={passengerEmail}
                      onChange={(e) => setPassengerEmail(e.target.value)}
                      placeholder="guest@domain.com"
                      className="w-full h-12 px-5 rounded-full bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none border border-transparent focus:border-[#8FA3BD]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                      Chauffeur Notes (Temperature, Name Board, Preferred Language)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Display 'Mr. Vance' on tablet, cabin at 20°C, quiet drive preferred."
                      className="w-full p-4 rounded-[24px] bg-[#F1F1F2] dark:bg-[#24262B] text-sm outline-none border border-transparent focus:border-[#8FA3BD] resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: PAYMENT & CONFIRMATION */}
            {step === 4 && (
              <motion.form
                key="step4"
                onSubmit={handleConfirmBooking}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8FA3BD]">
                    STEP 04 · PAYMENT & CONFIRMATION
                  </p>
                  <h2 className="font-display text-3xl font-light mt-1">
                    complete your reservation.
                  </h2>
                </div>

                {/* Payment Method Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'card' as const, label: 'Card', sub: 'Visa / Mastercard / Amex', icon: CreditCard },
                    { id: 'applepay' as const, label: 'Apple Pay', sub: 'Instant Touch / Face ID', icon: Smartphone },
                    { id: 'driver' as const, label: 'Pay Chauffeur', sub: 'Card or Cash in cabin', icon: Banknote },
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`p-4 rounded-[24px] text-start border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#F1F1F2] dark:bg-[#24262B] border-[#1A1A1A] dark:border-white'
                            : 'border-black/10 dark:border-white/10'
                        }`}
                      >
                        <Icon className="w-5 h-5 mb-2 text-[#8FA3BD]" />
                        <span className="block text-sm font-medium">{pm.label}</span>
                        <span className="block text-[11px] text-[#8A8A8F] mt-0.5">{pm.sub}</span>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 p-5 rounded-[28px] bg-[#F1F1F2] dark:bg-[#24262B]">
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full h-11 px-4 rounded-full bg-white dark:bg-[#1B1C20] text-sm font-mono-tech outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                          Expiry
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full h-11 px-4 rounded-full bg-white dark:bg-[#1B1C20] text-sm font-mono-tech outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#6E6E73] dark:text-[#9C9EA6] mb-1.5">
                          CVC
                        </label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full h-11 px-4 rounded-full bg-white dark:bg-[#1B1C20] text-sm font-mono-tech outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'applepay' && (
                  <div className="p-6 rounded-[28px] bg-[#1A1A1A] text-white text-center space-y-2">
                    <p className="font-display text-lg">Apple Pay Express</p>
                    <p className="text-xs text-white/70">
                      Authorized instantly upon clicking Confirm Booking below. Zero surcharges.
                    </p>
                  </div>
                )}

                {paymentMethod === 'driver' && (
                  <div className="p-5 rounded-[28px] bg-[#F1F1F2] dark:bg-[#24262B] text-sm text-[#6E6E73] dark:text-[#B4B6BE]">
                    Settle seamlessly upon arrival via contactless card terminal or AED/USD cash directly with your chauffeur.
                  </div>
                )}

                <div className="flex items-center gap-2.5 text-xs text-[#6E6E73] dark:text-[#9C9EA6]">
                  <ShieldCheck className="w-4 h-4 text-[#7FBFAE] shrink-0" />
                  <span>256-bit encrypted checkout · Free cancellation up to 6 hours before pickup.</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-black/8 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="h-12 px-5 rounded-full border border-black/15 dark:border-white/15 text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="h-12 px-8 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-[0.14em] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Confirm & Book · {formatPrice(totalAed)}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {errorMsg && (
            <p role="alert" className="mt-4 text-xs text-red-600 dark:text-red-400">
              {errorMsg}
            </p>
          )}

          {/* Navigation Controls for Steps 1–3 */}
          {step < 4 && (
            <div className="mt-8 pt-6 border-t border-black/8 dark:border-white/10 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                  className="h-11 px-5 rounded-full border border-black/15 dark:border-white/15 text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <span className="text-xs text-[#8A8A8F]">Instant AED confirmation</span>
              )}

              <button
                type="button"
                onClick={handleNextStep}
                className="h-12 px-7 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Sticky Live Price Summary Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 sm:p-7 space-y-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8A8A8F]">
            LIVE ESTIMATE SUMMARY
          </p>

          <div className="flex items-center gap-4">
            <div className="w-24 h-16 rounded-2xl overflow-hidden bg-[#ECECEF] dark:bg-[#141518] shrink-0">
              <SafeImage
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-display text-base font-medium leading-tight">
                {selectedVehicle.name}
              </p>
              <p className="text-xs text-[#8A8A8F] mt-0.5">{serviceType}</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs text-[#6E6E73] dark:text-[#9C9EA6] pt-3 border-t border-black/8 dark:border-white/10">
            <div className="flex justify-between gap-3">
              <span>Pickup</span>
              <span className="text-end text-[#1A1A1A] dark:text-[#F4F4F6] truncate max-w-[200px]">
                {pickup || '—'}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span>{serviceType === 'Hourly Hire' ? 'Duration' : 'Drop-off'}</span>
              <span className="text-end text-[#1A1A1A] dark:text-[#F4F4F6] truncate max-w-[200px]">
                {serviceType === 'Hourly Hire' ? `${hours} Hours` : dropoff || '—'}
              </span>
            </div>
            <div className="flex justify-between gap-3 tabular-nums">
              <span>Schedule</span>
              <span className="text-[#1A1A1A] dark:text-[#F4F4F6]">
                {date} · {time}
              </span>
            </div>
            <div className="flex justify-between gap-3 tabular-nums">
              <span>Party</span>
              <span className="text-[#1A1A1A] dark:text-[#F4F4F6]">
                {passengers} Guests · {luggage} Bags
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-black/8 dark:border-white/10 text-sm tabular-nums">
            <div className="flex justify-between text-[#6E6E73] dark:text-[#9C9EA6]">
              <span>Base chauffeur fare</span>
              <span>{formatPrice(baseAed)}</span>
            </div>
            <div className="flex justify-between text-[#6E6E73] dark:text-[#9C9EA6]">
              <span>Selected extras</span>
              <span>{extrasAed === 0 ? 'Complimentary' : formatPrice(extrasAed)}</span>
            </div>
            <div className="flex justify-between text-[#6E6E73] dark:text-[#9C9EA6] text-xs">
              <span>Salik tolls, fuel & 5% VAT</span>
              <span className="text-[#7FBFAE]">Included</span>
            </div>
            <div className="pt-3 mt-2 border-t border-black/10 dark:border-white/10 flex items-baseline justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-wider">Estimated Total</span>
              <span className="font-display text-2xl font-medium text-[#1A1A1A] dark:text-white">
                {formatPrice(totalAed)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
