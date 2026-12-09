import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowUpRight } from 'lucide-react';
import { MEMBERSHIP_TIERS, type MembershipTier } from '../data/studioData';
import { fetchMembershipTiers } from '../lib/supabase';

interface MembershipChapterProps {
  onSelectPlan: (planName: string) => void;
}

export function MembershipChapter({ onSelectPlan }: MembershipChapterProps) {
  const [tiers, setTiers] = useState<MembershipTier[]>(MEMBERSHIP_TIERS);

  useEffect(() => {
    let active = true;
    fetchMembershipTiers().then((rows) => {
      if (active) setTiers(rows);
    });
    return () => {
      active = false;
    };
  }, []);
  return (
    <section
      id="membership"
      className="bg-[#E8E3D8] text-[#0E0E10] py-20 md:py-28 border-t border-[#0E0E10]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#0E0E10]/70 mb-4">
              <span className="text-[#FF2D2D] font-semibold">Chapter 05</span>
              <span aria-hidden="true">/</span>
              <span>Membership & Transformation Passes</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] leading-[1.02] text-[#0E0E10] text-balance max-w-2xl">
              Transparent Passes. Committed Results.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#0E0E10]/75 max-w-md leading-relaxed">
            Every membership begins with a complimentary trial session and floor assessment at RV
            Mall, Pudupattinam—so you experience the equipment before committing.
          </p>
        </div>

        {/* 3-Tier Membership Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier, index) => {
            const isPopular = Boolean(tier.popular);
            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between p-7 sm:p-8 transition-colors duration-150 ${
                  isPopular
                    ? 'bg-[#0E0E10] text-[#E8E3D8] border-2 border-[#FF2D2D]'
                    : 'bg-[#E8E3D8] text-[#0E0E10] border border-[#0E0E10]/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isPopular ? 'text-[#E8E3D8]/70' : 'text-[#0E0E10]/65'
                      }`}
                    >
                      {tier.duration}
                    </span>
                    {isPopular && (
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF2D2D]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight mb-3">
                    {tier.name}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mb-7 pb-7 border-b ${
                      isPopular
                        ? 'text-[#E8E3D8]/80 border-[#E8E3D8]/15'
                        : 'text-[#0E0E10]/75 border-[#0E0E10]/15'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <ul className="space-y-3.5 mb-8">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? 'text-[#FF2D2D]' : 'text-[#0E0E10]'
                          }`}
                        />
                        <span className={isPopular ? 'text-[#E8E3D8]/90' : 'text-[#0E0E10]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D] ${
                    isPopular
                      ? 'bg-[#FF2D2D] text-[#0E0E10] hover:bg-[#ff4747]'
                      : 'bg-[#0E0E10] text-[#E8E3D8] hover:bg-[#FF2D2D] hover:text-[#0E0E10]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
