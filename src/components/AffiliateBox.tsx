import { ArrowUpRight } from 'lucide-react';
import {
  AFFILIATE_DISCLOSURE,
  amazonSearchUrl,
  getAffiliatePicks,
} from '../data/affiliate';
import type { Recipe } from '../types/recipe';

interface AffiliateBoxProps {
  recipe: Recipe;
}

/**
 * "Shop this recipe" affiliate section.
 * Search links only — no prices, ASINs, or Amazon branding.
 */
export function AffiliateBox({ recipe }: AffiliateBoxProps) {
  const picks = getAffiliatePicks(recipe);
  if (picks.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="shop-this-recipe-heading"
      className="mt-12 border border-[#0B4F3A]/16 bg-[#FFFCF4] p-6 sm:p-8 no-print"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B84229]">
        Tools &amp; Ingredients
      </p>
      <h2
        id="shop-this-recipe-heading"
        className="mt-1 font-serif text-2xl font-bold text-[#0B4F3A]"
      >
        Shop this recipe
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-[#52524E]">
        {AFFILIATE_DISCLOSURE}
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {picks.map((item) => (
          <li key={item.query}>
            <a
              href={amazonSearchUrl(item.query)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex h-full items-start justify-between gap-3 border border-[#0B4F3A]/12 bg-white/70 px-4 py-3.5 transition-colors hover:border-[#E8B85C] hover:bg-[#FFF8E7]"
            >
              <span>
                <span className="block text-sm font-semibold text-[#222222] group-hover:text-[#0B4F3A]">
                  {item.label}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[#52524E]">
                  {item.note}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B84229]"
              />
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-[11px] leading-relaxed text-[#52524E]">
        Links open Amazon search results so you can choose the size and brand
        that fit your kitchen.
      </p>
    </section>
  );
}
