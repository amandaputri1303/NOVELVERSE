import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronLeft,
  Clock,
  Feather,
  Heart,
  SlidersHorizontal,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  countChapterWords,
  getReadingMinutes,
  useNovel,
} from '../context/NovelContext';
import ChapterComments from '../components/novel/ChapterComments';

const THEME_STYLES = {
  cream: {
    page: 'bg-[#FAF7F2] text-[#292323]',
    bar: 'bg-[#FAF7F2]/95 border-[#292323]/10 text-[#292323]',
    panel: 'bg-white border-[#292323]/15 text-[#292323]',
    note: 'bg-white border-[#6D1F32]/20 text-[#292323]',
    muted: 'text-[#292323]/65',
  },
  paper: {
    page: 'bg-white text-[#222222]',
    bar: 'bg-white/95 border-[#292323]/10 text-[#222222]',
    panel: 'bg-[#FAF7F2] border-[#292323]/15 text-[#222222]',
    note: 'bg-[#FAF7F2] border-[#6D1F32]/20 text-[#222222]',
    muted: 'text-[#222222]/60',
  },
  night: {
    page: 'bg-[#181517] text-[#EAE2D8]',
    bar: 'bg-[#181517]/95 border-white/10 text-[#EAE2D8]',
    panel: 'bg-[#242022] border-white/15 text-[#EAE2D8]',
    note: 'bg-[#242022] border-[#EAD4D5]/25 text-[#EAE2D8]',
    muted: 'text-[#EAE2D8]/65',
  },
};

const FONT_SIZE_CLASSES = {
  sm: 'text-[15px] leading-7',
  md: 'text-[17px] leading-8',
  lg: 'text-[19px] leading-9',
  xl: 'text-[21px] leading-10',
};

