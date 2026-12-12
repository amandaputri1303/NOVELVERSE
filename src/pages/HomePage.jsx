import { Feather, Tag, Users } from 'lucide-react';
import { useNovel } from '../context/NovelContext';
import NovelHero from '../components/novel/NovelHero';
import ChapterListSection from '../components/novel/ChapterListSection';
import NovelReviewSection from '../components/novel/NovelReviewSection';

export default function HomePage() {
  const { novel } = useNovel();

  const synopsisParagraphs = Array.isArray(novel.synopsis)
    ? novel.synopsis
    : String(novel.synopsis || '')
        .split(/\n\s*\n/)
        .filter(Boolean);

  return (
    <div className="page-enter">
      {/* 1. Hero Cover & Ringkasan Utama */}
      <NovelHero />

      {/* 2. Sinopsis Lengkap, Tag, Tokoh & Profil Penulis */}
      <section className="border-b border-[#292323]/10 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Sinopsis & Tags */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6D1F32]">
                Tentang Cerita
              </p>
              <h2 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#292323] sm:text-3xl">
                Sinopsis Lengkap
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#292323]/85 sm:text-base sm:leading-7">
                {synopsisParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              {novel.tags && novel.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#292323]/60">
                    <Tag size={13} />
                    Tema:
                  </span>
                  {novel.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#292323]/12 bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#292323]/80"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Profil Penulis & Tokoh */}
            <div className="space-y-6 lg:col-span-5">
              {/* Author Card */}
              <div className="rounded-2xl border border-[#6D1F32]/15 bg-gradient-to-br from-[#FAF7F2] to-[#EAD4D5]/30 p-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#6D1F32]">
                  <Feather size={13} />
                  <span>Tentang Penulis</span>
                </div>
                <h3 className="font-serif-editorial mt-2 text-xl font-bold text-[#292323]">
                  {novel.author}
                </h3>
                {novel.authorRole && (
                  <p className="text-xs font-medium text-[#6D1F32]/85">
                    {novel.authorRole}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-[#292323]/80">
                  {novel.authorBio}
                </p>
              </div>

              {/* Characters */}
              {novel.characters && novel.characters.length > 0 && (
                <div className="rounded-2xl border border-[#292323]/10 bg-[#FAF7F2]/60 p-6">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#6D1F32]">
                    <Users size={13} />
                    <span>Tokoh Utama</span>
                  </div>
                  <div className="mt-4 space-y-3.5">
                    {novel.characters.map((char) => (
                      <div
                        key={char.name}
                        className="rounded-xl border border-[#292323]/8 bg-white p-3.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-1">
                          <h4 className="text-sm font-semibold text-[#292323]">
                            {char.name}
                          </h4>
                          <span className="text-[11px] font-medium text-[#6D1F32]">
                            {char.role}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#292323]/75">
                          {char.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Daftar Bab */}
      <ChapterListSection />

      {/* 4. Ulasan Pembaca */}
      <NovelReviewSection />
    </div>
  );
}
