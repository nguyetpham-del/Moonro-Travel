import type { NavTab } from '../types';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (tab: NavTab) => {
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#DFE5E1] bg-white mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold text-[#14201C] mb-3">
            Moonro Travel
          </p>
          <p className="text-sm text-[#44524C] leading-relaxed max-w-sm">
            Đồng hành cùng những chuyến đi chậm rãi và đáng nhớ khắp Việt Nam —
            từ tour trọn gói chọn lọc, khu nghỉ dưỡng boutique đến cẩm nang thực
            tế từ cộng đồng lữ khách.
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold text-[#14201C] mb-3">Khám phá</h2>
          <ul className="space-y-2.5 text-sm text-[#44524C]">
            <li>
              <button type="button" onClick={() => go('business-tour')} className="hover:text-[#0F5C52] transition-colors font-medium text-[#14201C]">
                Tour Kinh Doanh Hồ Chí Minh
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('tours')} className="hover:text-[#0F5C52] transition-colors">
                Tour du lịch chọn lọc
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('hotels')} className="hover:text-[#0F5C52] transition-colors">
                Khách sạn &amp; nghỉ dưỡng
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('stories')} className="hover:text-[#0F5C52] transition-colors">
                Cộng đồng kinh nghiệm
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('bookings')} className="hover:text-[#0F5C52] transition-colors">
                Quản lý đơn đặt chỗ
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold text-[#14201C] mb-3">Liên hệ Moonro Travel</h2>
          <div className="space-y-2 text-sm text-[#44524C]">
            <p>moonrotravel.com</p>
            <p>Email: hello@moonrotravel.com</p>
            <p>Hotline tư vấn: 1900 6868 24</p>
            <p className="text-xs text-[#64736D] pt-1">
              Hỗ trợ đặt tour và khách sạn từ 08:00 đến 21:00 mỗi ngày.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EEF2F0]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64736D]">
          <span>© 2026 Moonro Travel · moonrotravel.com</span>
          <span>Đặt tour · Khách sạn · Kinh nghiệm du lịch Việt Nam</span>
        </div>
      </div>
    </footer>
  );
}
