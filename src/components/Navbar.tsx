import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { NavTab } from '../types';

interface NavbarProps {
  activeTab: NavTab;
  bookingCount: number;
  onNavigate: (tab: NavTab) => void;
}

interface MenuSubItem {
  id: NavTab;
  label: string;
  description: string;
}

interface MenuGroup {
  id: 'tour-group' | 'stay-dine-group' | 'journal-group';
  label: string;
  tabs: NavTab[];
  items: MenuSubItem[];
}

const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'tour-group',
    label: 'Tour',
    tabs: ['business-tour', 'tours-wellness', 'tours-experience', 'tours'],
    items: [
      {
        id: 'business-tour',
        label: 'Tour Kinh Doanh',
        description: 'Hành trình đặc biệt TP.HCM · Bình Dương · Hồ Tràm',
      },
      {
        id: 'tours-wellness',
        label: 'Tour Sức Khỏe',
        description: 'Chữa lành, yoga rừng thông & trị liệu phục hồi',
      },
      {
        id: 'tours-experience',
        label: 'Tour Trải Nghiệm',
        description: 'Vùng cao, phố cổ di sản & du thuyền vịnh biển',
      },
      {
        id: 'tours',
        label: 'Tất cả Tour',
        description: 'Xem toàn bộ danh mục hành trình của Moonro',
      },
    ],
  },
  {
    id: 'stay-dine-group',
    label: 'Khách sạn & Nhà hàng',
    tabs: ['hotels', 'restaurants'],
    items: [
      {
        id: 'hotels',
        label: 'Khách sạn',
        description: 'Resort ven biển, biệt thự rừng thông & boutique hotel',
      },
      {
        id: 'restaurants',
        label: 'Nhà hàng',
        description: 'Ẩm thực chọn lọc, phòng tiếp đối tác & đặt bàn trước',
      },
    ],
  },
  {
    id: 'journal-group',
    label: 'Kinh nghiệm & Blog',
    tabs: ['stories', 'blog'],
    items: [
      {
        id: 'stories',
        label: 'Kinh nghiệm',
        description: 'Cẩm nang thực tế và bình luận từ cộng đồng lữ khách',
      },
      {
        id: 'blog',
        label: 'Blog',
        description: 'Tạp chí xu hướng du lịch, kinh doanh & phong cách sống',
      },
    ],
  },
];

export function Navbar({ activeTab, bookingCount, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroupId, setOpenGroupId] = useState<MenuGroup['id'] | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGroupId(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroupId(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (tab: NavTab) => {
    onNavigate(tab);
    setOpenGroupId(null);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9F8]/95 backdrop-blur-md border-b border-[#DFE5E1]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-[21px] font-semibold tracking-tight text-[#14201C] whitespace-nowrap shrink-0 hover:text-[#0F5C52] transition-colors"
        >
          Moonro Travel
        </button>

        {/* Zone 2: 4 grouped single-line top-level navigation items */}
        <nav
          ref={navRef}
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => handleSelect('home')}
            aria-current={activeTab === 'home' ? 'page' : undefined}
            className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'home'
                ? 'font-semibold text-[#0F5C52]'
                : 'font-medium text-[#44524C] hover:text-[#14201C]'
            }`}
          >
            Trang chủ
            {activeTab === 'home' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#0F5C52]"
              />
            )}
          </button>

          {MENU_GROUPS.map((group) => {
            const isGroupActive = group.tabs.includes(activeTab);
            const isOpen = openGroupId === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenGroupId(group.id)}
                onMouseLeave={() => setOpenGroupId((curr) => (curr === group.id ? null : curr))}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenGroupId((curr) => (curr === group.id ? null : group.id))}
                  className={`relative py-1 inline-flex items-center gap-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
                    isGroupActive || isOpen
                      ? 'font-semibold text-[#0F5C52]'
                      : 'font-medium text-[#44524C] hover:text-[#14201C]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                  {isGroupActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#0F5C52]"
                    />
                  )}
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-2.5 z-50">
                    <div
                      role="menu"
                      aria-label={group.label}
                      className="w-72 bg-white border border-[#DFE5E1] rounded-xl shadow-lg p-2 space-y-0.5"
                    >
                      {group.items.map((item) => {
                        const isItemActive = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handleSelect(item.id)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors ${
                              isItemActive
                                ? 'bg-[#E6F0EE] text-[#0F5C52]'
                                : 'hover:bg-[#F4F7F5] text-[#14201C]'
                            }`}
                          >
                            <p className="text-sm font-semibold leading-snug">{item.label}</p>
                            <p className="text-xs text-[#64736D] mt-0.5 leading-snug">
                              {item.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('bookings')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors tabular-nums ${
              activeTab === 'bookings'
                ? 'bg-[#0B473F] text-white'
                : 'bg-[#0F5C52] text-white hover:bg-[#0B473F]'
            }`}
          >
            {bookingCount > 0 ? `Đơn của tôi (${bookingCount})` : 'Đơn của tôi'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#14201C] hover:bg-[#EEF2F0] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Grouped mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="md:hidden bg-white border-t border-[#DFE5E1] px-5 py-4 space-y-4 max-h-[80vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              activeTab === 'home'
                ? 'bg-[#E6F0EE] text-[#0F5C52] font-semibold'
                : 'text-[#14201C] hover:bg-[#EEF2F0] font-medium'
            }`}
          >
            Trang chủ
          </button>

          {MENU_GROUPS.map((group) => (
            <div key={group.id} className="pt-3 border-t border-[#EEF2F0]">
              <p className="px-3 text-xs font-semibold text-[#64736D] mb-1.5">{group.label}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        isActive
                          ? 'bg-[#E6F0EE] text-[#0F5C52] font-semibold'
                          : 'text-[#44524C] hover:bg-[#EEF2F0] font-medium'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
