import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bookmark, BookOpen, Edit3, Menu, X } from 'lucide-react';
import { useNovel } from '../../context/NovelContext';

export default function Navbar() {
  const { novel, bookmarks } = useNovel();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Halaman Novel', end: true },
    { to: '/baca', label: 'Mulai Baca', end: false },
    { to: '/bookmark', label: 'Bookmark', end: true },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#292323]/10 bg-[#FAF7F2]/95 shadow-xs backdrop-blur-md'
          : 'border-b border-[#292323]/6 bg-[#FAF7F2]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#6D1F32] text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
            <BookOpen size={18} strokeWidth={2} />
          </span>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="font-serif-editorial truncate text-base font-bold text-[#6D1F32] sm:text-lg">
              {novel.title}
            </span>
            <span className="hidden text-[11px] text-[#292323]/60 sm:block">
              Web Novel · {novel.author}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EAD4D5]/65 text-[#6D1F32]'
                    : 'text-[#292323]/80 hover:bg-[#EAD4D5]/35 hover:text-[#6D1F32]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            to="/bookmark"
            aria-label={`Bookmark (${bookmarks.length})`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#6D1F32]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#6D1F32] transition-colors hover:border-[#6D1F32] hover:bg-[#EAD4D5]/35 sm:px-3.5 sm:py-2"
          >
            <Bookmark
              size={14}
              className={bookmarks.length > 0 ? 'fill-[#6D1F32]' : ''}
            />
            <span className="hidden sm:inline">Tersimpan</span>
            <span className="rounded-full bg-[#6D1F32] px-1.5 py-0.5 text-[10px] text-white tabular-nums">
              {bookmarks.length}
            </span>
          </Link>

          <Link
            to="/kelola"
            className="hidden items-center gap-1.5 rounded-full bg-[#6D1F32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8B263D] sm:inline-flex"
          >
            <Edit3 size={13} />
            <span>Kelola Novel</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Buka menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292323]/15 bg-white text-[#292323] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#292323]/10 bg-[#FAF7F2] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#EAD4D5]/65 text-[#6D1F32]'
                      : 'text-[#292323]/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/kelola"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#6D1F32] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Edit3 size={14} />
              <span>Kelola Novel & Bab</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
