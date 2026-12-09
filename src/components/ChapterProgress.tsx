import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { CHAPTERS } from '../data/studioData';

export function ChapterProgress() {
  const [activeId, setActiveId] = useState<string>('awakening');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Chapter progress"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-4"
    >
      <div className="relative flex flex-col items-end gap-3.5 pr-4">
        {/* Track Background */}
        <div className="absolute right-0 top-1 bottom-1 w-[2px] bg-[#E8E3D8]/15 overflow-hidden">
          <motion.div
            style={{ scaleY: smoothProgress, originY: 0 }}
            className="w-full h-full bg-[#FF2D2D]"
          />
        </div>

        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-label={`Jump to Chapter ${chapter.num}: ${chapter.label}`}
              className="group flex items-center gap-2.5 focus-visible:outline-none"
            >
              <span
                className={`text-[11px] font-mono tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 text-[#FF2D2D]'
                    : 'opacity-0 group-hover:opacity-80 text-[#E8E3D8] bg-[#0E0E10]/80 px-1.5 py-0.5'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`font-mono text-[11px] tabular-nums transition-colors duration-200 ${
                  isActive
                    ? 'text-[#FF2D2D] font-semibold'
                    : 'text-[#8B8881] group-hover:text-[#E8E3D8]'
                }`}
              >
                {chapter.num}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
