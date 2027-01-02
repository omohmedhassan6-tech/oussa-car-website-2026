import test from 'node:test';
import assert from 'node:assert/strict';
import { AGENCY_CONFIG } from '../config/agency';
import { FLEET } from '../data/fleet';
import { MOTORCYCLES } from '../data/motorcycles';
import {
  buildMotorcycleWhatsAppMessage,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateRentalDays,
  convertFromMad,
  filterFleet,
  formatMoney,
  formatVehiclePriceDisplay,
  validateBookingInput,
} from './booking';

test('fleet includes all 36 requested vehicles with exact MAD rates', () => {
  assert.equal(FLEET.length, 36);

  const expectedBase: Record<string, number> = {
    'rr-evoque-r-dynamic': 1000,
    'rr-sport': 2800,
    'audi-q8-sline': 1800,
    'audi-q3-sline': 1300,
    'audi-a3-sline': 900,
    'audi-a6': 1100,
    'audi-q3-normale': 1000,
    'mb-class-c': 1800,
    'mb-class-s': 7000,
    'mb-class-a': 1000,
    'mb-class-cla': 1300,
    'mb-a35-amg': 2700,
    'mb-c63-amg': 3100,
    'mb-g63-amg': 8000,
    'mb-class-e': 2500,
    'renault-clio-5': 300,
    'renault-clio-6': 400,
    'peugeot-208': 300,
    'dacia-logan': 300,
    'dacia-sandero': 300,
    'dacia-lodgy': 400,
    'dacia-duster': 400,
    'vw-t-roc': 650,
    'vw-tiguan': 1000,
    'vw-touareg': 1000,
    'vw-golf-8': 800,
    'vw-golf-8-5': 900,
    'fiat-500': 300,
    'fiat-500-cabriolet': 350,
    'fiat-500-toit': 400,
    'porsche-macan': 1800,
    'porsche-cayenne': 3500,
    'porsche-panamera': 5000,
    'porsche-macan-gts': 3500,
    'porsche-macan-s': 2700,
    'porsche-macan-t': 2000,
  };

  for (const [id, price] of Object.entries(expectedBase)) {
    const found = FLEET.find((v) => v.id === id);
    assert.ok(found, `Missing vehicle id: ${id}`);
    assert.equal(found.basePriceMad, price, `Price mismatch for ${id}`);
  }
});

test('variant prices match updated rates', () => {
  const evoque = FLEET.find((v) => v.id === 'rr-evoque-r-dynamic')!;
  assert.deepEqual(
    evoque.variants?.map((x) => x.priceMad),
    [1000, 1200],
  );
  assert.equal(formatVehiclePriceDisplay(evoque, 'MAD', 'fr'), '1 000 / 1 200 DH');

  const duster = FLEET.find((v) => v.id === 'dacia-duster')!;
  assert.deepEqual(
    duster.variants?.map((x) => x.priceMad),
    [400, 400],
  );
  assert.equal(formatVehiclePriceDisplay(duster, 'MAD', 'fr'), '400 DH');

  const sandero = FLEET.find((v) => v.id === 'dacia-sandero')!;
  assert.deepEqual(
    sandero.variants?.map((x) => x.priceMad),
    [300, 300],
  );
  assert.equal(formatVehiclePriceDisplay(sandero, 'MAD', 'fr'), '300 DH');

  const touareg = FLEET.find((v) => v.id === 'vw-touareg')!;
  assert.deepEqual(
    touareg.variants?.map((x) => x.priceMad),
    [1000, 1000],
  );
  assert.equal(formatVehiclePriceDisplay(touareg, 'MAD', 'fr'), '1 000 DH');
});

test('calculateRentalDays handles valid and invalid ranges', () => {
  assert.equal(calculateRentalDays('2026-12-28', '2026-12-31'), 3);
  assert.equal(calculateRentalDays('2026-12-28', '2026-12-28'), 0);
  assert.equal(calculateRentalDays('2026-12-30', '2026-12-28'), 0);
  assert.equal(calculateRentalDays('', '2026-12-31'), 0);
});

test('currency conversion and formatting work cleanly', () => {
  assert.equal(convertFromMad(1000, 'MAD'), 1000);
  assert.equal(convertFromMad(1000, 'EUR'), 92);
  assert.equal(convertFromMad(1000, 'USD'), 100);
  assert.equal(formatMoney(11000, 'MAD', 'fr'), '11 000 DH');
  assert.equal(formatMoney(1000, 'EUR', 'fr'), '92 €');
  assert.equal(formatMoney(1000, 'USD', 'fr'), '$100');
});

