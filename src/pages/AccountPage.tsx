import React, { useState } from 'react';
import { Calendar, MapPin, RotateCcw, LogOut, Trash2, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';

export const AccountPage: React.FC = () => {
  const {
    user,
    logout,
    setAuthModalOpen,
    bookings,
    cancelBooking,
    navigate,
    formatPrice,
  } = useApp();
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');

  const visibleBookings = bookings.filter((b) => b.status === tab);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-8">
      {/* Header Tile */}
      <section className="rounded-[36px] md:rounded-[48px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8FA3BD]">
            {user ? user.tier : 'HARMONY PRIVATE ACCESS'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extralight tracking-[-0.03em]">
            {user ? `welcome, ${user.name.split(' ')[0].toLowerCase()}.` : 'my bookings.'}
          </h1>
          <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6]">
            {user
              ? `${user.email} · ${user.phone}`
              : 'Sign in to sync your Dubai chauffeur itineraries across devices or manage recent trips.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="h-11 px-5 rounded-full border border-black/15 dark:border-white/15 text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="h-11 px-6 rounded-full border border-black/15 dark:border-white/15 text-xs font-mono-tech uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <User className="w-4 h-4" />
              Sign In / Create Account
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate({ page: 'booking' })}
            className="h-11 px-6 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-wider cursor-pointer"
          >
            New Reservation
          </button>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTab('upcoming')}
          className={`h-10 px-5 rounded-full text-xs font-mono-tech uppercase tracking-wider cursor-pointer transition-colors ${
            tab === 'upcoming'
              ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214]'
              : 'bg-white dark:bg-[#1B1C20] text-[#6E6E73] dark:text-[#9C9EA6]'
          }`}
        >
          Upcoming ({bookings.filter((b) => b.status === 'upcoming').length})
        </button>
        <button
          type="button"
          onClick={() => setTab('completed')}
          className={`h-10 px-5 rounded-full text-xs font-mono-tech uppercase tracking-wider cursor-pointer transition-colors ${
            tab === 'completed'
              ? 'bg-[#1A1A1A] text-white dark:bg-[#F4F4F6] dark:text-[#111214]'
              : 'bg-white dark:bg-[#1B1C20] text-[#6E6E73] dark:text-[#9C9EA6]'
          }`}
        >
          Past Trips ({bookings.filter((b) => b.status === 'completed').length})
        </button>
      </div>

      {/* Bookings List */}
      {visibleBookings.length === 0 ? (
        <div className="rounded-[36px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-12 text-center space-y-4">
          <p className="font-display text-2xl font-light">No {tab} trips yet.</p>
          <p className="text-sm text-[#6E6E73] dark:text-[#9C9EA6]">
            Reserve your next DXB airport transfer or hourly Dubai chauffeur in under a minute.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'booking' })}
            className="h-11 px-7 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-xs uppercase tracking-wider cursor-pointer"
          >
            Book a Chauffeur
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleBookings.map((b) => (
            <div
              key={b.reference}
              className="rounded-[34px] bg-white dark:bg-[#1B1C20] border border-black/8 dark:border-white/8 p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-3 aspect-[16/10] rounded-[22px] overflow-hidden bg-[#ECECEF] dark:bg-[#141518]">
                <SafeImage
                  src={b.vehicleImage}
                  alt={b.vehicleName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8A8F]">
                  <span className="font-mono-tech text-[#1A1A1A] dark:text-white font-medium">
                    {b.reference}
                  </span>
                  <span>·</span>
                  <span>{b.serviceType}</span>
                  {b.flightNumber && (
                    <>
                      <span>·</span>
                      <span className="font-mono-tech">Flight {b.flightNumber}</span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-2xl font-normal">{b.vehicleName}</h2>

                <div className="space-y-1 text-xs sm:text-sm text-[#6E6E73] dark:text-[#9C9EA6]">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#8FA3BD] shrink-0" />
                    <span className="truncate">
                      {b.pickup} → {b.dropoff}
                    </span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-[#7FBFAE] shrink-0" />
                    <span>
                      {b.date} at {b.time} GST · {b.passengers} Guests
                    </span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
                <span className="font-mono-tech text-lg font-medium tabular-nums">
                  {formatPrice(b.totalAed)}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ page: 'booking', preselectVehicleId: b.vehicleId })
                    }
                    className="h-10 px-4 rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] font-mono-tech text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Rebook
                  </button>
                  {b.status === 'upcoming' && (
                    <button
                      type="button"
                      onClick={() => cancelBooking(b.reference)}
                      aria-label={`Cancel booking ${b.reference}`}
                      className="w-10 h-10 rounded-full border border-black/15 dark:border-white/15 hover:border-red-500 hover:text-red-500 inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
