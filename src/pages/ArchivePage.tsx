import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_RECIPES } from '../data/recipes';
import type { CategorySlug, MealType, RecipeFilterState } from '../types/recipe';
import {
  filterRecipes,
  getPublishedRecipes,
  getUniqueDiets,
  getUniqueMainIngredients,
  parseFilterParams,
  serializeFilterParams,
} from '../utils/recipeLogic';
import { RecipeCard } from '../components/RecipeCard';
import { SeoHead } from '../components/SeoHead';

interface ArchivePageProps {
  search: string;
  onNavigate: (path: string) => void;
}

export function ArchivePage({ search, onNavigate }: ArchivePageProps) {
  const [filters, setFilters] = useState<RecipeFilterState>(() => parseFilterParams(search));

  useEffect(() => {
    setFilters(parseFilterParams(search));
  }, [search]);

  const updateFilters = (patch: Partial<RecipeFilterState>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const qs = serializeFilterParams(next);
    window.history.replaceState({}, '', `/recipes/${qs}`);
  };

  const resetFilters = () => {
    const empty: RecipeFilterState = {
      q: '',
      category: '',
      mealType: '',
      diet: '',
      maxTime: null,
      mainIngredient: '',
    };
    setFilters(empty);
    window.history.replaceState({}, '', '/recipes/');
  };

  const totalPublished = useMemo(() => getPublishedRecipes(ALL_RECIPES).length, []);
  const ingredients = useMemo(() => getUniqueMainIngredients(ALL_RECIPES), []);
  const diets = useMemo(() => getUniqueDiets(ALL_RECIPES), []);
  const results = useMemo(() => filterRecipes(ALL_RECIPES, filters), [filters]);

  const hasActiveFilters = Boolean(
    filters.q ||
      filters.category ||
      filters.mealType ||
      filters.diet ||
      filters.maxTime !== null ||
      filters.mainIngredient
  );

  return (
    <>
      <SeoHead
        title="Recipe Archive | Golden Fork Recipes"
        description="Search and filter every published dinner, slow cooker, air fryer, healthy, dessert, and baking recipe from Golden Fork Recipes."
        canonicalPath="/recipes/"
      />

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="border-b border-[#0B4F3A]/14 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
            Complete Index
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#0B4F3A]">
            All Recipes
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52524E]">
            Filter by board, meal type, total time, diet, or main ingredient. Your active filter URL
            updates automatically so you can bookmark or share any filtered view.
          </p>
        </div>

        {/* Multi-filter Toolbar */}
        <div className="mt-8 border border-[#0B4F3A]/14 bg-[#FFFCF4] p-5 sm:p-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="md:col-span-2 lg:col-span-3">
              <label htmlFor="archive-search" className="mb-1.5 block text-xs font-semibold text-[#222222]">
                Search by title, ingredient, or tag
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52524E]"
                  aria-hidden="true"
                />
                <input
                  id="archive-search"
                  type="search"
                  value={filters.q}
                  onChange={(e) => updateFilters({ q: e.target.value })}
                  placeholder="Try parmesan, butter, chocolate, crockpot…"
                  className="min-h-[42px] w-full border border-[#0B4F3A]/22 bg-[#FFF8E7] pl-10 pr-3.5 text-sm text-[#222222] placeholder:text-[#52524E]/65 focus:border-[#0B4F3A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="filter-category" className="mb-1.5 block text-xs font-semibold text-[#222222]">
                Category / Pinterest Board
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(e) => updateFilters({ category: e.target.value as CategorySlug | '' })}
                className="min-h-[42px] w-full border border-[#0B4F3A]/22 bg-[#FFF8E7] px-3 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
              >
                <option value="">All 8 boards</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-meal" className="mb-1.5 block text-xs font-semibold text-[#222222]">
                Meal Type
              </label>
              <select
                id="filter-meal"
                value={filters.mealType}
                onChange={(e) => updateFilters({ mealType: e.target.value as MealType | '' })}
                className="min-h-[42px] w-full border border-[#0B4F3A]/22 bg-[#FFF8E7] px-3 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
              >
                <option value="">Any meal type</option>
                <option value="dinner">Dinner</option>
                <option value="dessert">Dessert</option>
                <option value="baking">Baking</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-time" className="mb-1.5 block text-xs font-semibold text-[#222222]">
                Total Time
              </label>
              <select
                id="filter-time"
                value={filters.maxTime ?? ''}
                onChange={(e) =>
                  updateFilters({ maxTime: e.target.value ? Number(e.target.value) : null })
                }
                className="min-h-[42px] w-full border border-[#0B4F3A]/22 bg-[#FFF8E7] px-3 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
              >
                <option value="">Any duration</option>
                <option value="15">15 min or less</option>
                <option value="30">30 min or less</option>
                <option value="60">60 min or less</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-ingredient" className="mb-1.5 block text-xs font-semibold text-[#222222]">
                Main Ingredient
              </label>
              <select
                id="filter-ingredient"
                value={filters.mainIngredient}
                onChange={(e) => updateFilters({ mainIngredient: e.target.value })}
                className="min-h-[42px] w-full border border-[#0B4F3A]/22 bg-[#FFF8E7] px-3 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
              >
                <option value="">All ingredients</option>
                {ingredients.map((item) => (
                  <option key={item} value={item}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-diet" className="mb-1.5 block text-xs font-semibold text-[#222222]">
                Dietary Tag
              </label>
              <select
                id="filter-diet"
                value={filters.diet}
                onChange={(e) => updateFilters({ diet: e.target.value })}
                className="min-h-[42px] w-full border border-[#0B4F3A]/22 bg-[#FFF8E7] px-3 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
              >
                <option value="">All diets</option>
                {diets.map((d) => (
                  <option key={d} value={d}>
                    {d.charAt(0).toUpperCase() + d.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end justify-between gap-3 pt-1">
              <p className="text-sm font-medium text-[#222222] tabular-nums">
                {results.length} of {totalPublished} shown
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 border-b border-[#B84229] pb-0.5 text-xs font-semibold text-[#B84229] hover:text-[#222222] hover:border-[#222222] transition-colors"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="mt-10 border border-[#0B4F3A]/14 bg-[#FFFCF4] px-6 py-14 text-center">
            <h2 className="font-serif text-2xl font-bold text-[#222222]">
              No matching recipes found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#52524E]">
              Try clearing one of the filters or searching a broader ingredient like chicken, beef,
              or chocolate.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 bg-[#0B4F3A] px-5 py-2.5 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829]"
            >
              Show all {totalPublished} recipes
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
