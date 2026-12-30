export type Language = 'fr' | 'ar';
export type Currency = 'MAD' | 'EUR' | 'USD';

export const AGENCY_CONFIG = {
  name: 'OUSSA CAR',
  taglineFr: 'Location de Voitures & Motos',
  taglineAr: 'كراء السيارات والدراجات النارية',
  whatsappNumber: '212667273196',
  displayPhone: '+212 6 67 27 31 96',
  instagramHandle: '@oussa_cars',
  instagramUrl: 'https://www.instagram.com/oussa_cars?avpt=MWRhcjZzOTQ3Y21ueg==',
  email: 'contact@oussacar.ma',
  officialFlyerPath: '/assets/aistudio/IMG-20261228-WA0020_a327e4a8.jpg',
  heroImagePath: '/src/assets/images/hero_g63_blue_2025_1798581469918.jpg',
  cities: [
    'Casablanca (Aéroport Mohammed V)',
    'Marrakech (Aéroport Menara)',
    'Rabat',
    'Tanger',
    'Agadir',
    'Fès',
    'Kénitra / Autre ville',
  ],
  citiesAr: [
    'الدار البيضاء (مطار محمد الخامس)',
    'مراكش (مطار المنارة)',
    'الرباط',
    'طنجة',
    'أكادير',
    'فاس',
    'القنيطرة / مدينة أخرى',
  ],
} as const;

export const CURRENCY_RATES: Record<Currency, number> = {
  MAD: 1,
  EUR: 0.092,
  USD: 0.1,
};

export interface PolicyItem {
  id: string;
  labelFr: string;
  labelAr: string;
  contentFr: string[];
  contentAr: string[];
}

