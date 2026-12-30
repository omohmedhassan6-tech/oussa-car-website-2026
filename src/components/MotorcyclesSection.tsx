import { MessageCircle } from 'lucide-react';
import type { Currency, Language } from '../config/agency';
import { MOTORCYCLES, type Motorcycle } from '../data/motorcycles';
import { formatMoney } from '../utils/booking';
import { CarImage } from './CarImage';

interface MotorcyclesSectionProps {
  lang: Language;
  currency: Currency;
  onSelectMotorcycle: (moto: Motorcycle) => void;
}

export function MotorcyclesSection({
  lang,
  currency,
  onSelectMotorcycle,
}: MotorcyclesSectionProps) {
  const isAr = lang === 'ar';

  return (
    <section
      id="motos"
      className="scroll-mt-20 border-t border-[#D6E1EE] bg-[#EBF2FC]/70 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#CBD8EB] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] sm:text-sm">
              {isAr ? 'الدراجات النارية · 5 موديلات متوفرة' : 'Motos & Maxi-Scooters · 5 modèles'}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
              {isAr ? 'كراء الدراجات النارية' : 'Notre collection deux-roues'}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#475569]">
            {isAr
              ? 'مرتّبة من الأقل سعراً ابتداءً من 900 درهم/اليوم مع حجز مباشر عبر واتساب.'
              : 'Classées par prix croissant dès 900 DH / jour, avec confirmation immédiate sur WhatsApp.'}
          </p>
        </div>

        {/* Strict 2-column layout across all viewports: 1 flagship banner + 2x2 grid (zero orphan slots) */}
        <div
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-6"
          data-testid="motorcycles-grid"
        >
          {MOTORCYCLES.map((moto, index) => {
            const isLead = index === 0;
            const priceLabel = formatMoney(moto.priceMad, currency, lang);
            return (
              <article
                key={moto.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#D6E1EE] bg-white shadow-[0_6px_24px_-10px_rgba(10,37,64,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-[0_12px_30px_-10px_rgba(29,78,216,0.18)] ${
                  isLead ? 'col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectMotorcycle(moto)}
                  aria-label={`${isAr ? 'طلب حجز' : 'Réserver'} ${moto.name}`}
                  className={`relative w-full overflow-hidden bg-[#EBF2FC] text-start cursor-pointer ${
                    isLead ? 'aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[3/2]'
                  }`}
                >
                  <CarImage
                    src={moto.image}
                    alt={`${moto.name} — OUSSA CAR`}
                    brand={moto.brand}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex items-center justify-between gap-1.5 text-[11px] font-medium text-[#64748B] sm:gap-2 sm:text-xs">
                    <span className="truncate">{moto.brand}</span>
                    <span className="tabular-nums font-semibold text-[#0A2540] whitespace-nowrap shrink-0" dir="ltr">
                      {moto.engine}
                    </span>
                  </div>

                  <h3 className="mt-1 text-sm font-semibold leading-snug text-[#0A2540] sm:mt-1.5 sm:text-xl">
                    <button
                      type="button"
                      onClick={() => onSelectMotorcycle(moto)}
                      className="text-start transition-colors hover:text-[#1D4ED8] cursor-pointer"
                    >
                      {moto.name}
                    </button>
                  </h3>

                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[#475569] sm:mt-1 sm:line-clamp-none sm:text-xs">
                    {isAr ? moto.subtitleAr : moto.subtitleFr}
                    <span aria-hidden="true"> · </span>
                    {isAr ? moto.transmissionAr : moto.transmissionFr}
                  </p>

                  <div
                    className={`mt-auto flex border-t border-[#E2E8F0] pt-3 mt-3 sm:mt-5 sm:pt-4 ${
                      isLead
                        ? 'flex-row items-end justify-between gap-3'
                        : 'flex-col items-stretch gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block text-[10px] font-medium text-[#64748B] sm:text-xs">
                        {isAr ? 'ابتداءً من' : 'Tarif / jour'}
                      </span>
                      <span
                        className="tabular-nums text-sm font-bold text-[#1D4ED8] sm:text-lg"
                        dir="ltr"
                      >
                        {priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectMotorcycle(moto)}
                      className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-lg bg-[#1FA855] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#198E47] whitespace-nowrap shrink-0 cursor-pointer sm:min-h-10 sm:px-3.5 sm:py-2 sm:text-xs"
                    >
                      <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span>{isAr ? 'احجز واتساب' : 'Réserver'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
