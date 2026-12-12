import { Bookmark, BookOpen, Clock, History, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  countChapterWords,
  getReadingMinutes,
  useNovel,
} from '../context/NovelContext';

export default function BookmarksPage() {
  const { novel, chapters, bookmarks, progress, toggleBookmark } = useNovel();

  const bookmarkedChapters = chapters.filter((ch) => bookmarks.includes(ch.id));
  const lastReadChapter = chapters.find(
    (ch) => ch.id === progress.lastReadChapterId
  );

  return (
    <div className="page-enter mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#292323]/10 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6D1F32]">
          Rak Pribadi Pembaca
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-bold text-[#292323] sm:text-4xl">
          Bookmark & Riwayat Baca
        </h1>
        <p className="mt-2 text-sm text-[#292323]/70">
          Simpan bab favorit Anda dari novel <strong>{novel.title}</strong>{' '}
          atau lanjutkan membaca dari posisi terakhir.
        </p>
      </div>

      {/* Last Read Card */}
      {lastReadChapter && (
        <div className="mt-8 rounded-2xl border border-[#6D1F32]/20 bg-gradient-to-r from-[#FAF7F2] to-[#EAD4D5]/35 p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6D1F32]">
                <History size={14} />
                <span>Terakhir Dibaca</span>
              </div>
              <h2 className="font-serif-editorial mt-1.5 text-xl font-bold text-[#292323]">
                {lastReadChapter.title}
              </h2>
              <p className="mt-1 text-xs text-[#292323]/65">
                Sudah membaca {progress.readChapterIds.length} dari{' '}
                {chapters.length} bab
              </p>
            </div>

            <Link
              to={`/baca/${lastReadChapter.slug}`}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#6D1F32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8B263D] sm:self-auto"
            >
              <BookOpen size={15} />
              <span>Lanjutkan Baca</span>
            </Link>
          </div>
        </div>
      )}

      {/* Bookmarked Chapters */}
      <div className="mt-10">
        <div className="flex items-center gap-2">
          <Bookmark size={18} className="text-[#6D1F32]" />
          <h2 className="font-serif-editorial text-xl font-bold text-[#292323]">
            Bab Tersimpan ({bookmarkedChapters.length})
          </h2>
        </div>

        {bookmarkedChapters.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-[#292323]/20 bg-white p-10 text-center">
            <Bookmark
              size={28}
              className="mx-auto text-[#6D1F32]/40"
              strokeWidth={1.6}
            />
            <h3 className="font-serif-editorial mt-3 text-lg font-semibold text-[#292323]">
              Belum Ada Bab di Bookmark
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#292323]/65">
              Tekan ikon bookmark pada daftar bab atau saat membaca untuk
              menyimpan bab favorit Anda di sini.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6D1F32] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#8B263D]"
            >
              Lihat Daftar Bab
            </Link>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-[#292323]/10 overflow-hidden rounded-2xl border border-[#292323]/10 bg-white">
            {bookmarkedChapters.map((chapter) => (
              <div
                key={chapter.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <Link
                    to={`/baca/${chapter.slug}`}
                    className="font-serif-editorial text-lg font-semibold text-[#292323] hover:text-[#6D1F32]"
                  >
                    {chapter.title}
                  </Link>
                  <div className="mt-1 flex items-center gap-3 text-xs text-[#292323]/60">
                    <span>{chapter.publishedAt}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} />
                      {countChapterWords(chapter).toLocaleString('id-ID')} kata
                      (± {getReadingMinutes(chapter)} menit)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/baca/${chapter.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#6D1F32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8B263D]"
                  >
                    <BookOpen size={13} />
                    <span>Baca</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(chapter.id)}
                    aria-label="Hapus dari bookmark"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292323]/15 text-[#292323]/60 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
