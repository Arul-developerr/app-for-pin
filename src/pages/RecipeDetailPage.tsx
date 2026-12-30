import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Printer,
} from 'lucide-react';
import { BRAND_CONFIG, getCategoryName, getCategoryShortName } from '../data/categories';
import { ALL_RECIPES } from '../data/recipes';
import type { UnitSystem } from '../types/recipe';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPinterestSaveUrl,
  buildRecipeJsonLd,
  formatDuration,
  formatIngredientLine,
  formatPublishedDate,
  getRecipeBySlug,
  getRelatedRecipes,
} from '../utils/recipeLogic';
import { AffiliateBox } from '../components/AffiliateBox';
import { BrandMark } from '../components/BrandMark';
import { NutritionScaler } from '../components/NutritionScaler';
import { RecipeCard } from '../components/RecipeCard';
import { RecipeVisual } from '../components/RecipeVisual';
import { SeoHead } from '../components/SeoHead';

interface RecipeDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function RecipeDetailPage({ slug, onNavigate }: RecipeDetailPageProps) {
  const recipe = useMemo(() => getRecipeBySlug(ALL_RECIPES, slug), [slug]);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('us');
  const [multiplier, setMultiplier] = useState<number>(1);
  const [portionCount, setPortionCount] = useState<number>(recipe?.servings ?? 4);
  const [nutritionView, setNutritionView] = useState<'serving' | 'batch'>('serving');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [doneSteps, setDoneSteps] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  const storageKey = `gf-checked-${slug}`;

  useEffect(() => {
    setMultiplier(1);
    setPortionCount(recipe?.servings ?? 4);
    setNutritionView('serving');
    setDoneSteps({});
    setCopied(false);
    try {
      const saved = localStorage.getItem(storageKey);
      setCheckedItems(saved ? (JSON.parse(saved) as Record<string, boolean>) : {});
    } catch {
      setCheckedItems({});
    }
  }, [storageKey, recipe?.servings]);

