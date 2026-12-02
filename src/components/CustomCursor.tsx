import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CustomCursor: React.FC = () => {
  const { cursorMode, lang } = useApp();
  const [isPointerFine, setIsPointerFine] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.5 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setIsPointerFine(media.matches);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 42);
      mouseY.set(e.clientY - 42);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  if (!isPointerFine) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      animate={{
        opacity: cursorMode === 'view' ? 1 : 0,
        scale: cursorMode === 'view' ? 1 : 0.6,
      }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 z-50 pointer-events-none w-[84px] h-[84px] rounded-full bg-[#1A1A1A] dark:bg-[#F4F4F6] text-white dark:text-[#111214] flex items-center justify-center gap-1 shadow-xl"
    >
      <span className="font-mono-tech text-[11px] uppercase tracking-wider font-medium">
        {lang === 'ar' ? 'عرض' : 'View'}
      </span>
      <ArrowUpRight className="w-3.5 h-3.5" />
    </motion.div>
  );
};
