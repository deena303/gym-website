import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Star, ArrowDownRight } from 'lucide-react';
import { IMAGES, STUDIO_INFO } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface HeroChapterProps {
  onOpenTrial: (presetGoal?: string, presetPlan?: string) => void;
}

export function HeroChapter({ onOpenTrial }: HeroChapterProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      id="awakening"
      ref={containerRef}
      className="relative min-h-[100svh] flex items-end bg-[#0E0E10] text-[#E8E3D8] overflow-hidden pt-20 pb-20 sm:pt-24 sm:pb-24"
    >
      {/* Kinetic Parallax Studio Visual */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <SafeImage
          src={IMAGES.hero}
          alt="Zeus Fitness Studio training sanctuary floor with power racks and calibrated barbells"
          className="w-full h-full object-cover object-center opacity-70"
          fallbackTitle="Zeus Fitness Studio Floor"
        />
      </motion.div>

      {/* Measured Gradient Scrim for Guaranteed Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/70 to-[#0E0E10]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#0E0E10]/90 via-[#0E0E10]/40 to-transparent"
      />

      <div className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Chapter Index & Verified Google Rating Line (Unboxed typographic metadata) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#E8E3D8]/90 mb-5"
          >
            <span className="font-mono text-[#FF2D2D] tracking-wider">Chapter 01</span>
            <span aria-hidden="true" className="text-[#E8E3D8]/35">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="inline-flex items-center gap-0.5 text-[#FF2D2D]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#FF2D2D] text-[#FF2D2D]" />
                ))}
              </span>
              <span className="font-mono tabular-nums font-semibold text-[#E8E3D8]">
                {STUDIO_INFO.rating} / 5.0
              </span>
            </span>
            <span aria-hidden="true" className="text-[#E8E3D8]/35">
              ·
            </span>
            <span className="text-[#E8E3D8]/80">{STUDIO_INFO.reviewCount} Verified Google Reviews</span>
            <span aria-hidden="true" className="text-[#E8E3D8]/35 hidden sm:inline">
              ·
            </span>
            <span className="text-[#E8E3D8]/70 hidden sm:inline">Pudupattinam, Kalpakkam</span>
          </motion.div>

          {/* Editorial Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.2rem] sm:text-6xl lg:text-[5.25rem] font-bold uppercase tracking-[-0.02em] leading-[0.95] text-[#E8E3D8] text-balance mb-5 sm:mb-6"
          >
            Forge Your Standard.{' '}
            <span className="text-[#FF2D2D] block sm:inline">Own Your Strength.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg lg:text-xl text-[#E8E3D8]/85 max-w-2xl leading-relaxed mb-9"
          >
            Kalpakkam’s premier training sanctuary—engineered with imported biomechanics,
            relentless coaching, and an atmosphere built for transformation.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#FF2D2D] text-[#0E0E10] font-bold text-sm uppercase tracking-[0.08em] hover:bg-[#ff4747] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E3D8]"
            >
              <span>Claim Your Free Session</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              href="#arsenal"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-7 py-4 border border-[#E8E3D8]/45 text-[#E8E3D8] font-semibold text-sm uppercase tracking-[0.08em] hover:border-[#E8E3D8] hover:bg-[#E8E3D8]/10 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D]"
            >
              Explore The Floor
            </a>
          </motion.div>

          {/* Clean Bottom Hairline Studio Bar */}
          <div className="mt-10 sm:mt-12 pt-5 sm:pt-6 border-t border-[#E8E3D8]/15 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-2xl text-xs">
            <div>
              <span className="block text-[#E8E3D8]/55 mb-1">Location</span>
              <span className="font-medium text-[#E8E3D8]">1st Floor, RV Mall · Pudupattinam</span>
            </div>
            <div>
              <span className="block text-[#E8E3D8]/55 mb-1">Training Hours</span>
              <span className="font-medium text-[#E8E3D8]">{STUDIO_INFO.hours}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="block text-[#E8E3D8]/55 mb-1">Direct Desk</span>
              <a
                href={STUDIO_INFO.phoneHref}
                className="font-mono tabular-nums font-medium text-[#E8E3D8] hover:text-[#FF2D2D] transition-colors"
              >
                {STUDIO_INFO.phoneIntl}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
