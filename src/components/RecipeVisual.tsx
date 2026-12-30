import { useState } from 'react';
import { getCategoryShortName } from '../data/categories';
import type { Recipe } from '../types/recipe';

interface RecipeVisualProps {
  recipe: Recipe;
  aspect?: '4/3' | '16/9';
  priority?: boolean;
  sizes?: string;
  className?: string;
}

function getThumbnailSrc(url: string): string | undefined {
  if (url.startsWith('/src/assets/images/') && url.endsWith('.webp') && !url.endsWith('-480.webp')) {
    return `${url.slice(0, -5)}-480.webp`;
  }
  return undefined;
}

const POSTER_STYLES = {
  forest: {
    bg: 'bg-[#0B4F3A]',
    text: 'text-[#FFF8E7]',
    subtext: 'text-[#FFF8E7]/80',
    rule: 'border-[#E8B85C]/55',
    kicker: 'text-[#E8B85C]',
    stat: 'text-[#E8B85C]',
  },
  cream: {
    bg: 'bg-[#F5E9CC]',
    text: 'text-[#0B4F3A]',
    subtext: 'text-[#222222]/80',
    rule: 'border-[#0B4F3A]/28',
    kicker: 'text-[#B84229]',
    stat: 'text-[#0B4F3A]',
  },
  tomato: {
    bg: 'bg-[#B84229]',
    text: 'text-[#FFF8E7]',
    subtext: 'text-[#FFF8E7]/85',
    rule: 'border-[#E8B85C]/60',
    kicker: 'text-[#FFF8E7]/90',
    stat: 'text-[#FFF8E7]',
  },
  espresso: {
    bg: 'bg-[#2C1F1A]',
    text: 'text-[#FFF8E7]',
    subtext: 'text-[#FFF8E7]/78',
    rule: 'border-[#E8B85C]/50',
    kicker: 'text-[#E8B85C]',
    stat: 'text-[#E8B85C]',
  },
} as const;

export function RecipeVisual({
  recipe,
  aspect = '4/3',
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px',
  className = '',
}: RecipeVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const aspectClass = aspect === '16/9' ? 'aspect-[16/9]' : 'aspect-[4/3]';

  if (recipe.heroImage && !imgFailed) {
    const thumbSrc = getThumbnailSrc(recipe.heroImage);
    const srcSet = thumbSrc ? `${thumbSrc} 480w, ${recipe.heroImage} 960w` : undefined;

    return (
      <div className={`relative w-full overflow-hidden bg-[#F7EED6] ${aspectClass} ${className}`}>
        <img
          src={recipe.heroImage}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={recipe.heroAlt}
          width={960}
          height={aspect === '16/9' ? 540 : 720}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Handcrafted editorial cookbook-poster plate (for roundups, secondary dishes, or image fallback)
  const theme = POSTER_STYLES[recipe.posterTheme ?? 'forest'];

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden p-3 sm:p-4 ${aspectClass} ${theme.bg} ${theme.text} ${className}`}
    >
      <div className={`flex h-full min-h-0 flex-col justify-between gap-2 overflow-hidden border ${theme.rule} p-3 sm:p-4`}>
        <div className="flex shrink-0 items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.12em]">
          <span className={`truncate ${theme.kicker}`}>{getCategoryShortName(recipe.category)}</span>
          {recipe.posterStat && (
            <span className={`shrink-0 whitespace-nowrap tabular-nums ${theme.stat}`}>
              {recipe.posterStat}
            </span>
          )}
        </div>

        <div className="flex flex-1 min-h-0 items-center overflow-hidden">
          <p className="line-clamp-3 font-serif text-[1.05rem] font-bold leading-[1.2] tracking-tight sm:text-[1.18rem]">
            {recipe.title}
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-current/15 pt-2 text-[10px] tracking-wide opacity-80">
          <span className="truncate">Golden Fork</span>
          <span className="shrink-0 whitespace-nowrap tabular-nums">
            {recipe.isRoundup ? 'Collection' : `${recipe.servings} servings`}
          </span>
        </div>
      </div>
    </div>
  );
}
