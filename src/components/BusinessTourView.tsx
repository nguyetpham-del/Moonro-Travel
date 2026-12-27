import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  BUSINESS_TOUR_3D,
  BUSINESS_TOUR_4D,
  BUSINESS_TOUR_DAY4_EXTENSION,
  BUSINESS_TOUR_SCHEDULE,
} from '../data/catalog';
import { formatVnd } from '../utils/bookingLogic';
import { SafeImage } from './SafeImage';
import type { Tour } from '../types';

interface BusinessTourViewProps {
  onBookTour: (tour: Tour) => void;
}

export function BusinessTourView({ onBookTour }: BusinessTourViewProps) {
  const [selectedDuration, setSelectedDuration] = useState<'3d' | '4d'>('3d');
  const activeTour = selectedDuration === '3d' ? BUSINESS_TOUR_3D : BUSINESS_TOUR_4D;

  return (
    <article className="pb-12">
      {/* Editorial Hero Banner */}
      <section className="relative w-full min-h-[480px] sm:min-h-[540px] flex items-end bg-[#101C18]">
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            imageKey="biz_hcmc"
            alt="Landmark 81 và du thuyền sông Sài Gòn tại TP. Hồ Chí Minh"
            loading="eager"
            className="w-full h-full object-cover object-[center_62%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D1815]/92 via-[#0D1815]/55 to-[#0D1815]/25"
          />
        </div>

        <div className="relative w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <p className="text-xs sm:text-sm font-medium text-[#E5C896] mb-3">
            Hành trình đặc biệt nhất của Moonro Travel · 3–4 ngày · TP.HCM · Bình Dương · Vũng Tàu
          </p>
          <h1 className="font-display text-[clamp(2.15rem,4.2vw,3.5rem)] font-semibold text-white leading-[1.14] max-w-3xl mb-4">
            Tour Kinh Doanh Hồ Chí Minh
          </h1>
          <p className="text-base sm:text-[17px] text-white/88 leading-relaxed max-w-2xl mb-8">
            Khảo sát trọn vẹn trục kinh tế trọng điểm phía Nam trong 3–4 ngày: tài chính – thị
            trường tại TP. Hồ Chí Minh, sản xuất – công nghiệp ở Bình Dương, cảng nước sâu Cái
            Mép – Thị Vải cùng không gian hội thảo và chơi golf bên biển Hồ Tràm.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onBookTour(activeTour)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              Đặt Tour Kinh Doanh ({selectedDuration === '3d' ? '3N2Đ' : '4N3Đ'})
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#business-itinerary"
              className="inline-flex items-center px-5 py-3 bg-white/12 hover:bg-white/20 text-white text-sm font-medium rounded-lg border border-white/25 backdrop-blur-xs transition-colors whitespace-nowrap"
            >
              Xem lịch trình chi tiết
            </a>
          </div>
        </div>
      </section>

      {/* Full-width 4-column overview strip below hero */}
      <section className="border-b border-[#DFE5E1] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#64736D] mb-1">Thời lượng linh hoạt</p>
            <p className="text-base font-semibold text-[#14201C] tabular-nums">3–4 ngày (2–3 đêm)</p>
          </div>
          <div>
            <p className="text-xs text-[#64736D] mb-1">Tuyến điểm chiến lược</p>
            <p className="text-base font-semibold text-[#14201C]">TP.HCM · Bình Dương · Hồ Tràm</p>
          </div>
          <div>
            <p className="text-xs text-[#64736D] mb-1">Hình thức tổ chức</p>
            <p className="text-base font-semibold text-[#14201C]">Đoàn doanh nghiệp &amp; VIP</p>
          </div>
          <div>
            <p className="text-xs text-[#64736D] mb-1">Chi phí tham khảo</p>
            <p className="text-base font-semibold text-[#0F5C52] tabular-nums">
              Từ {formatVnd(BUSINESS_TOUR_3D.pricePerGuest)} / khách
            </p>
          </div>
        </div>
      </section>

      {/* Day-by-Day Editorial Itinerary */}
      <section id="business-itinerary" className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#0F5C52] mb-2">Lịch trình chuyên sâu</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C] mb-3">
            Ba trụ cột kinh tế phía Nam trong một hành trình liền mạch
          </h2>
          <p className="text-sm sm:text-[15px] text-[#44524C] leading-relaxed">
            Mỗi ngày tập trung vào một mắt xích cốt lõi của hệ sinh thái kinh doanh: Thị trường –
            Sản xuất – Logistics, cân bằng giữa khảo sát thực địa và kết nối đối tác cấp cao.
          </p>
        </div>

        <div className="space-y-14">
          {BUSINESS_TOUR_SCHEDULE.map((dayItem, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={dayItem.day}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-10 border-t border-[#DFE5E1] first:pt-0 first:border-t-0"
              >
                <div
                  className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] rounded-2xl overflow-hidden bg-[#EEF2F0]">
                    <SafeImage
                      imageKey={dayItem.visualKey}
                      alt={`Ngày ${dayItem.day}: ${dayItem.location} — ${dayItem.theme}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 flex flex-col justify-center ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-xs font-medium text-[#0F5C52] mb-2">
                    Ngày {dayItem.day} · {dayItem.location} · {dayItem.theme}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#14201C] mb-3">
                    {dayItem.headline}
                  </h3>
                  <p className="text-sm text-[#44524C] leading-relaxed mb-6">
                    {dayItem.summary}
                  </p>

                  <ol className="space-y-4">
                    {dayItem.stops.map((stop, stopIdx) => (
                      <li
                        key={stop.name}
                        className="pb-4 border-b border-[#EEF2F0] last:border-b-0 last:pb-0"
                      >
                        <p className="text-sm font-semibold text-[#14201C] mb-1">
                          0{stopIdx + 1}. {stop.name}
                        </p>
                        <p className="text-sm text-[#44524C] leading-relaxed">{stop.detail}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}

          {/* Optional Day 4 Extension */}
          <div className="pt-10 border-t border-[#DFE5E1]">
            <div className="bg-white border border-[#DFE5E1] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#A86B24] mb-1.5">
                  Ngày {BUSINESS_TOUR_DAY4_EXTENSION.day} · {BUSINESS_TOUR_DAY4_EXTENSION.location} ·{' '}
                  {BUSINESS_TOUR_DAY4_EXTENSION.theme}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#14201C] mb-2">
                  {BUSINESS_TOUR_DAY4_EXTENSION.headline}
                </h3>
                <p className="text-sm text-[#44524C] leading-relaxed">
                  {BUSINESS_TOUR_DAY4_EXTENSION.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedDuration('4d');
                  onBookTour(BUSINESS_TOUR_4D);
                }}
                className="px-5 py-2.5 border border-[#0F5C52] text-[#0F5C52] hover:bg-[#E6F0EE] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Chọn gói 4 ngày 3 đêm
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Package Selector & Contiguous Booking CTA */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-20">
        <div className="bg-white border border-[#DFE5E1] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#0F5C52] mb-2">Chọn phiên bản hành trình</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C] mb-3">
                Tiêu chuẩn tổ chức trọn gói cho đoàn doanh nghiệp
              </h2>
              <p className="text-sm text-[#44524C] leading-relaxed">
                Lựa chọn lịch trình 3 ngày gọn gàng hoặc 4 ngày mở rộng thêm phiên làm việc B2B và
                vòng golf sáng tại Hồ Tràm.
              </p>
            </div>

            {/* Interactive Segmented Duration Switcher */}
            <div className="flex items-center gap-1 p-1 bg-[#EEF2F0] rounded-lg w-fit">
              <button
                type="button"
                onClick={() => setSelectedDuration('3d')}
                aria-pressed={selectedDuration === '3d'}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  selectedDuration === '3d'
                    ? 'bg-white text-[#14201C] shadow-xs'
                    : 'text-[#44524C] hover:text-[#14201C]'
                }`}
              >
                Gói 3 ngày 2 đêm
              </button>
              <button
                type="button"
                onClick={() => setSelectedDuration('4d')}
                aria-pressed={selectedDuration === '4d'}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  selectedDuration === '4d'
                    ? 'bg-white text-[#14201C] shadow-xs'
                    : 'text-[#44524C] hover:text-[#14201C]'
                }`}
              >
                Gói 4 ngày 3 đêm
              </button>
            </div>

            <ul className="space-y-3 text-sm text-[#44524C]">
              {activeTour.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0F5C52] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#F8F9F8] border border-[#DFE5E1] rounded-xl p-6 space-y-5">
            <div>
              <p className="text-xs text-[#64736D] mb-1">
                {activeTour.durationLabel} · {activeTour.destination}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#14201C] mb-3">
                {activeTour.title}
              </h3>
              <p className="text-3xl font-semibold text-[#0F5C52] tabular-nums">
                {formatVnd(activeTour.pricePerGuest)}
                <span className="text-sm font-normal text-[#64736D]"> / khách</span>
              </p>
            </div>

            <div className="space-y-2 text-xs text-[#44524C] pt-4 border-t border-[#DFE5E1]">
              <p>Khởi hành: {activeTour.nextDeparture}</p>
              <p>Hỗ trợ xuất hóa đơn doanh nghiệp, thiết kế lịch hẹn đối tác và phiên dịch riêng theo yêu cầu.</p>
            </div>

            <button
              type="button"
              onClick={() => onBookTour(activeTour)}
              className="w-full py-3 px-5 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Đặt ngay gói {selectedDuration === '3d' ? '3 ngày 2 đêm' : '4 ngày 3 đêm'}
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
