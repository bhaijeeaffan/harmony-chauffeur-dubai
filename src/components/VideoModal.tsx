import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SafeImage } from './SafeImage';

const CHAPTERS = [
  {
    id: 'arrival',
    label: '01. DXB Private Arrival',
    caption: 'Live aviation telemetry synchronizes your chauffeur to the terminal door.',
    image: '/src/assets/images/dubai_chauffeur_skyline_1796162313072.webp',
  },
  {
    id: 'cabin',
    label: '02. Whisper-Quiet Cabin',
    caption: 'Acoustic privacy glass, quilted Nappa leather, and chilled Voss refreshments.',
    image: '/src/assets/images/cabin_interior_detail_1796162311454.webp',
  },
  {
    id: 'fleet',
    label: '03. Flagship Studio Fleet',
    caption: 'Mercedes-Maybach S680, Rolls-Royce Ghost, and electric flagship sedans.',
    image: '/src/assets/images/hero_maybach_slate_1796162308229.webp',
  },
];

export const VideoModal: React.FC = () => {
  const { videoModalOpen, setVideoModalOpen, navigate } = useApp();
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!videoModalOpen || !playing) return;
    const timer = setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % CHAPTERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [videoModalOpen, playing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModalOpen(false);
    };
    if (videoModalOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoModalOpen, setVideoModalOpen]);

  const current = CHAPTERS[chapterIdx];

  return (
    <AnimatePresence>
      {videoModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Harmony Chauffeur Dubai Brand Film"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-[32px] overflow-hidden bg-[#141518] text-white border border-white/10 shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60">
                  HARMONY CHAUFFEUR DUBAI — FILM PREVIEW
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close film modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-video overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: playing ? 1.0 : 1.02 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={current.image}
                    alt={current.label}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-xl">
                  <p className="font-mono-tech text-xs text-[#7FBFAE] mb-1.5">
                    {current.label}
                  </p>
                  <p className="text-lg md:text-xl font-display font-light text-white leading-snug">
                    {current.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? 'Pause film' : 'Play film'}
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md inline-flex items-center justify-center cursor-pointer"
                  >
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute ambient audio' : 'Mute ambient audio'}
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md inline-flex items-center justify-center cursor-pointer"
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVideoModalOpen(false);
                      navigate({ page: 'booking' });
                    }}
                    className="h-10 px-5 rounded-full bg-white text-[#1A1A1A] font-mono-tech text-xs uppercase tracking-wider font-medium hover:bg-[#F1F1F2] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Reserve Ride
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 p-4 bg-[#18191D]">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChapterIdx(idx)}
                  className={`text-left px-4 py-2.5 rounded-2xl transition-colors cursor-pointer ${
                    idx === chapterIdx
                      ? 'bg-white/12 text-white'
                      : 'text-white/55 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="font-mono-tech text-[11px] block truncate">{ch.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
