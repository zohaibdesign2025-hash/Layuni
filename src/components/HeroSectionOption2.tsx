import { useEffect, useId, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS, HERO_SLIDES } from '../data/layuniData';

interface HeroSectionOption2Props {
  onExploreClick: () => void;
}

const IMAGE_DURATION_MS = 3800;
const VIDEO_CLIP_END_SECONDS = 4.9;
const VIDEO_SLIDE_INDEX = HERO_SLIDES.length;
const TOTAL_SLIDES = HERO_SLIDES.length + 1;

// Tightly normalized (0..1 in 924:514 box) 3 parallel diagonal capsule paths with zero wasted outer margin
const TRIPLE_CAPSULE_CLIP_PATH =
  'M 0.20693 0.91673 L 0.50996 0.37198 A 0.12121 0.21790 0 0 0 0.33853 0.06381 L 0.03550 0.60856 A 0.12121 0.21790 0 0 0 0.20693 0.91673 Z ' +
  'M 0.43420 0.93619 L 0.73723 0.39144 A 0.12121 0.21790 0 0 0 0.56580 0.08327 L 0.26277 0.62802 A 0.12121 0.21790 0 0 0 0.43420 0.93619 Z ' +
  'M 0.66147 0.91673 L 0.96450 0.37198 A 0.12121 0.21790 0 0 0 0.79307 0.06381 L 0.49004 0.60856 A 0.12121 0.21790 0 0 0 0.66147 0.91673 Z';

export function HeroSectionOption2({ onExploreClick }: HeroSectionOption2Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [minuteCount, setMinuteCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const clipId = useId();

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

  // Play strictly first ~5 seconds (0s - 4.9s) of hero video after the 3 images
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
      className="relative w-full bg-white pt-[74px] sm:pt-[78px] pb-6 sm:pb-7 md:pb-8 overflow-hidden border-b border-black/8"
    >
      {/* Background delicate editorial wave stroke matching Option 02 reference */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 top-[18%] w-full h-[300px] md:h-[380px] pointer-events-none"
      >
        <path
          d="M-40 165 C 210 130, 390 295, 710 345 C 1020 395, 1230 250, 1480 285"
          stroke="#E9AFBA"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />
      </svg>

      {/* Hidden SVG clipPath definition for the 3-capsule sculpted media cutout */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={TRIPLE_CAPSULE_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 md:px-10 md:py-2">
        {/* Top-Left: "Softer Lips" overlapping into the top-left diagonal whitespace on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="md:absolute md:top-1 md:left-10 z-20 mb-3 md:mb-0"
        >
          <h1 className="text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[0.95] tracking-[-0.03em] text-[#2A2928]">
            <span className="font-editorial-italic font-normal text-[#1A1A1A] mr-2 sm:mr-3">
              Softer
            </span>
            <span className="font-medium">Lips</span>
          </h1>
        </motion.div>

        {/* Large Center Sculpted Triple-Capsule Media Container + Right Scroll Trigger */}
        <div className="relative w-full max-w-[540px] sm:max-w-[680px] md:max-w-[780px] lg:max-w-[880px] xl:max-w-[940px] mx-auto">
          <div
            className="relative w-full aspect-[924/514] bg-[#FAF0F2] overflow-hidden"
            style={{ clipPath: `url(#${clipId})` }}
          >
            {/* Automatic 3 Layuni Hero Images */}
            <AnimatePresence mode="sync">
              {!isVideoActive && (
                <motion.div
                  key={HERO_SLIDES[activeIndex].id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1.0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.9, ease: 'easeInOut' },
                    scale: { duration: 5.0, ease: 'easeOut' },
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

            {/* Automatic 5-Second Hero Video */}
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
          </div>

          {/* Right Circular Scroll Down Button tucked on the 3rd capsule edge */}
          <button
            type="button"
            onClick={onExploreClick}
            aria-label="Scroll to Layuni collection"
            className="absolute right-1 sm:right-2 md:right-3 top-[32%] sm:top-[30%] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#2A2928] text-white hover:bg-[#E9AFBA] hover:text-[#1A1A1A] flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer z-20"
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom-Left Editorial Copy & Bottom-Right "30 Minutes" tucked into corners on desktop */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-end justify-between gap-4 mt-4 md:mt-0">
          <div className="max-w-[260px] md:absolute md:bottom-1 md:left-10 z-20">
            <p className="text-[12px] sm:text-[12.5px] leading-relaxed text-[#52514F]">
              Created by a dentist and mother in Bahrain. Everyday lip care crafted for the Middle East climate and every generation of smile.
            </p>
            <button
              type="button"
              onClick={onExploreClick}
              className="mt-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9F4D60] hover:text-[#1A1A1A] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Explore All Products
            </button>
          </div>

          <div className="text-left sm:text-right md:absolute md:bottom-0 md:right-10 z-20">
            <p className="text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[0.95] tracking-[-0.03em] text-[#2A2928]">
              <span className="font-editorial-italic font-normal text-[#1A1A1A] inline-block min-w-[1.2ch] tabular-nums mr-2 sm:mr-3">
                {minuteCount}
              </span>
              <span className="font-medium">Minutes</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
