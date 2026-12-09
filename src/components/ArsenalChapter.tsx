import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { TRAINING_ZONES, TRAINING_PROGRAMS, type TrainingProgram } from '../data/studioData';
import { fetchTrainingPrograms } from '../lib/supabase';
import { SafeImage } from './SafeImage';

interface ArsenalChapterProps {
  onOpenTrial: (presetGoal?: string, presetPlan?: string) => void;
}

export function ArsenalChapter({ onOpenTrial }: ArsenalChapterProps) {
  const [activeZoneId, setActiveZoneId] = useState<string>(TRAINING_ZONES[0].id);
  const [programs, setPrograms] = useState<TrainingProgram[]>(TRAINING_PROGRAMS);
  const [selectedGoalId, setSelectedGoalId] = useState<string>(TRAINING_PROGRAMS[0].id);

  useEffect(() => {
    let active = true;
    fetchTrainingPrograms().then((rows) => {
      if (active) setPrograms(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  const selectedProgram =
    programs.find((p) => p.id === selectedGoalId) || programs[0];

  return (
    <section
      id="arsenal"
      className="bg-[#0E0E10] text-[#E8E3D8] py-16 md:py-28 border-t border-[#E8E3D8]/12"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#E8E3D8]/70 mb-4">
              <span className="text-[#FF2D2D] font-semibold">Chapter 03</span>
              <span aria-hidden="true">/</span>
              <span>The Arsenal</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] leading-[1.02] text-[#E8E3D8] text-balance max-w-2xl">
              Three Precision Zones. Zero Compromised Reps.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#E8E3D8]/70 max-w-md leading-relaxed">
            Every machine, rack, and conditioning lane on the floor is maintained daily for smooth
            biomechanical resistance.
          </p>
        </div>

        {/* Asymmetric Bento Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-20 md:mb-24">
          {TRAINING_ZONES.map((zone) => {
            const isExpanded = activeZoneId === zone.id;
            return (
              <motion.article
                key={zone.id}
                onMouseEnter={() => setActiveZoneId(zone.id)}
                onClick={() => setActiveZoneId(zone.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`${zone.spanClass} group relative overflow-hidden bg-[#1A1A1E] border transition-colors duration-200 cursor-pointer ${
                  isExpanded ? 'border-[#FF2D2D]/60' : 'border-[#E8E3D8]/12 hover:border-[#E8E3D8]/30'
                }`}
              >
                <div className={`md:relative w-full ${zone.aspectClass} flex flex-col md:block overflow-hidden`}>
                  <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-full overflow-hidden">
                    <SafeImage
                      src={zone.image}
                      alt={zone.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={zone.title}
                    />
                    {/* Contrast Scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/85 via-[#0E0E10]/35 to-[#0E0E10]/20 md:from-[#0E0E10] md:via-[#0E0E10]/55 md:to-[#0E0E10]/20"
                    />

                    {/* Top Zone Index */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] sm:text-xs text-[#E8E3D8]/90 bg-[#0E0E10]/85 px-2.5 py-1 border border-[#E8E3D8]/15 tabular-nums">
                        Zone {zone.index}
                      </span>
                      <span className="text-[11px] sm:text-xs font-medium text-[#E8E3D8]/85 bg-[#0E0E10]/85 px-2.5 py-1 border border-[#E8E3D8]/15">
                        {zone.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Content & Hover-Reveal Specs (below image on mobile, overlay on md+) */}
                  <div className="p-5 sm:p-6 md:p-7 md:absolute md:bottom-0 md:inset-x-0">
                    <h3 className="font-display text-xl sm:text-3xl font-bold uppercase tracking-tight text-[#E8E3D8] mb-2">
                      {zone.title}
                    </h3>
                    <p className="text-sm text-[#E8E3D8]/80 max-w-2xl leading-relaxed mb-4">
                      {zone.description}
                    </p>

                    <div
                      className={`grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#E8E3D8]/15 transition-opacity duration-200 ${
                        isExpanded ? 'opacity-100' : 'opacity-90 md:opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      {zone.specs.map((spec) => (
                        <div key={spec} className="flex items-start gap-2 text-xs text-[#E8E3D8]/90">
                          <span className="text-[#FF2D2D] mt-0.5 shrink-0" aria-hidden="true">
                            —
                          </span>
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Coaching & Training Goals Filter */}
        <div
          id="coaching"
          className="pt-14 border-t border-[#E8E3D8]/12 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="font-mono text-xs text-[#FF2D2D] block mb-2">
                Coaching Pathways
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#E8E3D8] text-balance">
                Select Your Training Objective
              </h3>
            </div>
            <p className="text-sm text-[#E8E3D8]/70 max-w-md">
              Choose a goal below to inspect how our floor coaches structure your weekly split and
              zone priority.
            </p>
          </div>

          {/* Interactive Goal Selector Buttons */}
          <div
            role="tablist"
            aria-label="Training Goals"
            className="flex flex-wrap gap-2 mb-8"
          >
            {programs.map((program) => {
              const isSelected = program.id === selectedGoalId;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGoalId(program.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D] ${
                    isSelected
                      ? 'bg-[#FF2D2D] text-[#0E0E10] border-[#FF2D2D]'
                      : 'bg-[#1A1A1E] text-[#E8E3D8]/85 border-[#E8E3D8]/15 hover:border-[#E8E3D8]/45 hover:text-[#E8E3D8]'
                  }`}
                >
                  {program.title}
                </button>
              );
            })}
          </div>

          {/* Active Goal Program Breakdown Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProgram.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#1A1A1E] border border-[#E8E3D8]/12 p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#E8E3D8]/70">
                  <span className="text-[#FF2D2D]">{selectedProgram.cadence}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProgram.primaryZone}</span>
                </div>

                <h4 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#E8E3D8]">
                  {selectedProgram.title}
                </h4>

                <p className="text-sm sm:text-base text-[#E8E3D8]/80 leading-relaxed max-w-2xl">
                  {selectedProgram.summary}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenTrial(selectedProgram.title)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 bg-[#E8E3D8] text-[#0E0E10] font-bold text-xs uppercase tracking-[0.08em] hover:bg-[#FF2D2D] transition-colors duration-150 sm:whitespace-nowrap text-center cursor-pointer"
                  >
                    <span>Book Free {selectedProgram.title} Trial</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 pt-4 lg:pt-0 lg:pl-8 lg:border-l border-[#E8E3D8]/12 space-y-5">
                <div>
                  <span className="block font-mono text-xs text-[#E8E3D8]/55 mb-3">
                    Program Structure
                  </span>
                  <ul className="space-y-3">
                    {selectedProgram.focusPoints.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-[#E8E3D8]/90">
                        <Check className="w-4 h-4 text-[#FF2D2D] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E8E3D8]/12">
                  <span className="block font-mono text-xs text-[#E8E3D8]/55 mb-1">
                    Expected Milestone
                  </span>
                  <p className="text-sm font-medium text-[#E8E3D8]">
                    {selectedProgram.outcomeMetric}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
