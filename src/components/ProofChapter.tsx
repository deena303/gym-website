import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Star, ExternalLink } from 'lucide-react';
import {
  MEMBER_REVIEWS,
  REVIEW_HIGHLIGHTS,
  STUDIO_INFO,
  type MemberReview,
  type ReviewHighlight,
} from '../data/studioData';
import { fetchMemberReviews } from '../lib/supabase';

export function ProofChapter() {
  const [activeFilter, setActiveFilter] = useState<ReviewHighlight>('All');
  const [reviews, setReviews] = useState<MemberReview[]>(MEMBER_REVIEWS);

  useEffect(() => {
    let active = true;
    fetchMemberReviews().then((rows) => {
      if (active) setReviews(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredReviews =
    activeFilter === 'All'
      ? reviews
      : reviews.filter((review) => review.categories.includes(activeFilter));

  return (
    <section
      id="proof"
      className="bg-[#0E0E10] text-[#E8E3D8] py-16 md:py-28 border-t border-[#E8E3D8]/12"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Quantitative Rating Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#E8E3D8]/70 mb-4">
              <span className="text-[#FF2D2D] font-semibold">Chapter 04</span>
              <span aria-hidden="true">/</span>
              <span>The Proof</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] leading-[1.02] text-[#E8E3D8] text-balance max-w-2xl">
              4.9 Stars. 50 Stories of Discipline.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-bold text-[#E8E3D8] tabular-nums">
                {STUDIO_INFO.rating}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#FF2D2D] mb-1" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#FF2D2D] text-[#FF2D2D]" />
                  ))}
                </div>
                <span className="text-xs text-[#E8E3D8]/70">
                  {STUDIO_INFO.reviewCount} Google Reviews
                </span>
              </div>
            </div>

            <a
              href={STUDIO_INFO.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#E8E3D8]/25 text-[#E8E3D8] text-xs font-semibold uppercase tracking-[0.08em] hover:border-[#FF2D2D] hover:text-[#FF2D2D] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Read & Leave a Google Review</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Highlight Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter member reviews by studio highlight"
          className="flex flex-wrap items-center gap-2 pb-6 mb-6 sm:pb-8 sm:mb-8 border-b border-[#E8E3D8]/12"
        >
          {REVIEW_HIGHLIGHTS.map((highlight) => {
            const isActive = activeFilter === highlight;
            return (
              <button
                key={highlight}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(highlight)}
                className={`px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D] ${
                  isActive
                    ? 'bg-[#FF2D2D] text-[#0E0E10] border-[#FF2D2D]'
                    : 'bg-[#1A1A1E] text-[#E8E3D8]/80 border-[#E8E3D8]/12 hover:border-[#E8E3D8]/35 hover:text-[#E8E3D8]'
                }`}
              >
                {highlight === 'All' ? 'All Verified Stories' : highlight}
              </button>
            );
          })}
        </div>

        {/* Verified Member Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#1A1A1E] border border-[#E8E3D8]/12 p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-1 text-[#FF2D2D]" aria-label="5 out of 5 stars">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FF2D2D] text-[#FF2D2D]" />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-[#E8E3D8]/55">{review.tenure}</span>
                </div>

                <blockquote className="text-lg sm:text-xl font-medium text-[#E8E3D8] leading-snug">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="pt-5 border-t border-[#E8E3D8]/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-[#E8E3D8]">{review.author}</div>
                  <div className="text-xs text-[#E8E3D8]/60">{review.role}</div>
                </div>

                <div className="text-xs text-[#E8E3D8]/60">
                  {review.categories.join(' · ')}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
