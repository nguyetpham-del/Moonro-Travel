import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { ArrowRight, PenLine, Search } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SafeImage } from './components/SafeImage';
import { HotelCard, StoryCard, TourCard } from './components/CatalogCards';
import { TourModal } from './components/TourModal';
import { HotelModal } from './components/HotelModal';
import { ComposeStoryModal, StoryReaderModal } from './components/StoryModals';
import { BookingsView } from './components/BookingsView';
import { BusinessTourView } from './components/BusinessTourView';
import {
  BUSINESS_TOUR_3D,
  BUSINESS_TOUR_SCHEDULE,
  INITIAL_STORIES,
  SEED_HOTELS,
  SEED_TOURS,
} from './data/catalog';
import {
  filterAndSortHotels,
  filterAndSortTours,
  filterStories,
  formatVnd,
  getTodayIso,
} from './utils/bookingLogic';
import {
  addCommentToCloud,
  cancelBookingInCloud,
  fetchCommentsFromCloud,
  fetchStoriesFromCloud,
  fetchUserBookingsFromCloud,
  publishStoryToCloud,
  saveBookingToCloud,
  signInWithGoogle,
  signOutAccount,
  subscribeAuth,
  testConnection,
  toggleLikeInCloud,
} from './lib/firebase';
import type {
  BookingRecord,
  Hotel,
  NavTab,
  RegionFilter,
  SearchPrefill,
  StoryCategory,
  StoryCommentItem,
  Tour,
  TravelStoryItem,
} from './types';

const BOOKINGS_STORAGE_KEY = 'moonrotravel_bookings_v1';
const STORIES_STORAGE_KEY = 'moonrotravel_stories_v1';
const LIKES_STORAGE_KEY = 'moonrotravel_likes_v1';
const COMMENTS_STORAGE_KEY = 'moonrotravel_comments_v1';

