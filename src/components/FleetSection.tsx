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
      <div className="flex flex-col gap-5 border-b border-[#D6E1EE] pb-7">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8] sm:text-sm">
            {isAr ? 'الأسطول المتوفر · 36 سيارة' : 'Nos véhicules disponibles · 36 modèles'}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
            {isAr ? 'اختر سيارتك بالثمن الرسمي لليوم' : 'Tarifs de location par jour'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-[#D6E1EE] bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#0A2540] text-white'
                  : 'text-[#475569] hover:text-[#0A2540]'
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
                  ? 'bg-[#0A2540] text-white'
                  : 'text-[#475569] hover:text-[#0A2540]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>{isAr ? 'جدول الأسعار' : 'Tableau tarifs'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenFlyer}
            className="inline-flex items-center gap-2 rounded-lg border border-[#BFDBFE] bg-[#EBF2FC] px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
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
                ? 'bg-[#1D4ED8] text-white shadow-sm'
                : 'border border-[#D6E1EE] bg-white text-[#0A2540] hover:border-[#1D4ED8]/60 hover:text-[#1D4ED8]'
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
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'border border-[#D6E1EE] bg-white text-[#0A2540] hover:border-[#1D4ED8]/60 hover:text-[#1D4ED8]'
                }`}
              >
                {brand} ({count})
              </button>
            );
          })}
        </div>

        {/* Category + search + sort */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D6E1EE] bg-white p-1 shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#EBF2FC] text-[#1D4ED8]'
                    : 'text-[#475569] hover:text-[#0A2540]'
                }`}
              >
                {isAr ? cat.ar : cat.fr}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label={isAr ? 'بحث في الأسطول' : 'Filtrer par nom de modèle'}
                placeholder={isAr ? 'بحث عن موديل...' : 'Filtrer un modèle...'}
                className="w-full rounded-lg border border-[#D6E1EE] bg-white py-2 ps-9 pe-3 text-xs text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <select
              aria-label={isAr ? 'ترتيب السيارات' : 'Trier les véhicules'}
              value={sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as 'featured' | 'price-asc' | 'price-desc')
              }
              className="rounded-lg border border-[#D6E1EE] bg-white px-3 py-2 text-xs font-semibold text-[#0A2540] cursor-pointer"
            >
              <option value="price-asc">{isAr ? 'الأقل سعراً' : 'Prix croissant'}</option>
              <option value="featured">{isAr ? 'الأكثر طلباً' : 'Sélection'}</option>
              <option value="price-desc">{isAr ? 'الأعلى سعراً' : 'Prix décroissant'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {filteredVehicles.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#D6E1EE] bg-white px-6 py-16 text-center shadow-[0_4px_20px_-6px_rgba(10,37,64,0.06)]">
          <p className="text-base font-semibold text-[#0A2540]">
            {isAr
              ? 'لم يتم العثور على سيارة مطابقة لبحثك.'
              : 'Aucun véhicule ne correspond à votre recherche.'}
          </p>
          <p className="mt-2 text-sm text-[#475569]">
            {isAr
              ? 'جرّب تغيير الماركة أو إعادة تعيين الفلاتر.'
              : 'Essayez une autre marque ou réinitialisez les filtres.'}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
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
                className="group flex flex-col overflow-hidden rounded-xl border border-[#D6E1EE] bg-white shadow-[0_6px_24px_-10px_rgba(10,37,64,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-[0_12px_30px_-10px_rgba(29,78,216,0.18)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectVehicle(vehicle)}
                  className="relative aspect-[3/2] w-full overflow-hidden bg-[#EBF2FC] text-start cursor-pointer"
                  aria-label={`${isAr ? 'تفاصيل وحجز' : 'Détails et réservation'} ${vehicle.name}`}
                >
                  <CarImage
                    src={vehicle.image}
                    alt={`${vehicle.name} — OUSSA CAR`}
                    brand={vehicle.brand}
                    priority={Boolean(vehicle.featured) || vehicle.basePriceMad <= 300}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex items-center justify-between gap-1.5 text-[11px] font-medium text-[#64748B] sm:gap-2 sm:text-xs">
                    <span className="truncate">{vehicle.brand}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Users className="h-3 w-3 text-[#1D4ED8] sm:h-3.5 sm:w-3.5" />
                      {vehicle.seats}
                    </span>
                  </div>

                  <h3 className="mt-1 text-sm font-semibold leading-snug text-[#0A2540] sm:mt-1.5 sm:text-lg">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className="text-start transition-colors hover:text-[#1D4ED8] cursor-pointer"
                    >
                      {vehicle.name}
                    </button>
                  </h3>

                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[#475569] sm:mt-1 sm:line-clamp-none sm:text-xs">
                    {isAr ? vehicle.subtitleAr : vehicle.subtitleFr}
                    <span aria-hidden="true"> · </span>
                    {isAr ? vehicle.transmissionAr : vehicle.transmissionFr}
                  </p>

                  <div className="mt-auto flex flex-col items-stretch gap-2 border-t border-[#E2E8F0] pt-3 mt-3 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pt-4">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-medium text-[#64748B] sm:text-xs">
                        {isAr ? 'ابتداءً من' : 'Tarif / jour'}
                      </span>
                      <span className="tabular-nums text-sm font-bold text-[#1D4ED8] sm:text-lg" dir="ltr">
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
              className="overflow-hidden rounded-xl border border-[#D6E1EE] bg-white shadow-[0_6px_24px_-10px_rgba(10,37,64,0.08)]"
            >
              <div className="border-b border-[#D6E1EE] bg-[#EBF2FC] px-5 py-3">
                <h3 className="font-display text-xl font-bold tracking-wide text-[#0A2540]">
                  {brand}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-sm">
                  <thead className="border-b border-[#E2E8F0] text-xs text-[#64748B]">
                    <tr>
                      <th className="px-5 py-3 text-start font-semibold">
                        {isAr ? 'السيارة' : 'Modèle'}
                      </th>
                      <th className="px-4 py-3 text-start font-semibold">
                        {isAr ? 'علبة السرعة' : 'Boîte'}
                      </th>
                      <th className="px-4 py-3 text-start font-semibold">
                        {isAr ? 'الوقود' : 'Carburant'}
                      </th>
                      <th className="px-4 py-3 text-end font-semibold">
                        {isAr ? 'الثمن / اليوم' : 'Tarif / Jour'}
                      </th>
                      <th className="px-5 py-3 text-end font-semibold">
                        {isAr ? 'حجز' : 'Action'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {items.map((vehicle) => (
                      <tr
                        key={vehicle.id}
                        className="transition-colors hover:bg-[#F4F7FB]"
                      >
                        <td className="px-5 py-3.5 font-semibold text-[#0A2540]">
                          <div>{vehicle.name}</div>
                          <div className="text-xs font-normal text-[#475569]">
                            {isAr ? vehicle.subtitleAr : vehicle.subtitleFr}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#475569]">
                          {isAr ? vehicle.transmissionAr : vehicle.transmissionFr}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#475569]">
                          {isAr ? vehicle.fuelAr : vehicle.fuelFr}
                        </td>
                        <td className="px-4 py-3.5 text-end font-bold text-[#1D4ED8] tabular-nums whitespace-nowrap">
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
        className="mt-12 flex scroll-mt-24 flex-col items-start justify-between gap-4 border-t border-[#D6E1EE] pt-8 sm:flex-row sm:items-center"
      >
        <p className="text-sm text-[#475569]">
          {isAr
            ? 'جميع الأثمنة بالدرهم المغربي (DH / اليوم) · كيلومتراج غير محدود · توصيل متوفر لجميع المدن والمطارات.'
            : 'Tarifs indiqués par jour en dirhams (DH) · Kilométrage illimité · Livraison disponible aéroports et villes.'}
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onViewModeChange(viewMode === 'table' ? 'grid' : 'table')}
            className="text-xs font-semibold text-[#1D4ED8] underline underline-offset-4 transition-colors hover:text-[#0A2540] whitespace-nowrap cursor-pointer"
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
