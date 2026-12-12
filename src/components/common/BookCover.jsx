import { useState } from 'react';

export default function BookCover({
  book,
  className = '',
  aspect = 'aspect-[2/3]',
  size = 'md',
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const palette = book.coverPalette || {
    bg: '#6D1F32',
    accent: '#EAD4D5',
    text: '#FAF7F2',
  };

  const showImage = Boolean(book.cover) && !imgFailed;

  const titleSizeClass =
    size === 'lg'
      ? 'text-xl sm:text-2xl leading-snug'
      : size === 'sm'
      ? 'text-xs leading-tight'
      : 'text-sm sm:text-base leading-snug';

  return (
    <div
      className={`relative overflow-hidden rounded-lg book-spine-shadow select-none ${aspect} ${className}`}
      style={{ backgroundColor: palette.bg, color: palette.text }}
    >
      {/* Bespoke Editorial Hardcover Layer (always rendered behind or as fallback) */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
        {/* Spine crease highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent"
        />
        {/* Decorative editorial border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded border opacity-30"
          style={{ borderColor: palette.accent }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2 pl-1">
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-85 truncate"
            style={{ color: palette.accent }}
          >
            {book.genre}
          </span>
          {book.year && (
            <span className="text-[10px] tracking-widest opacity-65">
              {book.year}
            </span>
          )}
        </div>

        {/* Center geometric emblem */}
        <div className="relative z-10 my-auto flex flex-col items-center text-center px-1.5">
          <div
            className="mb-3 h-7 w-7 rounded-full border flex items-center justify-center opacity-80"
            style={{ borderColor: palette.accent }}
          >
            <div
              className="h-2.5 w-2.5 rotate-45"
              style={{ backgroundColor: palette.accent }}
            />
          </div>
          <h4
            className={`font-serif-editorial font-semibold tracking-tight line-clamp-3 ${titleSizeClass}`}
          >
            {book.title}
          </h4>
          <div
            className="mt-2.5 h-px w-10 opacity-60"
            style={{ backgroundColor: palette.accent }}
          />
          <p className="mt-2 text-[11px] font-medium tracking-wide opacity-85 line-clamp-1">
            {book.author}
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-center pl-1">
          <span
            className="text-[9px] uppercase tracking-[0.25em] opacity-70"
            style={{ color: palette.accent }}
          >
            {book.editionLabel || 'EDISI WEB NOVEL'}
          </span>
        </div>
      </div>

      {/* Real Cover Image (upgrades cleanly when loaded, swaps away on error or tiny placeholder) */}
      {showImage && (
        <img
          src={book.cover}
          alt={`Sampul novel ${book.title} karya ${book.author}`}
          loading="lazy"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth < 10) {
              setImgFailed(true);
            } else {
              setImgLoaded(true);
            }
          }}
          onError={() => setImgFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
