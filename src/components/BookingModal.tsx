import { useEffect, useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { AGENCY_CONFIG, type Currency, type Language } from '../config/agency';
import type { Vehicle } from '../data/fleet';
import {
  addDaysIso,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateRentalDays,
  formatMoney,
  getTodayIso,
  validateBookingInput,
  type ValidationErrors,
} from '../utils/booking';
import { CarImage } from './CarImage';

interface BookingModalProps {
  vehicle: Vehicle | null;
  lang: Language;
  currency: Currency;
  initialDate: string;
  onClose: () => void;
}

export function BookingModal({
  vehicle,
  lang,
  currency,
  initialDate,
  onClose,
}: BookingModalProps) {
  const isAr = lang === 'ar';
  const defaultStart = initialDate || getTodayIso();
  const [variantId, setVariantId] = useState('');
  const [pickupDate, setPickupDate] = useState(defaultStart);
  const [returnDate, setReturnDate] = useState(addDaysIso(defaultStart, 3));
  const [city, setCity] = useState<string>(
    isAr ? AGENCY_CONFIG.citiesAr[0] : AGENCY_CONFIG.cities[0],
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [withDriver, setWithDriver] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!vehicle) return;
    setVariantId(vehicle.variants?.[0]?.id ?? '');
    setPickupDate(defaultStart);
    setReturnDate(addDaysIso(defaultStart, 3));
    setErrors({});
    setReadyUrl(null);
  }, [vehicle, defaultStart]);

  useEffect(() => {
    if (!vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const activeVariant = vehicle.variants?.find((v) => v.id === variantId);
  const unitPriceMad = activeVariant ? activeVariant.priceMad : vehicle.basePriceMad;
  const days = calculateRentalDays(pickupDate, returnDate);
  const totalMad = Math.max(1, days) * unitPriceMad;
  const cities = isAr ? AGENCY_CONFIG.citiesAr : AGENCY_CONFIG.cities;

  const message = buildWhatsAppMessage({
    vehicle,
    variantLabel: activeVariant ? (isAr ? activeVariant.labelAr : activeVariant.labelFr) : undefined,
    unitPriceMad,
    pickupDate,
    returnDate,
    city,
    fullName,
    phone,
    withDriver,
    currency,
    lang,
  });

  const waUrl = buildWhatsAppUrl(AGENCY_CONFIG.whatsappNumber, message);

  function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateBookingInput({
      fullName,
      phone,
      pickupDate,
      returnDate,
      city,
      lang,
    });
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setReadyUrl(null);
      return;
    }
    setReadyUrl(waUrl);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0A2540]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#D6E1EE] bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A2540] sm:aspect-[21/9]">
          <CarImage
            src={vehicle.image}
            alt={vehicle.name}
            brand={vehicle.brand}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#0A2540]/30 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
            className="absolute top-3 end-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0A2540] shadow-md transition-colors hover:bg-[#1D4ED8] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-3 start-5 end-5 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#93C5FD]">{vehicle.brand}</p>
              <h2
                id="booking-modal-title"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {vehicle.name}
              </h2>
            </div>
            <div className="text-end">
              <span className="tabular-nums text-xl font-bold text-white" dir="ltr">
                {formatMoney(unitPriceMad, currency, lang)}
              </span>
              <span className="block text-xs text-[#DBEAFE]">
                / {isAr ? 'اليوم' : 'jour'}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleConfirm} noValidate className="space-y-4 p-5 sm:p-6">
          <p className="text-xs text-[#475569]">
            {isAr ? vehicle.subtitleAr : vehicle.subtitleFr} ·{' '}
            {isAr ? vehicle.transmissionAr : vehicle.transmissionFr} ·{' '}
            {isAr ? vehicle.fuelAr : vehicle.fuelFr} · {vehicle.seats}{' '}
            {isAr ? 'مقاعد' : 'places'}
          </p>

          {vehicle.variants && vehicle.variants.length > 0 && (
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-[#0A2540]">
                {isAr ? 'اختر الموديل / النسخة' : 'Version / Année'}
              </span>
              <div className="flex flex-wrap gap-2">
                {vehicle.variants.map((variant) => {
                  const active = variant.id === variantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setVariantId(variant.id);
                        setReadyUrl(null);
                      }}
                      aria-pressed={active}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1D4ED8] bg-[#EBF2FC] text-[#1D4ED8]'
                          : 'border-[#CBD5E1] bg-[#F4F7FB] text-[#475569] hover:border-[#1D4ED8]/50'
                      }`}
                    >
                      {isAr ? variant.labelAr : variant.labelFr} ·{' '}
                      <span className="tabular-nums" dir="ltr">
                        {formatMoney(variant.priceMad, currency, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-pickup"
                className="mb-1 block text-xs font-semibold text-[#0A2540]"
              >
                {isAr ? 'تاريخ الاستلام' : 'Départ'}
              </label>
              <input
                id="modal-pickup"
                type="date"
                value={pickupDate}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  setReadyUrl(null);
                }}
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] tabular-nums focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-return"
                className="mb-1 block text-xs font-semibold text-[#0A2540]"
              >
                {isAr ? 'تاريخ الإرجاع' : 'Retour'}
              </label>
              <input
                id="modal-return"
                type="date"
                value={returnDate}
                onChange={(e) => {
                  setReturnDate(e.target.value);
                  setReadyUrl(null);
                }}
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] tabular-nums focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          {errors.dates && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {errors.dates}
            </p>
          )}

          <div>
            <label
              htmlFor="modal-city"
              className="mb-1 block text-xs font-semibold text-[#0A2540]"
            >
              {isAr ? 'مكان التسليم' : 'Livraison'}
            </label>
            <select
              id="modal-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] cursor-pointer focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-name"
                className="mb-1 block text-xs font-semibold text-[#0A2540]"
              >
                {isAr ? 'الاسم الكامل' : 'Nom complet'}
              </label>
              <input
                id="modal-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder={isAr ? 'الاسم الكامل' : 'Votre nom'}
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="mb-1 block text-xs font-semibold text-[#0A2540]"
              >
                {isAr ? 'رقم الهاتف' : 'Téléphone'}
              </label>
              <input
                id="modal-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="+212 6 XX XX XX XX"
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#94A3B8] tabular-nums focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0A2540] cursor-pointer">
            <input
              type="checkbox"
              checked={withDriver}
              onChange={(e) => setWithDriver(e.target.checked)}
              className="h-4 w-4 rounded accent-[#1D4ED8]"
            />
            <span>{isAr ? 'إضافة سائق خاص' : 'Avec chauffeur privé'}</span>
          </label>

          <div className="flex flex-col justify-between gap-4 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-center">
            <div>
              <span className="block text-xs text-[#64748B]">
                {days > 0
                  ? isAr
                    ? `الإجمالي (${days} أيام)`
                    : `Total estimé (${days} jour${days > 1 ? 's' : ''})`
                  : isAr
                    ? 'حدد التواريخ'
                    : 'Dates invalides'}
              </span>
              <span className="tabular-nums text-2xl font-bold text-[#1D4ED8]" dir="ltr">
                {formatMoney(totalMad, currency, lang)}
              </span>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#198E47] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{isAr ? 'تأكيد عبر واتساب' : 'Réserver sur WhatsApp'}</span>
            </button>
          </div>

          {readyUrl && (
            <div
              className="flex flex-col justify-between gap-3 rounded-lg border border-[#1FA855]/45 bg-[#ECFDF3] p-3.5 sm:flex-row sm:items-center"
              role="status"
            >
              <span className="text-xs font-medium text-[#14532D]">
                {isAr
                  ? 'رسالتك جاهزة للإرسال على واتساب.'
                  : 'Votre réservation est prête à être envoyée sur WhatsApp.'}
              </span>
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1FA855] px-4 py-2 text-xs font-semibold text-white hover:bg-[#198E47] whitespace-nowrap shrink-0"
              >
                <span>{isAr ? 'إرسال الآن' : 'Envoyer sur WhatsApp'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
