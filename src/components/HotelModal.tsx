import { useEffect, useState } from 'react';
import { Check, CheckCircle2, MapPin, Star, X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import {
  calculateHotelTotal,
  calculateNights,
  formatDateVi,
  formatVnd,
  generateBookingCode,
  getTodayIso,
  validateHotelBookingInput,
  type TravelerInputErrors,
} from '../utils/bookingLogic';
import type { BookingRecord, Hotel } from '../types';

interface HotelModalProps {
  hotel: Hotel | null;
  initialCheckIn?: string;
  initialGuests?: number;
  defaultName?: string;
  isSignedIn: boolean;
  onClose: () => void;
  onConfirmBooking: (booking: Omit<BookingRecord, 'ownerId' | 'storageSource'>) => Promise<BookingRecord>;
  onGoToBookings: () => void;
}

export function HotelModal({
  hotel,
  initialCheckIn,
  initialGuests = 2,
  defaultName = '',
  isSignedIn,
  onClose,
  onConfirmBooking,
  onGoToBookings,
}: HotelModalProps) {
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [checkIn, setCheckIn] = useState(initialCheckIn || getTodayIso(5));
  const [checkOut, setCheckOut] = useState(getTodayIso(7));
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(Math.min(20, Math.max(1, initialGuests)));
  const [travelerName, setTravelerName] = useState(defaultName);
  const [travelerPhone, setTravelerPhone] = useState('');
  const [travelerNote, setTravelerNote] = useState('');
  const [errors, setErrors] = useState<TravelerInputErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (!hotel) return;
    const baseIn = initialCheckIn || getTodayIso(5);
    const nextDay = new Date(`${baseIn}T12:00:00Z`);
    nextDay.setUTCDate(nextDay.getUTCDate() + 2);
    const baseOut = nextDay.toISOString().slice(0, 10);

    setSelectedRoomId(hotel.rooms[0]?.id ?? '');
    setCheckIn(baseIn);
    setCheckOut(baseOut);
    setRooms(1);
    setGuests(Math.min(20, Math.max(1, initialGuests)));
    setTravelerName(defaultName);
    setTravelerPhone('');
    setTravelerNote('');
    setErrors({});
    setSubmitError('');
    setConfirmed(null);
  }, [hotel, initialCheckIn, initialGuests, defaultName]);

  useEffect(() => {
    if (!hotel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hotel, onClose]);

  if (!hotel) return null;

  const selectedRoom =
    hotel.rooms.find((r) => r.id === selectedRoomId) ?? hotel.rooms[0];
  const nights = calculateNights(checkIn, checkOut);
  const total = calculateHotelTotal(selectedRoom.pricePerNight, nights, rooms);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateHotelBookingInput({
      travelerName,
      travelerPhone,
      checkIn,
      checkOut,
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
        itemType: 'hotel',
        itemId: hotel.id,
        itemTitle: hotel.name,
        destination: hotel.destination,
        startDate: checkIn,
        endDate: checkOut,
        guests,
        rooms,
        roomType: selectedRoom.name,
        nights,
        unitPrice: selectedRoom.pricePerNight,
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
        err instanceof Error ? err.message : 'Chưa thể hoàn tất đặt phòng. Vui lòng thử lại.'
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
      aria-labelledby="hotel-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-5xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col animate-modal-settle shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFE5E1] shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#64736D] truncate">
              {hotel.stars} sao · {hotel.destination} · {hotel.region}
            </p>
            <h2
              id="hotel-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#14201C] truncate"
            >
              {hotel.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết khách sạn"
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
                Đặt phòng thành công
              </h3>
              <p className="text-sm text-[#44524C] mb-6">
                Mã xác nhận của bạn là{' '}
                <strong className="text-[#0F5C52] tabular-nums">{confirmed.bookingCode}</strong>.{' '}
                {confirmed.storageSource === 'cloud'
                  ? 'Thông tin đặt phòng đã đồng bộ an toàn trên đám mây.'
                  : 'Đơn đang lưu trên trình duyệt này. Đăng nhập Google tại mục Đơn của tôi để đồng bộ đa thiết bị.'}
              </p>

              <div className="bg-[#F8F9F8] border border-[#DFE5E1] rounded-xl p-5 text-left space-y-2.5 text-sm mb-8">
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Khách sạn</span>
                  <span className="font-medium text-[#14201C] text-right">{confirmed.itemTitle}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Hạng phòng</span>
                  <span className="font-medium text-[#14201C] text-right">{confirmed.roomType}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Nhận / Trả phòng</span>
                  <span className="font-medium text-[#14201C] tabular-nums">
                    {formatDateVi(confirmed.startDate)} – {formatDateVi(confirmed.endDate)} ({confirmed.nights} đêm)
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#64736D]">Quy mô</span>
                  <span className="font-medium text-[#14201C] tabular-nums">
                    {confirmed.rooms} phòng · {confirmed.guests} khách
                  </span>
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
                  Đóng
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 space-y-6 border-b lg:border-b-0 lg:border-r border-[#DFE5E1]">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#EEF2F0]">
                  <SafeImage imageKey={hotel.imageKey} alt={hotel.name} loading="eager" />
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#44524C]">
                    <span className="inline-flex items-center gap-1 font-medium text-[#14201C] tabular-nums">
                      <Star className="w-4 h-4 fill-[#A86B24] text-[#A86B24]" />
                      {hotel.rating.toFixed(1)}
                    </span>
                    <span className="text-[#64736D]">({hotel.reviewCount} nhận xét)</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0F5C52]" />
                      {hotel.address}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#44524C] leading-relaxed">{hotel.summary}</p>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Tiện nghi nổi bật
                  </h3>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#44524C]">
                    {hotel.amenities.map((a) => (
                      <span key={a} className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#0F5C52]" />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Chọn hạng phòng
                  </h3>
                  <div className="space-y-3">
                    {hotel.rooms.map((room) => {
                      const active = selectedRoom.id === room.id;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`w-full text-left p-4 rounded-xl border transition-colors ${
                            active
                              ? 'border-[#0F5C52] bg-[#E6F0EE]/55'
                              : 'border-[#DFE5E1] bg-white hover:border-[#9AA9A2]'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                              <p className="font-semibold text-sm text-[#14201C]">{room.name}</p>
                              <p className="text-xs text-[#64736D] mt-1">
                                {room.areaSqm} m² · {room.bedConfig} · Tối đa {room.maxGuests} khách
                                {room.breakfastIncluded ? ' · Gồm bữa sáng' : ''}
                              </p>
                            </div>
                            <p className="text-sm font-semibold text-[#0F5C52] tabular-nums shrink-0">
                              {formatVnd(room.pricePerNight)} / đêm
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 bg-[#F8F9F8]">
                <form onSubmit={handleSubmit} noValidate className="space-y-4 lg:sticky lg:top-6">
                  <div className="pb-4 border-b border-[#DFE5E1]">
                    <p className="text-xs text-[#64736D] mb-1">{selectedRoom.name}</p>
                    <p className="text-2xl font-semibold text-[#14201C] tabular-nums">
                      {formatVnd(selectedRoom.pricePerNight)}
                      <span className="text-sm font-normal text-[#64736D]"> / đêm</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hotel-checkin" className="block text-sm font-medium text-[#14201C] mb-1.5">
                        Nhận phòng
                      </label>
                      <input
                        id="hotel-checkin"
                        type="date"
                        min={getTodayIso(0)}
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          if (errors.startDate || errors.endDate) setErrors((prev) => ({ ...prev, startDate: undefined, endDate: undefined }));
                        }}
                        className="w-full px-3 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="hotel-checkout" className="block text-sm font-medium text-[#14201C] mb-1.5">
                        Trả phòng
                      </label>
                      <input
                        id="hotel-checkout"
                        type="date"
                        min={checkIn || getTodayIso(1)}
                        value={checkOut}
                        onChange={(e) => {
                          setCheckOut(e.target.value);
                          if (errors.endDate) setErrors((prev) => ({ ...prev, endDate: undefined }));
                        }}
                        className="w-full px-3 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      />
                    </div>
                  </div>
                  {(errors.startDate || errors.endDate) && (
                    <p className="text-xs text-red-700">{errors.endDate || errors.startDate}</p>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hotel-rooms" className="block text-sm font-medium text-[#14201C] mb-1.5">
                        Số phòng
                      </label>
                      <select
                        id="hotel-rooms"
                        value={rooms}
                        onChange={(e) => setRooms(Number(e.target.value))}
                        className="w-full px-3 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n} phòng
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="hotel-guests" className="block text-sm font-medium text-[#14201C] mb-1.5">
                        Số khách
                      </label>
                      <select
                        id="hotel-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full px-3 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <option key={n} value={n}>
                            {n} khách
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="hotel-traveler-name" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Họ và tên khách đại diện
                    </label>
                    <input
                      id="hotel-traveler-name"
                      type="text"
                      placeholder="Ví dụ: Trần Hoàng Nam"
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
                    <label htmlFor="hotel-traveler-phone" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Số điện thoại
                    </label>
                    <input
                      id="hotel-traveler-phone"
                      type="tel"
                      placeholder="0912 345 678"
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
                    <label htmlFor="hotel-note" className="block text-sm font-medium text-[#14201C] mb-1.5">
                      Yêu cầu đặc biệt (không bắt buộc)
                    </label>
                    <textarea
                      id="hotel-note"
                      rows={2}
                      maxLength={500}
                      placeholder="Nhận phòng sớm, giường phụ..."
                      value={travelerNote}
                      onChange={(e) => setTravelerNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-[#DFE5E1] space-y-2 text-sm">
                    <div className="flex justify-between text-[#44524C]">
                      <span className="tabular-nums">
                        {formatVnd(selectedRoom.pricePerNight)} × {nights} đêm × {rooms} phòng
                      </span>
                      <span className="tabular-nums">{formatVnd(total)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-[#14201C] text-base pt-1">
                      <span>Tổng tiền phòng</span>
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
                    disabled={submitting || nights <= 0}
                    className="w-full py-3 bg-[#0F5C52] hover:bg-[#0B473F] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    {submitting ? 'Đang xác nhận...' : 'Xác nhận đặt phòng'}
                  </button>

                  <p className="text-xs text-[#64736D] leading-relaxed text-center">
                    {isSignedIn
                      ? 'Đơn đặt phòng sẽ được đồng bộ an toàn lên đám mây.'
                      : 'Chưa đăng nhập: đơn được lưu tạm trên trình duyệt này.'}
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
