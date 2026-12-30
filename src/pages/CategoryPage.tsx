import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG, CATEGORIES, getCategoryBySlug } from '../data/categories';
import { ALL_RECIPES } from '../data/recipes';
import { getRecipesByCategory } from '../utils/recipeLogic';
import { RecipeCard } from '../components/RecipeCard';
import { SeoHead } from '../components/SeoHead';

interface CategoryPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function CategoryPage({ slug, onNavigate }: CategoryPageProps) {
  const category = getCategoryBySlug(slug);
  const recipes = useMemo(() => getRecipesByCategory(ALL_RECIPES, slug), [slug]);
  const siblings = CATEGORIES.filter((c) => c.slug !== slug);

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#0B4F3A]">Category not found</h1>
        <p className="mt-3 text-sm text-[#52524E]">
          We couldn’t find that Pinterest recipe board. Browse all categories below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => onNavigate(`/categories/${c.slug}/`)}
              className="border border-[#0B4F3A]/20 bg-[#FFFCF4] px-4 py-2 text-sm text-[#0B4F3A] hover:border-[#0B4F3A]"
            >
              {c.shortName}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${category.name} | Golden Fork Recipes`}
        description={category.description}
        canonicalPath={`/categories/${category.slug}/`}
      />

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-14">
        <nav aria-label="Breadcrumb" className="text-xs text-[#52524E]">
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
            href="/recipes/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/recipes/');
            }}
            className="hover:text-[#0B4F3A]"
          >
            Recipes
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-[#0B4F3A] font-medium">{category.shortName}</span>
        </nav>

        <div className="mt-5 border-b border-[#0B4F3A]/14 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
            Pinterest Board · {category.accentLine}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#0B4F3A]">
            {category.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#52524E]">
            {category.intro}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-6 text-xs font-medium text-[#52524E]">
            <span className="tabular-nums">
              {recipes.length} published {recipes.length === 1 ? 'page' : 'pages'}
            </span>
            <a
              href={BRAND_CONFIG.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0B4F3A] underline underline-offset-4 decoration-[#E8B85C] hover:text-[#D95336]"
            >
              View on Pinterest {BRAND_CONFIG.pinterestHandle}
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} onNavigate={onNavigate} />
          ))}
        </div>

        {/* Sibling Boards */}
        <section className="mt-16 border-t border-[#0B4F3A]/14 pt-10">
          <h2 className="font-serif text-2xl font-bold text-[#222222]">
            Explore other recipe boards
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((sib) => (
              <a
                key={sib.slug}
                href={`/categories/${sib.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/categories/${sib.slug}/`);
                }}
                className="flex items-center justify-between border border-[#0B4F3A]/14 bg-[#FFFCF4] px-4 py-3 text-sm font-medium text-[#222222] hover:border-[#0B4F3A] hover:text-[#0B4F3A] transition-colors"
              >
                <span>{sib.shortName}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
