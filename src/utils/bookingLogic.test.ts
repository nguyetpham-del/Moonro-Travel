import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateHotelTotal,
  calculateNights,
  calculateTourTotal,
  estimateReadTimeMinutes,
  filterAndSortHotels,
  filterAndSortTours,
  filterStories,
  generateBookingCode,
  validateHotelBookingInput,
  validateStoryInput,
  validateTourBookingInput,
} from './bookingLogic';
import {
  BUSINESS_TOUR_3D,
  BUSINESS_TOUR_4D,
  BUSINESS_TOUR_SCHEDULE,
  INITIAL_STORIES,
  SEED_HOTELS,
  SEED_TOURS,
} from '../data/catalog';

test('calculateNights computes exact night count and rejects invalid ranges', () => {
  assert.equal(calculateNights('2026-12-20', '2026-12-23'), 3);
  assert.equal(calculateNights('2026-12-23', '2026-12-23'), 0);
  assert.equal(calculateNights('2026-12-25', '2026-12-20'), 0);
  assert.equal(calculateNights('invalid', '2026-12-20'), 0);
});

test('calculateTourTotal and calculateHotelTotal clamp bounds cleanly', () => {
  assert.equal(calculateTourTotal(2_850_000, 3), 8_550_000);
  assert.equal(calculateTourTotal(1_000_000, 0), 1_000_000);
  assert.equal(calculateHotelTotal(1_800_000, 2, 2), 7_200_000);
  assert.equal(calculateHotelTotal(1_800_000, 0, 2), 0);
});

test('generateBookingCode follows MR-XXXXXX pattern matching Firestore rules', () => {
  const code = generateBookingCode(42);
  assert.match(code, /^MR-[A-Z0-9]{6}$/);
});

test('validateTourBookingInput catches empty name and bad phone', () => {
  const errors = validateTourBookingInput({
    travelerName: ' ',
    travelerPhone: '123',
    startDate: '2026-12-25',
    guests: 2,
  });
  assert.ok(errors.travelerName);
  assert.ok(errors.travelerPhone);
  assert.equal(errors.startDate, undefined);

  const valid = validateTourBookingInput({
    travelerName: 'Nguyễn Minh Anh',
    travelerPhone: '0905 123 456',
    startDate: '2026-12-25',
    guests: 2,
  });
  assert.deepEqual(valid, {});
});

test('validateHotelBookingInput enforces checkOut after checkIn', () => {
  const errors = validateHotelBookingInput({
    travelerName: 'Trần Hoàng Nam',
    travelerPhone: '0912345678',
    checkIn: '2026-12-25',
    checkOut: '2026-12-25',
  });
  assert.ok(errors.endDate);
});

test('validateStoryInput enforces min lengths matching blueprint', () => {
  const errors = validateStoryInput({
    authorName: 'A',
    title: 'Ngắn',
    destination: '',
    summary: 'Quá ngắn',
    content: 'Ngắn thôi.',
  });
  assert.ok(errors.authorName);
  assert.ok(errors.title);
  assert.ok(errors.destination);
  assert.ok(errors.summary);
  assert.ok(errors.content);
});

test('filterAndSortTours matches diacritic-insensitive Vietnamese queries', () => {
  const byQuery = filterAndSortTours(SEED_TOURS, 'ha long', 'Tất cả', 'featured');
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'tour-halong-cruise');

  const sortedAsc = filterAndSortTours(SEED_TOURS, '', 'Tất cả', 'price-asc');
  assert.ok(sortedAsc[0].pricePerGuest <= sortedAsc[sortedAsc.length - 1].pricePerGuest);
});

test('filterAndSortHotels and filterStories return expected subsets', () => {
  const centralHotels = filterAndSortHotels(SEED_HOTELS, '', 'Miền Trung', 'rating');
  assert.ok(centralHotels.length >= 2);
  assert.ok(centralHotels.every((h) => h.region === 'Miền Trung'));

  const itineraryStories = filterStories(INITIAL_STORIES, '', 'Lịch trình');
  assert.ok(itineraryStories.length >= 1);
  assert.ok(itineraryStories.every((s) => s.category === 'Lịch trình'));
});

test('estimateReadTimeMinutes produces bounded positive minutes', () => {
  assert.equal(estimateReadTimeMinutes('hello world'), 1);
  assert.equal(estimateReadTimeMinutes('từ '.repeat(400)), 3);
});

test('Tour Kinh Doanh Hồ Chí Minh covers all 3 business pillars and filters cleanly', () => {
  assert.equal(BUSINESS_TOUR_SCHEDULE.length, 3);
  const allStopNames = BUSINESS_TOUR_SCHEDULE.flatMap((d) => d.stops.map((s) => s.name)).join(' | ');
  for (const required of [
    'Chợ Bến Thành',
    'Landmark 81',
    'Du Thuyền Sông Sài Gòn',
    'VSIP',
    'Thành Phố Mới Bình Dương',
    'Minh Long',
    'Tương Bình Hiệp',
    'Cái Mép',
    'Phú Mỹ',
    'Hồ Tràm',
  ]) {
    assert.ok(allStopNames.includes(required), `Missing required stop: ${required}`);
  }

  const found = filterAndSortTours(SEED_TOURS, 'kinh doanh ho chi minh', 'Miền Nam', 'featured');
  assert.equal(found.length, 1);
  assert.equal(found[0].id, BUSINESS_TOUR_3D.id);
  assert.ok(BUSINESS_TOUR_4D.pricePerGuest > BUSINESS_TOUR_3D.pricePerGuest);
  assert.equal(calculateTourTotal(BUSINESS_TOUR_4D.pricePerGuest, 2), 29_600_000);
});
