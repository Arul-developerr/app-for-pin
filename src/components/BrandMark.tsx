interface BrandMarkProps {
  size?: number;
  className?: string;
  onDark?: boolean;
}

export const BRAND_LOGO_SRC = '/assets/golden-fork-logo.webp';

export function BrandMark({ size = 48, className = '', onDark = false }: BrandMarkProps) {
  const width = Math.round(size * 1.5);

  if (onDark) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-[#FFFDF9] px-4 py-2 shadow-sm ${className}`}
      >
        <img
          src={BRAND_LOGO_SRC}
          alt="Golden Fork Recipes logo"
          width={width}
          height={size}
          style={{ height: size, width: 'auto' }}
          className="block object-contain brightness-[1.03] contrast-[1.04]"
          loading="lazy"
          decoding="async"
        />
      </span>
    );
  }

  return (
    <img
      src={BRAND_LOGO_SRC}
      alt="Golden Fork Recipes logo"
      width={width}
      height={size}
      style={{ height: size, width: 'auto' }}
      className={`block shrink-0 object-contain mix-blend-multiply brightness-[1.03] contrast-[1.05] ${className}`}
      loading="eager"
      fetchPriority="high"
      decoding="async"
    />
  );
}
