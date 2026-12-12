import { BookOpen, Clock, FileText, ListOrdered, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNovel } from '../../context/NovelContext';
import BookCover from '../common/BookCover';
import StarRating from '../common/StarRating';

export default function NovelHero() {
  const { novel, chapters, progress, totalWords, averageRating } = useNovel();

  const firstChapter = chapters[0];
  const lastReadChapter = chapters.find(
    (ch) => ch.id === progress.lastReadChapterId
  );
  const primaryChapter = lastReadChapter || firstChapter;
  const totalMinutes = Math.max(1, Math.ceil(totalWords / 200));

  return (
    <section className="relative overflow-hidden border-b border-[#292323]/10 bg-gradient-to-b from-[#FAF7F2] via-[#FAF7F2] to-white py-12 sm:py-16 lg:py-20">
      {/* Subtle decorative aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#EAD4D5]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-[#6D1F32]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Cover Column */}
          <div className="flex justify-center lg:col-span-4">
            <div className="w-56 sm:w-64 lg:w-full lg:max-w-[290px]">
              <BookCover book={novel} size="lg" />
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6D1F32] px-3 py-1 text-xs font-semibold tracking-wide text-white">
                <Sparkles size={12} />
                {novel.status || 'Ongoing'}
              </span>
              <span className="rounded-full border border-[#6D1F32]/25 bg-[#EAD4D5]/40 px-3 py-1 text-xs font-semibold text-[#6D1F32]">
                {novel.genre}
              </span>
              {novel.ageRating && (
                <span className="rounded-full border border-[#292323]/15 bg-white px-2.5 py-1 text-xs font-medium text-[#292323]/75">
                  {novel.ageRating}
                </span>
              )}
              {novel.language && (
                <span className="rounded-full border border-[#292323]/15 bg-white px-2.5 py-1 text-xs font-medium text-[#292323]/75">
                  {novel.language}
                </span>
              )}
            </div>

            <h1 className="font-serif-editorial mt-4 text-3xl font-bold leading-tight text-[#292323] sm:text-4xl lg:text-5xl">
              {novel.title}
            </h1>

            {novel.subtitle && (
              <p className="mt-3 max-w-2xl font-serif-editorial text-base italic text-[#6D1F32]/90 sm:text-lg">
                "{novel.subtitle}"
              </p>
            )}

            <p className="mt-4 text-sm text-[#292323]/75">
              Karya{' '}
              <span className="font-semibold text-[#292323]">
                {novel.author}
              </span>
              {novel.year ? ` · ${novel.year}` : ''}
            </p>

            {/* Quick Stats */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#292323]/10 py-4 text-sm text-[#292323]/80">
              <StarRating rating={averageRating} size={16} />
              <div className="inline-flex items-center gap-1.5">
                <ListOrdered size={15} className="text-[#6D1F32]" />
                <span>
                  <strong className="font-semibold text-[#292323]">
                    {chapters.length}
                  </strong>{' '}
                  Bab Tersedia
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <FileText size={15} className="text-[#6D1F32]" />
                <span>
                  <strong className="font-semibold text-[#292323]">
                    {totalWords.toLocaleString('id-ID')}
                  </strong>{' '}
                  Kata
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Clock size={15} className="text-[#6D1F32]" />
                <span>± {totalMinutes} menit total baca</span>
              </div>
            </div>

            {/* Synopsis Preview */}
            <p className="mt-5 line-clamp-3 max-w-2xl text-sm leading-relaxed text-[#292323]/80 sm:text-base">
              {Array.isArray(novel.synopsis)
                ? novel.synopsis[0]
                : novel.synopsis}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {primaryChapter && (
                <Link
                  to={`/baca/${primaryChapter.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6D1F32] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#8B263D] hover:shadow-md"
                >
                  <BookOpen size={16} />
                  <span>
                    {lastReadChapter
                      ? `Lanjutkan: ${lastReadChapter.title}`
                      : 'Mulai Membaca'}
                  </span>
                </Link>
              )}

              {lastReadChapter && firstChapter && lastReadChapter.id !== firstChapter.id && (
                <Link
                  to={`/baca/${firstChapter.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#6D1F32]/25 bg-white px-5 py-3 text-sm font-semibold text-[#6D1F32] transition-colors hover:bg-[#EAD4D5]/35"
                >
                  Baca dari Awal
                </Link>
              )}

              <a
                href="#daftar-bab"
                className="inline-flex items-center gap-2 rounded-full border border-[#292323]/15 bg-white px-5 py-3 text-sm font-medium text-[#292323] transition-colors hover:border-[#6D1F32]/40 hover:text-[#6D1F32]"
              >
                <ListOrdered size={16} />
                <span>Lihat Daftar Bab</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