  const toggleIngredient = (key: string) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors gracefully
      }
      return next;
    });
  };

  if (!recipe) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <SeoHead
          title="Recipe Not Found | Golden Fork Recipes"
          description="Search Golden Fork Recipes or browse our eight recipe boards."
          canonicalPath="/404"
        />
        <h1 className="font-serif text-3xl font-bold text-[#0B4F3A]">Recipe not found</h1>
        <p className="mt-3 text-sm text-[#52524E]">
          This recipe may have moved or is no longer available.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/recipes/')}
          className="mt-6 bg-[#0B4F3A] px-5 py-2.5 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829]"
        >
          Browse published recipes
        </button>
      </div>
    );
  }

  const canonicalPath = `/recipes/${recipe.slug}/`;
  const canonicalUrl = `${BRAND_CONFIG.siteUrl}${canonicalPath}`;

  const related = getRelatedRecipes(ALL_RECIPES, recipe, 4);
  const categoryHref = `/categories/${recipe.category}/`;
  const pinSaveHref = buildPinterestSaveUrl(recipe, canonicalUrl);

  const jsonLd: Array<Record<string, unknown>> = [
    ...(!recipe.isRoundup ? [buildRecipeJsonLd(recipe, canonicalUrl)] : []),
    buildBreadcrumbJsonLd([
      { name: 'Home', url: `${BRAND_CONFIG.siteUrl}/` },
      { name: getCategoryName(recipe.category), url: `${BRAND_CONFIG.siteUrl}${categoryHref}` },
      { name: recipe.title, url: canonicalUrl },
    ]),
    ...(recipe.faqs && recipe.faqs.length > 0 ? [buildFaqJsonLd(recipe.faqs)] : []),
  ];

  const handleCopyIngredients = async () => {
    const text = recipe.ingredients
      .map(
        (g) =>
          `${g.group}\n${g.items
            .map((item) => `- ${formatIngredientLine(item, unitSystem, multiplier)}`)
            .join('\n')}`
      )
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SeoHead
        title={`${recipe.title} | Golden Fork Recipes`}
        description={recipe.description}
        canonicalPath={canonicalPath}
        ogType="article"
        ogImage={recipe.heroImage ?? BRAND_CONFIG.heroOgImage}
        jsonLd={jsonLd}
      />

      <article className="mx-auto max-w-4xl px-5 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#52524E] no-print">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#0B4F3A]"
          >
            Home
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <a
            href={categoryHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(categoryHref);
            }}
            className="hover:text-[#0B4F3A]"
          >
            {getCategoryShortName(recipe.category)}
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#0B4F3A] font-medium">{recipe.title}</span>
        </nav>

        {/* Title & Quiet Editorial Meta */}
        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52524E]">
            <a
              href={categoryHref}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(categoryHref);
              }}
              className="uppercase tracking-[0.12em] text-[#B84229] hover:underline"
            >
              {getCategoryShortName(recipe.category)}
            </a>
            <span aria-hidden="true">·</span>
            <span>By {BRAND_CONFIG.authorName}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={recipe.date}>{formatPublishedDate(recipe.date)}</time>
          </div>

          <h1 className="mt-3 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-[#0B4F3A] sm:text-5xl">
            {recipe.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#52524E] sm:text-lg">
            {recipe.description}
          </p>

          {/* Action Row: Jump to Recipe/Collection + Save to Pinterest */}
          <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
            <a
              href={recipe.isRoundup ? '#roundup-collection' : '#recipe-card'}
              onClick={(e) => {
                e.preventDefault();
                const targetId = recipe.isRoundup ? 'roundup-collection' : 'recipe-card';
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#0B4F3A] px-5 py-2.5 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829] transition-colors"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              {recipe.isRoundup ? 'Jump to Collection' : 'Jump to Recipe'}
            </a>
            <a
              href={pinSaveHref}
              target="_blank"
              rel="noopener noreferrer"
              data-pin-description={recipe.pinDescription}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#D95336] px-5 py-2.5 text-sm font-medium text-[#FFF8E7] hover:bg-[#B84229] transition-colors"
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              Save to Pinterest
            </a>
            {recipe.pinUrl && (
              <a
                href={recipe.pinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 px-2 text-xs font-medium text-[#52524E] hover:text-[#0B4F3A] underline underline-offset-4 decoration-[#0B4F3A]/25"
              >
                View paired Pin
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Meta Strip (distinct for collection roundups vs single recipes) */}
        {recipe.isRoundup ? (
          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[#0B4F3A]/16 py-5 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Collection Size
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#0B4F3A] tabular-nums">
                {recipe.roundupItems?.length ?? 0} Recipes
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Board
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#222222]">
                {getCategoryShortName(recipe.category)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Updated
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#222222]">
                {formatPublishedDate(recipe.date)}
              </dd>
            </div>
          </dl>
        ) : (
          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[#0B4F3A]/16 py-5 sm:grid-cols-5">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Prep Time
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#222222] tabular-nums">
                {formatDuration(recipe.prepTime)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Cook Time
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#222222] tabular-nums">
                {formatDuration(recipe.cookTime)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Total Time
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#0B4F3A] tabular-nums">
                {formatDuration(recipe.totalTime)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Servings
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#222222] tabular-nums">
                {Math.round(recipe.servings * multiplier * 10) / 10}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52524E]">
                Difficulty
              </dt>
              <dd className="mt-1 font-serif text-lg font-bold text-[#222222]">
                {recipe.difficulty}
              </dd>
            </div>
          </dl>
        )}

        {/* Hero Photograph / Cookbook Poster */}
        <figure className="mt-8">
          <div className="overflow-hidden border border-[#0B4F3A]/12 bg-[#FFFCF4]">
            <RecipeVisual
              recipe={recipe}
              aspect="4/3"
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          </div>
          <figcaption className="mt-2.5 text-xs italic text-[#52524E]">{recipe.heroAlt}</figcaption>
        </figure>

        {/* Reserved Monetisation Slot (zero layout shift when inactive) */}
        <div className="ad-slot-reserved" data-ad-slot="below-hero" aria-hidden="true" />

        {/* Editorial Intro Prose */}
        <section className="mx-auto mt-10 max-w-2xl space-y-5 text-base leading-[1.75] text-[#222222]">
          {recipe.intro.map((para, idx) => (
            <p key={idx} className={idx === 0 ? 'cookbook-dropcap' : ''}>
              {para}
            </p>
          ))}
        </section>

        {/* Why You'll Love It */}
        <section className="mx-auto mt-10 max-w-2xl border-y border-[#0B4F3A]/14 py-7">
          <h2 className="font-serif text-2xl font-bold text-[#0B4F3A]">Why you’ll love it</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222222]">
            {recipe.whyYoullLoveIt.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8B85C]" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Roundup Directory (for collection Pins #2, #3, #4, #8) */}
        {recipe.isRoundup && recipe.roundupItems && recipe.roundupItems.length > 0 && (
          <section
            id="roundup-collection"
            className="scroll-mt-24 mt-12"
            aria-labelledby="roundup-list-heading"
          >
            <div className="border-b border-[#0B4F3A]/14 pb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
                Featured Collection
              </p>
              <h2
                id="roundup-list-heading"
                className="mt-1 font-serif text-3xl font-bold text-[#0B4F3A]"
              >
                All {recipe.roundupItems.length} recipes in this guide
              </h2>
            </div>

            <ol className="mt-6 divide-y divide-[#0B4F3A]/12 border-b border-[#0B4F3A]/12">
              {recipe.roundupItems.map((item) => (
                <li
                  key={item.number}
                  className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-xl font-bold text-[#E8B85C] tabular-nums">
                      {String(item.number).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#222222]">
                        {item.linkedSlug ? (
                          <a
                            href={`/recipes/${item.linkedSlug}/`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/recipes/${item.linkedSlug}/`);
                            }}
                            className="text-[#0B4F3A] underline decoration-[#E8B85C] underline-offset-4 hover:text-[#D95336]"
                          >
                            {item.title}
                          </a>
                        ) : (
                          item.title
                        )}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#52524E]">{item.summary}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 pl-9 text-xs text-[#52524E] sm:pl-0">
                    <span>{item.keyIngredient}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatDuration(item.totalTimeMinutes)}</span>
                    {item.linkedSlug && (
                      <a
                        href={`/recipes/${item.linkedSlug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/recipes/${item.linkedSlug}/`);
                        }}
                        className="ml-1 inline-flex items-center gap-1 font-semibold text-[#0B4F3A] hover:text-[#D95336]"
                      >
                        Full Recipe
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Print-Friendly Interactive Recipe Card (single recipes only — roundups show collection guide above) */}
        {recipe.isRoundup ? (
          <section className="mt-10 border border-[#0B4F3A]/16 bg-[#FFFCF4] p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-[#0B4F3A]">
              Planning notes &amp; tips
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222222]">
              {recipe.notes.map((note) => (
                <li key={note} className="flex items-start gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B4F3A]"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-[#0B4F3A]/12 pt-4 text-xs text-[#52524E]">
              Board: <strong className="font-medium text-[#222222]">{recipe.pinBoard}</strong>
              <span className="mx-2">·</span>
              Tags: {recipe.tags.join(', ')}
            </p>
          </section>
        ) : (
        <section
          id="recipe-card"
          aria-labelledby="recipe-card-title"
          className="print-recipe-card scroll-mt-24 mt-14 border border-[#0B4F3A]/22 bg-[#FFFCF4] p-6 sm:p-9"
        >
          <div className="flex flex-col gap-5 border-b border-[#0B4F3A]/16 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <BrandMark size={36} />
              </div>
              <h2
                id="recipe-card-title"
                className="mt-3 font-serif text-3xl font-bold text-[#222222]"
              >
                {recipe.title}
              </h2>
              <p className="mt-2 text-xs text-[#52524E] tabular-nums">
                Prep {formatDuration(recipe.prepTime)} · Cook {formatDuration(recipe.cookTime)} ·
                Total {formatDuration(recipe.totalTime)} · Serves{' '}
                {Math.round(recipe.servings * multiplier * 10) / 10}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 no-print">
              <button
                type="button"
                onClick={handleCopyIngredients}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#0B4F3A]/25 bg-[#FFF8E7] px-3 py-1.5 text-xs font-medium text-[#0B4F3A] hover:border-[#0B4F3A]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Ingredients'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#0B4F3A] px-3.5 py-1.5 text-xs font-medium text-[#FFF8E7] hover:bg-[#073829]"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Recipe
              </button>
            </div>
          </div>

          {/* Unit & Scale Toolbar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#0B4F3A]/12 pb-5 no-print">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#52524E]">Units:</span>
              <div className="inline-flex border border-[#0B4F3A]/22 bg-[#FFF8E7] p-0.5">
                <button
                  type="button"
                  onClick={() => setUnitSystem('us')}
                  aria-pressed={unitSystem === 'us'}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${
                    unitSystem === 'us'
                      ? 'bg-[#0B4F3A] text-[#FFF8E7]'
                      : 'text-[#222222] hover:text-[#0B4F3A]'
                  }`}
                >
                  US
                </button>
                <button
                  type="button"
                  onClick={() => setUnitSystem('metric')}
                  aria-pressed={unitSystem === 'metric'}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${
                    unitSystem === 'metric'
                      ? 'bg-[#0B4F3A] text-[#FFF8E7]'
                      : 'text-[#222222] hover:text-[#0B4F3A]'
                  }`}
                >
                  Metric
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#52524E]">Batch:</span>
              <div className="inline-flex border border-[#0B4F3A]/22 bg-[#FFF8E7] p-0.5">
                {([0.5, 1, 2, 3] as const).map((factor) => (
                  <button
                    key={factor}
                    type="button"
                    onClick={() => {
                      setMultiplier(factor);
                      setPortionCount(Math.max(1, Math.round(recipe.servings * factor)));
                    }}
                    aria-pressed={Math.abs(multiplier - factor) < 0.01}
                    className={`px-3 py-1 text-xs font-medium tabular-nums transition-colors ${
                      Math.abs(multiplier - factor) < 0.01
                        ? 'bg-[#0B4F3A] text-[#FFF8E7]'
                        : 'text-[#222222] hover:text-[#0B4F3A]'
                    }`}
                  >
                    {factor === 0.5 ? '½×' : `${factor}×`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mt-7">
            <h3 className="font-serif text-xl font-bold text-[#0B4F3A]">Ingredients</h3>
            <div className="mt-4 space-y-6">
              {recipe.ingredients.map((group) => (
                <div key={group.group}>
                  <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#52524E]">
                    {group.group}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {group.items.map((item, idx) => {
                      const key = `${group.group}-${idx}`;
                      const checked = Boolean(checkedItems[key]);
                      const displayLine = formatIngredientLine(item, unitSystem, multiplier);
                      return (
                        <li key={key}>
                          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleIngredient(key)}
                              className="mt-1 h-4 w-4 shrink-0 accent-[#0B4F3A]"
                            />
                            <span
                              className={`tabular-nums ${
                                checked ? 'line-through text-[#52524E]/60' : 'text-[#222222]'
                              }`}
                            >
                              {displayLine}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-10 border-t border-[#0B4F3A]/14 pt-8">
            <h3 className="font-serif text-xl font-bold text-[#0B4F3A]">Instructions</h3>
            <ol className="mt-5 space-y-5">
              {recipe.steps.map((step, idx) => {
                const isDone = Boolean(doneSteps[idx]);
                return (
                  <li key={idx} className="flex items-start gap-4">
                    <button
                      type="button"
                      onClick={() => setDoneSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      aria-label={`Mark step ${idx + 1} ${isDone ? 'incomplete' : 'complete'}`}
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-colors ${
                        isDone
                          ? 'border-[#0B4F3A] bg-[#0B4F3A] text-[#FFF8E7]'
                          : 'border-[#0B4F3A]/35 text-[#0B4F3A] hover:border-[#0B4F3A]'
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                    </button>
                    <p
                      className={`pt-0.5 text-sm leading-[1.7] sm:text-base ${
                        isDone ? 'text-[#52524E]/65 line-through' : 'text-[#222222]'
                      }`}
                    >
                      {step}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Notes, Swaps & Storage */}
          <div className="mt-10 border-t border-[#0B4F3A]/14 pt-8">
            <h3 className="font-serif text-xl font-bold text-[#0B4F3A]">
              Tips, swaps &amp; storage
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#222222]">
              {recipe.notes.map((note) => (
                <li key={note} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B4F3A]" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Nutrition Scaling Tool */}
          {recipe.nutrition && (
            <NutritionScaler
              nutrition={recipe.nutrition}
              baseServings={recipe.servings}
              batchMultiplier={multiplier}
              targetServings={Math.max(1, Math.round(recipe.servings * multiplier))}
              portionCount={portionCount}
              view={nutritionView}
              onChangeTargetServings={(nextServings) => {
                setMultiplier(nextServings / Math.max(1, recipe.servings));
                setPortionCount(nextServings);
              }}
              onChangePortionCount={(nextPortions) => {
                setPortionCount(nextPortions);
                if (nutritionView === 'batch') {
                  setNutritionView('serving');
                }
              }}
              onChangeView={setNutritionView}
              onReset={() => {
                setMultiplier(1);
                setPortionCount(recipe.servings);
                setNutritionView('serving');
              }}
            />
          )}

          {/* Pin Metadata Reference */}
          <div className="mt-10 border-t border-[#0B4F3A]/12 pt-5 text-xs text-[#52524E]">
            <p>
              Board: <strong className="font-medium text-[#222222]">{recipe.pinBoard}</strong>
              <span className="mx-2">·</span>
              Tags: {recipe.tags.join(', ')}
            </p>
          </div>
        </section>
        )}

        {/* Shop this recipe (Amazon Associates) */}
        <AffiliateBox recipe={recipe} />

        {/* Author / E-E-A-T Kitchen Box */}
        <aside className="mt-10 flex flex-col gap-4 border border-[#0B4F3A]/14 bg-[#F7EED6]/60 p-5 sm:flex-row sm:items-center sm:p-6 no-print">
          <BrandMark size={48} showWordmark={false} />
          <div className="text-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B84229]">
              Tested &amp; Written By
            </p>
            <p className="mt-0.5 font-serif text-lg font-bold text-[#0B4F3A]">
              {BRAND_CONFIG.authorName}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#52524E]">
              {BRAND_CONFIG.authorBio}{' '}
              <a
                href="/about/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about/');
                }}
                className="font-medium text-[#0B4F3A] underline underline-offset-2 hover:text-[#D95336]"
              >
                About our kitchen
              </a>
            </p>
          </div>
        </aside>

        {/* FAQs */}
        {recipe.faqs && recipe.faqs.length > 0 && (
          <section className="mt-12" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-serif text-2xl font-bold text-[#0B4F3A]">
              Frequently asked questions
            </h2>
            <dl className="mt-5 divide-y divide-[#0B4F3A]/12 border-y border-[#0B4F3A]/12">
              {recipe.faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <dt className="font-serif text-lg font-semibold text-[#222222]">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#52524E]">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Related Recipes */}
        <section className="mt-16 border-t border-[#0B4F3A]/14 pt-12 no-print">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-2xl font-bold text-[#222222]">More recipes to try</h2>
            <a
              href={categoryHref}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(categoryHref);
              }}
              className="text-sm font-medium text-[#0B4F3A] underline underline-offset-4 decoration-[#E8B85C] hover:text-[#D95336]"
            >
              More in {getCategoryShortName(recipe.category)}
            </a>
          </div>
          <div className="mt-7 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => (
              <RecipeCard key={rel.slug} recipe={rel} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