export default function ReadChapterPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    novel,
    chapters,
    progress,
    readerPrefs,
    updateReaderPrefs,
    markChapterRead,
    isBookmarked,
    toggleBookmark,
    isChapterLiked,
    toggleChapterLike,
    getChapterLikeCount,
  } = useNovel();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const activeIndex = useMemo(() => {
    if (!chapters.length) return -1;
    if (!slug) {
      const lastIdx = chapters.findIndex(
        (c) => c.id === progress.lastReadChapterId
      );
      return lastIdx >= 0 ? lastIdx : 0;
    }
    return chapters.findIndex((c) => c.slug === slug);
  }, [chapters, slug, progress.lastReadChapterId]);

  const chapter = activeIndex >= 0 ? chapters[activeIndex] : null;
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex >= 0 && activeIndex < chapters.length - 1
      ? chapters[activeIndex + 1]
      : null;

  useEffect(() => {
    if (chapter?.id) {
      markChapterRead(chapter.id);
    }
    setSettingsOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [chapter?.id]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const pct = Math.min(
        100,
        Math.max(0, Math.round((window.scrollY / docHeight) * 100))
      );
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapter?.id]);

  if (!chapter) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-serif-editorial text-2xl font-bold text-[#292323]">
          Bab Tidak Ditemukan
        </h1>
        <p className="mt-2 text-sm text-[#292323]/70">
          Bab yang Anda cari belum tersedia atau telah dipindahkan.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6D1F32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8B263D]"
        >
          <ChevronLeft size={16} />
          Kembali ke Halaman Novel
        </Link>
      </div>
    );
  }

  const isNight = readerPrefs.theme === 'night';
  const theme = THEME_STYLES[readerPrefs.theme] || THEME_STYLES.cream;
  const textSizeClass =
    FONT_SIZE_CLASSES[readerPrefs.fontSize] || FONT_SIZE_CLASSES.md;
  const fontFamilyClass =
    readerPrefs.fontFamily === 'sans'
      ? 'font-sans'
      : 'font-serif-editorial';

  const bookmarked = isBookmarked(chapter.id);
  const liked = isChapterLiked(chapter.id);
  const likeCount = getChapterLikeCount(chapter);
  const words = countChapterWords(chapter);
  const minutes = getReadingMinutes(chapter);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme.page}`}>
      {/* Sticky Reader Toolbar */}
      <div
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${theme.bar}`}
      >
        {/* Reading Progress Line */}
        <div className="h-0.5 w-full bg-current/10">
          <div
            className="h-full bg-[#6D1F32] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-80 transition-opacity hover:opacity-100 sm:text-sm"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">{novel.title}</span>
            <span className="sm:hidden">Novel</span>
          </Link>

          {/* Chapter Selector */}
          <select
            aria-label="Pilih bab"
            value={chapter.slug}
            onChange={(e) => navigate(`/baca/${e.target.value}`)}
            className={`max-w-[190px] truncate rounded-full border px-3 py-1.5 text-xs font-semibold focus:outline-none cursor-pointer sm:max-w-xs ${theme.panel}`}
          >
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.slug}>
                {ch.title}
              </option>
            ))}
          </select>

          {/* Bookmark & Settings */}
          <div className="relative flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(chapter.id)}
              aria-label={bookmarked ? 'Hapus bookmark' : 'Simpan bookmark'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                bookmarked
                  ? 'border-[#6D1F32] bg-[#6D1F32] text-white'
                  : theme.panel
              }`}
            >
              <Bookmark
                size={15}
                className={bookmarked ? 'fill-white' : ''}
              />
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-label="Pengaturan tampilan baca"
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors cursor-pointer ${theme.panel}`}
            >
              <SlidersHorizontal size={14} />
              <span className="hidden sm:inline">Tampilan</span>
            </button>

            {/* Reader Settings Popover */}
            {settingsOpen && (
              <div
                className={`absolute top-12 right-0 z-50 w-72 rounded-2xl border p-4 shadow-xl ${theme.panel}`}
              >
                <div className="space-y-4 text-xs">
                  <div>
                    <p className="mb-2 font-semibold uppercase tracking-wider opacity-70">
                      Tema Kertas
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'cream', label: 'Krem' },
                        { id: 'paper', label: 'Putih' },
                        { id: 'night', label: 'Malam' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateReaderPrefs({ theme: opt.id })}
                          className={`rounded-lg border py-2 font-semibold transition-colors cursor-pointer ${
                            readerPrefs.theme === opt.id
                              ? 'border-[#6D1F32] bg-[#6D1F32] text-white'
                              : 'border-current/15 opacity-80 hover:opacity-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-semibold uppercase tracking-wider opacity-70">
                      Ukuran Huruf
                    </p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { id: 'sm', label: 'S' },
                        { id: 'md', label: 'M' },
                        { id: 'lg', label: 'L' },
                        { id: 'xl', label: 'XL' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateReaderPrefs({ fontSize: opt.id })
                          }
                          className={`rounded-lg border py-1.5 font-semibold transition-colors cursor-pointer ${
                            readerPrefs.fontSize === opt.id
                              ? 'border-[#6D1F32] bg-[#6D1F32] text-white'
                              : 'border-current/15 opacity-80 hover:opacity-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-semibold uppercase tracking-wider opacity-70">
                      Jenis Huruf
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'serif', label: 'Serif Klasik' },
                        { id: 'sans', label: 'Sans Modern' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            updateReaderPrefs({ fontFamily: opt.id })
                          }
                          className={`rounded-lg border py-2 font-semibold transition-colors cursor-pointer ${
                            readerPrefs.fontFamily === opt.id
                              ? 'border-[#6D1F32] bg-[#6D1F32] text-white'
                              : 'border-current/15 opacity-80 hover:opacity-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Story Body */}
      <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="border-b border-current/10 pb-7 text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.22em] ${
              isNight ? 'text-[#EAD4D5]' : 'text-[#6D1F32]'
            }`}
          >
            {novel.title}
          </p>
          <h1 className="font-serif-editorial mt-3 text-2xl font-bold leading-snug sm:text-4xl">
            {chapter.title}
          </h1>
          <div
            className={`mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs ${theme.muted}`}
          >
            <span>Oleh {novel.author}</span>
            <span>·</span>
            <span>{chapter.publishedAt}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} />
              {words.toLocaleString('id-ID')} kata (± {minutes} menit)
            </span>
          </div>
        </header>

        {/* Prose */}
        <div className={`mt-9 space-y-6 ${fontFamilyClass} ${textSizeClass}`}>
          {chapter.content.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'first-letter:font-serif-editorial first-letter:float-left first-letter:mr-2.5 first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#6D1F32]'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Author Note */}
        {chapter.authorNote && (
          <aside className={`mt-12 rounded-2xl border p-5 sm:p-6 ${theme.note}`}>
            <div
              className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
                isNight ? 'text-[#EAD4D5]' : 'text-[#6D1F32]'
              }`}
            >
              <Feather size={13} />
              <span>Catatan Penulis</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed opacity-90">
              {chapter.authorNote}
            </p>
          </aside>
        )}

        {/* Like & Bookmark Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => toggleChapterLike(chapter.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
              liked
                ? 'border-[#6D1F32] bg-[#6D1F32] text-white'
                : `${theme.panel} hover:border-[#6D1F32]`
            }`}
          >
            <Heart size={16} className={liked ? 'fill-white' : ''} />
            <span>Sukai Bab Ini ({likeCount})</span>
          </button>

          <button
            type="button"
            onClick={() => toggleBookmark(chapter.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
              bookmarked
                ? 'border-[#6D1F32] bg-[#EAD4D5]/30 text-[#6D1F32]'
                : `${theme.panel} hover:border-[#6D1F32]`
            }`}
          >
            <Bookmark size={16} className={bookmarked ? 'fill-current' : ''} />
            <span>{bookmarked ? 'Tersimpan di Bookmark' : 'Simpan Bab'}</span>
          </button>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Navigasi antar bab"
          className="mt-10 grid grid-cols-1 gap-3 border-t border-current/10 pt-8 sm:grid-cols-2"
        >
          {prevChapter ? (
            <Link
              to={`/baca/${prevChapter.slug}`}
              className={`group flex items-center gap-3 rounded-2xl border p-4 transition-colors hover:border-[#6D1F32] ${theme.panel}`}
            >
              <ArrowLeft
                size={18}
                className="shrink-0 opacity-60 transition-transform group-hover:-translate-x-1"
              />
              <div className="min-w-0">
                <p className={`text-[11px] uppercase tracking-wider ${theme.muted}`}>
                  Bab Sebelumnya
                </p>
                <p className="truncate text-sm font-semibold">
                  {prevChapter.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <Link
              to={`/baca/${nextChapter.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl bg-[#6D1F32] p-4 text-white transition-colors hover:bg-[#8B263D]"
            >
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-white/75">
                  Lanjut ke Bab Berikutnya
                </p>
                <p className="truncate text-sm font-semibold">
                  {nextChapter.title}
                </p>
              </div>
              <ArrowRight
                size={18}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
          ) : (
            <Link
              to="/"
              className={`flex items-center justify-between gap-3 rounded-2xl border p-4 transition-colors hover:border-[#6D1F32] ${theme.panel}`}
            >
              <div>
                <p className={`text-[11px] uppercase tracking-wider ${theme.muted}`}>
                  Akhir Bab Tersedia
                </p>
                <p className="text-sm font-semibold">Kembali ke Halaman Novel</p>
              </div>
              <ArrowRight size={18} className="shrink-0 opacity-60" />
            </Link>
          )}
        </nav>

        {/* Per-Chapter Comments */}
        <ChapterComments chapterId={chapter.id} isNight={isNight} />
      </article>
    </div>
  );
}
