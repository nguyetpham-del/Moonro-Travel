import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Star, X } from 'lucide-react';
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
import type { BookingRecord, Tour } from '../types';

interface TourModalProps {
  tour: Tour | null;
  initialDate?: string;
  initialGuests?: number;
  defaultName?: string;
  isSignedIn: boolean;
  onClose: () => void;
  onConfirmBooking: (booking: Omit<BookingRecord, 'ownerId' | 'storageSource'>) => Promise<BookingRecord>;
  onGoToBookings: () => void;
}

export function TourModal({
  tour,
  initialDate,
  initialGuests = 2,
  defaultName = '',
  isSignedIn,
  onClose,
  onConfirmBooking,
  onGoToBookings,
}: TourModalProps) {
  const [startDate, setStartDate] = useState(initialDate || getTodayIso(7));
  const [guests, setGuests] = useState(Math.min(20, Math.max(1, initialGuests)));
  const [travelerName, setTravelerName] = useState(defaultName);
  const [travelerPhone, setTravelerPhone] = useState('');
  const [travelerNote, setTravelerNote] = useState('');
  const [errors, setErrors] = useState<TravelerInputErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (!tour) return;
    setStartDate(initialDate || getTodayIso(7));
    setGuests(Math.min(20, Math.max(1, initialGuests)));
    setTravelerName(defaultName);
    setTravelerPhone('');
    setTravelerNote('');
    setErrors({});
    setSubmitError('');
    setConfirmed(null);
  }, [tour, initialDate, initialGuests, defaultName]);

  useEffect(() => {
    if (!tour) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tour, onClose]);

  if (!tour) return null;

  const total = calculateTourTotal(tour.pricePerGuest, guests);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateTourBookingInput({
      travelerName,
      travelerPhone,
      startDate,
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
        itemType: 'tour',
        itemId: tour.id,
        itemTitle: tour.title,
        destination: tour.destination,
        startDate,
        endDate: '',
        guests,
        rooms: 0,
        roomType: '',
        nights: tour.nights,
        unitPrice: tour.pricePerGuest,
        totalPrice: total,
        travelerName: travelerName.trim(),
        travelerPhone: travelerPhone.trim(),
        travelerNote: travelerNote.trim(),
        status: 'confirmed',
        createdAtIso: new Date().toISOString(),
      });
      setConfirmed(record);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Chưa thể hoàn tất đặt tour. Vui lòng thử lại.'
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
      aria-labelledby="tour-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-5xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col animate-modal-settle shadow-2xl">
        {/* Header bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFE5E1] shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#64736D] truncate">
              {tour.region} · {tour.destination} · {tour.durationLabel}
            </p>
            <h2
              id="tour-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#14201C] truncate"
            >
              {tour.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết tour"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#44524C] hover:bg-[#EEF2F0] shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1">
          {confirmed ? (
            <div className="max-w-lg mx-auto px-6 py-12 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#E6F0EE] text-[#0F5C52] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#14201C] mb-2">
                Đặt tour thành công
              </h3>
              <p className="text-sm text-[#44524C] mb-6">
                Mã đặt chỗ của bạn là{' '}
                <strong className="text-[#0F5C52] tabular-nums">{confirmed.bookingCode}</strong>.{' '}
                {confirmed.storageSource === 'cloud'
                  ? 'Đơn đã được đồng bộ vào tài khoản đám mây của bạn.'
                  : 'Đơn đang được lưu trên trình duyệt này. Đăng nhập Google tại mục Đơn của tôi để đồng bộ đa thiết bị.'}
              </p>

              <div className="bg-[#F8F9F8] border border-[#DFE5E1] rounded-xl p-5 text-left space-y-2.5 text-sm mb-8">
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Hành trình</span>
                  <span className="font-medium text-[#14201C] text-right">{confirmed.itemTitle}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Khởi hành</span>
                  <span className="font-medium text-[#14201C] tabular-nums">{formatDateVi(confirmed.startDate)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Số khách</span>
                  <span className="font-medium text-[#14201C] tabular-nums">{confirmed.guests} người</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Người liên hệ</span>
                  <span className="font-medium text-[#14201C]">{confirmed.travelerName} · {confirmed.travelerPhone}</span>
                </div>
                <div className="pt-2.5 border-t border-[#DFE5E1] flex justify-between gap-4">
                  <span className="font-semibold text-[#14201C]">Tổng chi phí</span>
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
                  Tiếp tục khám phá
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left editorial detail column */}
              <div className="lg:col-span-7 p-6 space-y-7 border-b lg:border-b-0 lg:border-r border-[#DFE5E1]">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#EEF2F0]">
                  <SafeImage imageKey={tour.imageKey} alt={tour.title} loading="eager" />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#44524C]">
                  <span className="inline-flex items-center gap-1 font-medium text-[#14201C] tabular-nums">
                    <Star className="w-4 h-4 fill-[#A86B24] text-[#A86B24]" />
                    {tour.rating.toFixed(1)}
                  </span>
                  <span className="text-[#64736D]">({tour.reviewCount} đánh giá)</span>
                  <span aria-hidden="true">·</span>
                  <span>{tour.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tour.nextDeparture}</span>
                </div>

                <p className="text-[15px] text-[#44524C] leading-relaxed">{tour.summary}</p>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Điểm nhấn hành trình
                  </h3>
                  <ul className="space-y-2 text-sm text-[#44524C]">
                    {tour.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0F5C52] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Lịch trình dự kiến
                  </h3>
                  <div className="space-y-4 divide-y divide-[#EEF2F0]">
                    {tour.itinerary.map((step) => (
                      <div key={step.day} className="pt-4 first:pt-0">
                        <p className="text-sm font-semibold text-[#14201C] mb-1">
                          Ngày {step.day}: {step.title}
                        </p>
                        <p className="text-sm text-[#44524C] leading-relaxed">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Dịch vụ bao gồm
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#44524C]">
                    {tour.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#0F5C52] mt-0.5 shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right contiguous booking form */}
              <div className="lg:col-span-5 p-6 bg-[#F8F9F8]">
                <form onSubmit={handleSubmit} noValidate className="space-y-4 lg:sticky lg:top-6">
                  <div className="pb-4 border-b border-[#DFE5E1]">
                    <p className="text-xs text-[#64736D] mb-1">Giá trọn gói mỗi khách</p>
                    <p className="text-2xl font-semibold text-[#14201C] tabular-nums">
                      {formatVnd(tour.pricePerGuest)}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="tour-date" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Ngày khởi hành
                    </label>
                    <input
                      id="tour-date"
                      type="date"
                      min={getTodayIso(0)}
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        if (errors.startDate) setErrors((prev) => ({ ...prev, startDate: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                    />
                    {errors.startDate && (
                      <p className="text-xs text-red-700 mt-1">{errors.startDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tour-guests" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Số lượng khách
                    </label>
                    <div className="flex items-center justify-between bg-white border border-[#DFE5E1] rounded-lg px-2 py-1.5">
                      <button
                        type="button"
                        aria-label="Giảm số lượng khách"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="w-9 h-9 rounded-md hover:bg-[#EEF2F0] text-[#14201C] font-medium text-lg"
                      >
                        −
                      </button>
                      <span id="tour-guests" className="text-sm font-semibold text-[#14201C] tabular-nums">
                        {guests} khách
                      </span>
                      <button
                        type="button"
                        aria-label="Tăng số lượng khách"
                        onClick={() => setGuests((g) => Math.min(20, g + 1))}
                        className="w-9 h-9 rounded-md hover:bg-[#EEF2F0] text-[#14201C] font-medium text-lg"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="tour-traveler-name" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Họ và tên người đặt
                    </label>
                    <input
                      id="tour-traveler-name"
                      type="text"
                      placeholder="Ví dụ: Nguyễn Minh Anh"
                      value={travelerName}
                      onChange={(e) => {
                        setTravelerName(e.target.value);
                        if (errors.travelerName) setErrors((prev) => ({ ...prev, travelerName: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                    />
                    {errors.travelerName && (
                      <p className="text-xs text-red-700 mt-1">{errors.travelerName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tour-traveler-phone" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Số điện thoại liên hệ
                    </label>
                    <input
                      id="tour-traveler-phone"
                      type="tel"
                      placeholder="0905 123 456"
                      value={travelerPhone}
                      onChange={(e) => {
                        setTravelerPhone(e.target.value);
                        if (errors.travelerPhone) setErrors((prev) => ({ ...prev, travelerPhone: undefined }));
                      }}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                    />
                    {errors.travelerPhone && (
                      <p className="text-xs text-red-700 mt-1">{errors.travelerPhone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="tour-note" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Ghi chú thêm (không bắt buộc)
                    </label>
                    <textarea
                      id="tour-note"
                      rows={2}
                      maxLength={500}
                      placeholder="Yêu cầu ăn chay, đón tại khách sạn..."
                      value={travelerNote}
                      onChange={(e) => setTravelerNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-[#DFE5E1] space-y-2 text-sm">
                    <div className="flex justify-between text-[#44524C]">
                      <span className="tabular-nums">
                        {formatVnd(tour.pricePerGuest)} × {guests} khách
                      </span>
                      <span className="tabular-nums">{formatVnd(total)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-[#14201C] text-base pt-1">
                      <span>Tổng tạm tính</span>
                      <span className="text-[#0F5C52] tabular-nums">{formatVnd(total)}</span>
                    </div>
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
                    {submitting ? 'Đang xác nhận...' : 'Xác nhận đặt tour'}
                  </button>

                  <p className="text-xs text-[#64736D] leading-relaxed text-center">
                    {isSignedIn
                      ? 'Đơn đặt chỗ sẽ được lưu an toàn vào tài khoản đám mây của bạn.'
                      : 'Chưa đăng nhập: đơn được lưu tạm trên trình duyệt này. Bạn có thể đăng nhập Google sau để đồng bộ.'}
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
