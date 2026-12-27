import { useEffect, useState } from 'react';
import { ArrowRight, Bookmark, Check, PenLine, Search, X } from 'lucide-react';
import { IMAGE_MAP } from '../data/catalog';
import { SafeImage } from './SafeImage';
import {
  estimateReadTimeMinutes,
  filterBlogPosts,
  validateBlogPostInput,
  type BlogInputErrors,
} from '../utils/bookingLogic';
import type { BlogCategory, BlogPost, ImageKey } from '../types';

const BLOG_CATEGORIES: (BlogCategory | 'Tất cả')[] = [
  'Tất cả',
  'Kinh doanh & Kết nối',
  'Sức khỏe & Nghỉ dưỡng',
  'Ẩm thực & Văn hóa',
  'Xu hướng du lịch',
];

const COMPOSE_CATEGORIES: BlogCategory[] = [
  'Kinh doanh & Kết nối',
  'Sức khỏe & Nghỉ dưỡng',
  'Ẩm thực & Văn hóa',
  'Xu hướng du lịch',
];

const BLOG_IMAGE_CHOICES: ImageKey[] = [
  'biz_hcmc',
  'biz_vsip',
  'dalat',
  'phuquoc',
  'hoian',
  'halong',
];

interface BlogViewProps {
  posts: BlogPost[];
  savedIds: string[];
  defaultAuthorName?: string;
  onToggleSave: (postId: string) => void;
  onPublishPost: (post: BlogPost) => void;
}

