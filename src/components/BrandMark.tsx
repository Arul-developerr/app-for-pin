interface BrandMarkProps {
  size?: number;
  className?: string;
  onDark?: boolean;
  showWordmark?: boolean;
}

const LOGO_SRC = '/assets/golden-fork-recipes-logo.webp';

/**
 * Official Golden Fork Recipes logo (updated to plural "RECIPES").
 * Renders transparently on cream/white surfaces and inside a crisp cream seal on dark backgrounds.
 */
export function BrandMark({
  size = 44,
  className = '',
  onDark = false,
  showWordmark = true,
}: BrandMarkProps) {
  // Keep aspect ratio faithful to the 481x512 trimmed logo (height drives display scale).
  const displayHeight = showWordmark ? Math.max(48, Math.round(size * 1.42)) : size;
  const displayWidth = Math.round(displayHeight * (481 / 512));

  if (onDark) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-[#FFF8E7] px-3.5 py-2.5 ring-1 ring-[#E8B85C]/50 ${className}`}
      >
        <img
          src={LOGO_SRC}
          alt="Golden Fork Recipes"
          width={Math.round(displayHeight * 1.28 * (481 / 512))}
          height={Math.round(displayHeight * 1.28)}
          style={{
            height: Math.round(displayHeight * 1.28),
            width: 'auto',
          }}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="block shrink-0 object-contain"
        />
      </span>
    );
  }

  if (!showWordmark) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#0B4F3A]/15 bg-[#FFF8E7] p-1.5 ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src={LOGO_SRC}
          alt="Golden Fork Recipes emblem"
          width={displayWidth}
          height={displayHeight}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      <img
        src={LOGO_SRC}
        alt="Golden Fork Recipes"
        width={displayWidth}
        height={displayHeight}
        style={{ height: displayHeight, width: 'auto' }}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className="block shrink-0 object-contain"
      />
    </span>
  );
}
