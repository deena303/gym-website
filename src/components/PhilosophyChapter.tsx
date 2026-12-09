import { motion } from 'motion/react';
import { IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';

const PILLARS = [
  {
    num: '01.',
    title: 'Zero Compromise Equipment',
    body: '100% imported strength and conditioning machines calibrated for smooth cable travel, strict joint alignment, and heavy progressive loading.',
  },
  {
    num: '02.',
    title: 'Focused Ambiance',
    body: 'Spacious training lanes, dedicated turf and free-weight zones, and a disciplined training culture free from overcrowding or chaos.',
  },
  {
    num: '03.',
    title: 'Guided Progression',
    body: 'Kind, approachable trainers who track your lifting mechanics, consistency, and weekly milestones from day one to long-term mastery.',
  },
] as const;

export function PhilosophyChapter() {
  return (
    <section
      id="philosophy"
      className="bg-[#E8E3D8] text-[#0E0E10] py-16 md:py-28 border-t border-[#0E0E10]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-16 md:mb-20">
          {/* Left: Narrative Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#0E0E10]/70 mb-4">
                <span className="text-[#FF2D2D] font-semibold">Chapter 02</span>
                <span aria-hidden="true">/</span>
                <span>The Environment</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] leading-[1.02] text-[#0E0E10] text-balance mb-6">
                Built in Pudupattinam for Lifters Who Refuse Average.
              </h2>

              <div className="space-y-4 text-base sm:text-[17px] text-[#0E0E10]/80 leading-relaxed max-w-xl">
                <p>
                  Zeus Fitness Studio was created to replace the cramped, worn-out gyms that held
                  local lifters back. On the first floor of RV Mall on Bazzar Street, we built a
                  clean, purposeful training floor where heavy steel meets refined biomechanics.
                </p>
                <p>
                  Whether you are stepping onto a gym floor for the first time or chasing new
                  strength benchmarks, our space pairs high-energy focus with kind, knowledgeable
                  staff who actually care about how you move.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0E0E10]/15 grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3 text-sm">
              <div>
                <span className="block font-display text-xl sm:text-2xl font-bold text-[#0E0E10] tabular-nums">
                  100%
                </span>
                <span className="text-[11px] sm:text-xs text-[#0E0E10]/65 leading-snug block">
                  Imported Strength Line
                </span>
              </div>
              <div>
                <span className="block font-display text-xl sm:text-2xl font-bold text-[#0E0E10] tabular-nums">
                  4.9 / 5.0
                </span>
                <span className="text-[11px] sm:text-xs text-[#0E0E10]/65 leading-snug block">
                  Google Member Rating
                </span>
              </div>
              <div>
                <span className="block font-display text-xl sm:text-2xl font-bold text-[#0E0E10] tabular-nums">
                  10:00 PM
                </span>
                <span className="text-[11px] sm:text-xs text-[#0E0E10]/65 leading-snug block">
                  Open Daily Closing
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Studio Floor Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[260px] sm:min-h-[420px] overflow-hidden bg-[#0E0E10]">
              <SafeImage
                src={IMAGES.philosophy}
                alt="Spacious concrete and steel strength studio floor at Zeus Fitness Studio"
                className="w-full h-full lg:h-full object-cover object-center"
                fallbackTitle="Zeus Philosophy & Floor"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0E0E10]/85 via-[#0E0E10]/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono text-[#E8E3D8]/90">
                  RV Mall, Bazzar Street · Pudupattinam, Kalpakkam
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Minimal Grid (Hairline Dividers, Zero Nested Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="pt-6 border-t border-[#0E0E10]/20"
            >
              <span className="font-mono text-xs font-medium text-[#FF2D2D] block mb-2.5">
                {pillar.num}
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0E0E10] mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#0E0E10]/75 leading-relaxed">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
