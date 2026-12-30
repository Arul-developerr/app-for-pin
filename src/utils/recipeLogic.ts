import { BRAND_CONFIG, getCategoryName } from '../data/categories';
import type {
  CategorySlug,
  MealType,
  Recipe,
  RecipeFilterState,
  RouteMatch,
  UnitSystem,
} from '../types/recipe';

/**
 * Returns only published (non-draft) recipes sorted newest first.
 */
export function getPublishedRecipes(recipes: Recipe[]): Recipe[] {
  return recipes
    .filter((recipe) => !recipe.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getRecipeBySlug(recipes: Recipe[], slug: string): Recipe | undefined {
  return getPublishedRecipes(recipes).find((recipe) => recipe.slug === slug);
}

export function getFeaturedRecipes(recipes: Recipe[]): Recipe[] {
  return getPublishedRecipes(recipes).filter((recipe) => recipe.featured);
}

export function getRecipesByCategory(recipes: Recipe[], categorySlug: string): Recipe[] {
  return getPublishedRecipes(recipes).filter((recipe) => recipe.category === categorySlug);
}

export function filterRecipes(recipes: Recipe[], filters: RecipeFilterState): Recipe[] {
  const query = filters.q.trim().toLowerCase();

  return getPublishedRecipes(recipes).filter((recipe) => {
    if (filters.category && recipe.category !== filters.category) return false;
    if (filters.mealType && recipe.mealType !== filters.mealType) return false;
    if (filters.diet && !recipe.diet.includes(filters.diet)) return false;
    if (filters.maxTime !== null && recipe.totalTime > filters.maxTime) return false;
    if (
      filters.mainIngredient &&
      recipe.mainIngredient.toLowerCase() !== filters.mainIngredient.toLowerCase()
    ) {
      return false;
    }

    if (query) {
      const haystack = [
        recipe.title,
        recipe.description,
        recipe.mainIngredient,
        recipe.pinBoard,
        ...recipe.tags,
        ...recipe.ingredients.flatMap((g) => g.items),
        ...(recipe.roundupItems?.map((r) => r.title) ?? []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    }

    return true;
  });
}

export function getUniqueMainIngredients(recipes: Recipe[]): string[] {
  const set = new Set<string>();
  for (const recipe of getPublishedRecipes(recipes)) {
    if (recipe.mainIngredient && recipe.mainIngredient !== 'mixed') {
      set.add(recipe.mainIngredient);
    }
  }
  return Array.from(set).sort();
}

export function getUniqueDiets(recipes: Recipe[]): string[] {
  const set = new Set<string>();
  for (const recipe of getPublishedRecipes(recipes)) {
    for (const d of recipe.diet) {
      set.add(d);
    }
  }
  return Array.from(set).sort();
}

export function getRelatedRecipes(recipes: Recipe[], target: Recipe, limit = 4): Recipe[] {
  const candidates = getPublishedRecipes(recipes).filter((r) => r.slug !== target.slug);

  const scored = candidates.map((candidate) => {
    let score = 0;
    if (candidate.category === target.category) score += 5;
    if (candidate.mainIngredient === target.mainIngredient) score += 3;
    if (candidate.mealType === target.mealType) score += 2;
    const sharedTags = candidate.tags.filter((t) => target.tags.includes(t)).length;
    score += sharedTags;
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score || (a.candidate.date < b.candidate.date ? 1 : -1));
  return scored.slice(0, limit).map((entry) => entry.candidate);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs} hr` : `${hrs} hr ${mins} min`;
}

export function toIsoDuration(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  const hrs = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hrs === 0) return `PT${mins}M`;
  if (mins === 0) return `PT${hrs}H`;
  return `PT${hrs}H${mins}M`;
}

function parseMixedNumber(raw: string): number | null {
  const cleaned = raw.trim();
  const mixed = cleaned.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (mixed) {
    return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  }
  const frac = cleaned.match(/^(\d+)\/(\d+)$/);
  if (frac) {
    return Number(frac[1]) / Number(frac[2]);
  }
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function formatQuantity(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  if (Number.isInteger(rounded)) return String(rounded);
  if (Math.abs(rounded - 0.25) < 0.03) return '1/4';
  if (Math.abs(rounded - 0.33) < 0.03) return '1/3';
  if (Math.abs(rounded - 0.5) < 0.03) return '1/2';
  if (Math.abs(rounded - 0.67) < 0.03) return '2/3';
  if (Math.abs(rounded - 0.75) < 0.03) return '3/4';
  if (Math.abs(rounded - 1.5) < 0.03) return '1 1/2';
  return rounded.toFixed(1).replace(/\.0$/, '');
}

/**
 * Scales leading quantities (e.g. 1/2x, 1x, 2x) and converts common US units to Metric.
 */
export function formatIngredientLine(
  line: string,
  unitSystem: UnitSystem = 'us',
  multiplier = 1
): string {
  const leadMatch = line.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s+(lb|lbs|oz|cups?|tbsp|tsp)\b(.*)$/i);

  if (!leadMatch) {
    if (multiplier !== 1) {
      const bareMatch = line.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s+(.*)$/);
      if (bareMatch) {
        const qty = parseMixedNumber(bareMatch[1]);
        if (qty !== null) {
          return `${formatQuantity(qty * multiplier)} ${bareMatch[2]}`;
        }
      }
    }
    return line;
  }

  const baseQty = parseMixedNumber(leadMatch[1]);
  if (baseQty === null) return line;
  const scaled = baseQty * multiplier;
  const unit = leadMatch[2].toLowerCase();
  const rest = leadMatch[3];

  if (unitSystem === 'us') {
    const unitLabel = unit === 'cup' && scaled > 1 ? 'cups' : unit === 'cups' && scaled <= 1 ? 'cup' : leadMatch[2];
    return `${formatQuantity(scaled)} ${unitLabel}${rest}`;
  }

  // Metric conversions rounded cleanly for home cooking
  if (unit === 'lb' || unit === 'lbs') {
    const grams = Math.round((scaled * 453.6) / 5) * 5;
    return `${grams} g${rest}`;
  }
  if (unit === 'oz') {
    const grams = Math.round((scaled * 28.35) / 5) * 5;
    return `${grams} g${rest}`;
  }
  if (unit === 'cup' || unit === 'cups') {
    const ml = Math.round((scaled * 240) / 5) * 5;
    return `${ml} ml${rest}`;
  }
  if (unit === 'tbsp') {
    const ml = Math.round(scaled * 15);
    return `${ml} ml${rest}`;
  }
  if (unit === 'tsp') {
    const ml = Math.round(scaled * 5);
    return `${ml} ml${rest}`;
  }

  return `${formatQuantity(scaled)} ${leadMatch[2]}${rest}`;
}

export function buildRecipeJsonLd(recipe: Recipe, canonicalUrl: string): Record<string, unknown> {
  const imageList = recipe.heroImage
    ? [canonicalUrl.startsWith('http') ? new URL(recipe.heroImage, BRAND_CONFIG.siteUrl).href : recipe.heroImage]
    : [new URL(BRAND_CONFIG.heroImage, BRAND_CONFIG.siteUrl).href];

  const payload: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    image: imageList,
    author: {
      '@type': 'Organization',
      name: BRAND_CONFIG.name,
      url: BRAND_CONFIG.siteUrl,
    },
    datePublished: recipe.date,
    prepTime: toIsoDuration(recipe.prepTime),
    cookTime: toIsoDuration(recipe.cookTime),
    totalTime: toIsoDuration(recipe.totalTime),
    recipeYield: `${recipe.servings} servings`,
    recipeCategory: getCategoryName(recipe.category),
    recipeCuisine: 'American',
    keywords: recipe.tags.join(', '),
    recipeIngredient: recipe.ingredients.flatMap((g) => g.items),
    recipeInstructions: recipe.steps.map((text, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text,
    })),
    mainEntityOfPage: canonicalUrl,
  };

  if (recipe.nutrition) {
    payload.nutrition = {
      '@type': 'NutritionInformation',
      calories: recipe.nutrition.calories,
      proteinContent: recipe.nutrition.protein,
      carbohydrateContent: recipe.nutrition.carbs,
      fatContent: recipe.nutrition.fat,
    };
  }

  return payload;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function validateRecipeFrontmatter(recipe: Partial<Recipe>): string[] {
  const errors: string[] = [];
  if (!recipe.title?.trim()) errors.push('title is required');
  if (!recipe.slug?.trim() || !/^[a-z0-9-]+$/.test(recipe.slug)) {
    errors.push('slug must be lowercase alphanumeric with hyphens');
  }
  if (!recipe.description?.trim()) errors.push('description is required');
  if (!recipe.category) errors.push('category is required');
  if (!recipe.tags || recipe.tags.length === 0) errors.push('at least one tag is required');
  if (!recipe.ingredients || recipe.ingredients.length === 0) errors.push('ingredients are required');
  if (!recipe.steps || recipe.steps.length === 0) errors.push('steps are required');
  return errors;
}

export function parseRoute(pathname: string): RouteMatch {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/') return { page: 'home' };
  if (normalized === '/recipes') return { page: 'archive' };
  if (normalized === '/about') return { page: 'about' };
  if (normalized === '/privacy') return { page: 'privacy' };
  if (normalized === '/terms') return { page: 'terms' };
  if (normalized === '/disclosure') return { page: 'disclosure' };

  const recipeMatch = normalized.match(/^\/recipes\/([a-z0-9-]+)$/);
  if (recipeMatch) return { page: 'recipe', slug: recipeMatch[1] };

  const catMatch = normalized.match(/^\/categories\/([a-z0-9-]+)$/);
  if (catMatch) return { page: 'category', slug: catMatch[1] };

  return { page: 'not-found' };
}

export function parseFilterParams(search: string): RecipeFilterState {
  const params = new URLSearchParams(search);
  const maxTimeRaw = params.get('time');
  const maxTime = maxTimeRaw ? Number(maxTimeRaw) : null;

  return {
    q: params.get('q') ?? '',
    category: (params.get('category') as CategorySlug | '') ?? '',
    mealType: (params.get('meal') as MealType | '') ?? '',
    diet: params.get('diet') ?? '',
    maxTime: maxTime && Number.isFinite(maxTime) ? maxTime : null,
    mainIngredient: params.get('ingredient') ?? '',
  };
}

export function serializeFilterParams(filters: RecipeFilterState): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set('q', filters.q.trim());
  if (filters.category) params.set('category', filters.category);
  if (filters.mealType) params.set('meal', filters.mealType);
  if (filters.diet) params.set('diet', filters.diet);
  if (filters.maxTime !== null) params.set('time', String(filters.maxTime));
  if (filters.mainIngredient) params.set('ingredient', filters.mainIngredient);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function buildPinterestSaveUrl(recipe: Recipe, pageUrl: string): string {
  const media = recipe.heroImage
    ? new URL(recipe.heroImage, BRAND_CONFIG.siteUrl).href
    : new URL(BRAND_CONFIG.heroImage, BRAND_CONFIG.siteUrl).href;

  const params = new URLSearchParams({
    url: pageUrl,
    media,
    description: recipe.pinDescription || `${recipe.title} | ${BRAND_CONFIG.name}`,
  });

  return `https://www.pinterest.com/pin/create/button/?${params.toString()}`;
}
