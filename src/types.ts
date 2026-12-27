export type NavTab =
  | 'home'
  | 'business-tour'
  | 'tours-wellness'
  | 'tours-experience'
  | 'tours'
  | 'hotels'
  | 'restaurants'
  | 'stories'
  | 'blog'
  | 'bookings';

export type TourLine = 'Tất cả' | 'Tour Kinh Doanh' | 'Tour Sức Khỏe' | 'Tour Trải Nghiệm';

export type RegionFilter = 'Tất cả' | 'Miền Bắc' | 'Miền Trung' | 'Miền Nam';

export type StoryCategory = 'Lịch trình' | 'Ẩm thực' | 'Lưu trú' | 'Tiết kiệm' | 'Cẩm nang';

export type BlogCategory =
  | 'Xu hướng du lịch'
  | 'Kinh doanh & Kết nối'
  | 'Sức khỏe & Nghỉ dưỡng'
  | 'Ẩm thực & Văn hóa';

export type ImageKey =
  | 'halong'
  | 'sapa'
  | 'hoian'
  | 'phuquoc'
  | 'dalat'
  | 'danang'
  | 'biz_hcmc'
  | 'biz_vsip';

export interface TourItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Tour {
  id: string;
  title: string;
  destination: string;
  region: Exclude<RegionFilter, 'Tất cả'>;
  tourLine: Exclude<TourLine, 'Tất cả'>;
  durationLabel: string;
  days: number;
  nights: number;
  pricePerGuest: number;
  rating: number;
  reviewCount: number;
  category: string;
  imageKey: ImageKey;
  summary: string;
  highlights: string[];
  includes: string[];
  itinerary: TourItineraryDay[];
  nextDeparture: string;
}

export interface RoomOption {
  id: string;
  name: string;
  bedConfig: string;
  areaSqm: number;
  maxGuests: number;
  pricePerNight: number;
  breakfastIncluded: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  destination: string;
  region: Exclude<RegionFilter, 'Tất cả'>;
  stars: number;
  rating: number;
  reviewCount: number;
  address: string;
  imageKey: ImageKey;
  summary: string;
  amenities: string[];
  rooms: RoomOption[];
}

export interface Restaurant {
  id: string;
  name: string;
  destination: string;
  region: Exclude<RegionFilter, 'Tất cả'>;
  cuisine: string;
  rating: number;
  reviewCount: number;
  address: string;
  openHours: string;
  pricePerGuest: number;
  imageKey: ImageKey;
  summary: string;
  signatureDishes: string[];
  diningSpaces: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  authorName: string;
  authorRole: string;
  publishedAtIso: string;
  readTimeMinutes: number;
  imageKey: ImageKey;
  excerpt: string;
  body: string[];
  keyTakeaways: string[];
  source: 'editorial' | 'local';
}

export interface BookingRecord {
  id: string;
  ownerId: string;
  bookingCode: string;
  itemType: 'tour' | 'hotel' | 'restaurant';
  itemId: string;
  itemTitle: string;
  destination: string;
  startDate: string;
  endDate: string;
  guests: number;
  rooms: number;
  roomType: string;
  nights: number;
  unitPrice: number;
  totalPrice: number;
  travelerName: string;
  travelerPhone: string;
  travelerNote: string;
  status: 'confirmed' | 'cancelled';
  createdAtIso: string;
  storageSource: 'cloud' | 'local';
}

export interface StoryCommentItem {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAtIso: string;
}

export interface TravelStoryItem {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  destination: string;
  category: StoryCategory;
  summary: string;
  content: string;
  tripCostVnd: number;
  readTimeMinutes: number;
  imageKey: ImageKey;
  likesCount: number;
  commentsCount: number;
  createdAtIso: string;
  likedByMe?: boolean;
  comments?: StoryCommentItem[];
  source: 'seed' | 'cloud' | 'local';
}

export interface SearchPrefill {
  mode: 'tours' | 'hotels';
  query: string;
  date: string;
  guests: number;
}
