import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_RECIPES } from '../data/recipes.ts';
import {
  buildFaqJsonLd,
  buildRecipeJsonLd,
  computeMacroSplit,
  filterRecipes,
  formatDuration,
  formatIngredientLine,
  formatPublishedDate,
  getPublishedRecipes,
  getRecipesByCategory,
  getRelatedRecipes,
  parseFilterParams,
  parseNutritionNumber,
  parseRoute,
  scaleNutrition,
  serializeFilterParams,
  toIsoDuration,
  validateRecipeFrontmatter,
} from './recipeLogic.ts';

test('draft exclusion: getPublishedRecipes omits draft recipes', () => {
  const published = getPublishedRecipes(ALL_RECIPES);
  const slugs = published.map((r) => r.slug);
  assert.equal(published.length, 13, 'Expected 13 published recipes/roundups');
  assert.equal(
    slugs.includes('lemon-herb-skillet-salmon-draft'),
    false,
    'Draft recipe must never appear in published queries'
  );
  // Confirm 6-easy-chicken-dinners links all 6 dishes to real published pages
  const roundup = published.find((r) => r.slug === '6-easy-chicken-dinners');
  assert.ok(roundup && roundup.roundupItems);
  for (const item of roundup.roundupItems) {
    assert.ok(item.linkedSlug, `Item #${item.number} (${item.title}) must link to a recipe page`);
    assert.ok(
      slugs.includes(item.linkedSlug!),
      `Linked slug "${item.linkedSlug}" must exist in published recipes`
    );
  }
});

test('filterRecipes and getRecipesByCategory support secondaryCategories cross-listing', () => {
  const chickenResults = getRecipesByCategory(ALL_RECIPES, 'chicken-dinner-recipes');
  assert.ok(
    chickenResults.some((r) => r.slug === 'crockpot-butter-chicken'),
    'Crockpot Butter Chicken should be cross-listed in Chicken Dinners'
  );
  assert.ok(
    chickenResults.length >= 6,
    'Chicken Dinners should show all chicken dishes and roundup'
  );

  const quick = filterRecipes(ALL_RECIPES, {
    q: '',
    category: '',
    mealType: 'dinner',
    diet: '',
    maxTime: 30,
    mainIngredient: 'chicken',
  });
  assert.ok(quick.some((r) => r.slug === 'air-fryer-chicken-parmesan'));
  assert.ok(quick.every((r) => r.totalTime <= 30));
});

test('duration, ISO 8601, and human-readable date formatting work accurately', () => {
  assert.equal(formatDuration(25), '25 min');
  assert.equal(formatDuration(60), '1 hr');
  assert.equal(formatDuration(255), '4 hr 15 min');
  assert.equal(toIsoDuration(25), 'PT25M');
  assert.equal(toIsoDuration(255), 'PT4H15M');
  assert.equal(formatPublishedDate('2026-12-30'), 'December 30, 2026');
  assert.equal(formatPublishedDate('2026-01-05'), 'January 5, 2026');
});

test('unit conversion and batch scaling render clean Unicode fractions (never 1.3)', () => {
  assert.equal(formatIngredientLine('1 cup heavy cream', 'us', 1), '1 cup heavy cream');
  assert.equal(formatIngredientLine('1 cup heavy cream', 'metric', 1), '240 ml heavy cream');
  assert.equal(formatIngredientLine('1 1/4 cups all-purpose flour', 'us', 1), '1¼ cups all-purpose flour');
  assert.equal(formatIngredientLine('1 1/4 tsp kosher salt', 'us', 1), '1¼ tsp kosher salt');
  assert.equal(formatIngredientLine('1/3 cup panko', 'us', 4), '1⅓ cups panko');
  assert.equal(formatIngredientLine('1/2 cup butter', 'us', 3), '1½ cups butter');
  assert.equal(formatIngredientLine('2 tbsp olive oil', 'us', 2), '4 tbsp olive oil');
  assert.equal(formatIngredientLine('1 lb chicken', 'metric', 1), '455 g chicken');
  assert.equal(formatIngredientLine('4 cups broccoli', 'us', 0.5), '2 cups broccoli');
});

test('getRelatedRecipes excludes target and prioritizes matching category', () => {
  const brookies = getPublishedRecipes(ALL_RECIPES).find((r) => r.slug === 'best-brookies')!;
  const related = getRelatedRecipes(ALL_RECIPES, brookies, 4);
  assert.equal(related.length, 4);
  assert.equal(related.some((r) => r.slug === 'best-brookies'), false);
  assert.equal(related[0].mainIngredient === 'chocolate' || related[0].mealType === 'dessert', true);
});

