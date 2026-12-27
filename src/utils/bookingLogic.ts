import type { Hotel, RegionFilter, StoryCategory, Tour, TravelStoryItem } from '../types';

export function formatVnd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toLocaleString('vi-VN')} ₫`;
}

export function formatDateVi(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export function getTodayIso(offsetDays = 0): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut)) {
    return 0;
  }
  const start = new Date(`${checkIn}T12:00:00Z`).getTime();
  const end = new Date(`${checkOut}T12:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0;
  return Math.round((end - start) / 86_400_000);
}

export function calculateTourTotal(pricePerGuest: number, guests: number): number {
  const safePrice = Math.max(0, Math.round(pricePerGuest));
  const safeGuests = Math.min(20, Math.max(1, Math.round(guests)));
  return safePrice * safeGuests;
}

export function calculateHotelTotal(
  pricePerNight: number,
  nights: number,
  rooms: number
): number {
  const safePrice = Math.max(0, Math.round(pricePerNight));
  const safeNights = Math.max(0, Math.round(nights));
  const safeRooms = Math.min(10, Math.max(1, Math.round(rooms)));
  return safePrice * safeNights * safeRooms;
}

export function getLowestRoomPrice(hotel: Hotel): number {
  if (!hotel.rooms.length) return 0;
  return Math.min(...hotel.rooms.map((r) => r.pricePerNight));
}

export function generateBookingCode(seed?: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let value = '';
  let state = seed ?? Math.floor(Math.random() * 0xffffffff);
  for (let i = 0; i < 6; i += 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    value += chars[state % chars.length];
  }
  return `MR-${value}`;
}

export function estimateReadTimeMinutes(content: string): number {
  const words = content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.min(30, Math.max(1, Math.ceil(words / 180)));
}

export interface TravelerInputErrors {
  travelerName?: string;
  travelerPhone?: string;
  startDate?: string;
  endDate?: string;
}

export function validateTourBookingInput(input: {
  travelerName: string;
  travelerPhone: string;
  startDate: string;
  guests: number;
}): TravelerInputErrors {
  const errors: TravelerInputErrors = {};
  const trimmedName = input.travelerName.trim();
  const trimmedPhone = input.travelerPhone.trim();

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.travelerName = 'Vui lòng nhập họ tên hợp lệ (từ 2 đến 100 ký tự).';
  }
  if (!/^[0-9+\-\s]{8,18}$/.test(trimmedPhone)) {
    errors.travelerPhone = 'Số điện thoại không hợp lệ (8–18 chữ số).';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.startDate)) {
    errors.startDate = 'Vui lòng chọn ngày khởi hành.';
  }
  return errors;
}

export function validateHotelBookingInput(input: {
  travelerName: string;
  travelerPhone: string;
  checkIn: string;
  checkOut: string;
}): TravelerInputErrors {
  const errors = validateTourBookingInput({
    travelerName: input.travelerName,
    travelerPhone: input.travelerPhone,
    startDate: input.checkIn,
    guests: 1,
  });
  const nights = calculateNights(input.checkIn, input.checkOut);
  if (nights <= 0) {
    errors.endDate = 'Ngày trả phòng phải sau ngày nhận phòng ít nhất 1 đêm.';
  } else if (nights > 30) {
    errors.endDate = 'Thời gian lưu trú tối đa là 30 đêm cho mỗi đơn.';
  }
  return errors;
}

export interface StoryInputErrors {
  authorName?: string;
  title?: string;
  destination?: string;
  summary?: string;
  content?: string;
}

export function validateStoryInput(input: {
  authorName: string;
  title: string;
  destination: string;
  summary: string;
  content: string;
}): StoryInputErrors {
  const errors: StoryInputErrors = {};
  if (input.authorName.trim().length < 2) {
    errors.authorName = 'Vui lòng nhập tên người chia sẻ.';
  }
  if (input.title.trim().length < 8 || input.title.trim().length > 140) {
    errors.title = 'Tiêu đề bài viết cần từ 8 đến 140 ký tự.';
  }
  if (input.destination.trim().length < 2) {
    errors.destination = 'Vui lòng nhập điểm đến.';
  }
  if (input.summary.trim().length < 15 || input.summary.trim().length > 320) {
    errors.summary = 'Tóm tắt ngắn cần từ 15 đến 320 ký tự.';
  }
  if (input.content.trim().length < 40 || input.content.trim().length > 8000) {
    errors.content = 'Nội dung kinh nghiệm cần ít nhất 40 ký tự.';
  }
  return errors;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function filterAndSortTours(
  tours: Tour[],
  query: string,
  region: RegionFilter,
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating'
): Tour[] {
  const q = normalizeText(query);
  const filtered = tours.filter((tour) => {
    const matchRegion = region === 'Tất cả' || tour.region === region;
    if (!matchRegion) return false;
    if (!q) return true;
    const haystack = normalizeText(
      `${tour.title} ${tour.destination} ${tour.category} ${tour.region}`
    );
    return haystack.includes(q);
  });

  if (sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.pricePerGuest - b.pricePerGuest);
  }
  if (sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.pricePerGuest - a.pricePerGuest);
  }
  if (sortBy === 'rating') {
    return [...filtered].sort((a, b) => b.rating - a.rating);
  }
  return filtered;
}

export function filterAndSortHotels(
  hotels: Hotel[],
  query: string,
  region: RegionFilter,
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating'
): Hotel[] {
  const q = normalizeText(query);
  const filtered = hotels.filter((hotel) => {
    const matchRegion = region === 'Tất cả' || hotel.region === region;
    if (!matchRegion) return false;
    if (!q) return true;
    const haystack = normalizeText(
      `${hotel.name} ${hotel.destination} ${hotel.region} ${hotel.amenities.join(' ')}`
    );
    return haystack.includes(q);
  });

  if (sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => getLowestRoomPrice(a) - getLowestRoomPrice(b));
  }
  if (sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => getLowestRoomPrice(b) - getLowestRoomPrice(a));
  }
  if (sortBy === 'rating') {
    return [...filtered].sort((a, b) => b.rating - a.rating);
  }
  return filtered;
}

export function filterStories(
  stories: TravelStoryItem[],
  query: string,
  category: StoryCategory | 'Tất cả'
): TravelStoryItem[] {
  const q = normalizeText(query);
  return stories.filter((story) => {
    const matchCategory = category === 'Tất cả' || story.category === category;
    if (!matchCategory) return false;
    if (!q) return true;
    const haystack = normalizeText(
      `${story.title} ${story.destination} ${story.summary} ${story.authorName} ${story.category}`
    );
    return haystack.includes(q);
  });
}
