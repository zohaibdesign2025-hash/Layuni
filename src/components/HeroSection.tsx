import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS, HERO_SLIDES } from '../data/layuniData';

interface HeroSectionProps {
  onExploreClick: () => void;
}

const IMAGE_DURATION_MS = 3800;
const VIDEO_CLIP_END_SECONDS = 4.9;
const VIDEO_SLIDE_INDEX = HERO_SLIDES.length; // Plays automatically right after the 3 images
const TOTAL_SLIDES = HERO_SLIDES.length + 1;

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [minuteCount, setMinuteCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isVideoActive = activeIndex === VIDEO_SLIDE_INDEX;

  // Smoothly count from 0 to 30 on hero load
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setMinuteCount(30);
      return;
    }

    const durationMs = 1500;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setMinuteCount(Math.round(eased * 30));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Automatically cycle through the 3 Layuni images first
  useEffect(() => {
    if (isVideoActive) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % TOTAL_SLIDES);
    }, IMAGE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isVideoActive]);

  // Automatically play strictly the first ~5 seconds (0s - 4.9s) of the video, then loop back to image 1
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isVideoActive) {
      video.pause();
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      const fallbackTimer = window.setTimeout(() => setActiveIndex(0), 4000);
      return () => window.clearTimeout(fallbackTimer);
    }

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback safety timer if browser blocks playback
      });
    }

    const safetyTimeout = window.setTimeout(() => {
      setActiveIndex(0);
    }, 5500);

    let rafId = 0;
    const watchEnd = () => {
      if (video && video.currentTime >= VIDEO_CLIP_END_SECONDS) {
        video.pause();
        setActiveIndex(0);
        return;
      }
      rafId = window.requestAnimationFrame(watchEnd);
    };

    rafId = window.requestAnimationFrame(watchEnd);

    return () => {
      window.clearTimeout(safetyTimeout);
      window.cancelAnimationFrame(rafId);
    };
  }, [isVideoActive]);

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !isVideoActive) return;
    if (video.currentTime >= VIDEO_CLIP_END_SECONDS) {
      video.pause();
      setActiveIndex(0);
    }
  };

  return (
    <section
      id="top"
      className="relative w-full min-h-[82svh] md:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#2C2420]"
    >
      {/* Layer 1: 3 Layuni Hero Images (shown first automatically) */}
      <AnimatePresence mode="sync">
        {!isVideoActive && (
          <motion.div
            key={HERO_SLIDES[activeIndex].id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: 'easeInOut' },
              scale: { duration: 5.5, ease: 'easeOut' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={HERO_SLIDES[activeIndex].image}
              alt={HERO_SLIDES[activeIndex].alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 2: Preloaded 5-Second Hero Video (plays automatically after images) */}
      <video
        ref={videoRef}
        src={ASSETS.heroVideo}
        poster={ASSETS.heroBanner}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleVideoTimeUpdate}
        aria-label="Layuni lip care macro video showcase"
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 pointer-events-none ${
          isVideoActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Measured contrast scrim for crisp readability matching TrueKind hero */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/48 via-black/32 to-black/58 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top spacer for fixed header */}
      <div className="h-16 md:h-20 relative z-10" />

      {/* Centered Editorial Headline matching TrueKind "True to Oneself / kind to Nature" */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center text-white my-auto py-8 md:py-12">
        <p className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.26em] uppercase text-white/85 mb-3 sm:mb-4">
          Proudly Made in Bahrain · For Every Generation of Smile
        </p>
        <h1 className="text-[clamp(2.25rem,5.4vw,4.5rem)] leading-[1.06] tracking-[-0.02em] font-semibold text-white">
          <span className="font-editorial-italic font-normal">Softer</span> Lips in
          <br />
          Just{' '}
          <span className="font-editorial-italic font-normal">
            <span className="inline-block min-w-[1.25ch] tabular-nums text-center">
              {minuteCount}
            </span>{' '}
            Minutes
          </span>
        </h1>
        <p className="mt-4 sm:mt-5 max-w-md mx-auto text-[13.5px] sm:text-[14px] md:text-[15px] leading-relaxed text-white/90 font-normal">
          Softer, more nourished lips for the whole family — created by a dentist and mother for the Middle East climate.
        </p>
      </div>

      {/* Bottom TrueKind-style wide pill bar CTA */}
      <div className="relative z-10 pb-7 sm:pb-8 md:pb-12 px-5 sm:px-6">
        <div className="max-w-[540px] mx-auto">
          <button
            type="button"
            onClick={onExploreClick}
            className="group w-full bg-white text-[#1A1A1A] rounded-full pl-5 sm:pl-8 pr-2 sm:pr-2.5 py-2 sm:py-2.5 flex items-center justify-between shadow-lg hover:bg-[#FAF0F2] transition-colors cursor-pointer"
          >
            <span className="text-[11px] md:text-[12px] font-semibold tracking-[0.16em] sm:tracking-[0.18em] uppercase underline underline-offset-4 decoration-[#E9AFBA] group-hover:decoration-[#1A1A1A] mx-auto pl-2 sm:pl-6">
              Explore All Products
            </span>
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1A1A1A] group-hover:bg-[#E9AFBA] text-white group-hover:text-[#1A1A1A] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
