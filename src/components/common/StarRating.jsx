import { Star } from 'lucide-react';

export default function StarRating({
  rating = 0,
  max = 5,
  size = 15,
  showValue = true,
  interactive = false,
  onChange,
}) {
  const numericRating = Number(rating) || 0;

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="inline-flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, idx) => {
          const starValue = idx + 1;
          const filled = starValue <= Math.round(numericRating);
          if (interactive) {
            return (
              <button
                key={starValue}
                type="button"
                onClick={() => onChange?.(starValue)}
                aria-label={`Beri ${starValue} bintang`}
                className="p-0.5 transition-transform hover:scale-110 focus:outline-none"
              >
                <Star
                  size={size}
                  className={
                    starValue <= numericRating
                      ? 'fill-[#C88A2E] text-[#C88A2E]'
                      : 'text-[#D6C7C7] hover:text-[#C88A2E]'
                  }
                />
              </button>
            );
          }

          return (
            <Star
              key={starValue}
              size={size}
              className={
                filled
                  ? 'fill-[#C88A2E] text-[#C88A2E]'
                  : 'text-[#DFD5D5]'
              }
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-[#292323]/80 tabular-nums">
          {numericRating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
