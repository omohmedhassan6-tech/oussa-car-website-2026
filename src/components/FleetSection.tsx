import { FileImage, LayoutGrid, List, MessageCircle, RotateCcw, Search, Users } from 'lucide-react';
import { type Currency, type Language } from '../config/agency';
import {
  BRAND_ORDER,
  FLEET,
  type BrandId,
  type Vehicle,
  type VehicleCategory,
} from '../data/fleet';
import { filterFleet, formatVehiclePriceDisplay } from '../utils/booking';
import { CarImage } from './CarImage';

interface FleetSectionProps {
  lang: Language;
  currency: Currency;
  selectedBrand: BrandId | 'ALL';
  selectedCategory: VehicleCategory | 'ALL';
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
  viewMode: 'grid' | 'table';
  onBrandChange: (b: BrandId | 'ALL') => void;
  onCategoryChange: (c: VehicleCategory | 'ALL') => void;
  onSearchChange: (q: string) => void;
  onSortChange: (s: 'featured' | 'price-asc' | 'price-desc') => void;
  onViewModeChange: (m: 'grid' | 'table') => void;
  onResetFilters: () => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onOpenFlyer: () => void;
}

export function FleetSection({
  lang,
  currency,
  selectedBrand,
  selectedCategory,
  searchQuery,
  sortBy,
  viewMode,
  onBrandChange,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onViewModeChange,
  onResetFilters,
  onSelectVehicle,
  onOpenFlyer,
}: FleetSectionProps) {
  const isAr = lang === 'ar';

  const filteredVehicles = filterFleet(FLEET, {
    brand: selectedBrand,
    category: selectedCategory,
    search: searchQuery,
    sort: sortBy,
  });

  const categories: { id: VehicleCategory | 'ALL'; fr: string; ar: string }[] = [
    { id: 'ALL', fr: 'Toutes gammes', ar: 'جميع الفئات' },
    { id: 'luxe', fr: 'Luxe & AMG', ar: 'فاخرة و AMG' },
    { id: 'suv', fr: 'SUV & 4x4', ar: 'SUV ودفع رباعي' },
    { id: 'berline', fr: 'Berlines', ar: 'سيدان وهاتشباك' },
    { id: 'economique', fr: 'Économiques', ar: 'اقتصادية' },
  ];

  const groupedByBrand = BRAND_ORDER.map((brand) => ({
    brand,
    items: filteredVehicles.filter((v) => v.brand === brand),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="flotte" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-5 border-b border-[#2A313E] pb-7">
        <div>
          <p className="text-xs font-medium text-[#D4AF6A] sm:text-sm">
            {isAr ? 'الأسطول المتوفر · 35 سيارة' : 'Nos véhicules disponibles · 35 modèles'}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-4xl">
            {isAr ? 'اختر سيارتك بالثمن الرسمي لليوم' : 'Tarifs de location par jour'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-[#2A313E] bg-[#141922] p-1">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#D4AF6A] text-[#0C0F14]'
                  : 'text-[#A1A7B3] hover:text-[#F5F2EB]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{isAr ? 'البطاقات' : 'Cartes'}</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#D4AF6A] text-[#0C0F14]'
                  : 'text-[#A1A7B3] hover:text-[#F5F2EB]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>{isAr ? 'جدول الأسعار' : 'Tableau tarifs'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenFlyer}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF6A]/40 px-3.5 py-2 text-xs font-semibold text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A]/10 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileImage className="h-3.5 w-3.5" />
            <span>{isAr ? 'عرض لائحة الأسعار الأصلية' : 'Voir l’affiche tarifs'}</span>
          </button>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="mt-6 space-y-4">
        {/* Brand buttons */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label={isAr ? 'تصفية حسب الماركة' : 'Filtrer par marque'}
        >
          <button
            type="button"
            onClick={() => onBrandChange('ALL')}
            aria-pressed={selectedBrand === 'ALL'}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedBrand === 'ALL'
                ? 'bg-[#D4AF6A] text-[#0C0F14]'
                : 'border border-[#2A313E] bg-[#141922] text-[#D8D4CB] hover:border-[#D4AF6A]/50'
            }`}
          >
            {isAr ? 'الكل' : 'Toutes'} ({FLEET.length})
          </button>
          {BRAND_ORDER.map((brand) => {
            const count = FLEET.filter((v) => v.brand === brand).length;
            const active = selectedBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                onClick={() => onBrandChange(brand)}
                aria-pressed={active}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#D4AF6A] text-[#0C0F14]'
                    : 'border border-[#2A313E] bg-[#141922] text-[#D8D4CB] hover:border-[#D4AF6A]/50'
                }`}
              >
                {brand} ({count})
              </button>
            );
          })}
        </div>

        {/* Category + search + sort */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#141922] p-1 border border-[#2A313E]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#1C2330] text-[#D4AF6A]'
                    : 'text-[#A1A7B3] hover:text-[#F5F2EB]'
                }`}
              >
                {isAr ? cat.ar : cat.fr}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#A1A7B3]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label={isAr ? 'بحث في الأسطول' : 'Filtrer par nom de modèle'}
                placeholder={isAr ? 'بحث عن موديل...' : 'Filtrer un modèle...'}
                className="w-full rounded-lg border border-[#2A313E] bg-[#141922] py-2 ps-9 pe-3 text-xs text-[#F5F2EB] placeholder:text-[#727A8A] focus:border-[#D4AF6A] focus:outline-none"
              />
            </div>

            <select
              aria-label={isAr ? 'ترتيب السيارات' : 'Trier les véhicules'}
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as 'featured' | 'price-asc' | 'price-desc')
              }
              className="rounded-lg border border-[#2A313E] bg-[#141922] px-3 py-2 text-xs font-medium text-[#F5F2EB] cursor-pointer"
            >
              <option value="featured">{isAr ? 'الأكثر طلباً' : 'Sélection'}</option>
              <option value="price-asc">{isAr ? 'الأقل سعراً' : 'Prix croissant'}</option>
              <option value="price-desc">{isAr ? 'الأعلى سعراً' : 'Prix décroissant'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {filteredVehicles.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#2A313E] bg-[#141922] px-6 py-16 text-center">
          <p className="text-base font-medium text-[#F5F2EB]">
            {isAr
              ? 'لم يتم العثور على سيارة مطابقة لبحثك.'
              : 'Aucun véhicule ne correspond à votre recherche.'}
          </p>
          <p className="mt-2 text-sm text-[#A1A7B3]">
            {isAr
              ? 'جرّب تغيير الماركة أو إعادة تعيين الفلاتر.'
              : 'Essayez une autre marque ou réinitialisez les filtres.'}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D4AF6A] px-4 py-2 text-xs font-semibold text-[#0C0F14] transition-colors hover:bg-[#E4C484] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isAr ? 'إعادة تعيين الفلاتر' : 'Réinitialiser les filtres'}</span>
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-6"
          data-testid="fleet-grid"
        >
          {filteredVehicles.map((vehicle) => {
            const priceLabel = formatVehiclePriceDisplay(vehicle, currency, lang);
            return (
              <article
                key={vehicle.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#2A313E] bg-[#141922] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF6A]/45"
              >
                <button
                  type="button"
                  onClick={() => onSelectVehicle(vehicle)}
                  className="relative aspect-[3/2] w-full overflow-hidden bg-[#1C2330] text-start cursor-pointer"
                  aria-label={`${isAr ? 'تفاصيل وحجز' : 'Détails et réservation'} ${vehicle.name}`}
                >
                  <CarImage
                    src={vehicle.image}
                    alt={`${vehicle.name} — OUSSA CAR`}
                    brand={vehicle.brand}
                    priority={Boolean(vehicle.featured)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex items-center justify-between gap-1.5 text-[11px] text-[#A1A7B3] sm:gap-2 sm:text-xs">
                    <span className="truncate">{vehicle.brand}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      {vehicle.seats}
                    </span>
                  </div>

                  <h3 className="mt-1 text-sm font-semibold leading-snug text-[#F5F2EB] sm:mt-1.5 sm:text-lg">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className="text-start transition-colors hover:text-[#D4AF6A] cursor-pointer"
                    >
                      {vehicle.name}
                    </button>
                  </h3>

                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[#A1A7B3] sm:mt-1 sm:line-clamp-none sm:text-xs">
                    {isAr ? vehicle.subtitleAr : vehicle.subtitleFr}
                    <span aria-hidden="true"> · </span>
                    {isAr ? vehicle.transmissionAr : vehicle.transmissionFr}
                  </p>

                  <div className="mt-auto flex flex-col items-stretch gap-2 border-t border-[#2A313E]/80 pt-3 mt-3 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pt-4">
                    <div className="min-w-0">
                      <span className="block text-[10px] text-[#A1A7B3] sm:text-xs">
                        {isAr ? 'ابتداءً من' : 'Tarif / jour'}
                      </span>
                      <span className="tabular-nums text-sm font-bold text-[#D4AF6A] sm:text-lg" dir="ltr">
                        {priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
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
      ) : (
        <div id="tarifs-table" className="mt-8 space-y-8" data-testid="fleet-table">
          {groupedByBrand.map(({ brand, items }) => (
            <div
              key={brand}
              className="overflow-hidden rounded-xl border border-[#D4AF6A]/25 bg-[#141922]"
            >
              <div className="border-b border-[#D4AF6A]/20 bg-[#1C2330]/70 px-5 py-3">
                <h3 className="font-display text-xl font-bold tracking-wide text-[#D4AF6A]">
                  {brand}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-sm">
                  <thead className="border-b border-[#2A313E] text-xs text-[#A1A7B3]">
                    <tr>
                      <th className="px-5 py-3 text-start font-medium">
                        {isAr ? 'السيارة' : 'Modèle'}
                      </th>
                      <th className="px-4 py-3 text-start font-medium">
                        {isAr ? 'علبة السرعة' : 'Boîte'}
                      </th>
                      <th className="px-4 py-3 text-start font-medium">
                        {isAr ? 'الوقود' : 'Carburant'}
                      </th>
                      <th className="px-4 py-3 text-end font-medium">
                        {isAr ? 'الثمن / اليوم' : 'Tarif / Jour'}
                      </th>
                      <th className="px-5 py-3 text-end font-medium">
                        {isAr ? 'حجز' : 'Action'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2A313E]/70">
                    {items.map((vehicle) => (
                      <tr
                        key={vehicle.id}
                        className="transition-colors hover:bg-[#1C2330]/50"
                      >
                        <td className="px-5 py-3.5 font-medium text-[#F5F2EB]">
                          <div>{vehicle.name}</div>
                          <div className="text-xs text-[#A1A7B3]">
                            {isAr ? vehicle.subtitleAr : vehicle.subtitleFr}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#D8D4CB]">
                          {isAr ? vehicle.transmissionAr : vehicle.transmissionFr}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#D8D4CB]">
                          {isAr ? vehicle.fuelAr : vehicle.fuelFr}
                        </td>
                        <td className="px-4 py-3.5 text-end font-bold text-[#D4AF6A] tabular-nums whitespace-nowrap">
                          <span dir="ltr">{formatVehiclePriceDisplay(vehicle, currency, lang)}</span>
                        </td>
                        <td className="px-5 py-3.5 text-end">
                          <button
                            type="button"
                            onClick={() => onSelectVehicle(vehicle)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1FA855] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#198E47] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Anchor target for #tarifs summary banner */}
      <div
        id="tarifs"
        className="mt-12 flex scroll-mt-24 flex-col items-start justify-between gap-4 border-t border-[#2A313E] pt-8 sm:flex-row sm:items-center"
      >
        <p className="text-sm text-[#A1A7B3]">
          {isAr
            ? 'جميع الأثمنة بالدرهم المغربي (DH / اليوم) · كيلومتراج غير محدود · توصيل متوفر لجميع المدن والمطارات.'
            : 'Tarifs indiqués par jour en dirhams (DH) · Kilométrage illimité · Livraison disponible aéroports et villes.'}
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onViewModeChange(viewMode === 'table' ? 'grid' : 'table')}
            className="text-xs font-semibold text-[#D4AF6A] underline underline-offset-4 transition-colors hover:text-[#E4C484] whitespace-nowrap cursor-pointer"
          >
            {viewMode === 'table'
              ? isAr
                ? 'عرض البطاقات بالصور'
                : 'Revenir à la vue cartes'
              : isAr
                ? 'عرض كل الأسعار في جدول واحد'
                : 'Afficher tout le barème en tableau'}
          </button>
        </div>
      </div>
    </section>
  );
}
