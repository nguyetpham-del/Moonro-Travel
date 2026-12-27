import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Clock, MapPin, Star, X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import {
  calculateTourTotal,
  formatDateVi,
  formatVnd,
  generateBookingCode,
  getTodayIso,
  validateTourBookingInput,
  type TravelerInputErrors,
} from '../utils/bookingLogic';
import type { BookingRecord, Restaurant } from '../types';

const TIME_SLOTS = ['11:30', '12:30', '17:30', '18:30', '19:30', '20:30'];

interface RestaurantModalProps {
  restaurant: Restaurant | null;
  defaultName?: string;
  isSignedIn: boolean;
  onClose: () => void;
  onConfirmBooking: (booking: Omit<BookingRecord, 'ownerId' | 'storageSource'>) => Promise<BookingRecord>;
  onGoToBookings: () => void;
}

export function RestaurantModal({
  restaurant,
  defaultName = '',
  isSignedIn,
  onClose,
  onConfirmBooking,
  onGoToBookings,
}: RestaurantModalProps) {
  const [date, setDate] = useState(getTodayIso(2));
  const [timeSlot, setTimeSlot] = useState('18:30');
  const [space, setSpace] = useState('');
  const [guests, setGuests] = useState(2);
  const [travelerName, setTravelerName] = useState(defaultName);
  const [travelerPhone, setTravelerPhone] = useState('');
  const [travelerNote, setTravelerNote] = useState('');
  const [errors, setErrors] = useState<TravelerInputErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (!restaurant) return;
    setDate(getTodayIso(2));
    setTimeSlot('18:30');
    setSpace(restaurant.diningSpaces[0] ?? 'Sảnh chính');
    setGuests(2);
    setTravelerName(defaultName);
    setTravelerPhone('');
    setTravelerNote('');
    setErrors({});
    setSubmitError('');
    setConfirmed(null);
  }, [restaurant, defaultName]);

  useEffect(() => {
    if (!restaurant) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [restaurant, onClose]);

  if (!restaurant) return null;

  const estimatedTotal = calculateTourTotal(restaurant.pricePerGuest, guests);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateTourBookingInput({
      travelerName,
      travelerPhone,
      startDate: date,
      guests,
    });
    setErrors(validation);
    setSubmitError('');
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const id = `bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const record = await onConfirmBooking({
        id,
        bookingCode: generateBookingCode(),
        itemType: 'restaurant',
        itemId: restaurant.id,
        itemTitle: restaurant.name,
        destination: restaurant.destination,
        startDate: date,
        endDate: '',
        guests,
        rooms: 0,
        roomType: `${timeSlot} · ${space}`,
        nights: 0,
        unitPrice: restaurant.pricePerGuest,
        totalPrice: estimatedTotal,
        travelerName: travelerName.trim(),
        travelerPhone: travelerPhone.trim(),
        travelerNote: travelerNote.trim(),
        status: 'confirmed',
        createdAtIso: new Date().toISOString(),
      });
      setConfirmed(record);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Chưa thể hoàn tất đặt bàn. Vui lòng thử lại.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14201C]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="restaurant-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-5xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col animate-modal-settle shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFE5E1] shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#64736D] truncate">
              {restaurant.cuisine} · {restaurant.destination}
            </p>
            <h2
              id="restaurant-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#14201C] truncate"
            >
              {restaurant.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết nhà hàng"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#44524C] hover:bg-[#EEF2F0] shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {confirmed ? (
            <div className="max-w-lg mx-auto px-6 py-12 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#E6F0EE] text-[#0F5C52] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#14201C] mb-2">
                Đặt bàn thành công
              </h3>
              <p className="text-sm text-[#44524C] mb-6">
                Mã giữ bàn của bạn là{' '}
                <strong className="text-[#0F5C52] tabular-nums">{confirmed.bookingCode}</strong>.
              </p>

              <div className="bg-[#F8F9F8] border border-[#DFE5E1] rounded-xl p-5 text-left space-y-2.5 text-sm mb-8">
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Nhà hàng</span>
                  <span className="font-medium text-[#14201C] text-right">{confirmed.itemTitle}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Ngày &amp; Không gian</span>
                  <span className="font-medium text-[#14201C] text-right tabular-nums">
                    {formatDateVi(confirmed.startDate)} · {confirmed.roomType}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Số khách</span>
                  <span className="font-medium text-[#14201C] tabular-nums">{confirmed.guests} khách</span>
                </div>
                <div className="pt-2.5 border-t border-[#DFE5E1] flex justify-between gap-4">
                  <span className="font-semibold text-[#14201C]">Chi phí dự kiến</span>
                  <span className="font-semibold text-[#0F5C52] tabular-nums">{formatVnd(confirmed.totalPrice)}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToBookings();
                  }}
                  className="px-6 py-2.5 bg-[#0F5C52] text-white text-sm font-medium rounded-lg hover:bg-[#0B473F] transition-colors"
                >
                  Xem trong Đơn của tôi
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 border border-[#DFE5E1] text-[#14201C] text-sm font-medium rounded-lg hover:bg-[#EEF2F0] transition-colors"
                >
                  Đóng
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 space-y-6 border-b lg:border-b-0 lg:border-r border-[#DFE5E1]">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#EEF2F0]">
                  <SafeImage imageKey={restaurant.imageKey} alt={restaurant.name} loading="eager" />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#44524C]">
                  <span className="inline-flex items-center gap-1 font-medium text-[#14201C] tabular-nums">
                    <Star className="w-4 h-4 fill-[#A86B24] text-[#A86B24]" />
                    {restaurant.rating.toFixed(1)}
                  </span>
                  <span className="text-[#64736D]">({restaurant.reviewCount} đánh giá)</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#0F5C52]" />
                    {restaurant.openHours}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0F5C52]" />
                    {restaurant.address}
                  </span>
                </div>

                <p className="text-[15px] text-[#44524C] leading-relaxed">{restaurant.summary}</p>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Món đặc trưng nổi bật
                  </h3>
                  <ul className="space-y-2 text-sm text-[#44524C]">
                    {restaurant.signatureDishes.map((dish) => (
                      <li key={dish} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0F5C52] mt-0.5 shrink-0" />
                        <span>{dish}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Chọn không gian bàn
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {restaurant.diningSpaces.map((item) => {
                      const active = space === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSpace(item)}
                          className={`p-3 rounded-xl border text-left text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#0F5C52] bg-[#E6F0EE]/60 text-[#0F5C52]'
                              : 'border-[#DFE5E1] bg-white text-[#44524C] hover:border-[#9AA9A2]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 bg-[#F8F9F8]">
                <form onSubmit={handleSubmit} noValidate className="space-y-4 lg:sticky lg:top-6">
                  <div className="pb-4 border-b border-[#DFE5E1]">
                    <p className="text-xs text-[#64736D] mb-1">Thực đơn tham khảo mỗi khách</p>
                    <p className="text-2xl font-semibold text-[#14201C] tabular-nums">
                      {formatVnd(restaurant.pricePerGuest)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="rest-date" className="block text-sm font-medium text-[#14201C] mb-1.5">
                        Ngày dùng bữa
                      </label>
                      <input
                        id="rest-date"
                        type="date"
                        min={getTodayIso(0)}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.startDate) setErrors((prev) => ({ ...prev, startDate: undefined }));
                        }}
                        className="w-full px-3 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="rest-time" className="block text-sm font-medium text-[#14201C] mb-1.5">
                        Khung giờ
                      </label>
                      <select
                        id="rest-time"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  {errors.startDate && <p className="text-xs text-red-700">{errors.startDate}</p>}

                  <div>
                    <label htmlFor="rest-guests" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Số lượng thực khách
                    </label>
                    <select
                      id="rest-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-3 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                    >
                      {[1, 2, 3, 4, 6, 8, 10, 12, 16, 20].map((n) => (
                        <option key={n} value={n}>
                          {n} khách
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rest-name" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Họ và tên người đặt bàn
                    </label>
                    <input
                      id="rest-name"
                      type="text"
                      placeholder="Ví dụ: Lê Minh Quân"
                      value={travelerName}
                      onChange={(e) => {
                        setTravelerName(e.target.value);
                        if (errors.travelerName) setErrors((prev) => ({ ...prev, travelerName: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                    />
                    {errors.travelerName && <p className="text-xs text-red-700 mt-1">{errors.travelerName}</p>}
                  </div>

                  <div>
                    <label htmlFor="rest-phone" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Số điện thoại
                    </label>
                    <input
                      id="rest-phone"
                      type="tel"
                      placeholder="0909 123 456"
                      value={travelerPhone}
                      onChange={(e) => {
                        setTravelerPhone(e.target.value);
                        if (errors.travelerPhone) setErrors((prev) => ({ ...prev, travelerPhone: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                    />
                    {errors.travelerPhone && <p className="text-xs text-red-700 mt-1">{errors.travelerPhone}</p>}
                  </div>

                  <div>
                    <label htmlFor="rest-note" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Ghi chú (không bắt buộc)
                    </label>
                    <textarea
                      id="rest-note"
                      rows={2}
                      maxLength={500}
                      placeholder="Bàn gần cửa sổ, tiếp đối tác, món chay..."
                      value={travelerNote}
                      onChange={(e) => setTravelerNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-[#DFE5E1] flex justify-between font-semibold text-[#14201C] text-base">
                    <span>Ước tính ({guests} khách)</span>
                    <span className="text-[#0F5C52] tabular-nums">{formatVnd(estimatedTotal)}</span>
                  </div>

                  {submitError && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-[#0F5C52] hover:bg-[#0B473F] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    {submitting ? 'Đang giữ bàn...' : 'Xác nhận đặt bàn'}
                  </button>

                  <p className="text-xs text-[#64736D] text-center">
                    {isSignedIn
                      ? 'Lịch đặt bàn được lưu đồng bộ vào tài khoản của bạn.'
                      : 'Giữ bàn miễn phí và lưu ngay tại mục Đơn của tôi.'}
                  </p>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
