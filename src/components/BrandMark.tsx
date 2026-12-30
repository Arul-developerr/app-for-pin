interface BrandMarkProps {
  size?: number;
  className?: string;
  onDark?: boolean;
  showWordmark?: boolean;
}

/**
 * Editorial SVG emblem + plural "Golden Fork Recipes" wordmark.
 * Crisp at any size (<1 KB), zero raster blur, and spells "RECIPES" (plural).
 */
export function BrandMark({
  size = 44,
  className = '',
  onDark = false,
  showWordmark = true,
}: BrandMarkProps) {
  const iconSize = showWordmark ? Math.max(32, Math.round(size * 0.86)) : size;
  const ringBg = onDark ? '#0B4F3A' : '#0B4F3A';
  const strokeGold = '#E8B85C';
  const leafColor = '#FFF8E7';
  const titleColor = onDark ? 'text-[#FFF8E7]' : 'text-[#0B4F3A]';
  const subColor = onDark ? 'text-[#E8B85C]' : 'text-[#B84229]';

  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Golden Fork Recipes emblem"
        className={`block shrink-0 ${onDark ? 'ring-1 ring-[#E8B85C]/50 rounded-full' : ''}`}
      >
        <circle cx="32" cy="32" r="31" fill={ringBg} />
        <circle cx="32" cy="32" r="27" stroke={strokeGold} strokeWidth="2.1" />
        <g fill={strokeGold}>
          <rect x="23" y="15.5" width="2.4" height="12.5" rx="1.2" />
          <rect x="27.8" y="15.5" width="2.4" height="12.5" rx="1.2" />
          <rect x="32.6" y="15.5" width="2.4" height="12.5" rx="1.2" />
          <path d="M23 24.5h12v3.4c0 3.2-2.1 5.4-4.6 5.9v14.8a1.4 1.4 0 1 1-2.8 0V33.8c-2.5-.5-4.6-2.7-4.6-5.9v-3.4z" />
        </g>
        <path
          d="M35.5 34.5c5.8-2.4 9.5-7.4 9.5-13.2-5.4.8-9.8 4.4-10.7 10.6 1.5-.8 3.2-1.8 5.2-3.4-1.4 2.3-2.6 4.1-4 6z"
          fill={leafColor}
          opacity="0.95"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif font-bold tracking-tight whitespace-nowrap ${titleColor}`}
            style={{ fontSize: Math.max(15, Math.round(size * 0.42)) }}
          >
            Golden Fork
          </span>
          <span
            className={`mt-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap ${subColor}`}
          >
            Recipes
          </span>
        </span>
      )}
    </span>
  );
}
