import { Globe, MessageCircle, Phone, Search } from 'lucide-react';
import { AGENCY_CONFIG, type Currency, type Language } from '../config/agency';
import { BrandLogo3D } from './BrandLogo3D';

interface HeroProps {
  lang: Language;
  currency: Currency;
  searchQuery: string;
  quickDate: string;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (currency: Currency) => void;
  onSearchChange: (val: string) => void;
  onQuickDateChange: (val: string) => void;
  onExploreFleet: () => void;
  onOpenWhatsAppSection: () => void;
}

export function Hero({
  lang,
  currency,
  searchQuery,
  quickDate,
  onLanguageChange,
  onCurrencyChange,
  onSearchChange,
  onQuickDateChange,
  onExploreFleet,
  onOpenWhatsAppSection,
}: HeroProps) {
  const isAr = lang === 'ar';

  return (
    <section id="accueil" className="relative border-b border-[#D6E1EE]">
      <div className="relative overflow-hidden bg-[#0A2540]">
        <img
          src={AGENCY_CONFIG.heroImagePath}
          alt={
            isAr
              ? 'مرسيدس G63 AMG 2025 زرقاء ملكية أمام فيلا بيضاء — OUSSA CAR'
              : 'Mercedes-AMG G63 2025 bleu royal devant une villa blanche — OUSSA CAR'
          }
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#0A2540]/92 via-[#0A2540]/56 to-[#0A2540]/16'
              : 'bg-gradient-to-r from-[#0A2540]/92 via-[#0A2540]/56 to-[#0A2540]/16'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-transparent to-[#0A2540]/30"
        />

        <div className="relative mx-auto flex min-h-[460px] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 md:min-h-[540px] lg:min-h-[600px] lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-5">
              <BrandLogo3D variant="hero" />
            </div>

            <p className="mb-3 text-xs font-medium tracking-wide text-[#93C5FD] sm:text-sm">
              {isAr
                ? 'كراء السيارات · كيلومتراج غير محدود · توصيل متوفر'
                : 'Location de voitures · Kilométrage illimité · Livraison disponible'}
            </p>

            <h1 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              {isAr
                ? 'اكري سيارتك الفاخرة أو الاقتصادية بكل ثقة'
                : 'Votre voiture au Maroc, réservée en un message'}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E2EBF8] sm:text-lg">
              {isAr
                ? 'أسطول متكامل من Range Rover و Porsche و Mercedes-Benz و Audi و Volkswagen و Dacia و Renault و Peugeot و Fiat بأثمنة شفافة ابتداءً من 300 درهم وحجز فوري عبر واتساب.'
                : 'Range Rover, Porsche, Mercedes-Benz, Audi, Volkswagen, Dacia, Renault, Peugeot et Fiat. Tarifs transparents dès 300 DH / jour et confirmation immédiate sur WhatsApp.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenWhatsAppSection}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#1FA855] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#198E47] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="h-4.5 w-4.5" strokeWidth={2} />
                <span>{isAr ? 'احجز عبر واتساب' : 'Réserver sur WhatsApp'}</span>
              </button>

              <a
                href="#flotte"
                className="inline-flex min-h-12 items-center px-2 text-sm font-semibold text-white underline decoration-[#93C5FD]/70 underline-offset-8 transition-colors hover:text-[#93C5FD] hover:decoration-[#93C5FD] whitespace-nowrap shrink-0"
              >
                {isAr ? 'تصفح 35 سيارة متوفرة' : 'Découvrir les 35 véhicules'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width pure white 2x2 Quick Booking & Preference Strip keeping exact 2-column layout */}
      <div className="border-t border-[#D6E1EE] bg-white shadow-[0_8px_24px_-12px_rgba(10,37,64,0.1)]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 border-b border-[#D6E1EE] py-3.5 pe-3 sm:gap-3 sm:py-4 sm:pe-8">
            <Search className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
            <div className="w-full min-w-0">
              <label htmlFor="hero-search" className="block truncate text-[11px] font-medium text-[#64748B] sm:text-xs">
                {isAr ? 'ابحث عن سيارة' : 'Rechercher un modèle'}
              </label>
              <input
                id="hero-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onExploreFleet();
                }}
                placeholder={isAr ? 'G63, Evoque, Golf 8...' : 'Ex: G63, Evoque...'}
                className="mt-0.5 w-full bg-transparent text-xs font-semibold text-[#0A2540] placeholder:text-[#94A3B8] focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 border-b border-s border-[#D6E1EE] py-3.5 ps-3 sm:gap-3 sm:py-4 sm:ps-8">
            <div className="w-full min-w-0">
              <label htmlFor="hero-date" className="block truncate text-[11px] font-medium text-[#64748B] sm:text-xs">
                {isAr ? 'تاريخ الاستلام' : 'Date de départ'}
              </label>
              <input
                id="hero-date"
                type="date"
                dir="ltr"
                value={quickDate}
                onChange={(e) => onQuickDateChange(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-start text-xs font-semibold text-[#0A2540] tabular-nums focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 py-3.5 pe-3 sm:gap-3 sm:py-4 sm:pe-8">
            <div className="min-w-0">
              <span className="block truncate text-[11px] font-medium text-[#64748B] sm:text-xs">
                {isAr ? 'العملة واللغة' : 'Devise & Langue'}
              </span>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 sm:gap-2">
                <select
                  aria-label={isAr ? 'اختر العملة' : 'Choisir la devise'}
                  value={currency}
                  onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                  className="rounded-md border border-[#CBD5E1] bg-[#F4F7FB] px-2 py-1 text-[11px] font-semibold text-[#0A2540] cursor-pointer sm:px-2.5 sm:text-xs"
                >
                  <option value="MAD">MAD (DH)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="USD">USD ($)</option>
                </select>

                <button
                  type="button"
                  onClick={() => onLanguageChange(isAr ? 'fr' : 'ar')}
                  className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-[#F4F7FB] px-2 py-1 text-[11px] font-semibold text-[#0A2540] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer sm:gap-1.5 sm:px-2.5 sm:text-xs"
                  aria-label={isAr ? 'Passer en français' : 'التبديل إلى العربية'}
                >
                  <Globe className="h-3 w-3 text-[#1D4ED8] sm:h-3.5 sm:w-3.5" />
                  <span>{isAr ? 'FR' : 'AR'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-center gap-2 border-s border-[#D6E1EE] py-3.5 ps-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-4 sm:ps-8">
            <a
              href={`tel:${AGENCY_CONFIG.whatsappNumber}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0A2540] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0 sm:gap-2 sm:text-xs"
              dir="ltr"
            >
              <Phone className="h-3.5 w-3.5 text-[#1D4ED8] sm:h-4 sm:w-4" />
              <span className="tabular-nums">{AGENCY_CONFIG.displayPhone}</span>
            </a>

            <button
              type="button"
              onClick={onExploreFleet}
              className="rounded-lg bg-[#EBF2FC] border border-[#BFDBFE] px-3 py-1.5 text-[11px] font-semibold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:py-2 sm:text-xs"
            >
              {isAr ? 'عرض السيارات' : 'Voir l’offre'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
