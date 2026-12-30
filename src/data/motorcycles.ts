export interface Motorcycle {
  id: string;
  brand: string;
  name: string;
  subtitleFr: string;
  subtitleAr: string;
  engine: string;
  transmissionFr: string;
  transmissionAr: string;
  priceMad: number;
  priceDisplay: string;
  image: string;
  featured?: boolean;
}

export const MOTORCYCLES: Motorcycle[] = [
  {
    id: 'yamaha-tenere-700',
    brand: 'Yamaha',
    name: 'Yamaha Ténéré 700',
    subtitleFr: 'Rallye Raid & Pistes · 2026',
    subtitleAr: 'تينييري 700 رالي والطرق الوعرة · 2026',
    engine: '689 cc',
    transmissionFr: 'Manuelle 6 rapports',
    transmissionAr: 'يدوي 6 سرعات',
    priceMad: 900,
    priceDisplay: '900',
    image: '/src/assets/images/tenere_2026_1798626430727.jpg',
  },
  {
    id: 'honda-x-adv',
    brand: 'Honda',
    name: 'Honda X-ADV',
    subtitleFr: 'Maxi-Scooter Aventure Urbain · 2026',
    subtitleAr: 'ماكسي سكوتر هجين للمدينة والمغامرة · 2026',
    engine: '745 cc',
    transmissionFr: 'Automatique DCT',
    transmissionAr: 'أوتوماتيك DCT',
    priceMad: 1000,
    priceDisplay: '1 000',
    image: '/src/assets/images/xadv_2026_1798626430497.jpg',
  },
  {
    id: 'yamaha-tmax',
    brand: 'Yamaha',
    name: 'Yamaha TMAX',
    subtitleFr: 'Maxi-Scooter Sport Tech MAX · 2026',
    subtitleAr: 'تي ماكس رياضي فاخر · 2026',
    engine: '560 cc',
    transmissionFr: 'Automatique CVT',
    transmissionAr: 'أوتوماتيك CVT',
    priceMad: 1000,
    priceDisplay: '1 000',
    image: '/src/assets/images/tmax_2026_1798626431958.jpg',
    featured: true,
  },
  {
    id: 'honda-africa-twin',
    brand: 'Honda',
    name: 'Honda Africa Twin',
    subtitleFr: 'Adventure Sports · 2026',
    subtitleAr: 'أفريكا توين أدفنتشر سبورت · 2026',
    engine: '1100 cc',
    transmissionFr: 'DCT / Manuelle',
    transmissionAr: 'أوتوماتيك DCT / يدوي',
    priceMad: 1500,
    priceDisplay: '1 500',
    image: '/src/assets/images/africa_twin_2026_1798626433477.jpg',
  },
  {
    id: 'bmw-gs-1300',
    brand: 'BMW Motorrad',
    name: 'BMW R 1300 GS',
    subtitleFr: 'Trail Touring Grand Voyage · 2026',
    subtitleAr: 'دراجة مغامرات وسفر فاخرة · 2026',
    engine: '1300 cc',
    transmissionFr: 'Manuelle 6 rapports',
    transmissionAr: 'يدوي 6 سرعات',
    priceMad: 1800,
    priceDisplay: '1 800',
    image: '/src/assets/images/gs1300_x_2026_1798626448567.jpg',
    featured: true,
  },
];
