
"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/use-translation';

const LadyJusticeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-full w-full", className)}
  >
    {/* Scales */}
    <path d="M12 2L6 8" />
    <path d="M12 2L18 8" />
    <path d="M3 8h18" />
    <path d="M6 8a6 6 0 0012 0" />
    <path d="M6 8a6 6 0 0112 0" />
    {/* Body & Sword */}
    <path d="M12 12v9" />
    <path d="M10 21h4" />
    <path d="M12 4v8" />
    {/* Head (simplified blindfold) */}
    <path d="M9 5h6" />
    <circle cx="12" cy="5" r="2" />
  </svg>
);

const LadyJusticeSymbolism = () => {
    const t = useTranslation();
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute bottom-10 left-10 right-10 max-w-md rounded-lg border bg-background/80 p-4 text-sm text-foreground shadow-2xl backdrop-blur-sm md:right-auto"
            role="tooltip"
            aria-live="polite"
        >
            <h3 className="mb-2 font-headline text-lg font-semibold text-primary">{t.ladyJustice.title}</h3>
            <p className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: t.ladyJustice.description }} />
        </motion.div>
    );
};

export default function LadyJusticeIllustration() {
  const [isHovered, setIsHovered] = useState(false);
  const [showAfterDelay, setShowAfterDelay] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAfterDelay(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="absolute inset-0 z-0 flex h-full w-full items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-hidden="true"
    >
      <LadyJusticeIcon className="h-2/3 w-2/3 text-muted-foreground/10" />
      <AnimatePresence>
        {(isHovered || showAfterDelay) && <LadyJusticeSymbolism />}
      </AnimatePresence>
    </div>
  );
}
