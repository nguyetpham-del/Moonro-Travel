import { useEffect, useState } from 'react';
import { Heart, MessageSquare, Send, X } from 'lucide-react';
import { IMAGE_MAP } from '../data/catalog';
import { SafeImage } from './SafeImage';
import {
  estimateReadTimeMinutes,
  formatVnd,
  validateStoryInput,
  type StoryInputErrors,
} from '../utils/bookingLogic';
import type { ImageKey, StoryCategory, StoryCommentItem, TravelStoryItem } from '../types';

const STORY_CATEGORIES: StoryCategory[] = [
  'Lịch trình',
  'Ẩm thực',
  'Lưu trú',
  'Tiết kiệm',
  'Cẩm nang',
];

const IMAGE_CHOICES: ImageKey[] = [
  'danang',
  'sapa',
  'hoian',
  'halong',
  'dalat',
  'phuquoc',
];

interface StoryReaderModalProps {
  story: TravelStoryItem | null;
  comments: StoryCommentItem[];
  defaultName?: string;
  onClose: () => void;
  onToggleLike: (story: TravelStoryItem) => void;
  onAddComment: (story: TravelStoryItem, authorName: string, body: string) => Promise<void>;
}

export function StoryReaderModal({
  story,
  comments,
  defaultName = '',
  onClose,
  onToggleLike,
  onAddComment,
}: StoryReaderModalProps) {
  const [authorName, setAuthorName] = useState(defaultName);
  const [commentBody, setCommentBody] = useState('');
  const [commentError, setCommentError] = useState('');
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    setAuthorName(defaultName);
    setCommentBody('');
    setCommentError('');
  }, [story?.id, defaultName]);

  useEffect(() => {
    if (!story) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [story, onClose]);

  if (!story) return null;

  const formattedDate = new Date(story.createdAtIso).toLocaleDateString('vi-VN');
  const paragraphs = story.content.split(/\n+/).filter((p) => p.trim().length > 0);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = authorName.trim();
    const cleanBody = commentBody.trim();
    if (cleanName.length < 2) {
      setCommentError('Vui lòng nhập tên của bạn trước khi gửi bình luận.');
      return;
    }
    if (cleanBody.length < 2) {
      setCommentError('Nội dung bình luận quá ngắn.');
      return;
    }
    setCommentError('');
    setPosting(true);
    try {
      await onAddComment(story, cleanName, cleanBody);
      setCommentBody('');
    } catch (err) {
      setCommentError(
        err instanceof Error ? err.message : 'Không thể gửi bình luận lúc này.'
      );
    } finally {
      setPosting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14201C]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-reader-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-3xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col animate-modal-settle shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFE5E1] shrink-0">
          <div className="text-xs text-[#64736D] truncate">
            {story.category} · {story.destination} · {story.readTimeMinutes} phút đọc
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bài viết"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#44524C] hover:bg-[#EEF2F0] shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 sm:px-10 py-8">
          <h2
            id="story-reader-title"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C] leading-tight mb-4"
          >
            {story.title}
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#DFE5E1] mb-6 text-sm text-[#64736D]">
            <span>
              Chia sẻ bởi <strong className="text-[#14201C] font-medium">{story.authorName}</strong> · {formattedDate}
              {story.tripCostVnd > 0 && (
                <> · Chi phí ước tính <strong className="text-[#14201C] font-medium tabular-nums">{formatVnd(story.tripCostVnd)}</strong></>
              )}
            </span>

            <button
              type="button"
              onClick={() => onToggleLike(story)}
              aria-pressed={Boolean(story.likedByMe)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-sm font-medium transition-colors tabular-nums ${
                story.likedByMe
                  ? 'border-[#0F5C52] bg-[#E6F0EE] text-[#0F5C52]'
                  : 'border-[#DFE5E1] bg-white text-[#44524C] hover:border-[#0F5C52] hover:text-[#0F5C52]'
              }`}
            >
              <Heart className={`w-4 h-4 ${story.likedByMe ? 'fill-[#0F5C52]' : ''}`} />
              <span>{story.likedByMe ? 'Đã thích' : 'Hữu ích'} ({story.likesCount})</span>
            </button>
          </div>

          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#EEF2F0] mb-7">
            <SafeImage imageKey={story.imageKey} alt={story.title} loading="eager" />
          </div>

          <p className="text-base font-medium text-[#14201C] leading-relaxed mb-5">
            {story.summary}
          </p>

          <div className="space-y-4 text-[15px] text-[#44524C] leading-[1.75] max-w-[68ch]">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Comments Section */}
          <section className="mt-12 pt-8 border-t border-[#DFE5E1]">
            <h3 className="font-display text-xl font-semibold text-[#14201C] mb-5 inline-flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#0F5C52]" />
              Bình luận từ cộng đồng ({comments.length})
            </h3>

            <form onSubmit={handleCommentSubmit} noValidate className="space-y-3 mb-8 bg-[#F8F9F8] border border-[#DFE5E1] rounded-xl p-4">
              <div>
                <label htmlFor="comment-author" className="block text-xs font-medium text-[#44524C] mb-1">
                  Tên hiển thị
                </label>
                <input
                  id="comment-author"
                  type="text"
                  placeholder="Tên của bạn"
                  value={authorName}
                  onChange={(e) => {
                    setAuthorName(e.target.value);
                    if (commentError) setCommentError('');
                  }}
                  className="w-full sm:w-64 px-3 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                />
              </div>
              <div>
                <label htmlFor="comment-body" className="block text-xs font-medium text-[#44524C] mb-1">
                  Nội dung bình luận
                </label>
                <textarea
                  id="comment-body"
                  rows={2}
                  maxLength={800}
                  placeholder="Chia sẻ thêm mẹo hay hoặc câu hỏi cho tác giả..."
                  value={commentBody}
                  onChange={(e) => {
                    setCommentBody(e.target.value);
                    if (commentError) setCommentError('');
                  }}
                  className="w-full px-3 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] resize-none"
                />
              </div>
              {commentError && <p className="text-xs text-red-700">{commentError}</p>}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={posting}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F5C52] hover:bg-[#0B473F] disabled:opacity-60 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {posting ? 'Đang gửi...' : 'Gửi bình luận'}
                </button>
              </div>
            </form>

            {comments.length === 0 ? (
              <p className="text-sm text-[#64736D]">
                Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ cảm nhận!
              </p>
            ) : (
              <div className="space-y-4">
                {comments.map((c) => (
                  <div key={c.id} className="pb-4 border-b border-[#EEF2F0] last:border-b-0">
                    <p className="text-xs text-[#64736D] mb-1">
                      <strong className="text-[#14201C] font-semibold">{c.authorName}</strong> ·{' '}
                      {new Date(c.createdAtIso).toLocaleDateString('vi-VN')}
                    </p>
                    <p className="text-sm text-[#44524C] leading-relaxed">{c.body}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

interface ComposeStoryModalProps {
  open: boolean;
  defaultAuthorName?: string;
  isSignedIn: boolean;
  onClose: () => void;
  onPublish: (story: Omit<TravelStoryItem, 'authorId' | 'source'>) => Promise<void>;
}

export function ComposeStoryModal({
  open,
  defaultAuthorName = '',
  isSignedIn,
  onClose,
  onPublish,
}: ComposeStoryModalProps) {
  const [authorName, setAuthorName] = useState(defaultAuthorName);
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [category, setCategory] = useState<StoryCategory>('Lịch trình');
  const [tripCostInput, setTripCostInput] = useState('');
  const [imageKey, setImageKey] = useState<ImageKey>('danang');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<StoryInputErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setAuthorName(defaultAuthorName);
    setTitle('');
    setDestination('');
    setCategory('Lịch trình');
    setTripCostInput('');
    setImageKey('danang');
    setSummary('');
    setContent('');
    setErrors({});
    setSubmitError('');
  }, [open, defaultAuthorName]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateStoryInput({
      authorName,
      title,
      destination,
      summary,
      content,
    });
    setErrors(validation);
    setSubmitError('');
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const parsedCost = Number(tripCostInput.replace(/[^\d]/g, '')) || 0;
      await onPublish({
        id: `st_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        authorName: authorName.trim(),
        title: title.trim(),
        destination: destination.trim(),
        category,
        summary: summary.trim(),
        content: content.trim(),
        tripCostVnd: Math.min(500_000_000, parsedCost),
        readTimeMinutes: estimateReadTimeMinutes(content),
        imageKey,
        likesCount: 0,
        commentsCount: 0,
        createdAtIso: new Date().toISOString(),
        comments: [],
      });
      onClose();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Chưa thể đăng bài lúc này. Vui lòng thử lại.'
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
      aria-labelledby="compose-story-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-2xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col animate-modal-settle shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFE5E1] shrink-0">
          <h2
            id="compose-story-title"
            className="font-display text-xl sm:text-2xl font-semibold text-[#14201C]"
          >
            Chia sẻ kinh nghiệm du lịch
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu viết bài"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#44524C] hover:bg-[#EEF2F0] shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="overflow-y-auto flex-1 px-6 py-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="story-author" className="block text-sm font-medium text-[#14201C] mb-1.5">
                Tên tác giả
              </label>
              <input
                id="story-author"
                type="text"
                placeholder="Ví dụ: Ngọc Linh"
                value={authorName}
                onChange={(e) => {
                  setAuthorName(e.target.value);
                  if (errors.authorName) setErrors((prev) => ({ ...prev, authorName: undefined }));
                }}
                className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
              />
              {errors.authorName && <p className="text-xs text-red-700 mt-1">{errors.authorName}</p>}
            </div>

            <div>
              <label htmlFor="story-destination" className="block text-sm font-medium text-[#14201C] mb-1.5">
                Điểm đến
              </label>
              <input
                id="story-destination"
                type="text"
                placeholder="Ví dụ: Ninh Bình, Phú Quốc..."
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  if (errors.destination) setErrors((prev) => ({ ...prev, destination: undefined }));
                }}
                className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
              />
              {errors.destination && <p className="text-xs text-red-700 mt-1">{errors.destination}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="story-title" className="block text-sm font-medium text-[#14201C] mb-1.5">
              Tiêu đề bài viết
            </label>
            <input
              id="story-title"
              type="text"
              maxLength={140}
              placeholder="Ví dụ: Kinh nghiệm 2 ngày khám phá Tam Cốc – Tràng An tự túc"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
            />
            {errors.title && <p className="text-xs text-red-700 mt-1">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="story-category" className="block text-sm font-medium text-[#14201C] mb-1.5">
                Chuyên mục
              </label>
              <select
                id="story-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as StoryCategory)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
              >
                {STORY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="story-cost" className="block text-sm font-medium text-[#14201C] mb-1.5">
                Chi phí ước tính (VNĐ, tùy chọn)
              </label>
              <input
                id="story-cost"
                type="text"
                inputMode="numeric"
                placeholder="Ví dụ: 2500000"
                value={tripCostInput}
                onChange={(e) => setTripCostInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] tabular-nums"
              />
            </div>
          </div>

          <div>
            <p className="block text-sm font-medium text-[#14201C] mb-2">Chọn ảnh bìa minh họa</p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {IMAGE_CHOICES.map((key) => {
                const active = imageKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setImageKey(key)}
                    aria-label={`Chọn ảnh ${IMAGE_MAP[key].label}`}
                    aria-pressed={active}
                    className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                      active ? 'border-[#0F5C52] ring-2 ring-[#0F5C52]/25' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage imageKey={key} alt={IMAGE_MAP[key].label} />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="story-summary" className="block text-sm font-medium text-[#14201C] mb-1.5">
              Tóm tắt ngắn
            </label>
            <textarea
              id="story-summary"
              rows={2}
              maxLength={320}
              placeholder="Điểm nổi bật nhất hoặc lời khuyên quan trọng cho người đọc..."
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                if (errors.summary) setErrors((prev) => ({ ...prev, summary: undefined }));
              }}
              className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] resize-none"
            />
            {errors.summary && <p className="text-xs text-red-700 mt-1">{errors.summary}</p>}
          </div>

          <div>
            <label htmlFor="story-content" className="block text-sm font-medium text-[#14201C] mb-1.5">
              Nội dung chi tiết
            </label>
            <textarea
              id="story-content"
              rows={6}
              maxLength={8000}
              placeholder="Kể lại lịch trình, cách di chuyển, món ăn ngon hoặc những điều cần lưu ý..."
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errors.content) setErrors((prev) => ({ ...prev, content: undefined }));
              }}
              className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] leading-relaxed"
            />
            {errors.content && <p className="text-xs text-red-700 mt-1">{errors.content}</p>}
          </div>

          {submitError && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {submitError}
            </p>
          )}

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#DFE5E1]">
            <p className="text-xs text-[#64736D]">
              {isSignedIn
                ? 'Bài viết sẽ được đăng công khai lên cộng đồng đám mây.'
                : 'Chưa đăng nhập: bài viết được lưu trên trình duyệt này.'}
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-[#44524C] hover:bg-[#EEF2F0] rounded-lg transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 bg-[#0F5C52] hover:bg-[#0B473F] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                {submitting ? 'Đang đăng...' : 'Đăng bài chia sẻ'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
