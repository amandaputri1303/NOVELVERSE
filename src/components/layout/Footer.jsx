import { Bookmark, BookOpen, Edit3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNovel } from '../../context/NovelContext';

export default function Footer() {
  const { novel, chapters } = useNovel();

  return (
    <footer className="border-t border-[#292323]/10 bg-[#292323] text-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6D1F32] text-white">
                <BookOpen size={18} />
              </span>
              <span className="font-serif-editorial text-xl font-bold text-white">
                {novel.title}
              </span>
            </Link>
            {novel.subtitle && (
              <p className="mt-2.5 max-w-md text-sm italic text-[#EAD4D5]">
                "{novel.subtitle}"
              </p>
            )}
            <p className="mt-3 text-xs text-[#FAF7F2]/70">
              Ditulis oleh <strong className="text-white">{novel.author}</strong>{' '}
              · {chapters.length} Bab tersedia ({novel.status})
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD4D5]">
              Navigasi
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#FAF7F2]/80">
              <li>
                <Link to="/" className="hover:text-[#EAD4D5]">
                  Halaman Novel
                </Link>
              </li>
              <li>
                <Link to="/baca" className="hover:text-[#EAD4D5]">
                  Mulai Membaca
                </Link>
              </li>
              <li>
                <Link
                  to="/bookmark"
                  className="inline-flex items-center gap-1.5 hover:text-[#EAD4D5]"
                >
                  <Bookmark size={13} />
                  Bookmark Saya
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD4D5]">
              Pengelolaan
            </h3>
            <p className="mt-3.5 text-xs leading-relaxed text-[#FAF7F2]/75">
              Ingin mengganti judul, sinopsis, sampul, atau menulis bab baru?
            </p>
            <Link
              to="/kelola"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#EAD4D5]/30 px-4 py-2 text-xs font-semibold text-[#EAD4D5] transition-colors hover:bg-[#6D1F32] hover:text-white"
            >
              <Edit3 size={13} />
              <span>Buka Studio Penulis</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {novel.title} — {novel.author}.
          </p>
          <p>Edisi Web Novel Interaktif</p>
        </div>
      </div>
    </footer>
  );
}
