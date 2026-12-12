import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Heart,
  MessageCircle,
  Search,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  countChapterWords,
  getReadingMinutes,
  useNovel,
} from '../../context/NovelContext';

export default function ChapterListSection() {
  const {
    chapters,
    progress,
    isBookmarked,
    toggleBookmark,
    getCommentsForChapter,
    getChapterLikeCount,
    isChapterLiked,
  } = useNovel();

  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? chapters.filter(
          (ch) =>
            ch.title.toLowerCase().includes(q) ||
            String(ch.number).includes(q)
        )
      : chapters;

    return sortOrder === 'desc' ? [...list].reverse() : list;
  }, [chapters, query, sortOrder]);

  return (
    <section
      id="daftar-bab"
      className="border-b border-[#292323]/10 bg-white/70 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6D1F32]">
              Daftar Isi
            </p>
            <h2 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#292323] sm:text-3xl">
              Daftar Bab ({chapters.length})
            </h2>
            <p className="mt-1.5 text-sm text-[#292323]/70">
              Pilih bab untuk mulai membaca, atau simpan ke bookmark untuk
              dibaca nanti.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#292323]/45"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari bab..."
                className="w-48 rounded-full border border-[#292323]/15 bg-white py-2 pr-4 pl-9 text-xs text-[#292323] placeholder:text-[#292323]/45 focus:border-[#6D1F32] focus:outline-none sm:w-56"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#292323]/15 bg-white px-4 py-2 text-xs font-semibold text-[#292323]/80 transition-colors hover:border-[#6D1F32]/40 hover:text-[#6D1F32] cursor-pointer"
            >
              <ArrowUpDown size={13} />
              <span>
                {sortOrder === 'asc' ? 'Urutan: Bab Awal' : 'Urutan: Terbaru'}
              </span>
            </button>
          </div>
        </div>

        {filteredChapters.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#292323]/20 bg-[#FAF7F2] p-10 text-center">
            <p className="text-sm font-medium text-[#292323]/70">
              Tidak ada bab yang cocok dengan pencarian Anda.
            </p>
          </div>
        ) : (
          <div className="mt-7 divide-y divide-[#292323]/10 overflow-hidden rounded-2xl border border-[#292323]/10 bg-white shadow-xs">
            {filteredChapters.map((chapter) => {
              const read = progress.readChapterIds.includes(chapter.id);
              const isLastRead = progress.lastReadChapterId === chapter.id;
              const bookmarked = isBookmarked(chapter.id);
              const commentCount = getCommentsForChapter(chapter.id).length;
              const likeCount = getChapterLikeCount(chapter);
              const liked = isChapterLiked(chapter.id);
              const words = countChapterWords(chapter);
              const minutes = getReadingMinutes(chapter);

              return (
                <div
                  key={chapter.id}
                  className="group flex flex-col justify-between gap-4 p-4 transition-colors hover:bg-[#FAF7F2]/80 sm:flex-row sm:items-center sm:px-6 sm:py-5"
                >
                  <Link
                    to={`/baca/${chapter.slug}`}
                    className="flex flex-1 items-start gap-4 min-w-0"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                        isLastRead
                          ? 'bg-[#6D1F32] text-white'
                          : read
                          ? 'bg-[#EAD4D5]/70 text-[#6D1F32]'
                          : 'bg-[#FAF7F2] text-[#292323]/75 group-hover:bg-[#EAD4D5]/50 group-hover:text-[#6D1F32]'
                      }`}
                    >
                      {chapter.number === 0 ? 'PRO' : `B${chapter.number}`}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif-editorial text-base font-semibold text-[#292323] transition-colors group-hover:text-[#6D1F32] sm:text-lg">
                          {chapter.title}
                        </h3>
                        {isLastRead && (
                          <span className="rounded-full bg-[#6D1F32]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#6D1F32]">
                            Terakhir Dibaca
                          </span>
                        )}
                        {!isLastRead && read && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                            <CheckCircle2 size={11} />
                            Sudah Dibaca
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#292323]/60">
                        <span>{chapter.publishedAt}</span>
                        <span>{words.toLocaleString('id-ID')} kata</span>
                        <span>± {minutes} menit baca</span>
                        <span className="inline-flex items-center gap-1">
                          <Heart
                            size={12}
                            className={
                              liked ? 'fill-[#6D1F32] text-[#6D1F32]' : ''
                            }
                          />
                          {likeCount}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageCircle size={12} />
                          {commentCount} komentar
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(chapter.id)}
                      aria-label={
                        bookmarked ? 'Hapus bookmark' : 'Simpan bookmark'
                      }
                      title={bookmarked ? 'Hapus bookmark' : 'Simpan bookmark'}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                        bookmarked
                          ? 'border-[#6D1F32] bg-[#EAD4D5]/55 text-[#6D1F32]'
                          : 'border-[#292323]/15 bg-white text-[#292323]/55 hover:border-[#6D1F32]/40 hover:text-[#6D1F32]'
                      }`}
                    >
                      <Bookmark
                        size={15}
                        className={bookmarked ? 'fill-[#6D1F32]' : ''}
                      />
                    </button>

                    <Link
                      to={`/baca/${chapter.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#6D1F32]/25 bg-white px-4 py-2 text-xs font-semibold text-[#6D1F32] transition-colors hover:bg-[#6D1F32] hover:text-white"
                    >
                      <BookOpen size={13} />
                      <span>Baca</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
