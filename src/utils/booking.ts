import { CURRENCY_RATES, type Currency, type Language } from '../config/agency';
import type { BrandId, Vehicle, VehicleCategory } from '../data/fleet';

export interface BookingInput {
  vehicle: Vehicle;
  variantLabel?: string;
  unitPriceMad: number;
  pickupDate: string;
  returnDate: string;
  city: string;
  fullName: string;
  phone: string;
  withDriver?: boolean;
  notes?: string;
  currency: Currency;
  lang: Language;
}

export interface ValidationErrors {
  fullName?: string;
  phone?: string;
  dates?: string;
  city?: string;
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

export function calculateRentalDays(pickupDate: string, returnDate: string): number {
  if (!pickupDate || !returnDate) return 0;
  const start = new Date(`${pickupDate}T00:00:00`).getTime();
  const end = new Date(`${returnDate}T00:00:00`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    return 0;
  }
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

export function convertFromMad(amountMad: number, currency: Currency): number {
  if (currency === 'MAD') return Math.round(amountMad);
  return Math.round(amountMad * CURRENCY_RATES[currency]);
}

export function formatMoney(amountMad: number, currency: Currency, lang: Language = 'fr'): string {
  const value = convertFromMad(amountMad, currency);
  const formatted = value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (currency === 'MAD') return lang === 'ar' ? `${formatted} د.م` : `${formatted} DH`;
  if (currency === 'EUR') return `${formatted} €`;
  return `$${formatted}`;
}

export function formatVehiclePriceDisplay(
  vehicle: Vehicle,
  currency: Currency,
  lang: Language = 'fr',
): string {
  if (vehicle.variants && vehicle.variants.length >= 2) {
    const uniquePrices = Array.from(new Set(vehicle.variants.map((v) => v.priceMad))).sort(
      (a, b) => a - b,
    );
    if (uniquePrices.length >= 2) {
      const low = convertFromMad(uniquePrices[0], currency)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      const high = formatMoney(uniquePrices[uniquePrices.length - 1], currency, lang);
      return `${low} / ${high}`;
    }
  }
  return formatMoney(vehicle.basePriceMad, currency, lang);
}

export function filterFleet(
  vehicles: Vehicle[],
  opts: {
    brand: BrandId | 'ALL';
    category: VehicleCategory | 'ALL';
    search: string;
    sort: 'featured' | 'price-asc' | 'price-desc';
  },
): Vehicle[] {
  const q = opts.search.trim().toLowerCase();
  const filtered = vehicles.filter((v) => {
    if (opts.brand !== 'ALL' && v.brand !== opts.brand) return false;
    if (opts.category !== 'ALL' && v.category !== opts.category) return false;
    if (q) {
      const hay = `${v.brand} ${v.name} ${v.subtitleFr} ${v.subtitleAr} ${v.priceDisplay}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (opts.sort === 'price-asc') {
    return [...filtered].sort((a, b) => a.basePriceMad - b.basePriceMad);
  }
  if (opts.sort === 'price-desc') {
    return [...filtered].sort((a, b) => b.basePriceMad - a.basePriceMad);
  }
  return [...filtered].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export function validateBookingInput(input: {
  fullName: string;
  phone: string;
  pickupDate: string;
  returnDate: string;
  city: string;
  lang: Language;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  const isAr = input.lang === 'ar';

  if (input.fullName.trim().length < 2) {
    errors.fullName = isAr ? 'يرجى إدخال الاسم الكامل' : 'Veuillez saisir votre nom complet.';
  }

  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 8) {
    errors.phone = isAr
      ? 'يرجى إدخال رقم هاتف صحيح'
      : 'Veuillez indiquer un numéro de téléphone valide.';
  }

  const days = calculateRentalDays(input.pickupDate, input.returnDate);
  if (days <= 0) {
    errors.dates = isAr
      ? 'تاريخ الإرجاع يجب أن يكون بعد تاريخ الاستلام'
      : 'La date de retour doit être postérieure au départ.';
  }

  if (!input.city.trim()) {
    errors.city = isAr ? 'يرجى اختيار مدينة التسليم' : 'Veuillez choisir une ville de livraison.';
  }

  return errors;
}

export function buildWhatsAppMessage(input: BookingInput): string {
  const days = Math.max(1, calculateRentalDays(input.pickupDate, input.returnDate));
  const totalMad = days * input.unitPriceMad;
  const variantLine = input.variantLabel ? ` (${input.variantLabel})` : '';
  const unitText = formatMoney(input.unitPriceMad, 'MAD', input.lang);
  const totalText = formatMoney(totalMad, 'MAD', input.lang);
  const convertedNote =
    input.currency !== 'MAD' ? ` (~${formatMoney(totalMad, input.currency, input.lang)})` : '';

  if (input.lang === 'ar') {
    const lines = [
      'السلام عليكم OUSSA CAR،',
      'أرغب في حجز السيارة التالية:',
      `السيارة: ${input.vehicle.name}${variantLine}`,
      `الثمن لليوم: ${unitText}`,
      `من: ${input.pickupDate} إلى: ${input.returnDate} (${days} أيام)`,
      `المبلغ التقديري: ${totalText}${convertedNote}`,
      `مكان التسليم: ${input.city}`,
      input.withDriver ? 'الخدمة: مع سائق خاص' : 'الخدمة: بدون سائق',
      `الاسم: ${input.fullName.trim() || '—'}`,
      `الهاتف: ${input.phone.trim() || '—'}`,
    ];
    if (input.notes?.trim()) {
      lines.push(`ملاحظات: ${input.notes.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Bonjour OUSSA CAR,',
    'Je souhaite réserver le véhicule suivant :',
    `Véhicule : ${input.vehicle.name}${variantLine}`,
    `Tarif / jour : ${unitText}`,
    `Du : ${input.pickupDate} au ${input.returnDate} (${days} jour${days > 1 ? 's' : ''})`,
    `Total estimé : ${totalText}${convertedNote}`,
    `Livraison : ${input.city}`,
    input.withDriver ? 'Option : Avec chauffeur privé' : 'Option : Sans chauffeur',
    `Nom : ${input.fullName.trim() || '—'}`,
    `Téléphone : ${input.phone.trim() || '—'}`,
  ];
  if (input.notes?.trim()) {
    lines.push(`Remarques : ${input.notes.trim()}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildChauffeurMessage(input: {
  vehicleName: string;
  date: string;
  pickupLocation: string;
  dropoffLocation: string;
  fullName: string;
  phone: string;
  passengers: number;
  lang: Language;
}): string {
  if (input.lang === 'ar') {
    return [
      'السلام عليكم OUSSA CAR،',
      'أطلب خدمة سائق خاص (Chauffeur privé):',
      `السيارة المطلوبة: ${input.vehicleName}`,
      `التاريخ: ${input.date}`,
      `من: ${input.pickupLocation}`,
      `إلى: ${input.dropoffLocation}`,
      `عدد الركاب: ${input.passengers}`,
      `الاسم: ${input.fullName.trim()}`,
      `الهاتف: ${input.phone.trim()}`,
    ].join('\n');
  }
  return [
    'Bonjour OUSSA CAR,',
    'Je souhaite réserver un chauffeur privé :',
    `Véhicule souhaité : ${input.vehicleName}`,
    `Date : ${input.date}`,
    `Départ : ${input.pickupLocation}`,
    `Destination : ${input.dropoffLocation}`,
    `Passagers : ${input.passengers}`,
    `Nom : ${input.fullName.trim()}`,
    `Téléphone : ${input.phone.trim()}`,
  ].join('\n');
}

export function buildMotorcycleWhatsAppMessage(input: {
  motorcycleName: string;
  unitPriceMad?: number;
  currency?: Currency;
  pickupDate: string;
  returnDate: string;
  city: string;
  fullName: string;
  phone: string;
  withGear?: boolean;
  notes?: string;
  lang: Language;
}): string {
  const days = Math.max(1, calculateRentalDays(input.pickupDate, input.returnDate));
  const currency = input.currency ?? 'MAD';
  const hasPrice = typeof input.unitPriceMad === 'number' && input.unitPriceMad > 0;
  const totalMad = hasPrice ? days * input.unitPriceMad! : 0;
  const unitText = hasPrice ? formatMoney(input.unitPriceMad!, 'MAD', input.lang) : '';
  const totalText = hasPrice ? formatMoney(totalMad, 'MAD', input.lang) : '';
  const convertedNote =
    hasPrice && currency !== 'MAD' ? ` (~${formatMoney(totalMad, currency, input.lang)})` : '';

  if (input.lang === 'ar') {
    const lines = [
      'السلام عليكم OUSSA CAR،',
      'أرغب في حجز الدراجة النارية التالية:',
      `الدراجة: ${input.motorcycleName}`,
    ];
    if (hasPrice) {
      lines.push(`الثمن لليوم: ${unitText}`);
    }
    lines.push(`من: ${input.pickupDate} إلى: ${input.returnDate} (${days} أيام)`);
    if (hasPrice) {
      lines.push(`المبلغ التقديري: ${totalText}${convertedNote}`);
    }
    lines.push(
      `مدينة التسليم: ${input.city}`,
      input.withGear ? 'التجهيزات: مع خوذة / معدات السلامة' : 'التجهيزات: بدون تجهيزات إضافية',
      `الاسم: ${input.fullName.trim() || '—'}`,
      `الهاتف: ${input.phone.trim() || '—'}`,
    );
    if (input.notes?.trim()) {
      lines.push(`ملاحظات: ${input.notes.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Bonjour OUSSA CAR,',
    'Je souhaite réserver la moto suivante :',
    `Moto : ${input.motorcycleName}`,
  ];
  if (hasPrice) {
    lines.push(`Tarif / jour : ${unitText}`);
  }
  lines.push(`Du : ${input.pickupDate} au ${input.returnDate} (${days} jour${days > 1 ? 's' : ''})`);
  if (hasPrice) {
    lines.push(`Total estimé : ${totalText}${convertedNote}`);
  }
  lines.push(
    `Livraison : ${input.city}`,
    input.withGear ? 'Équipement : Avec casque / équipement' : 'Équipement : Sans équipement supplémentaire',
    `Nom : ${input.fullName.trim() || '—'}`,
    `Téléphone : ${input.phone.trim() || '—'}`,
  );
  if (input.notes?.trim()) {
    lines.push(`Remarques : ${input.notes.trim()}`);
  }
  return lines.join('\n');
}

