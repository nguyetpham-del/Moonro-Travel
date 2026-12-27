import { ArrowRight, Heart, MessageSquare, Star } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { formatVnd, getLowestRoomPrice } from '../utils/bookingLogic';
import type { Hotel, Tour, TravelStoryItem } from '../types';

export function TourCard({
  tour,
  onSelect,
}: {
  tour: Tour;
  onSelect: (tour: Tour) => void;
}) {
  return (
    <article className="group bg-white border border-[#DFE5E1] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(tour)}
        className="w-full text-left flex flex-col flex-1 focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F0]">
          <SafeImage
            imageKey={tour.imageKey}
            alt={tour.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-5 flex flex-col flex-1">
          <p className="text-xs text-[#64736D] mb-2 truncate">
            {tour.destination} · {tour.durationLabel}
          </p>

          <h3 className="font-display text-lg font-semibold text-[#14201C] leading-snug mb-2 group-hover:text-[#0F5C52] transition-colors">
            {tour.title}
          </h3>

          <p className="text-sm text-[#44524C] leading-relaxed line-clamp-2 mb-5">
            {tour.summary}
          </p>

          <div className="mt-auto pt-4 border-t border-[#EEF2F0] flex items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-xs text-[#44524C] tabular-nums mb-1">
                <Star className="w-3.5 h-3.5 fill-[#A86B24] text-[#A86B24]" />
                <strong className="font-semibold text-[#14201C]">{tour.rating.toFixed(1)}</strong>
                <span className="text-[#64736D]">({tour.reviewCount})</span>
              </span>
              <p className="text-base font-semibold text-[#0F5C52] tabular-nums">
                {formatVnd(tour.pricePerGuest)}
                <span className="text-xs font-normal text-[#64736D]"> / khách</span>
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14201C] group-hover:text-[#0F5C52] whitespace-nowrap shrink-0">
              Xem tour
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

export function HotelCard({
  hotel,
  onSelect,
}: {
  hotel: Hotel;
  onSelect: (hotel: Hotel) => void;
}) {
  const lowestPrice = getLowestRoomPrice(hotel);

  return (
    <article className="group bg-white border border-[#DFE5E1] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(hotel)}
        className="w-full text-left flex flex-col flex-1 focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F0]">
          <SafeImage
            imageKey={hotel.imageKey}
            alt={hotel.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-5 flex flex-col flex-1">
          <p className="text-xs text-[#64736D] mb-2 truncate">
            {hotel.destination} · {hotel.stars} sao · {hotel.rooms.length} hạng phòng
          </p>

          <h3 className="font-display text-lg font-semibold text-[#14201C] leading-snug mb-2 group-hover:text-[#0F5C52] transition-colors">
            {hotel.name}
          </h3>

          <p className="text-sm text-[#44524C] leading-relaxed line-clamp-2 mb-5">
            {hotel.amenities.slice(0, 3).join(' · ')}
          </p>

          <div className="mt-auto pt-4 border-t border-[#EEF2F0] flex items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-xs text-[#44524C] tabular-nums mb-1">
                <Star className="w-3.5 h-3.5 fill-[#A86B24] text-[#A86B24]" />
                <strong className="font-semibold text-[#14201C]">{hotel.rating.toFixed(1)}</strong>
                <span className="text-[#64736D]">({hotel.reviewCount})</span>
              </span>
              <p className="text-base font-semibold text-[#0F5C52] tabular-nums">
                {formatVnd(lowestPrice)}
                <span className="text-xs font-normal text-[#64736D]"> / đêm</span>
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14201C] group-hover:text-[#0F5C52] whitespace-nowrap shrink-0">
              Chọn phòng
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

export function StoryCard({
  story,
  onSelect,
}: {
  story: TravelStoryItem;
  onSelect: (story: TravelStoryItem) => void;
}) {
  return (
    <article className="group bg-white border border-[#DFE5E1] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(story)}
        className="w-full text-left flex flex-col flex-1 focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F0]">
          <SafeImage
            imageKey={story.imageKey}
            alt={story.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-5 flex flex-col flex-1">
          <p className="text-xs text-[#64736D] mb-2 truncate">
            {story.category} · {story.destination} · {story.readTimeMinutes} phút đọc
          </p>

          <h3 className="font-display text-lg font-semibold text-[#14201C] leading-snug mb-2 group-hover:text-[#0F5C52] transition-colors">
            {story.title}
          </h3>

          <p className="text-sm text-[#44524C] leading-relaxed line-clamp-2 mb-5">
            {story.summary}
          </p>

          <div className="mt-auto pt-4 border-t border-[#EEF2F0] flex items-center justify-between gap-3 text-xs text-[#64736D]">
            <span className="truncate font-medium text-[#14201C]">{story.authorName}</span>
            <span className="inline-flex items-center gap-3 shrink-0 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Heart className={`w-3.5 h-3.5 ${story.likedByMe ? 'fill-[#0F5C52] text-[#0F5C52]' : ''}`} />
                {story.likesCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5" />
                {story.commentsCount}
              </span>
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
