import { useEffect, useState } from 'react';
import { MessageCircle, UserCheck } from 'lucide-react';
import {
  AGENCY_CONFIG,
  type Currency,
  type Language,
  type PolicyItem,
} from './config/agency';
import type { BrandId, Vehicle, VehicleCategory } from './data/fleet';
import type { Motorcycle } from './data/motorcycles';
import { BookingModal } from './components/BookingModal';
import { ChauffeurModal } from './components/ChauffeurModal';
import { FleetSection } from './components/FleetSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoModal } from './components/InfoModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MotorcycleModal } from './components/MotorcycleModal';
import { MotorcyclesSection } from './components/MotorcyclesSection';
import { TrustAndFooter } from './components/TrustAndFooter';
import { WhatsAppBookingSection } from './components/WhatsAppBookingSection';
import { getTodayIso } from './utils/booking';

function readStored<T extends string>(key: string, fallback: T, allowed: readonly T[]): T {
  try {
    const val = window.localStorage.getItem(key) as T | null;
    return val && allowed.includes(val) ? val : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    readStored('oussa_lang', 'fr', ['fr', 'ar'] as const),
  );
  const [currency, setCurrency] = useState<Currency>(() =>
    readStored('oussa_currency', 'MAD', ['MAD', 'EUR', 'USD'] as const),
  );
  const [selectedBrand, setSelectedBrand] = useState<BrandId | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('price-asc');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [quickDate, setQuickDate] = useState(getTodayIso());

  const [bookingVehicle, setBookingVehicle] = useState<Vehicle | null>(null);
  const [bookingMotorcycle, setBookingMotorcycle] = useState<Motorcycle | null>(null);
  const [chauffeurOpen, setChauffeurOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyItem | null>(null);
  const [flyerOpen, setFlyerOpen] = useState(false);
  const [showFloatingDock, setShowFloatingDock] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingDock(window.scrollY > 220);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('oussa_lang', lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem('oussa_currency', currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleResetFilters() {
    setSelectedBrand('ALL');
    setSelectedCategory('ALL');
    setSearchQuery('');
    setSortBy('price-asc');
  }

  const isAr = lang === 'ar';

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0A2540]">
      <Header lang={lang} onBookClick={() => scrollToId('whatsapp')} />

      <main>
        <Hero
          lang={lang}
          currency={currency}
          searchQuery={searchQuery}
          quickDate={quickDate}
          onLanguageChange={setLang}
          onCurrencyChange={setCurrency}
          onSearchChange={setSearchQuery}
          onQuickDateChange={setQuickDate}
          onExploreFleet={() => scrollToId('flotte')}
          onOpenWhatsAppSection={() => scrollToId('whatsapp')}
        />

        <FleetSection
          lang={lang}
          currency={currency}
          selectedBrand={selectedBrand}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          viewMode={viewMode}
          onBrandChange={setSelectedBrand}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onViewModeChange={setViewMode}
          onResetFilters={handleResetFilters}
          onSelectVehicle={(vehicle) => setBookingVehicle(vehicle)}
          onOpenFlyer={() => setFlyerOpen(true)}
        />

        <MotorcyclesSection
          lang={lang}
          currency={currency}
          onSelectMotorcycle={(moto) => setBookingMotorcycle(moto)}
        />

        <WhatsAppBookingSection lang={lang} currency={currency} initialDate={quickDate} />

        <TrustAndFooter
          lang={lang}
          onSelectPolicy={(policy) => setActivePolicy(policy)}
          onOpenChauffeur={() => setChauffeurOpen(true)}
        />
      </main>

      {/* Desktop floating actions appear cleanly once scrolled past the hero utility strip */}
      <div
        className={`fixed bottom-6 end-6 z-30 hidden items-center gap-3 transition-all duration-200 md:flex ${
          showFloatingDock
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={() => setChauffeurOpen(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D6E1EE] bg-white/95 px-4 py-2.5 text-xs font-semibold text-[#0A2540] shadow-[0_8px_24px_-6px_rgba(10,37,64,0.18)] backdrop-blur-md transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
        >
          <UserCheck className="h-4 w-4 text-[#1D4ED8]" />
          <span>{isAr ? 'سائق خاص' : 'Chauffeur privé'}</span>
        </button>

        <a
          href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            isAr
              ? 'السلام عليكم OUSSA CAR، أرغب في حجز سيارة.'
              : 'Bonjour OUSSA CAR, je souhaite réserver une voiture.',
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isAr ? 'تواصل عبر واتساب' : 'Contacter OUSSA CAR sur WhatsApp'}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1FA855] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#198E47]"
        >
          <MessageCircle className="h-5.5 w-5.5" />
        </a>
      </div>

      <MobileBottomNav
        lang={lang}
        onWhatsAppClick={() => scrollToId('whatsapp')}
      />

      <BookingModal
        vehicle={bookingVehicle}
        lang={lang}
        currency={currency}
        initialDate={quickDate}
        onClose={() => setBookingVehicle(null)}
      />

      <MotorcycleModal
        motorcycle={bookingMotorcycle}
        lang={lang}
        currency={currency}
        initialDate={quickDate}
        onClose={() => setBookingMotorcycle(null)}
      />

      <ChauffeurModal
        open={chauffeurOpen}
        lang={lang}
        onClose={() => setChauffeurOpen(false)}
      />

      <InfoModal
        policy={activePolicy}
        flyerOpen={flyerOpen}
        lang={lang}
        onClose={() => {
          setActivePolicy(null);
          setFlyerOpen(false);
        }}
      />
    </div>
  );
}
