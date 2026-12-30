import { Bike, Car, Home, MessageCircle, ShieldCheck } from 'lucide-react';
import type { Language } from '../config/agency';

interface MobileBottomNavProps {
  lang: Language;
  onWhatsAppClick: () => void;
}

export function MobileBottomNav({
  lang,
  onWhatsAppClick,
}: MobileBottomNavProps) {
  const isAr = lang === 'ar';

  return (
    <nav
      aria-label={isAr ? 'التنقل السريع' : 'Navigation mobile'}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D6E1EE] bg-white/95 shadow-[0_-4px_20px_-6px_rgba(10,37,64,0.1)] backdrop-blur-md md:hidden"
    >
      <div className="grid h-15 grid-cols-5 items-center px-1">
        <a
          href="#accueil"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#334155] hover:text-[#1D4ED8]"
        >
          <Home className="h-4.5 w-4.5" />
          <span className="truncate">{isAr ? 'الرئيسية' : 'Accueil'}</span>
        </a>

        <a
          href="#flotte"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#334155] hover:text-[#1D4ED8]"
        >
          <Car className="h-4.5 w-4.5" />
          <span className="truncate">{isAr ? 'السيارات' : 'Voitures'}</span>
        </a>

        <button
          type="button"
          onClick={onWhatsAppClick}
          className="relative -mt-5 flex flex-col items-center justify-center gap-0.5 cursor-pointer"
          aria-label={isAr ? 'احجز عبر واتساب' : 'Réserver sur WhatsApp'}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#1FA855] text-white shadow-lg">
            <MessageCircle className="h-5.5 w-5.5" />
          </span>
          <span className="text-[11px] font-semibold text-[#16A34A]">
            {isAr ? 'واتساب' : 'WhatsApp'}
          </span>
        </button>

        <a
          href="#motos"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#334155] hover:text-[#1D4ED8]"
        >
          <Bike className="h-4.5 w-4.5" />
          <span className="truncate">{isAr ? 'الدراجات' : 'Motos'}</span>
        </a>

        <a
          href="#services"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#334155] hover:text-[#1D4ED8]"
        >
          <ShieldCheck className="h-4.5 w-4.5" />
          <span className="truncate">{isAr ? 'الخدمات' : 'Infos'}</span>
        </a>
      </div>
    </nav>
  );
}
