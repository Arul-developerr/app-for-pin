import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BRAND_CONFIG, CATEGORIES } from '../data/categories';
import { ALL_RECIPES } from '../data/recipes';
import type { CategorySlug } from '../types/recipe';
import {
  filterRecipes,
  getFeaturedRecipes,
  getPublishedRecipes,
  getRecipesByCategory,
} from '../utils/recipeLogic';
import { NewsletterBox } from '../components/NewsletterBox';
import { RecipeCard } from '../components/RecipeCard';
import { SeoHead } from '../components/SeoHead';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategorySlug | ''>('');

  const published = useMemo(() => getPublishedRecipes(ALL_RECIPES), []);
  const featured = useMemo(() => getFeaturedRecipes(ALL_RECIPES), []);

  const featuredTop = useMemo(() => featured.slice(0, 3), [featured]);
  const featuredSlugs = useMemo(() => new Set(featuredTop.map((r) => r.slug)), [featuredTop]);

  const isFiltering = Boolean(searchTerm.trim() || activeCategory);
  const displayedLatest = useMemo(() => {
    const matched = filterRecipes(ALL_RECIPES, {
      q: searchTerm,
      category: activeCategory,
      mealType: '',
      diet: '',
      maxTime: null,
      mainIngredient: '',
    });
    return isFiltering ? matched : matched.filter((r) => !featuredSlugs.has(r.slug));
  }, [searchTerm, activeCategory, isFiltering, featuredSlugs]);

  const handleHeroSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    const path = trimmed ? `/recipes/?q=${encodeURIComponent(trimmed)}` : '/recipes/';
    onNavigate(path);
  };

  return (
    <>
      <SeoHead
        title="Golden Fork Recipes | Easy Dinner & Dessert Recipes"
        description="Easy family dinners, slow cooker meals, air fryer favorites, and simple desserts for busy home cooks. Every Pinterest Pin paired with its own recipe page."
        canonicalPath="/"
        ogType="website"
      />

      {/* Editorial Hero */}
      <section className="border-b border-[#0B4F3A]/12 bg-[#FFF8E7]">
        <div className="mx-auto grid max-w-6xl items-stretch gap-7 px-5 py-8 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
              Family Kitchen &amp; Baking Archive
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#0B4F3A] sm:text-5xl">
              Easy dinners, desserts &amp; baking for busy home cooks
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52524E]">
              Practical US-measured recipes built for real weeknights—from slow cooker butter
              chicken and crisp air fryer mains to thick bakery-style brookies.
            </p>

            {/* Instant Search Form */}
            <form onSubmit={handleHeroSearchSubmit} role="search" className="mt-7 max-w-lg">
              <label htmlFor="hero-recipe-search" className="sr-only">
                Search recipes by dish or ingredient
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52524E]"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-recipe-search"
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search chicken, crockpot, brookies…"
                    className="min-h-[46px] w-full border border-[#0B4F3A]/25 bg-[#FFFCF4] pl-10 pr-3.5 text-sm text-[#222222] placeholder:text-[#52524E]/65 focus:border-[#0B4F3A] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[46px] bg-[#0B4F3A] px-5 text-sm font-medium text-[#FFF8E7] whitespace-nowrap hover:bg-[#073829] transition-colors"
                >
                  Search Recipes
                </button>
              </div>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href="/recipes/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/recipes/');
                }}
                className="inline-flex items-center gap-1.5 border-b border-[#0B4F3A] pb-0.5 text-[#0B4F3A] hover:border-[#D95336] hover:text-[#D95336] transition-colors"
              >
                Browse all {published.length} recipes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_CONFIG.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-transparent pb-0.5 text-[#52524E] hover:border-[#E8B85C] hover:text-[#0B4F3A] transition-colors"
              >
                Follow {BRAND_CONFIG.pinterestHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden border border-[#0B4F3A]/12 bg-[#F7EED6]">
              <img
                src={BRAND_CONFIG.heroImage}
                srcSet="/src/assets/images/hero_editorial_spread_1798600654091-640.webp 640w, /src/assets/images/hero_editorial_spread_1798600654091.webp 1200w"
                sizes="(max-width: 1024px) 100vw, 560px"
                alt="Editorial overhead table spread with creamy butter chicken, crispy chicken parmesan, and fudgy chocolate chip brookies on warm cream linen"
                width={1200}
                height={670}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pinterest Picks (3-tier salience spotlight) */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-2 border-b border-[#0B4F3A]/14 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
              Pinned Favorites
            </p>
            <h2
              id="featured-heading"
              className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#222222]"
            >
              Featured from Pinterest
            </h2>
          </div>
          <a
            href="/recipes/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/recipes/');
            }}
            className="text-sm font-medium text-[#0B4F3A] underline underline-offset-4 decoration-[#E8B85C] hover:text-[#D95336]"
          >
            View full archive
          </a>
        </div>

        <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTop.map((recipe, idx) => (
            <RecipeCard key={recipe.slug} recipe={recipe} onNavigate={onNavigate} priority={idx === 0} />
          ))}
        </div>
      </section>

      {/* Latest Recipes with Instant Filter Chips */}
      <section
        aria-labelledby="latest-heading"
        className="border-t border-[#0B4F3A]/12 bg-[#FFFCF4] py-14 lg:py-16"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B4F3A]">
                Fresh from the Kitchen
              </p>
              <h2
                id="latest-heading"
                className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#222222]"
              >
                Latest recipes &amp; dinner guides
              </h2>
            </div>
            <p className="text-sm text-[#52524E] tabular-nums">
              {isFiltering
                ? `Showing ${displayedLatest.length} of ${published.length}`
                : `${displayedLatest.length} more published recipes`}
            </p>
          </div>

          {/* Interactive Filter Chips */}
          <div
            role="group"
            aria-label="Filter recipes by category"
            className="mt-6 flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setActiveCategory('')}
              aria-pressed={activeCategory === ''}
              className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === ''
                  ? 'border-[#0B4F3A] bg-[#0B4F3A] text-[#FFF8E7]'
                  : 'border-[#0B4F3A]/20 bg-[#FFF8E7] text-[#222222] hover:border-[#0B4F3A]'
              }`}
            >
              All Recipes
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() =>
                  setActiveCategory((prev) => (prev === category.slug ? '' : category.slug))
                }
                aria-pressed={activeCategory === category.slug}
                className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  activeCategory === category.slug
                    ? 'border-[#0B4F3A] bg-[#0B4F3A] text-[#FFF8E7]'
                    : 'border-[#0B4F3A]/20 bg-[#FFF8E7] text-[#222222] hover:border-[#0B4F3A]'
                }`}
              >
                {category.shortName}
              </button>
            ))}
          </div>

          {displayedLatest.length === 0 ? (
            <div className="mt-10 border border-[#0B4F3A]/14 bg-[#FFF8E7] px-6 py-12 text-center">
              <p className="font-serif text-xl font-semibold text-[#222222]">
                No recipes matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('');
                }}
                className="mt-4 bg-[#0B4F3A] px-4 py-2 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {displayedLatest.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} onNavigate={onNavigate} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8 Pinterest Boards / Category Tiles */}
      <section aria-labelledby="boards-heading" className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B4F3A]">
            Organized by Board
          </p>
          <h2
            id="boards-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#222222]"
          >
            Explore all 8 recipe boards
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#52524E]">
            Every category on Golden Fork Recipes matches a dedicated Pinterest board—making it easy
            to save ideas and cook from one organized index.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = getRecipesByCategory(ALL_RECIPES, category.slug).length;
            const href = `/categories/${category.slug}/`;
            return (
              <a
                key={category.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className="group flex h-full flex-col justify-between border border-[#0B4F3A]/15 bg-[#FFFCF4] p-5 hover:border-[#0B4F3A] hover:-translate-y-0.5 transition-all"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B84229]">
                    Board 0{category.boardOrder}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#222222] group-hover:text-[#0B4F3A]">
                    {category.shortName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52524E]">
                    {category.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#0B4F3A]/10 pt-3 text-xs font-medium text-[#0B4F3A]">
                  <span className="tabular-nums">
                    {count} {count === 1 ? 'recipe' : 'recipes'}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <NewsletterBox />
    </>
  );
}