test('buildRecipeJsonLd and buildFaqJsonLd emit valid structured data with clean /images/ paths', () => {
  const butter = getPublishedRecipes(ALL_RECIPES).find((r) => r.slug === 'crockpot-butter-chicken')!;
  const ld = buildRecipeJsonLd(butter, 'https://goldenforkrecipe.vercel.app/recipes/crockpot-butter-chicken/');
  assert.equal(ld['@type'], 'Recipe');
  assert.equal(ld.prepTime, 'PT15M');
  assert.equal(ld.cookTime, 'PT4H');
  assert.equal(ld.totalTime, 'PT4H15M');
  const images = ld.image as string[];
  assert.ok(images[0].startsWith('https://goldenforkrecipe.vercel.app/images/'));
  assert.equal(images[0].includes('/src/assets/'), false);

  const faqLd = buildFaqJsonLd(butter.faqs!);
  assert.equal(faqLd['@type'], 'FAQPage');
  assert.ok(Array.isArray(faqLd.mainEntity) && faqLd.mainEntity.length > 0);
});

test('validateRecipeFrontmatter catches missing fields and accepts valid recipes', () => {
  const invalid = validateRecipeFrontmatter({ title: '', slug: 'Bad Slug!' });
  assert.ok(invalid.length >= 4);
  const valid = validateRecipeFrontmatter(getPublishedRecipes(ALL_RECIPES)[0]);
  assert.equal(valid.length, 0);
});

test('parseRoute and filter query params round-trip accurately (including /contact/)', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/recipes/'), { page: 'archive' });
  assert.deepEqual(parseRoute('/contact/'), { page: 'contact' });
  assert.deepEqual(parseRoute('/recipes/best-brookies/'), { page: 'recipe', slug: 'best-brookies' });
  assert.deepEqual(parseRoute('/categories/air-fryer-recipes/'), {
    page: 'category',
    slug: 'air-fryer-recipes',
  });
  assert.deepEqual(parseRoute('/unknown/path'), { page: 'not-found' });

  const qs = serializeFilterParams({
    q: 'chicken',
    category: 'air-fryer-recipes',
    mealType: 'dinner',
    diet: 'high-protein',
    maxTime: 30,
    mainIngredient: 'chicken',
  });
  assert.deepEqual(parseFilterParams(qs), {
    q: 'chicken',
    category: 'air-fryer-recipes',
    mealType: 'dinner',
    diet: 'high-protein',
    maxTime: 30,
    mainIngredient: 'chicken',
  });
});

test('scaleNutrition recalculates macros for full batch and custom portion splitting', () => {
  assert.deepEqual(parseNutritionNumber('460 kcal'), { value: 460, unit: 'kcal' });
  assert.deepEqual(parseNutritionNumber('28.5 g'), { value: 28.5, unit: 'g' });

  const sample = { calories: '400 kcal', protein: '40 g', carbs: '20 g', fat: '18 g' };

  // Baseline per serving (4 servings, 1x batch, 4 portions)
  const base = scaleNutrition(sample, {
    baseServings: 4,
    batchMultiplier: 1,
    portionCount: 4,
    view: 'serving',
  });
  assert.equal(base.calories.raw, '400 kcal');
  assert.equal(base.protein.raw, '40 g');
  assert.equal(base.macroSplit.proteinPct + base.macroSplit.carbsPct + base.macroSplit.fatPct, 100);

  // Full batch doubled (2x = 8 servings total)
  const batch2x = scaleNutrition(sample, {
    baseServings: 4,
    batchMultiplier: 2,
    portionCount: 8,
    view: 'batch',
  });
  assert.equal(batch2x.calories.raw, '3200 kcal');
  assert.equal(batch2x.protein.raw, '320 g');
  assert.equal(batch2x.carbs.raw, '160 g');
  assert.equal(batch2x.fat.raw, '144 g');

  // Same 4-serving batch divided into 5 smaller meal-prep bowls
  const split5 = scaleNutrition(sample, {
    baseServings: 4,
    batchMultiplier: 1,
    portionCount: 5,
    view: 'serving',
  });
  assert.equal(split5.calories.raw, '320 kcal');
  assert.equal(split5.protein.raw, '32 g');
  assert.equal(split5.carbs.raw, '16 g');
  assert.equal(split5.fat.raw, '14.4 g');

  const split = computeMacroSplit(40, 20, 18);
  assert.equal(split.proteinPct + split.carbsPct + split.fatPct, 100);
});

