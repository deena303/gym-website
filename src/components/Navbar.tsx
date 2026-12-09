import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  onOpenTrial: (presetGoal?: string, presetPlan?: string) => void;
}

const NAV_LINKS = [
  { href: '#philosophy', label: 'The Philosophy' },
  { href: '#arsenal', label: 'The Arsenal' },
  { href: '#coaching', label: 'Coaching' },
  { href: '#proof', label: 'Community' },
  { href: '#visit', label: 'Visit' },
] as const;

export function Navbar({ onOpenTrial }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#0E0E10]/90 backdrop-blur-md border-b border-[#E8E3D8]/12'
          : 'bg-gradient-to-b from-[#0E0E10]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-[72px] flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Single-line Wordmark with minimal geometric emblem */}
        <a
          href="#awakening"
          className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 text-[#E8E3D8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 sm:w-6 sm:h-6"
          >
            <path
              d="M4 5H20L12 13H19L8 21L10.5 14H4L11.5 7H4V5Z"
              fill="#FF2D2D"
            />
          </svg>
          <span className="font-display text-base sm:text-lg md:text-xl font-bold uppercase tracking-[0.05em] sm:tracking-[0.06em]">
            ZEUS FITNESS STUDIO
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#E8E3D8]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#E8E3D8] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#FF2D2D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + quick-call icon button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={STUDIO_INFO.phoneHref}
            aria-label={`Call Zeus Fitness Studio at ${STUDIO_INFO.phoneDisplay}`}
            title={`Call ${STUDIO_INFO.phoneDisplay}`}
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 border border-[#E8E3D8]/20 text-[#E8E3D8] hover:border-[#FF2D2D] hover:text-[#FF2D2D] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D]"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => onOpenTrial()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#FF2D2D] text-[#0E0E10] font-semibold text-xs uppercase tracking-[0.08em] hover:bg-[#ff4747] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E3D8]"
          >
            Book Free Trial
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#E8E3D8] border border-[#E8E3D8]/15 hover:border-[#E8E3D8]/40 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0E0E10] border-t border-[#E8E3D8]/12 px-4 py-5 max-h-[calc(100svh-3.5rem)] overflow-y-auto">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-base font-medium text-[#E8E3D8] border-b border-[#E8E3D8]/10 hover:text-[#FF2D2D] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTrial();
                }}
                className="flex-1 py-3 px-4 bg-[#FF2D2D] text-[#0E0E10] font-semibold text-xs uppercase tracking-[0.08em] text-center cursor-pointer"
              >
                Book Free Trial
              </button>
              <a
                href={STUDIO_INFO.phoneHref}
                className="px-4 py-3 border border-[#E8E3D8]/25 text-[#E8E3D8] text-xs font-mono tabular-nums inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF2D2D]" />
                {STUDIO_INFO.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
