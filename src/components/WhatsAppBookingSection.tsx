import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_CONFIG, type Currency, type Language } from '../config/agency';
import { FLEET } from '../data/fleet';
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

interface WhatsAppBookingSectionProps {
  lang: Language;
  currency: Currency;
  initialDate: string;
}

export function WhatsAppBookingSection({
  lang,
  currency,
  initialDate,
}: WhatsAppBookingSectionProps) {
  const isAr = lang === 'ar';
  const defaultPickup = initialDate || getTodayIso();
  const [vehicleId, setVehicleId] = useState(FLEET[0].id);
  const selectedVehicle = FLEET.find((v) => v.id === vehicleId) ?? FLEET[0];
  const [variantId, setVariantId] = useState(selectedVehicle.variants?.[0]?.id ?? '');
  const [pickupDate, setPickupDate] = useState(defaultPickup);
  const [returnDate, setReturnDate] = useState(addDaysIso(defaultPickup, 3));
  const [city, setCity] = useState<string>(
    isAr ? AGENCY_CONFIG.citiesAr[0] : AGENCY_CONFIG.cities[0],
  );
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [withDriver, setWithDriver] = useState(false);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialDate && initialDate !== pickupDate) {
      setPickupDate(initialDate);
      if (calculateRentalDays(initialDate, returnDate) <= 0) {
        setReturnDate(addDaysIso(initialDate, 3));
      }
    }
  }, [initialDate]);

  useEffect(() => {
    setVariantId(selectedVehicle.variants?.[0]?.id ?? '');
  }, [vehicleId]);

  useEffect(() => {
    const cityList: readonly string[] = isAr ? AGENCY_CONFIG.citiesAr : AGENCY_CONFIG.cities;
    if (!cityList.includes(city)) {
      setCity(cityList[0]);
    }
  }, [lang]);

  const activeVariant = selectedVehicle.variants?.find((x) => x.id === variantId);
  const unitPriceMad = activeVariant ? activeVariant.priceMad : selectedVehicle.basePriceMad;
  const days = calculateRentalDays(pickupDate, returnDate);
  const totalMad = Math.max(1, days) * unitPriceMad;

  const message = buildWhatsAppMessage({
    vehicle: selectedVehicle,
    variantLabel: activeVariant ? (isAr ? activeVariant.labelAr : activeVariant.labelFr) : undefined,
    unitPriceMad,
    pickupDate,
    returnDate,
    city,
    fullName,
    phone,
    withDriver,
    notes,
    currency,
    lang,
  });

  const waUrl = buildWhatsAppUrl(AGENCY_CONFIG.whatsappNumber, message);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validateBookingInput({
      fullName,
      phone,
      pickupDate,
      returnDate,
      city,
      lang,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }
    setSubmittedUrl(waUrl);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const cities = isAr ? AGENCY_CONFIG.citiesAr : AGENCY_CONFIG.cities;

  return (
    <section
      id="whatsapp"
      className="scroll-mt-20 border-y border-[#D6E1EE] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#16A34A] sm:text-sm">
            {isAr ? 'حجز سريع ومباشر عبر واتساب' : 'Réservation directe par WhatsApp'}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
            {isAr ? 'أكّد طلب الحجز ديالك في دقيقة' : 'Envoyez votre demande de réservation'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            {isAr
              ? 'اختر السيارة والتواريخ، تحقق من الثمن الإجمالي، وأرسل تفاصيل الحجز مباشرة إلى واتساب OUSSA CAR.'
              : 'Sélectionnez le véhicule et vos dates, vérifiez l’estimation, puis transmettez la demande préremplie directement sur WhatsApp.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#D6E1EE] bg-[#F4F7FB] p-6 shadow-[0_6px_24px_-12px_rgba(10,37,64,0.08)] sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="wa-vehicle"
                  className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
                >
                  {isAr ? 'اختر السيارة' : 'Véhicule souhaité'}
                </label>
                <select
                  id="wa-vehicle"
                  value={vehicleId}
                  onChange={(e) => {
                    setVehicleId(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#1D4ED8] focus:outline-none cursor-pointer"
                >
                  {FLEET.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} — {v.priceDisplay} DH / {isAr ? 'يوم' : 'jour'}
                    </option>
                  ))}
                </select>
              </div>

              {selectedVehicle.variants && selectedVehicle.variants.length > 0 && (
                <div className="sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-semibold text-[#0A2540]">
                    {isAr ? 'اختر النسخة / الموديل' : 'Choisissez la version'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedVehicle.variants.map((variant) => {
                      const active = variant.id === variantId;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => {
                            setVariantId(variant.id);
                            setSubmittedUrl(null);
                          }}
                          aria-pressed={active}
                          className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1D4ED8] bg-[#EBF2FC] text-[#1D4ED8]'
                              : 'border-[#CBD5E1] bg-white text-[#475569] hover:border-[#1D4ED8]/50'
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

              <div>
                <label
                  htmlFor="wa-pickup"
                  className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
                >
                  {isAr ? 'تاريخ الاستلام' : 'Date de départ'}
                </label>
                <input
                  id="wa-pickup"
                  type="date"
                  value={pickupDate}
                  onChange={(e) => {
                    setPickupDate(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-return"
                  className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
                >
                  {isAr ? 'تاريخ الإرجاع' : 'Date de retour'}
                </label>
                <input
                  id="wa-return"
                  type="date"
                  value={returnDate}
                  onChange={(e) => {
                    setReturnDate(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {errors.dates && (
                <p className="sm:col-span-2 text-xs font-medium text-rose-600" role="alert">
                  {errors.dates}
                </p>
              )}

              <div className="sm:col-span-2">
                <label
                  htmlFor="wa-city"
                  className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
                >
                  {isAr ? 'مدينة / مكان التسليم' : 'Ville ou lieu de livraison'}
                </label>
                <select
                  id="wa-city"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#1D4ED8] focus:outline-none cursor-pointer"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.city && (
                  <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="wa-name"
                  className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
                >
                  {isAr ? 'الاسم الكامل' : 'Nom complet'}
                </label>
                <input
                  id="wa-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    setSubmittedUrl(null);
                  }}
                  placeholder={isAr ? 'مثال: محمد أمين' : 'Ex: Youssef Benali'}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="wa-phone"
                  className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
                >
                  {isAr ? 'رقم الهاتف / الواتساب' : 'Téléphone / WhatsApp'}
                </label>
                <input
                  id="wa-phone"
                  type="tel"
                  value={phone}
                  dir="ltr"
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    setSubmittedUrl(null);
                  }}
                  placeholder="+212 6 XX XX XX XX"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] placeholder:text-[#94A3B8] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-rose-600" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0A2540] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={withDriver}
                    onChange={(e) => setWithDriver(e.target.checked)}
                    className="h-4 w-4 rounded border-[#CBD5E1] bg-white accent-[#1D4ED8]"
                  />
                  <span>
                    {isAr
                      ? 'طلب سائق خاص (Chauffeur privé)'
                      : 'Ajouter l’option chauffeur privé'}
                  </span>
                </label>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="wa-notes"
                  className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
                >
                  {isAr ? 'ملاحظات إضافية (اختياري)' : 'Remarques ou heure de vol (optionnel)'}
                </label>
                <textarea
                  id="wa-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isAr
                      ? 'مثال: رقم الرحلة أو ساعة التوصيل...'
                      : 'Ex: Numéro de vol, siège bébé, heure de remise...'
                  }
                  className="w-full resize-none rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#D6E1EE] pt-5 sm:flex-row sm:items-center">
              <div>
                <span className="block text-xs text-[#64748B]">
                  {days > 0
                    ? isAr
                      ? `المبلغ التقديري (${days} أيام)`
                      : `Estimation (${days} jour${days > 1 ? 's' : ''})`
                    : isAr
                      ? 'اختر تواريخ صحيحة'
                      : 'Dates à vérifier'}
                </span>
                <span className="tabular-nums text-2xl font-bold text-[#1D4ED8]" dir="ltr">
                  {formatMoney(totalMad, currency, lang)}
                </span>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#198E47] whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>
                  {isAr ? 'تجهيز وإرسال عبر واتساب' : 'Préparer le message WhatsApp'}
                </span>
              </button>
            </div>

            {submittedUrl && (
              <div
                className="mt-5 flex flex-col justify-between gap-3 rounded-lg border border-[#1FA855]/45 bg-[#ECFDF3] p-4 sm:flex-row sm:items-center"
                role="status"
              >
                <p className="text-sm font-medium text-[#14532D]">
                  {isAr
                    ? 'طلبك جاهز! اضغط لفتح محادثة واتساب مباشرة.'
                    : 'Votre demande est prête. Cliquez pour ouvrir la conversation WhatsApp.'}
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#198E47] whitespace-nowrap shrink-0"
                >
                  <span>{isAr ? 'فتح واتساب' : 'Ouvrir WhatsApp'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </form>

          {/* Live WhatsApp Message Preview Card */}
          <div className="flex flex-col rounded-xl border border-[#D6E1EE] bg-[#EBF2FC]/55 p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#CBD8EB] pb-4">
              <div>
                <h3 className="text-base font-semibold text-[#0A2540]">
                  {isAr ? 'معاينة رسالة واتساب' : 'Aperçu du message WhatsApp'}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#1D4ED8] tabular-nums" dir="ltr">
                  {AGENCY_CONFIG.displayPhone}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0A2540] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#16A34A]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? (isAr ? 'تم النسخ' : 'Copié') : isAr ? 'نسخ' : 'Copier'}</span>
              </button>
            </div>

            <pre className="mt-5 flex-1 whitespace-pre-wrap rounded-lg border border-[#D6E1EE] bg-white p-4 font-sans text-xs leading-relaxed text-[#0A2540] sm:text-sm">
              {message}
            </pre>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#1FA855] bg-[#1FA855] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#198E47]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isAr ? 'تواصل مباشر عبر واتساب' : 'Contacter sur WhatsApp'}</span>
              </a>
              <a
                href={`tel:${AGENCY_CONFIG.whatsappNumber}`}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <Phone className="h-4 w-4 text-[#1D4ED8]" />
                <span className="tabular-nums" dir="ltr">
                  {AGENCY_CONFIG.displayPhone}
                </span>
              </a>
              <a
                href={AGENCY_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#BFDBFE] bg-white px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#1D4ED8] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                <span dir="ltr">{AGENCY_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
