import { Phone, Calendar } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface MobileActionBarProps {
  onOpenTrial: () => void;
}

export function MobileActionBar({ onOpenTrial }: MobileActionBarProps) {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-[45] min-h-12 pb-[env(safe-area-inset-bottom)] bg-[#0E0E10]/95 backdrop-blur-md border-t border-[#E8E3D8]/15 grid grid-cols-2">
      <a
        href={STUDIO_INFO.phoneHref}
        className="flex items-center justify-center gap-2 min-h-12 text-xs font-semibold uppercase tracking-[0.06em] text-[#E8E3D8] border-r border-[#E8E3D8]/15 active:bg-[#1A1A1E]"
      >
        <Phone className="w-3.5 h-3.5 text-[#FF2D2D]" />
        <span>Call Now</span>
      </a>

      <button
        type="button"
        onClick={onOpenTrial}
        className="flex items-center justify-center gap-2 min-h-12 bg-[#FF2D2D] text-[#0E0E10] text-xs font-bold uppercase tracking-[0.06em] active:bg-[#ff4747] cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Book Trial</span>
      </button>
    </div>
  );
}
