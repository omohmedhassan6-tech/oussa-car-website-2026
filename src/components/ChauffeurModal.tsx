import { useEffect, useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { AGENCY_CONFIG, type Language } from '../config/agency';
import { buildChauffeurMessage, buildWhatsAppUrl, getTodayIso } from '../utils/booking';

interface ChauffeurModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

const CHAUFFEUR_MODELS = [
  'Mercedes Class S',
  'Mercedes Class E',
  'Mercedes Class G63 AMG',
  'Range Rover Sport',
  'Porsche Panamera',
  'Mercedes Class C',
];

export function ChauffeurModal({ open, lang, onClose }: ChauffeurModalProps) {
  const isAr = lang === 'ar';
  const [vehicleName, setVehicleName] = useState(CHAUFFEUR_MODELS[0]);
  const [date, setDate] = useState(getTodayIso());
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [passengers, setPassengers] = useState(2);
  const [error, setError] = useState('');
  const [waUrl, setWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || phone.replace(/\D/g, '').length < 8 || !pickupLocation.trim()) {
      setError(
        isAr
          ? 'يرجى إدخال الاسم، رقم الهاتف ومكان الانطلاق.'
          : 'Veuillez renseigner votre nom, téléphone et lieu de départ.',
      );
      setWaUrl(null);
      return;
    }
    setError('');
    const msg = buildChauffeurMessage({
      vehicleName,
      date,
      pickupLocation,
      dropoffLocation: dropoffLocation || (isAr ? 'حسب الاتفاق' : 'À définir'),
      fullName,
      phone,
      passengers,
      lang,
    });
    setWaUrl(buildWhatsAppUrl(AGENCY_CONFIG.whatsappNumber, msg));
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0A2540]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chauffeur-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-2xl border border-[#D6E1EE] bg-white p-6 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              {isAr ? 'خدمة VIP' : 'Service VIP'}
            </p>
            <h2 id="chauffeur-title" className="font-display text-2xl font-bold text-[#0A2540]">
              {isAr ? 'حجز سائق خاص' : 'Chauffeur privé'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F7FB] text-[#0A2540] transition-colors hover:bg-[#1D4ED8] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="ch-model" className="mb-1 block text-xs font-semibold text-[#0A2540]">
              {isAr ? 'السيارة المطلوبة' : 'Véhicule souhaité'}
            </label>
            <select
              id="ch-model"
              value={vehicleName}
              onChange={(e) => setVehicleName(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            >
              {CHAUFFEUR_MODELS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ch-date" className="mb-1 block text-xs font-semibold text-[#0A2540]">
                {isAr ? 'التاريخ' : 'Date'}
              </label>
              <input
                id="ch-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] tabular-nums focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ch-pax" className="mb-1 block text-xs font-semibold text-[#0A2540]">
                {isAr ? 'عدد الركاب' : 'Passagers'}
              </label>
              <input
                id="ch-pax"
                type="number"
                min={1}
                max={7}
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value) || 1)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] tabular-nums focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ch-from" className="mb-1 block text-xs font-semibold text-[#0A2540]">
              {isAr ? 'مكان الانطلاق' : 'Lieu de départ'}
            </label>
            <input
              id="ch-from"
              type="text"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              placeholder={isAr ? 'مثال: مطار مراكش' : 'Ex: Aéroport Mohammed V'}
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ch-to" className="mb-1 block text-xs font-semibold text-[#0A2540]">
              {isAr ? 'الوجهة' : 'Destination'}
            </label>
            <input
              id="ch-to"
              type="text"
              value={dropoffLocation}
              onChange={(e) => setDropoffLocation(e.target.value)}
              placeholder={isAr ? 'مثال: الفندق / وسط المدينة' : 'Ex: Hôtel, Rabat, Marrakech...'}
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="ch-name" className="mb-1 block text-xs font-semibold text-[#0A2540]">
                {isAr ? 'الاسم الكامل' : 'Nom complet'}
              </label>
              <input
                id="ch-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ch-phone" className="mb-1 block text-xs font-semibold text-[#0A2540]">
                {isAr ? 'رقم الهاتف' : 'Téléphone'}
              </label>
              <input
                id="ch-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+212 6 XX XX XX XX"
                className="w-full rounded-lg border border-[#CBD5E1] bg-[#F4F7FB] px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#94A3B8] tabular-nums focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#198E47] cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{isAr ? 'طلب تسعيرة عبر واتساب' : 'Demander un devis WhatsApp'}</span>
          </button>

          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#1FA855]/50 bg-[#ECFDF3] px-4 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#1FA855] hover:text-white"
            >
              <span>{isAr ? 'فتح محادثة واتساب' : 'Ouvrir WhatsApp'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </form>
      </div>
    </div>
  );
}
