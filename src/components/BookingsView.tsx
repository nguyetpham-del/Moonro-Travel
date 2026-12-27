import { useState } from 'react';
import type { User } from 'firebase/auth';
import { Calendar, LogIn, LogOut, MapPin, Users } from 'lucide-react';
import { formatDateVi, formatVnd } from '../utils/bookingLogic';
import type { BookingRecord, NavTab } from '../types';

interface BookingsViewProps {
  bookings: BookingRecord[];
  user: User | null;
  authError: string;
  onSignIn: () => void;
  onSignOut: () => void;
  onCancelBooking: (booking: BookingRecord) => Promise<void>;
  onNavigate: (tab: NavTab) => void;
}

export function BookingsView({
  bookings,
  user,
  authError,
  onSignIn,
  onSignOut,
  onCancelBooking,
  onNavigate,
}: BookingsViewProps) {
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'tour' | 'hotel'>('all');

  const filtered = bookings.filter((b) => filterType === 'all' || b.itemType === filterType);

  const handleConfirmCancel = async (booking: BookingRecord) => {
    setCancellingId(booking.id);
    try {
      await onCancelBooking(booking);
      setConfirmCancelId(null);
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFE5E1]">
        <div>
          <p className="text-xs font-medium text-[#0F5C52] mb-2">Tài khoản &amp; Hành trình</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14201C] mb-2">
            Đơn đặt chỗ của tôi
          </h1>
          <p className="text-sm text-[#44524C] max-w-xl leading-relaxed">
            Theo dõi lịch trình tour và phòng khách sạn đã xác nhận. Đăng nhập Google để đồng bộ
            an toàn đơn đặt chỗ trên mọi thiết bị.
          </p>
        </div>

        {/* Account panel */}
        <div className="bg-white border border-[#DFE5E1] rounded-xl px-5 py-4 flex items-center justify-between gap-5 min-w-[290px]">
          {user ? (
            <>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#14201C] truncate">
                  {user.displayName || 'Thành viên Moonro'}
                </p>
                <p className="text-xs text-[#64736D] truncate">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#44524C] border border-[#DFE5E1] rounded-lg hover:bg-[#EEF2F0] shrink-0 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <div>
                <p className="text-sm font-semibold text-[#14201C]">Đồng bộ đám mây</p>
                <p className="text-xs text-[#64736D]">Đang lưu trên trình duyệt này</p>
              </div>
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0F5C52] rounded-lg hover:bg-[#0B473F] shrink-0 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                Đăng nhập Google
              </button>
            </>
          )}
        </div>
      </div>

      {authError && (
        <p className="mt-4 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {authError}
        </p>
      )}

      {/* Filter tabs */}
      {bookings.length > 0 && (
        <div className="mt-8 flex items-center gap-1 p-1 bg-[#EEF2F0] rounded-lg w-fit">
          {[
            { id: 'all' as const, label: `Tất cả (${bookings.length})` },
            { id: 'tour' as const, label: `Tour (${bookings.filter((b) => b.itemType === 'tour').length})` },
            { id: 'hotel' as const, label: `Khách sạn (${bookings.filter((b) => b.itemType === 'hotel').length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors tabular-nums ${
                filterType === tab.id
                  ? 'bg-white text-[#14201C] shadow-xs'
                  : 'text-[#44524C] hover:text-[#14201C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-10 bg-white border border-[#DFE5E1] rounded-2xl p-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#14201C] mb-2">
            Bạn chưa có đơn đặt chỗ nào
          </h2>
          <p className="text-sm text-[#44524C] max-w-md mx-auto mb-7 leading-relaxed">
            Hãy bắt đầu chọn một tour khám phá hoặc khu nghỉ dưỡng yêu thích để lưu lại lịch trình
            tại đây.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('tours')}
              className="px-5 py-2.5 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-medium rounded-lg transition-colors"
            >
              Khám phá tour
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hotels')}
              className="px-5 py-2.5 border border-[#DFE5E1] hover:bg-[#EEF2F0] text-[#14201C] text-sm font-medium rounded-lg transition-colors"
            >
              Tìm khách sạn
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article
                key={booking.id}
                className="bg-white border border-[#DFE5E1] rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64736D]">
                    <span className="font-semibold text-[#14201C] tabular-nums">{booking.bookingCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{booking.itemType === 'tour' ? 'Tour du lịch' : 'Khách sạn'}</span>
                    <span aria-hidden="true">·</span>
                    <span className={isCancelled ? 'text-red-700 font-medium' : 'text-[#0F5C52] font-medium'}>
                      {isCancelled ? 'Đã hủy' : 'Đã xác nhận'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{booking.storageSource === 'cloud' ? 'Đám mây' : 'Lưu cục bộ'}</span>
                  </div>

                  <h2 className="font-display text-xl font-semibold text-[#14201C]">
                    {booking.itemTitle}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#44524C]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#0F5C52]" />
                      {booking.destination}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="w-4 h-4 text-[#0F5C52]" />
                      {booking.itemType === 'hotel' && booking.endDate
                        ? `${formatDateVi(booking.startDate)} – ${formatDateVi(booking.endDate)} (${booking.nights} đêm)`
                        : formatDateVi(booking.startDate)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Users className="w-4 h-4 text-[#0F5C52]" />
                      {booking.itemType === 'hotel'
                        ? `${booking.rooms} phòng · ${booking.guests} khách`
                        : `${booking.guests} khách`}
                    </span>
                  </div>

                  <p className="text-xs text-[#64736D]">
                    Người đặt: {booking.travelerName} · {booking.travelerPhone}
                    {booking.roomType ? ` · ${booking.roomType}` : ''}
                    {booking.travelerNote ? ` · Ghi chú: ${booking.travelerNote}` : ''}
                  </p>
                </div>

                <div className="flex sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#EEF2F0]">
                  <div className="lg:text-right">
                    <p className="text-xs text-[#64736D]">Tổng chi phí</p>
                    <p className="text-xl font-semibold text-[#14201C] tabular-nums">
                      {formatVnd(booking.totalPrice)}
                    </p>
                  </div>

                  {!isCancelled && (
                    confirmCancelId === booking.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(null)}
                          className="px-3 py-1.5 text-xs font-medium text-[#44524C] border border-[#DFE5E1] rounded-lg hover:bg-[#EEF2F0]"
                        >
                          Giữ lại
                        </button>
                        <button
                          type="button"
                          disabled={cancellingId === booking.id}
                          onClick={() => handleConfirmCancel(booking)}
                          className="px-3 py-1.5 text-xs font-medium text-white bg-red-700 hover:bg-red-800 rounded-lg disabled:opacity-60"
                        >
                          {cancellingId === booking.id ? 'Đang hủy...' : 'Xác nhận hủy'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmCancelId(booking.id)}
                        className="px-3.5 py-1.5 text-xs font-medium text-[#44524C] border border-[#DFE5E1] rounded-lg hover:border-red-300 hover:text-red-700 transition-colors"
                      >
                        Hủy đơn
                      </button>
                    )
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
