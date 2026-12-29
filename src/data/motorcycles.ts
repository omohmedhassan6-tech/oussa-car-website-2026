export interface Motorcycle {
  id: string;
  brand: string;
  name: string;
  subtitleFr: string;
  subtitleAr: string;
  engine: string;
  transmissionFr: string;
  transmissionAr: string;
  image: string;
  featured?: boolean;
}

export const MOTORCYCLES: Motorcycle[] = [
  {
    id: 'bmw-gs-1300',
    brand: 'BMW Motorrad',
    name: 'BMW R 1300 GS',
    subtitleFr: 'Trail Touring Grand Voyage · Boxer',
    subtitleAr: 'دراجة مغامرات وسفر فاخرة · Boxer',
    engine: '1300 cc',
    transmissionFr: 'Manuelle 6 rapports',
    transmissionAr: 'يدوي 6 سرعات',
    image: '/src/assets/images/moto_bmw_gs1300_1798498591950.jpg',
    featured: true,
  },
  {
    id: 'honda-africa-twin',
    brand: 'Honda',
    name: 'Honda Africa Twin',
    subtitleFr: 'Aventure & Longue Distance',
    subtitleAr: 'أفريكا توين للمغامرات والمسافات الطويلة',
    engine: '1100 cc',
    transmissionFr: 'DCT / Manuelle',
    transmissionAr: 'أوتوماتيك DCT / يدوي',
    image: '/src/assets/images/moto_honda_africa_twin_1798498472969.jpg',
    featured: true,
  },
  {
    id: 'honda-x-adv',
    brand: 'Honda',
    name: 'Honda X-ADV',
    subtitleFr: 'Maxi-Scooter Aventure Urbain',
    subtitleAr: 'ماكسي سكوتر هجين للمدينة والمغامرة',
    engine: '745 cc',
    transmissionFr: 'Automatique DCT',
    transmissionAr: 'أوتوماتيك DCT',
    image: '/src/assets/images/moto_honda_xadv_1798498471682.jpg',
  },
  {
    id: 'yamaha-tmax',
    brand: 'Yamaha',
    name: 'Yamaha TMAX',
    subtitleFr: 'Maxi-Scooter Sport Tech MAX',
    subtitleAr: 'تي ماكس رياضي أنيق',
    engine: '560 cc',
    transmissionFr: 'Automatique CVT',
    transmissionAr: 'أوتوماتيك CVT',
    image: '/src/assets/images/moto_yamaha_tmax_1798498591347.jpg',
  },
  {
    id: 'yamaha-tenere-700',
    brand: 'Yamaha',
    name: 'Yamaha Ténéré 700',
    subtitleFr: 'Rallye Raid & Pistes',
    subtitleAr: 'تينييري 700 رالي والطرق الوعرة',
    engine: '689 cc',
    transmissionFr: 'Manuelle 6 rapports',
    transmissionAr: 'يدوي 6 سرعات',
    image: '/src/assets/images/moto_yamaha_tenere700_1798498472096.jpg',
  },
];
