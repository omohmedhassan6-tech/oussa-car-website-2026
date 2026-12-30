import { useEffect, useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { AGENCY_CONFIG, type Currency, type Language } from '../config/agency';
import type { Motorcycle } from '../data/motorcycles';
import {
  addDaysIso,
  buildMotorcycleWhatsAppMessage,
  buildWhatsAppUrl,
  calculateRentalDays,
  formatMoney,
  getTodayIso,
  validateBookingInput,
  type ValidationErrors,
} from '../utils/booking';
import { CarImage } from './CarImage';

interface MotorcycleModalProps {
  motorcycle: Motorcycle | null;
  lang: Language;
  currency: Currency;
  initialDate: string;
  onClose: () => void;
}

export function MotorcycleModal({
  motorcycle,
  lang,
  currency,
  initialDate,
  onClose,
}: MotorcycleModalProps) {
  const isAr = lang === 'ar';
  const defaultStart = initialDate || getTodayIso();
  const [pickupDate, setPickupDate] = useState(defaultStart);
  const [returnDate, setReturnDate] = useState(addDaysIso(defaultStart, 3));
  const [city, setCity] = useState<string>(
    isAr ? AGENCY_CONFIG.citiesAr[0] : AGENCY_CONFIG.cities[0],
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [withGear, setWithGear] = useState(true);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!motorcycle) return;
    setPickupDate(defaultStart);
    setReturnDate(addDaysIso(defaultStart, 3));
    setErrors({});
    setReadyUrl(null);
  }, [motorcycle, defaultStart]);

  useEffect(() => {
    if (!motorcycle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [motorcycle, onClose]);

  if (!motorcycle) return null;

  const days = calculateRentalDays(pickupDate, returnDate);
  const totalMad = Math.max(1, days) * motorcycle.priceMad;
  const cities = isAr ? AGENCY_CONFIG.citiesAr : AGENCY_CONFIG.cities;

  const message = buildMotorcycleWhatsAppMessage({
    motorcycleName: motorcycle.name,
    unitPriceMad: motorcycle.priceMad,
    currency,
    pickupDate,
    returnDate,
    city,
    fullName,
    phone,
    withGear,
    notes,
    lang,
  });

  const waUrl = buildWhatsAppUrl(AGENCY_CONFIG.whatsappNumber, message);

  function handleSubmit(e: React.FormEvent) {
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
      aria-labelledby="moto-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#D6E1EE] bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A2540] sm:aspect-[21/9]">
          <CarImage
            src={motorcycle.image}
            alt={motorcycle.name}
            brand={motorcycle.brand}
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
              <p className="text-xs font-semibold text-[#93C5FD]">
                {motorcycle.brand} · <span dir="ltr">{motorcycle.engine}</span>
              </p>
              <h2
                id="moto-modal-title"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {motorcycle.name}
              </h2>
            </div>
            <div className="text-end">
              <span className="tabular-nums text-xl font-bold text-white" dir="ltr">
                {formatMoney(motorcycle.priceMad, currency, lang)}
              </span>
              <span className="block text-xs text-[#DBEAFE]">
                / {isAr ? 'اليوم' : 'jour'}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5 sm:p-6">
          <p className="text-xs text-[#475569]">
            {isAr ? motorcycle.subtitleAr : motorcycle.subtitleFr} ·{' '}
            {isAr ? motorcycle.transmissionAr : motorcycle.transmissionFr}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="moto-pickup"
                className="mb-1 block text-xs font-semibold text-[#0A2540]"
              >
                {isAr ? 'تاريخ الاستلام' : 'Date de départ'}
              </label>
              <input
                id="moto-pickup"
                type="date"
                dir="ltr"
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
                htmlFor="moto-return"
                className="mb-1 block text-xs font-semibold text-[#0A2540]"
              >
                {isAr ? 'تاريخ الإرجاع' : 'Date de retour'}
              </label>
              <input
                id="moto-return"
                type="date"
                dir="ltr"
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
            <label htmlFor="moto-city" className="mb-1 block text-xs font-semibold text-[#0A2540]">
              {isAr ? 'مكان التسليم' : 'Ville de livraison'}
            </label>
            <select
              id="moto-city"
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
              <label htmlFor="moto-name" className="mb-1 block text-xs font-semibold text-[#0A2540]">
                {isAr ? 'الاسم الكامل' : 'Nom complet'}
              </label>
              <input
                id="moto-name"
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
              <label htmlFor="moto-phone" className="mb-1 block text-xs font-semibold text-[#0A2540]">
                {isAr ? 'رقم الهاتف' : 'Téléphone'}
              </label>
              <input
                id="moto-phone"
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
              checked={withGear}
              onChange={(e) => setWithGear(e.target.checked)}
              className="h-4 w-4 rounded accent-[#1D4ED8]"
            />
            <span>
              {isAr ? 'طلب خوذة ومعدات السلامة' : 'Inclure casque et équipement'}
            </span>
          </label>

          <div>
            <label htmlFor="moto-notes" className="mb-1 block text-xs font-semibold text-[#0A2540]">
              {isAr ? 'ملاحظات (اختياري)' : 'Remarques (optionnel)'}
            </label>
            <textarea
              id="moto-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isAr ? 'مثال: مقاس الخوذة، حقائب جانبية...' : 'Ex: Taille casque, top-case, heure...'
              }
              className="w-full resize-none rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
          </div>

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
                  ? 'رسالتك جاهزة للإرسال إلى واتساب OUSSA CAR.'
                  : 'Votre demande moto est prête à être envoyée sur WhatsApp.'}
              </span>
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1FA855] px-4 py-2 text-xs font-semibold text-white hover:bg-[#198E47] whitespace-nowrap shrink-0"
              >
                <span>{isAr ? 'فتح واتساب' : 'Ouvrir WhatsApp'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