export function BlogView({
  posts,
  savedIds,
  defaultAuthorName = '',
  onToggleSave,
  onPublishPost,
}: BlogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'Tất cả'>('Tất cả');
  const [query, setQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);

  // Compose state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BlogCategory>('Xu hướng du lịch');
  const [authorName, setAuthorName] = useState(defaultAuthorName || 'Ban Biên Tập Moonro');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [imageKey, setImageKey] = useState<ImageKey>('biz_hcmc');
  const [errors, setErrors] = useState<BlogInputErrors>({});

  useEffect(() => {
    if (!readingPost && !composeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReadingPost(null);
        setComposeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readingPost, composeOpen]);

  const filtered = filterBlogPosts(posts, query, selectedCategory).filter(
    (p) => !onlySaved || savedIds.includes(p.id)
  );
  const leadPost = filtered[0] ?? null;
  const gridPosts = filtered.slice(1);

  const openCompose = () => {
    setTitle('');
    setCategory('Xu hướng du lịch');
    setAuthorName(defaultAuthorName || 'Ban Biên Tập Moonro');
    setExcerpt('');
    setContent('');
    setImageKey('biz_hcmc');
    setErrors({});
    setComposeOpen(true);
  };

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBlogPostInput({
      title,
      authorName,
      excerpt,
      content,
    });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const paragraphs = content
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const id = `blog_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    onPublishPost({
      id,
      slug: id,
      title: title.trim(),
      category,
      authorName: authorName.trim(),
      authorRole: 'Tác giả Moonro Blog',
      publishedAtIso: new Date().toISOString(),
      readTimeMinutes: estimateReadTimeMinutes(content),
      imageKey,
      excerpt: excerpt.trim(),
      body: paragraphs.length > 0 ? paragraphs : [content.trim()],
      keyTakeaways: [],
      source: 'local',
    });
    setComposeOpen(false);
    setSelectedCategory('Tất cả');
    setOnlySaved(false);
    setQuery('');
  };

  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#DFE5E1]">
        <div>
          <p className="text-xs font-medium text-[#0F5C52] mb-2">Tạp chí Moonro Travel</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14201C] mb-2">
            Blog Du lịch &amp; Phong cách sống
          </h1>
          <p className="text-sm text-[#44524C] max-w-2xl leading-relaxed">
            Góc nhìn chuyên sâu về du lịch kinh doanh, nghỉ dưỡng chữa lành, ẩm thực tinh tế và
            những điểm đến mới tại Việt Nam.
          </p>
        </div>

        <button
          type="button"
          onClick={openCompose}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <PenLine className="w-4 h-4" />
          Viết bài Blog
        </button>
      </div>

      {/* Category & Search bar */}
      <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F0] rounded-lg w-fit">
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setOnlySaved(false);
              }}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                !onlySaved && selectedCategory === cat
                  ? 'bg-white text-[#14201C] shadow-xs'
                  : 'text-[#44524C] hover:text-[#14201C]'
              }`}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlySaved((prev) => !prev)}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-colors tabular-nums ${
              onlySaved
                ? 'bg-white text-[#0F5C52] shadow-xs'
                : 'text-[#44524C] hover:text-[#14201C]'
            }`}
          >
            Đã lưu ({savedIds.length})
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#64736D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            aria-label="Tìm kiếm bài viết Blog"
            placeholder="Tìm chủ đề, từ khóa..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full sm:w-64 pl-9 pr-3 py-2 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
          />
        </div>
      </div>

      {/* Content */}
      {!leadPost ? (
        <div className="mt-10 bg-white border border-[#DFE5E1] rounded-2xl p-12 text-center">
          <p className="font-display text-xl font-semibold text-[#14201C] mb-2">
            Chưa có bài viết phù hợp
          </p>
          <p className="text-sm text-[#44524C] mb-5">
            {onlySaved
              ? 'Bạn chưa lưu bài viết nào. Nhấn biểu tượng lưu trên bất kỳ bài Blog nào để đọc lại sau.'
              : 'Hãy thử từ khóa khác hoặc chuyển về chuyên mục Tất cả.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Tất cả');
              setOnlySaved(false);
              setQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-[#0F5C52] border border-[#0F5C52] rounded-lg hover:bg-[#E6F0EE]"
          >
            Xem tất cả bài viết
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {/* Editorial Lead Article */}
          <article className="bg-white border border-[#DFE5E1] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <button
              type="button"
              onClick={() => setReadingPost(leadPost)}
              className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#EEF2F0] text-left"
            >
              <SafeImage
                imageKey={leadPost.imageKey}
                alt={leadPost.title}
                loading="eager"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </button>

            <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#0F5C52] mb-2">
                  Bài nổi bật · {leadPost.category} · {leadPost.readTimeMinutes} phút đọc
                </p>
                <button
                  type="button"
                  onClick={() => setReadingPost(leadPost)}
                  className="text-left group"
                >
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C] leading-snug mb-3 group-hover:text-[#0F5C52] transition-colors">
                    {leadPost.title}
                  </h2>
                </button>
                <p className="text-sm text-[#44524C] leading-relaxed mb-6">{leadPost.excerpt}</p>
              </div>

              <div className="pt-5 border-t border-[#EEF2F0] flex items-center justify-between gap-4">
                <div className="text-xs text-[#64736D]">
                  <p className="font-semibold text-[#14201C]">{leadPost.authorName}</p>
                  <p>
                    {leadPost.authorRole} ·{' '}
                    {new Date(leadPost.publishedAtIso).toLocaleDateString('vi-VN')}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSave(leadPost.id)}
                    aria-label={savedIds.includes(leadPost.id) ? 'Bỏ lưu bài viết' : 'Lưu bài viết'}
                    aria-pressed={savedIds.includes(leadPost.id)}
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                      savedIds.includes(leadPost.id)
                        ? 'border-[#0F5C52] bg-[#E6F0EE] text-[#0F5C52]'
                        : 'border-[#DFE5E1] text-[#44524C] hover:border-[#0F5C52]'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${savedIds.includes(leadPost.id) ? 'fill-[#0F5C52]' : ''}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setReadingPost(leadPost)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                  >
                    Đọc bài viết
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary Blog Grid */}
          {gridPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {gridPosts.map((post) => {
                const isSaved = savedIds.includes(post.id);
                return (
                  <article
                    key={post.id}
                    className="group bg-white border border-[#DFE5E1] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setReadingPost(post)}
                      className="w-full text-left flex flex-col flex-1"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F0]">
                        <SafeImage
                          imageKey={post.imageKey}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <p className="text-xs text-[#64736D] mb-2 truncate">
                          {post.category} · {post.readTimeMinutes} phút đọc
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#14201C] leading-snug mb-2 group-hover:text-[#0F5C52] transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-sm text-[#44524C] leading-relaxed line-clamp-2 mb-4">
                          {post.excerpt}
                        </p>
                      </div>
                    </button>

                    <div className="px-5 pb-4 pt-3 border-t border-[#EEF2F0] flex items-center justify-between gap-3 text-xs text-[#64736D]">
                      <span className="truncate font-medium text-[#14201C]">
                        {post.authorName} · {new Date(post.publishedAtIso).toLocaleDateString('vi-VN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSave(post.id)}
                        aria-label={isSaved ? 'Bỏ lưu bài viết' : 'Lưu bài viết'}
                        aria-pressed={isSaved}
                        className={`p-1.5 rounded-md transition-colors ${
                          isSaved ? 'text-[#0F5C52] bg-[#E6F0EE]' : 'text-[#64736D] hover:text-[#0F5C52]'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#0F5C52]' : ''}`} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Blog Article Reader Modal */}
      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14201C]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-reader-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReadingPost(null);
          }}
        >
          <div className="bg-white w-full max-w-3xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col animate-modal-settle shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFE5E1] shrink-0">
              <p className="text-xs text-[#64736D] truncate">
                Moonro Blog · {readingPost.category} · {readingPost.readTimeMinutes} phút đọc
              </p>
              <button
                type="button"
                onClick={() => setReadingPost(null)}
                aria-label="Đóng bài Blog"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#44524C] hover:bg-[#EEF2F0] shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 px-6 sm:px-10 py-8">
              <h2
                id="blog-reader-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#14201C] leading-tight mb-4"
              >
                {readingPost.title}
              </h2>

              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#DFE5E1] mb-6 text-sm text-[#64736D]">
                <span>
                  <strong className="text-[#14201C] font-medium">{readingPost.authorName}</strong> ·{' '}
                  {readingPost.authorRole} ·{' '}
                  {new Date(readingPost.publishedAtIso).toLocaleDateString('vi-VN')}
                </span>

                <button
                  type="button"
                  onClick={() => onToggleSave(readingPost.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    savedIds.includes(readingPost.id)
                      ? 'border-[#0F5C52] bg-[#E6F0EE] text-[#0F5C52]'
                      : 'border-[#DFE5E1] text-[#44524C] hover:border-[#0F5C52]'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      savedIds.includes(readingPost.id) ? 'fill-[#0F5C52]' : ''
                    }`}
                  />
                  {savedIds.includes(readingPost.id) ? 'Đã lưu bài viết' : 'Lưu đọc sau'}
                </button>
              </div>

              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#EEF2F0] mb-7">
                <SafeImage imageKey={readingPost.imageKey} alt={readingPost.title} loading="eager" />
              </div>

              <p className="text-base font-medium text-[#14201C] leading-relaxed mb-6">
                {readingPost.excerpt}
              </p>

              <div className="space-y-4 text-[15px] text-[#44524C] leading-[1.8] max-w-[68ch]">
                {readingPost.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {readingPost.keyTakeaways.length > 0 && (
                <div className="mt-8 bg-[#F8F9F8] border border-[#DFE5E1] rounded-xl p-5">
                  <h3 className="font-display text-lg font-semibold text-[#14201C] mb-3">
                    Điểm chính cần nhớ
                  </h3>
                  <ul className="space-y-2 text-sm text-[#44524C]">
                    {readingPost.keyTakeaways.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0F5C52] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Compose Blog Modal */}
      {composeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14201C]/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compose-blog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setComposeOpen(false);
          }}
        >
          <div className="bg-white w-full max-w-2xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col animate-modal-settle shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFE5E1] shrink-0">
              <h2
                id="compose-blog-title"
                className="font-display text-xl sm:text-2xl font-semibold text-[#14201C]"
              >
                Đăng bài viết Blog mới
              </h2>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                aria-label="Đóng biểu mẫu viết Blog"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#44524C] hover:bg-[#EEF2F0] shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishSubmit} noValidate className="overflow-y-auto flex-1 px-6 py-6 space-y-5">
              <div>
                <label htmlFor="blog-title" className="block text-sm font-medium text-[#14201C] mb-1.5">
                  Tiêu đề bài Blog
                </label>
                <input
                  id="blog-title"
                  type="text"
                  maxLength={150}
                  placeholder="Ví dụ: Gợi ý lịch trình du lịch sức khỏe cuối tuần gần Sài Gòn"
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
                  <label htmlFor="blog-category" className="block text-sm font-medium text-[#14201C] mb-1.5">
                    Chuyên mục Blog
                  </label>
                  <select
                    id="blog-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogCategory)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                  >
                    {COMPOSE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="blog-author" className="block text-sm font-medium text-[#14201C] mb-1.5">
                    Tác giả
                  </label>
                  <input
                    id="blog-author"
                    type="text"
                    value={authorName}
                    onChange={(e) => {
                      setAuthorName(e.target.value);
                      if (errors.authorName) setErrors((prev) => ({ ...prev, authorName: undefined }));
                    }}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C]"
                  />
                  {errors.authorName && <p className="text-xs text-red-700 mt-1">{errors.authorName}</p>}
                </div>
              </div>

              <div>
                <p className="block text-sm font-medium text-[#14201C] mb-2">Ảnh bìa bài viết</p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {BLOG_IMAGE_CHOICES.map((key) => {
                    const active = imageKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setImageKey(key)}
                        aria-label={`Chọn ảnh ${IMAGE_MAP[key].label}`}
                        aria-pressed={active}
                        className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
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
                <label htmlFor="blog-excerpt" className="block text-sm font-medium text-[#14201C] mb-1.5">
                  Đoạn mở đầu (Sapô)
                </label>
                <textarea
                  id="blog-excerpt"
                  rows={2}
                  maxLength={320}
                  placeholder="Tóm lược góc nhìn chính của bài viết..."
                  value={excerpt}
                  onChange={(e) => {
                    setExcerpt(e.target.value);
                    if (errors.excerpt) setErrors((prev) => ({ ...prev, excerpt: undefined }));
                  }}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] resize-none"
                />
                {errors.excerpt && <p className="text-xs text-red-700 mt-1">{errors.excerpt}</p>}
              </div>

              <div>
                <label htmlFor="blog-content" className="block text-sm font-medium text-[#14201C] mb-1.5">
                  Nội dung bài Blog
                </label>
                <textarea
                  id="blog-content"
                  rows={6}
                  placeholder="Nhập nội dung bài viết (xuống dòng để tách đoạn)..."
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    if (errors.content) setErrors((prev) => ({ ...prev, content: undefined }));
                  }}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#DFE5E1] rounded-lg text-sm text-[#14201C] leading-relaxed"
                />
                {errors.content && <p className="text-xs text-red-700 mt-1">{errors.content}</p>}
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-[#DFE5E1]">
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-[#44524C] hover:bg-[#EEF2F0] rounded-lg transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0F5C52] hover:bg-[#0B473F] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Xuất bản Blog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
