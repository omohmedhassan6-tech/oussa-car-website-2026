import { Instagram, Mail, MessageCircle, Phone, ShieldCheck, UserCheck } from 'lucide-react';
import { AGENCY_CONFIG, POLICIES, type Language, type PolicyItem } from '../config/agency';
import { BrandLogo3D } from './BrandLogo3D';

interface TrustAndFooterProps {
  lang: Language;
  onSelectPolicy: (policy: PolicyItem) => void;
  onOpenChauffeur: () => void;
}

export function TrustAndFooter({
  lang,
  onSelectPolicy,
  onOpenChauffeur,
}: TrustAndFooterProps) {
  const isAr = lang === 'ar';

  return (
    <>
      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#D4AF6A] sm:text-sm">
              {isAr ? 'خدمات OUSSA CAR' : 'Nos engagements'}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-4xl">
              {isAr ? 'احجز بكل ثقة ووضوح' : 'Réserver en confiance'}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A7B3] sm:text-base">
              {isAr
                ? 'أثمنة شفافة بدون مصاريف مخفية، توصيل سريع للمطارات والمدن، ومرافقة مباشرة عبر واتساب طيلة مدة الكراء.'
                : 'Tarifs par jour sans frais cachés, livraison à l’aéroport ou à domicile et accompagnement direct par WhatsApp durant toute la location.'}
            </p>

            <button
              type="button"
              onClick={onOpenChauffeur}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D4AF6A]/60 bg-[#D4AF6A]/10 px-5 py-2.5 text-sm font-semibold text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A] hover:text-[#0C0F14] cursor-pointer"
            >
              <UserCheck className="h-4 w-4" />
              <span>{isAr ? 'طلب سائق خاص (VIP)' : 'Demander un chauffeur privé'}</span>
            </button>
          </div>

          <div className="divide-y divide-[#2A313E] border-y border-[#2A313E] lg:col-span-7">
            <div className="py-6">
              <h3 className="text-base font-semibold text-[#F5F2EB]">
                {isAr ? '01. كيلومتراج غير محدود' : '01. Kilométrage illimité'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
                {isAr
                  ? 'تنقل بحرية بين جميع المدن المغربية (الدار البيضاء، مراكش، الرباط، طنجة، أكادير) دون احتساب رسوم إضافية على المسافة.'
                  : 'Parcourez le Maroc librement sans surcoût au kilomètre sur nos gammes économiques, citadines et SUV.'}
              </p>
            </div>
            <div className="py-6">
              <h3 className="text-base font-semibold text-[#F5F2EB]">
                {isAr ? '02. توصيل متوفر للمطارات والفنادق' : '02. Livraison disponible'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
                {isAr
                  ? 'استلم سيارتك فور وصولك للمطار أو في عنوانك، مع فحص شامل وتوقيع العقد في بضع دقائق.'
                  : 'Remise et récupération à l’aéroport, à la gare, à l’hôtel ou à votre adresse selon votre emploi du temps.'}
              </p>
            </div>
            <div className="py-6">
              <h3 className="text-base font-semibold text-[#F5F2EB]">
                {isAr ? '03. أسطول متنوع وحديث (2023–2025)' : '03. Flotte récente et entretenue'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
                {isAr
                  ? 'من سيارات المدينة الاقتصادية ابتداءً من 300 د.م إلى سيارات الفخامة والرياضة مثل G63 AMG وPorsche Panamera.'
                  : 'Des citadines dès 300 DH/jour aux modèles prestige 2023–2025 (Evoque, Touareg, Duster, Class S, G63 AMG, Panamera).'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer echoing Sabor Voyage screenshot layout & legal links */}
      <footer className="border-t border-[#2A313E] bg-[#090B0F] pb-24 pt-14 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandLogo3D variant="footer" />
              <p className="mt-2 text-xs text-[#A1A7B3]">
                {isAr ? AGENCY_CONFIG.taglineAr : AGENCY_CONFIG.taglineFr}
              </p>
              <div className="mt-5 flex flex-col gap-2.5 text-sm text-[#D8D4CB]">
                <a
                  href={`tel:${AGENCY_CONFIG.whatsappNumber}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#D4AF6A] w-fit"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 text-[#D4AF6A]" />
                  <span className="tabular-nums">{AGENCY_CONFIG.displayPhone}</span>
                </a>
                <a
                  href={`mailto:${AGENCY_CONFIG.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#D4AF6A] w-fit"
                >
                  <Mail className="h-4 w-4 text-[#D4AF6A]" />
                  <span>{AGENCY_CONFIG.email}</span>
                </a>
                <a
                  href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#1FA855] transition-colors hover:text-[#2CC869] w-fit"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isAr ? 'مراسلة عبر واتساب' : 'Écrire sur WhatsApp'}</span>
                </a>
                <a
                  href={AGENCY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D4AF6A] transition-colors hover:text-[#E4C484] w-fit"
                >
                  <Instagram className="h-4 w-4" />
                  <span dir="ltr">{AGENCY_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-7">
              <h3 className="text-base font-semibold text-[#F5F2EB]">
                {isAr ? 'احجز بكل ثقة' : 'Réserver en confiance'}
              </h3>
              <p className="mt-2 text-xs text-[#A1A7B3]">
                {isAr
                  ? 'دفع آمن أو نقداً عند التسليم · إمكانية دفع تسبيق 30%'
                  : 'Paiement sécurisé 3-D Secure ou à la livraison · Acompte de 30 % possible'}
              </p>
              <ul className="mt-4 space-y-2">
                {POLICIES.map((policy) => (
                  <li key={policy.id}>
                    <button
                      type="button"
                      onClick={() => onSelectPolicy(policy)}
                      className="text-start text-sm text-[#D8D4CB] underline decoration-[#D4AF6A]/45 underline-offset-4 transition-colors hover:text-[#D4AF6A] cursor-pointer"
                    >
                      {isAr ? policy.labelAr : policy.labelFr}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Secure Payment Strip inspired by Sabor Voyage screenshot */}
          <div className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-[#2A313E] pt-8">
            <div className="inline-flex flex-wrap items-center justify-center gap-4 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-[#141922]">
              <span className="inline-flex items-center gap-1.5 text-[#141922]">
                <ShieldCheck className="h-4 w-4 text-[#1E3A8A]" />
                <span>
                  {isAr ? 'موقع آمن 3D Secure' : 'Ce site est sécurisé 3D Secure'}
                </span>
              </span>
              <span className="font-bold tracking-tight text-[#1D4ED8]">Payzone</span>
              <span className="font-extrabold italic tracking-tight text-[#1E3A8A]">VISA</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#141922]">
                <span className="inline-block h-3.5 w-3.5 rounded-full bg-[#EB001B]" aria-hidden="true" />
                <span className="-ms-2 inline-block h-3.5 w-3.5 rounded-full bg-[#F79E1B]/90" aria-hidden="true" />
                <span>Mastercard</span>
              </span>
              <span className="rounded bg-[#141922] px-2 py-0.5 text-[11px] font-bold tracking-wide text-white">
                CMI
              </span>
            </div>

            <p className="mt-3 text-xs text-[#A1A7B3]">
              © {new Date().getFullYear()} {AGENCY_CONFIG.name} ·{' '}
              {isAr ? 'كراء السيارات بالمغرب' : 'Location de voitures au Maroc'}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
