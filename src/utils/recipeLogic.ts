import { BRAND_CONFIG, getCategoryName } from '../data/categories';
import type {
  CategorySlug,
  MealType,
  NutritionEstimate,
  Recipe,
  RecipeFilterState,
  RouteMatch,
  UnitSystem,
} from '../types/recipe';

export interface MacroMetric {
  raw: string;
  value: number;
  unit: string;
}

export interface MacroSplit {
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
}

export interface ScaledNutritionResult {
  calories: MacroMetric;
  protein: MacroMetric;
  carbs: MacroMetric;
  fat: MacroMetric;
  scaleFactor: number;
  displayLabel: string;
  macroSplit: MacroSplit;
}

export function parseNutritionNumber(raw: string): { value: number; unit: string } {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)\s*(.*)$/);
  if (!match) {
    return { value: 0, unit: '' };
  }
  return {
    value: Number(match[1]),
    unit: match[2].trim(),
  };
}

function formatScaledValue(value: number, unit: string): string {
  const isKcal = unit.toLowerCase().includes('kcal') || unit.toLowerCase() === 'cal';
  const rounded = isKcal ? Math.round(value) : Math.round(value * 10) / 10;
  const formatted = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
  return unit ? `${formatted} ${unit}` : formatted;
}

export function computeMacroSplit(proteinGrams: number, carbsGrams: number, fatGrams: number): MacroSplit {
  const pCal = Math.max(0, proteinGrams) * 4;
  const cCal = Math.max(0, carbsGrams) * 4;
  const fCal = Math.max(0, fatGrams) * 9;
  const total = pCal + cCal + fCal;
  if (total <= 0) {
    return { proteinPct: 0, carbsPct: 0, fatPct: 0 };
  }
  const proteinPct = Math.round((pCal / total) * 100);
  const carbsPct = Math.round((cCal / total) * 100);
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);
  return { proteinPct, carbsPct, fatPct };
}

/**
 * Recalculates recipe nutrition macros for either:
 * - 'serving': one portion when the cooked batch (baseServings * batchMultiplier) is split across `portionCount` portions
 * - 'batch': total combined macros across the entire scaled recipe batch (baseServings * batchMultiplier)
 */
export function scaleNutrition(
  nutrition: NutritionEstimate,
  options: {
    baseServings: number;
    batchMultiplier: number;
    portionCount: number;
    view: 'serving' | 'batch';
  }
): ScaledNutritionResult {
  const safeBase = Math.max(1, options.baseServings);
  const safeBatch = Math.max(0.25, options.batchMultiplier);
  const totalRecipeServings = safeBase * safeBatch;
  const safePortions = Math.max(1, options.portionCount);

  const scaleFactor =
    options.view === 'batch' ? totalRecipeServings : totalRecipeServings / safePortions;

  const scaleField = (raw: string): MacroMetric => {
    const parsed = parseNutritionNumber(raw);
    const scaled = parsed.value * scaleFactor;
    return {
      value: Math.round(scaled * 10) / 10,
      unit: parsed.unit,
      raw: formatScaledValue(scaled, parsed.unit),
    };
  };

  const calories = scaleField(nutrition.calories);
  const protein = scaleField(nutrition.protein);
  const carbs = scaleField(nutrition.carbs);
  const fat = scaleField(nutrition.fat);

  const displayLabel =
    options.view === 'batch'
      ? `Full batch (${formatQuantity(totalRecipeServings)} servings)`
      : `Per serving (1 of ${safePortions})`;

  return {
    calories,
    protein,
    carbs,
    fat,
    scaleFactor,
    displayLabel,
    macroSplit: computeMacroSplit(protein.value, carbs.value, fat.value),
  };
}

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

function matchesCategory(recipe: Recipe, categorySlug: string): boolean {
  return (
    recipe.category === categorySlug ||
    Boolean(recipe.secondaryCategories?.includes(categorySlug as CategorySlug))
  );
}

export function getRecipesByCategory(recipes: Recipe[], categorySlug: string): Recipe[] {
  return getPublishedRecipes(recipes).filter((recipe) => matchesCategory(recipe, categorySlug));
}

export function filterRecipes(recipes: Recipe[], filters: RecipeFilterState): Recipe[] {
  const query = filters.q.trim().toLowerCase();

  return getPublishedRecipes(recipes).filter((recipe) => {
    if (filters.category && !matchesCategory(recipe, filters.category)) return false;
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
    if (matchesCategory(candidate, target.category)) score += 2;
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

export function formatPublishedDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const UNICODE_FRACTIONS: Array<[number, string]> = [
  [0, ''],
  [0.125, '⅛'],
  [0.25, '¼'],
  [1 / 3, '⅓'],
  [0.5, '½'],
  [2 / 3, '⅔'],
  [0.75, '¾'],
  [1, ''],
];

export function formatQuantity(value: number): string {
  const whole = Math.floor(value + 0.04);
  const remainder = Math.max(0, value - whole);

  let bestFrac = '';
  let bestDiff = Infinity;
  for (const [target, glyph] of UNICODE_FRACTIONS) {
    const diff = Math.abs(remainder - target);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestFrac = glyph;
    }
  }

  if (bestDiff <= 0.055) {
    if (remainder >= 0.945) {
      return String(whole + 1);
    }
    if (whole === 0 && bestFrac) return bestFrac;
    if (bestFrac) return `${whole}${bestFrac}`;
    return String(whole);
  }

  return (Math.round(value * 100) / 100).toString();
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
      name: BRAND_CONFIG.authorName,
      url: `${BRAND_CONFIG.siteUrl}/about/`,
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

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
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
  if (normalized === '/contact') return { page: 'contact' };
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
