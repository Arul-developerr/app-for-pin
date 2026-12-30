import { getCategoryShortName } from '../data/categories';
import type { Recipe } from '../types/recipe';
import { formatDuration } from '../utils/recipeLogic';
import { RecipeVisual } from './RecipeVisual';

interface RecipeCardProps {
  recipe: Recipe;
  onNavigate: (path: string) => void;
  priority?: boolean;
}

export function RecipeCard({ recipe, onNavigate, priority = false }: RecipeCardProps) {
  const href = `/recipes/${recipe.slug}/`;

  return (
    <article className="group flex flex-col">
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(href);
        }}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-[#0B4F3A] focus-visible:outline-offset-4"
      >
        <div className="overflow-hidden border border-[#0B4F3A]/10 bg-[#FFFCF4]">
          <RecipeVisual recipe={recipe} aspect="4/3" priority={priority} />
        </div>

        <div className="mt-3.5 flex items-center gap-2 text-xs font-medium text-[#52524E]">
          <span className="text-[#0B4F3A]">{getCategoryShortName(recipe.category)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{formatDuration(recipe.totalTime)}</span>
          {!recipe.isRoundup && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Serves {recipe.servings}</span>
            </>
          )}
        </div>

        <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#222222] group-hover:text-[#0B4F3A] transition-colors">
          {recipe.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#52524E]">
          {recipe.description}
        </p>
      </a>
    </article>
  );
}