test('filterFleet filters by brand, category, search, and sorts accurately', () => {
  const porsches = filterFleet(FLEET, {
    brand: 'Porsche',
    category: 'ALL',
    search: '',
    sort: 'price-asc',
  });
  assert.equal(porsches.length, 6);
  assert.equal(porsches[0].id, 'porsche-macan');
  assert.equal(porsches[porsches.length - 1].id, 'porsche-panamera');

  const searchResult = filterFleet(FLEET, {
    brand: 'ALL',
    category: 'ALL',
    search: 'g63',
    sort: 'featured',
  });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'mb-g63-amg');
});

test('validateBookingInput catches missing or invalid fields', () => {
  const bad = validateBookingInput({
    fullName: 'A',
    phone: '123',
    pickupDate: '2026-12-30',
    returnDate: '2026-12-29',
    city: '',
    lang: 'fr',
  });
  assert.ok(bad.fullName);
  assert.ok(bad.phone);
  assert.ok(bad.dates);
  assert.ok(bad.city);

  const ok = validateBookingInput({
    fullName: 'Youssef Benali',
    phone: '+212 6 12 34 56 78',
    pickupDate: '2026-12-29',
    returnDate: '2027-01-02',
    city: 'Marrakech',
    lang: 'fr',
  });
  assert.deepEqual(ok, {});
});

test('buildWhatsAppMessage and URL include vehicle, dates, total, and encoded text', () => {
  const g63 = FLEET.find((v) => v.id === 'mb-g63-amg')!;
  const msg = buildWhatsAppMessage({
    vehicle: g63,
    unitPriceMad: 8000,
    pickupDate: '2026-12-29',
    returnDate: '2026-12-31',
    city: 'Casablanca',
    fullName: 'Karim Tazi',
    phone: '+212611223344',
    withDriver: true,
    currency: 'MAD',
    lang: 'fr',
  });
  assert.match(msg, /Mercedes Class G63 AMG/);
  assert.match(msg, /16 000 DH/);
  assert.match(msg, /2 jours/);
  assert.match(msg, /chauffeur privé/);

  const url = buildWhatsAppUrl('+212 6 67 27 31 96', msg);
  assert.ok(url.startsWith('https://wa.me/212667273196?text='));
  assert.ok(url.includes(encodeURIComponent('Mercedes Class G63 AMG')));
});

test('agency contact details match requested WhatsApp and Instagram', () => {
  assert.equal(AGENCY_CONFIG.whatsappNumber, '212667273196');
  assert.equal(
    AGENCY_CONFIG.instagramUrl,
    'https://www.instagram.com/oussa_cars?avpt=MWRhcjZzOTQ3Y21ueg==',
  );
});

test('motorcycles catalog includes all 5 requested models with exact prices sorted ascending and builds valid WhatsApp URL', () => {
  assert.equal(MOTORCYCLES.length, 5);
  const expectedPrices: Record<string, number> = {
    'yamaha-tenere-700': 900,
    'honda-x-adv': 1000,
    'yamaha-tmax': 1000,
    'honda-africa-twin': 1500,
    'bmw-gs-1300': 1800,
  };
  for (const [id, price] of Object.entries(expectedPrices)) {
    const found = MOTORCYCLES.find((m) => m.id === id);
    assert.ok(found, `Missing motorcycle id: ${id}`);
    assert.equal(found.priceMad, price, `Price mismatch for ${id}`);
  }

  for (let i = 1; i < MOTORCYCLES.length; i += 1) {
    assert.ok(
      MOTORCYCLES[i - 1].priceMad <= MOTORCYCLES[i].priceMad,
      'Motorcycles must be ordered cheapest-first',
    );
  }

  const msg = buildMotorcycleWhatsAppMessage({
    motorcycleName: 'BMW R 1300 GS',
    unitPriceMad: 1800,
    currency: 'MAD',
    pickupDate: '2026-12-29',
    returnDate: '2027-01-01',
    city: 'Marrakech',
    fullName: 'Amine',
    phone: '+212667273196',
    withGear: true,
    lang: 'fr',
  });
  assert.match(msg, /BMW R 1300 GS/);
  assert.match(msg, /1 800 DH/);
  assert.match(msg, /5 400 DH/);
  assert.match(msg, /3 jours/);
  const url = buildWhatsAppUrl(AGENCY_CONFIG.whatsappNumber, msg);
  assert.ok(url.startsWith('https://wa.me/212667273196?text='));
});