export const POLICIES: PolicyItem[] = [
  {
    id: 'cgv',
    labelFr: 'Conditions générales de location',
    labelAr: 'الشروط العامة للكراء',
    contentFr: [
      'Âge minimum requis : 21 ans pour la gamme économique et 25 ans pour les véhicules SUV et Luxe, avec un permis de conduire valide depuis au moins 2 ans.',
      'Pièces demandées : Carte nationale (CIN) ou passeport valide, permis de conduire original et contrat signé à la remise des clés.',
      'Le tarif affiché est calculé par tranche de 24 heures et inclut le kilométrage illimité sur l’ensemble des véhicules standards.',
    ],
    contentAr: [
      'السن الأدنى المطلوب: 21 سنة للسيارات الاقتصادية و25 سنة لسيارات الدفع الرباعي والفخمة، مع رخصة سياقة صالحة لمدة لا تقل عن سنتين.',
      'الوثائق المطلوبة: البطاقة الوطنية أو جواز السفر ساري المفعول، رخصة السياقة الأصلية وتوقيع العقد عند استلام المفاتيح.',
      'السعر المعروض محسوب لكل 24 ساعة ويشمل كيلومتراج غير محدود على جميع السيارات.',
    ],
  },
  {
    id: 'assurance',
    labelFr: 'Conditions · Assurance & caution',
    labelAr: 'شروط التأمين والضمانة',
    contentFr: [
      'Tous les véhicules OUSSA CAR sont couverts par une assurance location conforme à la réglementation marocaine.',
      'Une caution remboursable (empreinte bancaire, chèque ou espèces selon le véhicule) est demandée lors de la livraison et restituée intégralement au retour.',
      'En cas d’assistance ou de souci technique, notre équipe reste joignable sur WhatsApp pour intervenir rapidement.',
    ],
    contentAr: [
      'جميع سيارات OUSSA CAR مؤمّنة بتأمين خاص بكراء السيارات وفق القوانين المعمول بها في المغرب.',
      'تُطلب ضمانة مستردة (بطاقة بنكية أو نقداً حسب نوع السيارة) عند التسليم وتُعاد بالكامل عند إرجاع السيارة.',
      'في حالة أي عطل أو مساعدة على الطريق، فريقنا متاح عبر واتساب للتدخل السريع.',
    ],
  },
  {
    id: 'livraison',
    labelFr: 'Conditions · Livraison & aéroports',
    labelAr: 'شروط التوصيل والمطارات',
    contentFr: [
      'Livraison disponible à l’aéroport, à la gare, à votre hôtel ou directement à domicile selon votre ville.',
      'Un léger supplément peut s’appliquer pour les livraisons nocturnes ou hors périmètre urbain ; le montant exact vous est confirmé par WhatsApp avant validation.',
      'L’état des lieux complet (photos + niveau de carburant) est réalisé ensemble à la remise et au retour.',
    ],
    contentAr: [
      'التوصيل متوفر في المطار، محطة القطار، الفندق أو أمام المنزل حسب مدينتك.',
      'قد تُطبق رسوم بسيطة على التوصيل الليلي أو خارج المدينة، ويتم تأكيد السعر النهائي عبر واتساب قبل الحجز.',
      'يتم فحص السيارة معاً (صور + مستوى الوقود) عند الاستلام وعند الإرجاع.',
    ],
  },
  {
    id: 'chauffeur',
    labelFr: 'Conditions · Chauffeur privé',
    labelAr: 'شروط السائق الخاص',
    contentFr: [
      'Service de chauffeur privé disponible pour les transferts aéroport, déplacements professionnels, événements et mariages.',
      'Véhicules avec chauffeur disponibles : Mercedes Class S, Class E, Class C, G63 AMG, Range Rover Sport, Porsche Panamera.',
      'Devis immédiat sur WhatsApp en précisant la date, l’horaire et l’itinéraire souhaité.',
    ],
    contentAr: [
      'خدمة السائق الخاص متوفرة للتوصيل من وإلى المطار، الرحلات المهنية، المناسبات والأعراس.',
      'السيارات المتوفرة مع سائق: مرسيدس S و E و C و G63 AMG، رانج روفر سبورت، بورش باناميرا.',
      'احصل على تسعيرة فورية عبر واتساب بتحديد التاريخ، التوقيت والمسار.',
    ],
  },
  {
    id: 'annulation',
    labelFr: 'Annulation et modification',
    labelAr: 'الإلغاء والتعديل',
    contentFr: [
      'Modification des dates gratuite sous réserve de disponibilité du véhicule souhaité.',
      'Annulation flexible sans frais jusqu’à 48 heures avant l’heure de prise en charge convenue.',
    ],
    contentAr: [
      'تعديل تواريخ الحجز مجاني حسب توفر السيارة المطلوبة.',
      'إلغاء مرن بدون رسوم حتى 48 ساعة قبل موعد استلام السيارة المتفق عليه.',
    ],
  },
  {
    id: 'confidentialite',
    labelFr: 'Confidentialité',
    labelAr: 'الخصوصية',
    contentFr: [
      'Les informations saisies dans le formulaire servent uniquement à préparer votre message de réservation WhatsApp. Aucune donnée personnelle n’est vendue ni transmise à des tiers.',
    ],
    contentAr: [
      'المعلومات التي تدخلها في النموذج تُستخدم فقط لتجهيز رسالة الحجز عبر واتساب ولا يتم مشاركتها مع أي طرف ثالث.',
    ],
  },
  {
    id: 'mentions',
    labelFr: 'Mentions légales',
    labelAr: 'بيانات قانونية',
    contentFr: [
      'OUSSA CAR — Agence de location de voitures courtes et moyennes durées au Maroc.',
      'Les tarifs indiqués sont exprimés en dirhams marocains (DH / MAD) par jour. Conversions EUR / USD fournies à titre indicatif.',
    ],
    contentAr: [
      'OUSSA CAR — وكالة كراء السيارات لمدة قصيرة ومتوسطة في المغرب.',
      'الأسعار معروضة بالدرهم المغربي (DH / MAD) لليوم الواحد. التحويل إلى اليورو أو الدولار هو تقريبي للاسترشاد فقط.',
    ],
  },
];