const REGIONS: RegionFilter[] = ['Tất cả', 'Miền Bắc', 'Miền Trung', 'Miền Nam'];
const STORY_CATEGORIES: (StoryCategory | 'Tất cả')[] = [
  'Tất cả',
  'Lịch trình',
  'Ẩm thực',
  'Lưu trú',
  'Tiết kiệm',
  'Cẩm nang',
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');

  // Hero quick search bar
  const [heroMode, setHeroMode] = useState<'tours' | 'hotels'>('tours');
  const [heroQuery, setHeroQuery] = useState('');
  const [heroDate, setHeroDate] = useState(getTodayIso(7));
  const [heroGuests, setHeroGuests] = useState(2);
  const [prefill, setPrefill] = useState<SearchPrefill | null>(null);

  // Filters
  const [tourQuery, setTourQuery] = useState('');
  const [tourRegion, setTourRegion] = useState<RegionFilter>('Tất cả');
  const [tourSort, setTourSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const [hotelQuery, setHotelQuery] = useState('');
  const [hotelRegion, setHotelRegion] = useState<RegionFilter>('Tất cả');
  const [hotelSort, setHotelSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const [storyQuery, setStoryQuery] = useState('');
  const [storyCategory, setStoryCategory] = useState<StoryCategory | 'Tất cả'>('Tất cả');

  // Persistent state (local + cloud merged)
  const [localBookings, setLocalBookings] = useState<BookingRecord[]>(() =>
    readJson<BookingRecord[]>(BOOKINGS_STORAGE_KEY, [])
  );
  const [cloudBookings, setCloudBookings] = useState<BookingRecord[]>([]);

  const [localStories, setLocalStories] = useState<TravelStoryItem[]>(() =>
    readJson<TravelStoryItem[]>(STORIES_STORAGE_KEY, [])
  );
  const [cloudStories, setCloudStories] = useState<TravelStoryItem[]>([]);

  const [likedIds, setLikedIds] = useState<string[]>(() =>
    readJson<string[]>(LIKES_STORAGE_KEY, [])
  );
  const [localCommentsMap, setLocalCommentsMap] = useState<Record<string, StoryCommentItem[]>>(() =>
    readJson<Record<string, StoryCommentItem[]>>(COMMENTS_STORAGE_KEY, {})
  );
  const [cloudCommentsMap, setCloudCommentsMap] = useState<Record<string, StoryCommentItem[]>>({});
  const [storyLikeDeltas, setStoryLikeDeltas] = useState<Record<string, number>>({});

  // Modals
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [toast, setToast] = useState<string>('');

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? '' : curr));
    }, 3200);
  };

  // Startup connection check & auth subscription
  useEffect(() => {
    void testConnection();
    const unsub = subscribeAuth((nextUser) => {
      setUser(nextUser);
    });
    return unsub;
  }, []);

  // Persist local collections
  useEffect(() => {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(localBookings));
  }, [localBookings]);

  useEffect(() => {
    localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(localStories));
  }, [localStories]);

  useEffect(() => {
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likedIds));
  }, [likedIds]);

  useEffect(() => {
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(localCommentsMap));
  }, [localCommentsMap]);

  // Load cloud stories once on mount
  useEffect(() => {
    let active = true;
    fetchStoriesFromCloud().then((rows) => {
      if (active && rows.length > 0) setCloudStories(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  // Load user cloud bookings whenever signed in
  useEffect(() => {
    let active = true;
    if (!user) {
      setCloudBookings([]);
      return;
    }
    fetchUserBookingsFromCloud(user.uid)
      .then((rows) => {
        if (active) setCloudBookings(rows);
      })
      .catch((err) => {
        console.error('Lỗi tải đơn đám mây:', err);
      });
    return () => {
      active = false;
    };
  }, [user]);

  // Merged bookings & stories
  const allBookings = useMemo(() => {
    const map = new Map<string, BookingRecord>();
    for (const b of localBookings) map.set(b.id, b);
    for (const b of cloudBookings) map.set(b.id, b);
    return Array.from(map.values()).sort((a, b) =>
      b.createdAtIso.localeCompare(a.createdAtIso)
    );
  }, [localBookings, cloudBookings]);

  const activeBookingsCount = allBookings.filter((b) => b.status === 'confirmed').length;

  const allStories = useMemo(() => {
    const map = new Map<string, TravelStoryItem>();
    for (const s of INITIAL_STORIES) map.set(s.id, s);
    for (const s of localStories) map.set(s.id, s);
    for (const s of cloudStories) map.set(s.id, s);

    return Array.from(map.values())
      .map((s) => {
        const seedCount = s.comments?.length ?? 0;
        const localCount = localCommentsMap[s.id]?.length ?? 0;
        const cloudCount = cloudCommentsMap[s.id]?.length ?? 0;
        const extraComments = s.source === 'cloud' ? cloudCount + localCount : localCount;
        const delta = storyLikeDeltas[s.id] ?? 0;
        return {
          ...s,
          likedByMe: likedIds.includes(s.id),
          likesCount: Math.max(0, s.likesCount + delta),
          commentsCount: s.source === 'seed' ? seedCount + localCount : Math.max(s.commentsCount, extraComments),
        };
      })
      .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
  }, [localStories, cloudStories, likedIds, localCommentsMap, cloudCommentsMap, storyLikeDeltas]);

  const selectedStory = useMemo(
    () => allStories.find((s) => s.id === selectedStoryId) ?? null,
    [allStories, selectedStoryId]
  );

  // Fetch cloud comments when opening a cloud story
  useEffect(() => {
    if (!selectedStory || selectedStory.source !== 'cloud') return;
    let active = true;
    fetchCommentsFromCloud(selectedStory.id).then((rows) => {
      if (active) {
        setCloudCommentsMap((prev) => ({ ...prev, [selectedStory.id]: rows }));
      }
    });
    return () => {
      active = false;
    };
  }, [selectedStory]);

  const selectedStoryComments = useMemo(() => {
    if (!selectedStory) return [];
    const merged = [
      ...(selectedStory.comments ?? []),
      ...(cloudCommentsMap[selectedStory.id] ?? []),
      ...(localCommentsMap[selectedStory.id] ?? []),
    ];
    const dedup = new Map<string, StoryCommentItem>();
    for (const c of merged) dedup.set(c.id, c);
    return Array.from(dedup.values()).sort((a, b) =>
      a.createdAtIso.localeCompare(b.createdAtIso)
    );
  }, [selectedStory, cloudCommentsMap, localCommentsMap]);

  // Filtered lists
  const visibleTours = useMemo(
    () => filterAndSortTours(SEED_TOURS, tourQuery, tourRegion, tourSort),
    [tourQuery, tourRegion, tourSort]
  );

  const visibleHotels = useMemo(
    () => filterAndSortHotels(SEED_HOTELS, hotelQuery, hotelRegion, hotelSort),
    [hotelQuery, hotelRegion, hotelSort]
  );

  const visibleStories = useMemo(
    () => filterStories(allStories, storyQuery, storyCategory),
    [allStories, storyQuery, storyCategory]
  );

  // Auth handlers
  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
      showToast('Đã đăng nhập tài khoản Google thành công.');
    } catch {
      setAuthError('Không thể hoàn tất đăng nhập Google. Bạn vẫn có thể tiếp tục dùng ở chế độ cục bộ.');
    }
  };

  const handleSignOut = async () => {
    await signOutAccount();
    showToast('Đã đăng xuất tài khoản.');
  };

  // Hero search submit
  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPrefill({
      mode: heroMode,
      query: heroQuery.trim(),
      date: heroDate,
      guests: heroGuests,
    });
    if (heroMode === 'tours') {
      setTourQuery(heroQuery.trim());
      setTourRegion('Tất cả');
      setActiveTab('tours');
    } else {
      setHotelQuery(heroQuery.trim());
      setHotelRegion('Tất cả');
      setActiveTab('hotels');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Booking handlers
  const handleConfirmBooking = async (
    payload: Omit<BookingRecord, 'ownerId' | 'storageSource'>
  ): Promise<BookingRecord> => {
    if (user && user.emailVerified) {
      const record: BookingRecord = {
        ...payload,
        ownerId: user.uid,
        storageSource: 'cloud',
      };
      await saveBookingToCloud(record);
      setCloudBookings((prev) => [record, ...prev]);
      showToast(`Đã xác nhận đơn ${record.bookingCode} trên đám mây.`);
      return record;
    }

    const localRecord: BookingRecord = {
      ...payload,
      ownerId: user?.uid ?? 'guest-local',
      storageSource: 'local',
    };
    setLocalBookings((prev) => [localRecord, ...prev]);
    showToast(`Đã xác nhận đơn ${localRecord.bookingCode}.`);
    return localRecord;
  };

  const handleCancelBooking = async (booking: BookingRecord): Promise<void> => {
    if (booking.storageSource === 'cloud' && user) {
      await cancelBookingInCloud(booking.id);
      setCloudBookings((prev) =>
        prev.map((b) => (b.id === booking.id ? { ...b, status: 'cancelled' } : b))
      );
    } else {
      setLocalBookings((prev) =>
        prev.map((b) => (b.id === booking.id ? { ...b, status: 'cancelled' } : b))
      );
    }
    showToast(`Đã hủy đơn ${booking.bookingCode}.`);
  };

  // Story handlers
  const handlePublishStory = async (
    payload: Omit<TravelStoryItem, 'authorId' | 'source'>
  ): Promise<void> => {
    if (user && user.emailVerified) {
      const story: TravelStoryItem = {
        ...payload,
        authorId: user.uid,
        source: 'cloud',
      };
      await publishStoryToCloud(story);
      setCloudStories((prev) => [story, ...prev]);
      showToast('Bài viết chia sẻ đã đăng lên cộng đồng.');
    } else {
      const story: TravelStoryItem = {
        ...payload,
        authorId: user?.uid ?? 'guest-local',
        source: 'local',
      };
      setLocalStories((prev) => [story, ...prev]);
      showToast('Đã đăng bài viết chia sẻ kinh nghiệm mới.');
    }
    setStoryCategory('Tất cả');
    setStoryQuery('');
    setActiveTab('stories');
  };

  const handleToggleLike = (story: TravelStoryItem) => {
    const currentlyLiked = likedIds.includes(story.id);
    setLikedIds((prev) =>
      currentlyLiked ? prev.filter((id) => id !== story.id) : [...prev, story.id]
    );
    setStoryLikeDeltas((prev) => ({
      ...prev,
      [story.id]: (prev[story.id] ?? 0) + (currentlyLiked ? -1 : 1),
    }));

    if (story.source === 'cloud' && user && user.emailVerified) {
      void toggleLikeInCloud(story.id, user.uid, currentlyLiked).catch((err) => {
        console.warn('Đồng bộ lượt thích thất bại:', err);
      });
    }
  };

  const handleAddComment = async (
    story: TravelStoryItem,
    authorName: string,
    body: string
  ): Promise<void> => {
    const comment: StoryCommentItem = {
      id: `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      authorId: user?.uid ?? 'guest-local',
      authorName,
      body,
      createdAtIso: new Date().toISOString(),
    };

    if (story.source === 'cloud' && user && user.emailVerified) {
      await addCommentToCloud(story.id, comment);
      setCloudCommentsMap((prev) => ({
        ...prev,
        [story.id]: [...(prev[story.id] ?? []), comment],
      }));
    } else {
      setLocalCommentsMap((prev) => ({
        ...prev,
        [story.id]: [...(prev[story.id] ?? []), comment],
      }));
    }
    showToast('Đã gửi bình luận của bạn.');
  };

  const defaultTravelerName = user?.displayName ?? '';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F8] text-[#14201C]">
      <Navbar
        activeTab={activeTab}
        bookingCount={activeBookingsCount}
        onNavigate={setActiveTab}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative w-full min-h-[540px] sm:min-h-[600px] flex items-center">
              <div className="absolute inset-0 overflow-hidden bg-[#14201C]">
                <SafeImage
                  imageKey="halong"
                  alt="Toàn cảnh Vịnh Hạ Long lúc bình minh trên moonrotravel.com"
                  loading="eager"
                  className="w-full h-full object-cover object-[center_78%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101C18]/80 via-[#101C18]/40 to-[#101C18]/25"
                />
              </div>

              <div className="relative w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
                <div className="max-w-3xl text-white">
                  <p className="text-sm font-medium tracking-wide text-white/85 mb-3">
                    moonrotravel.com
                  </p>
                  <h1 className="font-display text-[clamp(2.15rem,4.1vw,3.4rem)] font-semibold leading-[1.15] tracking-tight mb-4">
                    Những chuyến đi chậm rãi và đáng nhớ khắp Việt Nam
                  </h1>
                  <p className="text-base sm:text-[17px] text-white/90 leading-relaxed max-w-2xl mb-8">
                    Đặt tour chọn lọc, nghỉ dưỡng tại các khách sạn tinh tế và đọc kinh nghiệm
                    du lịch thực tế từ cộng đồng lữ khách.
                  </p>
                </div>

                {/* Integrated Search Panel */}
                <form
                  onSubmit={handleHeroSearch}
                  className="max-w-4xl bg-white rounded-2xl p-4 sm:p-5 shadow-xl border border-white/20"
                >
                  <div className="flex items-center gap-1 p-1 bg-[#EEF2F0] rounded-lg w-fit mb-4">
                    <button
                      type="button"
                      onClick={() => setHeroMode('tours')}
                      className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                        heroMode === 'tours'
                          ? 'bg-white text-[#14201C] shadow-xs'
                          : 'text-[#44524C] hover:text-[#14201C]'
                      }`}
                    >
                      Tìm tour
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroMode('hotels')}
                      className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                        heroMode === 'hotels'
                          ? 'bg-white text-[#14201C] shadow-xs'
                          : 'text-[#44524C] hover:text-[#14201C]'
                      }`}
                    >
                      Tìm khách sạn
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-5">
                      <label htmlFor="hero-query" className="block text-xs font-medium text-[#44524C] mb-1">
                        Điểm đến hoặc hành trình
                      </label>
                      <div className="relative">
                        <Search className="w-4 h-4 text-[#64736D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="hero-query"
                          type="text"
                          placeholder={
                            heroMode === 'tours'
                              ? 'Sapa, Hội An, Hạ Long...'
                              : 'Phú Quốc, Đà Lạt, Hội An...'
                          }
                          value={heroQuery}
                          onChange={(e) => setHeroQuery(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9F8] border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label htmlFor="hero-date" className="block text-xs font-medium text-[#44524C] mb-1">
                        {heroMode === 'tours' ? 'Ngày khởi hành' : 'Ngày nhận phòng'}
                      </label>
                      <input
                        id="hero-date"
                        type="date"
                        min={getTodayIso(0)}
                        value={heroDate}
                        onChange={(e) => setHeroDate(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#F8F9F8] border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="hero-guests" className="block text-xs font-medium text-[#44524C] mb-1">
                        Số khách
                      </label>
                      <select
                        id="hero-guests"
                        value={heroGuests}
                        onChange={(e) => setHeroGuests(Number(e.target.value))}
                        className="w-full px-3 py-2.5 bg-[#F8F9F8] border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      >
                        {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} khách
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 px-4 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                      >
                        Tìm kiếm
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </section>

            {/* Flagship Spotlight: Tour Kinh Doanh Hồ Chí Minh */}
            <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-20">
              <div className="bg-white border border-[#DFE5E1] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px] bg-[#101C18]">
                  <SafeImage
                    imageKey="biz_hcmc"
                    alt="Tour Kinh Doanh Hồ Chí Minh — Landmark 81 và du thuyền sông Sài Gòn"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101C18]/70 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-medium text-[#E5C896] mb-1">
                      Hành trình đặc biệt nhất của Moonro Travel
                    </p>
                    <p className="text-sm text-white/90">
                      TP. Hồ Chí Minh · Bình Dương · Cái Mép – Thị Vải · Hồ Tràm
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#0F5C52] mb-2">
                      Tour Đặc Biệt · 3–4 ngày · Doanh nghiệp &amp; Nhà đầu tư
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C] leading-snug mb-3">
                      Tour Kinh Doanh Hồ Chí Minh
                    </h2>
                    <p className="text-sm text-[#44524C] leading-relaxed mb-6">
                      Trải nghiệm thực địa trọn vẹn tam giác tài chính, sản xuất và logistics lớn
                      nhất miền Nam kết hợp du thuyền sông Sài Gòn, hội thảo và golf bên biển Hồ
                      Tràm.
                    </p>

                    <div className="space-y-3 pb-6 border-b border-[#EEF2F0]">
                      {BUSINESS_TOUR_SCHEDULE.map((d) => (
                        <div key={d.day} className="text-sm">
                          <span className="font-semibold text-[#14201C]">
                            Ngày {d.day} ({d.theme}):{' '}
                          </span>
                          <span className="text-[#44524C]">
                            {d.stops.map((s) => s.name).join(' · ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#64736D]">Gói 3 ngày 2 đêm từ</p>
                      <p className="text-xl font-semibold text-[#0F5C52] tabular-nums">
                        {formatVnd(BUSINESS_TOUR_3D.pricePerGuest)}
                        <span className="text-xs font-normal text-[#64736D]"> / khách</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('business-tour');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-4 py-2.5 border border-[#DFE5E1] hover:bg-[#EEF2F0] text-[#14201C] text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                      >
                        Xem lịch trình
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedTour(BUSINESS_TOUR_3D)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                      >
                        Đặt tour ngay
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 1: Featured Tours */}
            <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                <div>
                  <p className="text-xs font-medium text-[#0F5C52] mb-1.5">Hành trình trọn gói</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C]">
                    Tour nổi bật mùa này
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('tours');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C52] hover:text-[#0B473F] whitespace-nowrap shrink-0"
                >
                  Xem tất cả tour ({SEED_TOURS.length})
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {SEED_TOURS.filter((t) => t.id !== BUSINESS_TOUR_3D.id)
                  .slice(0, 3)
                  .map((tour) => (
                    <TourCard key={tour.id} tour={tour} onSelect={setSelectedTour} />
                  ))}
              </div>
            </section>

            {/* Section 2: Featured Hotels */}
            <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                <div>
                  <p className="text-xs font-medium text-[#0F5C52] mb-1.5">Lưu trú chọn lọc</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C]">
                    Khách sạn &amp; khu nghỉ dưỡng
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('hotels');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C52] hover:text-[#0B473F] whitespace-nowrap shrink-0"
                >
                  Xem tất cả khách sạn ({SEED_HOTELS.length})
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {SEED_HOTELS.slice(0, 3).map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} onSelect={setSelectedHotel} />
                ))}
              </div>
            </section>

            {/* Section 3: Community Travel Stories */}
            <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                <div>
                  <p className="text-xs font-medium text-[#0F5C52] mb-1.5">Cẩm nang cộng đồng</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C]">
                    Kinh nghiệm từ những chuyến đi thật
                  </h2>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => setComposeOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0F5C52] hover:bg-[#0B473F] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <PenLine className="w-4 h-4" />
                    Viết bài chia sẻ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('stories');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C52] hover:text-[#0B473F] whitespace-nowrap"
                  >
                    Xem thêm
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {allStories.slice(0, 3).map((story) => (
                  <StoryCard
                    key={story.id}
                    story={story}
                    onSelect={(s) => setSelectedStoryId(s.id)}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'business-tour' && (
          <BusinessTourView onBookTour={(tour) => setSelectedTour(tour)} />
        )}

        {activeTab === 'tours' && (
          <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
            <div className="pb-8 border-b border-[#DFE5E1]">
              <p className="text-xs font-medium text-[#0F5C52] mb-2">Hành trình thiết kế sẵn</p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14201C] mb-2">
                Đặt tour du lịch Việt Nam
              </h1>
              <p className="text-sm text-[#44524C] max-w-2xl leading-relaxed">
                Lịch trình thông thoáng, nhóm nhỏ vừa phải và chi phí minh bạch ngay từ đầu. Chọn
                một hành trình để xem chi tiết từng ngày và đặt chỗ trực tuyến.
              </p>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F0] rounded-lg w-fit">
                {REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setTourRegion(region)}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                      tourRegion === region
                        ? 'bg-white text-[#14201C] shadow-xs'
                        : 'text-[#44524C] hover:text-[#14201C]'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64736D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    aria-label="Tìm kiếm tour"
                    placeholder="Tìm theo điểm đến, tên tour..."
                    value={tourQuery}
                    onChange={(e) => setTourQuery(e.target.value)}
                    className="w-full sm:w-64 pl-9 pr-3 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                  />
                </div>
                <select
                  aria-label="Sắp xếp tour"
                  value={tourSort}
                  onChange={(e) =>
                    setTourSort(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating')
                  }
                  className="px-3.5 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                >
                  <option value="featured">Sắp xếp: Nổi bật</option>
                  <option value="price-asc">Giá: Thấp đến cao</option>
                  <option value="price-desc">Giá: Cao đến thấp</option>
                  <option value="rating">Đánh giá cao nhất</option>
                </select>
              </div>
            </div>

            {visibleTours.length === 0 ? (
              <div className="mt-10 bg-white border border-[#DFE5E1] rounded-2xl p-12 text-center">
                <p className="font-display text-xl font-semibold text-[#14201C] mb-2">
                  Chưa tìm thấy tour phù hợp
                </p>
                <p className="text-sm text-[#44524C] mb-5">
                  Hãy thử từ khóa khác hoặc chuyển về bộ lọc Tất cả khu vực.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTourQuery('');
                    setTourRegion('Tất cả');
                  }}
                  className="px-4 py-2 text-sm font-medium text-[#0F5C52] border border-[#0F5C52] rounded-lg hover:bg-[#E6F0EE]"
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {visibleTours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} onSelect={setSelectedTour} />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'hotels' && (
          <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
            <div className="pb-8 border-b border-[#DFE5E1]">
              <p className="text-xs font-medium text-[#0F5C52] mb-2">Nghỉ dưỡng tinh tế</p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14201C] mb-2">
                Đặt khách sạn &amp; resort chọn lọc
              </h1>
              <p className="text-sm text-[#44524C] max-w-2xl leading-relaxed">
                Từ biệt thự ven sông Hội An, nhà gỗ giữa rừng thông Đà Lạt đến resort hướng biển
                Phú Quốc — chọn ngày nhận trả phòng và hạng phòng phù hợp.
              </p>
            </div>

            <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F0] rounded-lg w-fit">
                {REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setHotelRegion(region)}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                      hotelRegion === region
                        ? 'bg-white text-[#14201C] shadow-xs'
                        : 'text-[#44524C] hover:text-[#14201C]'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64736D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    aria-label="Tìm kiếm khách sạn"
                    placeholder="Tìm khách sạn, thành phố..."
                    value={hotelQuery}
                    onChange={(e) => setHotelQuery(e.target.value)}
                    className="w-full sm:w-64 pl-9 pr-3 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                  />
                </div>
                <select
                  aria-label="Sắp xếp khách sạn"
                  value={hotelSort}
                  onChange={(e) =>
                    setHotelSort(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating')
                  }
                  className="px-3.5 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                >
                  <option value="featured">Sắp xếp: Nổi bật</option>
                  <option value="price-asc">Giá: Thấp đến cao</option>
                  <option value="price-desc">Giá: Cao đến thấp</option>
                  <option value="rating">Đánh giá cao nhất</option>
                </select>
              </div>
            </div>

            {visibleHotels.length === 0 ? (
              <div className="mt-10 bg-white border border-[#DFE5E1] rounded-2xl p-12 text-center">
                <p className="font-display text-xl font-semibold text-[#14201C] mb-2">
                  Chưa tìm thấy khách sạn phù hợp
                </p>
                <p className="text-sm text-[#44524C] mb-5">
                  Hãy thử mở rộng khu vực hoặc thay đổi từ khóa tìm kiếm.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHotelQuery('');
                    setHotelRegion('Tất cả');
                  }}
                  className="px-4 py-2 text-sm font-medium text-[#0F5C52] border border-[#0F5C52] rounded-lg hover:bg-[#E6F0EE]"
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {visibleHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} onSelect={setSelectedHotel} />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'stories' && (
          <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#DFE5E1]">
              <div>
                <p className="text-xs font-medium text-[#0F5C52] mb-2">Cộng đồng Moonro Travel</p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14201C] mb-2">
                  Chia sẻ kinh nghiệm du lịch
                </h1>
                <p className="text-sm text-[#44524C] max-w-xl leading-relaxed">
                  Lịch trình thực tế, mẹo tiết kiệm, địa điểm ăn ngon và góc nhìn chân thật từ
                  những người đã đặt chân đến từng vùng đất.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setComposeOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <PenLine className="w-4 h-4" />
                Viết bài chia sẻ
              </button>
            </div>

            <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F0] rounded-lg w-fit">
                {STORY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setStoryCategory(cat)}
                    className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                      storyCategory === cat
                        ? 'bg-white text-[#14201C] shadow-xs'
                        : 'text-[#44524C] hover:text-[#14201C]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#64736D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  aria-label="Tìm kiếm bài viết kinh nghiệm"
                  placeholder="Tìm bài viết, điểm đến..."
                  value={storyQuery}
                  onChange={(e) => setStoryQuery(e.target.value)}
                  className="w-full sm:w-64 pl-9 pr-3 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                />
              </div>
            </div>

            {visibleStories.length === 0 ? (
              <div className="mt-10 bg-white border border-[#DFE5E1] rounded-2xl p-12 text-center">
                <p className="font-display text-xl font-semibold text-[#14201C] mb-2">
                  Chưa có bài viết trong mục này
                </p>
                <p className="text-sm text-[#44524C] mb-5">
                  Hãy thử xem chuyên mục khác hoặc tự mình chia sẻ trải nghiệm đầu tiên.
                </p>
                <button
                  type="button"
                  onClick={() => setComposeOpen(true)}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#0F5C52] rounded-lg hover:bg-[#0B473F]"
                >
                  Viết bài chia sẻ
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {visibleStories.map((story) => (
                  <StoryCard
                    key={story.id}
                    story={story}
                    onSelect={(s) => setSelectedStoryId(s.id)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'bookings' && (
          <BookingsView
            bookings={allBookings}
            user={user}
            authError={authError}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onCancelBooking={handleCancelBooking}
            onNavigate={setActiveTab}
          />
        )}
      </main>

      <Footer onNavigate={setActiveTab} />

      {/* Modals */}
      <TourModal
        tour={selectedTour}
        initialDate={prefill?.mode === 'tours' ? prefill.date : undefined}
        initialGuests={prefill?.mode === 'tours' ? prefill.guests : undefined}
        defaultName={defaultTravelerName}
        isSignedIn={Boolean(user && user.emailVerified)}
        onClose={() => setSelectedTour(null)}
        onConfirmBooking={handleConfirmBooking}
        onGoToBookings={() => setActiveTab('bookings')}
      />

      <HotelModal
        hotel={selectedHotel}
        initialCheckIn={prefill?.mode === 'hotels' ? prefill.date : undefined}
        initialGuests={prefill?.mode === 'hotels' ? prefill.guests : undefined}
        defaultName={defaultTravelerName}
        isSignedIn={Boolean(user && user.emailVerified)}
        onClose={() => setSelectedHotel(null)}
        onConfirmBooking={handleConfirmBooking}
        onGoToBookings={() => setActiveTab('bookings')}
      />

      <StoryReaderModal
        story={selectedStory}
        comments={selectedStoryComments}
        defaultName={defaultTravelerName}
        onClose={() => setSelectedStoryId(null)}
        onToggleLike={handleToggleLike}
        onAddComment={handleAddComment}
      />

      <ComposeStoryModal
        open={composeOpen}
        defaultAuthorName={defaultTravelerName}
        isSignedIn={Boolean(user && user.emailVerified)}
        onClose={() => setComposeOpen(false)}
        onPublish={handlePublishStory}
      />

      {/* Quiet Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#14201C] text-white text-sm px-4 py-3 rounded-xl shadow-lg animate-modal-settle"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
