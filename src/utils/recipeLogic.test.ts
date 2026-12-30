import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_RECIPES } from '../data/recipes';
import {
  buildBreadcrumbJsonLd,
  buildRecipeJsonLd,
  filterRecipes,
  formatDuration,
  formatIngredientLine,
  getPublishedRecipes,
  getRecipeBySlug,
  getRelatedRecipes,
  parseFilterParams,
  parseRoute,
  serializeFilterParams,
  toIsoDuration,
  validateRecipeFrontmatter,
} from './recipeLogic';

test('draft exclusion: getPublishedRecipes omits draft recipes', () => {
  const published = getPublishedRecipes(ALL_RECIPES);
  assert.equal(published.length, 11, 'Expected 11 published launch recipes/roundups');
  assert.equal(
    published.some((r) => r.draft === true),
    false,
    'No draft recipe should ever appear in published list'
  );
  assert.equal(
    getRecipeBySlug(ALL_RECIPES, 'lemon-herb-skillet-salmon-draft'),
    undefined,
    'Draft recipe must not be publicly resolvable by slug'
  );
});

test('filterRecipes matches search query, category, diet, and max time', () => {
  const chickenUnder30 = filterRecipes(ALL_RECIPES, {
    q: 'parmesan',
    category: 'air-fryer-recipes',
    mealType: 'dinner',
    diet: '',
    maxTime: 30,
    mainIngredient: 'chicken',
  });
  assert.equal(chickenUnder30.length, 1);
  assert.equal(chickenUnder30[0].slug, 'air-fryer-chicken-parmesan');

  const gf = filterRecipes(ALL_RECIPES, {
    q: '',
    category: '',
    mealType: '',
    diet: 'gluten-free',
    maxTime: null,
    mainIngredient: '',
  });
  assert.ok(gf.length >= 3);
  assert.ok(gf.every((r) => r.diet.includes('gluten-free')));
});

test('duration and ISO 8601 formatting work accurately', () => {
  assert.equal(formatDuration(25), '25 min');
  assert.equal(formatDuration(60), '1 hr');
  assert.equal(formatDuration(255), '4 hr 15 min');
  assert.equal(toIsoDuration(15), 'PT15M');
  assert.equal(toIsoDuration(240), 'PT4H');
  assert.equal(toIsoDuration(255), 'PT4H15M');
});

test('unit conversion and batch scaling transform US measures cleanly', () => {
  assert.equal(
    formatIngredientLine('2 lb boneless chicken breasts', 'metric', 1),
    '905 g boneless chicken breasts'
  );
  assert.equal(
    formatIngredientLine('1 cup long-grain white rice', 'metric', 1),
    '240 ml long-grain white rice'
  );
  assert.equal(
    formatIngredientLine('1/2 cup grated parmesan', 'us', 2),
    '1 cup grated parmesan'
  );
  assert.equal(
    formatIngredientLine('4 tbsp unsalted butter', 'metric', 1),
    '60 ml unsalted butter'
  );
});

test('getRelatedRecipes excludes target and prioritizes matching category', () => {
  const butterChicken = getRecipeBySlug(ALL_RECIPES, 'crockpot-butter-chicken')!;
  const related = getRelatedRecipes(ALL_RECIPES, butterChicken, 4);
  assert.equal(related.length, 4);
  assert.equal(related.some((r) => r.slug === butterChicken.slug), false);
});

test('buildRecipeJsonLd emits valid Recipe structured data', () => {
  const brookies = getRecipeBySlug(ALL_RECIPES, 'best-brookies')!;
  const schema = buildRecipeJsonLd(brookies, 'https://goldenforkrecipes.com/recipes/best-brookies/');
  assert.equal(schema['@type'], 'Recipe');
  assert.equal(schema.name, 'The Best Brookies');
  assert.equal(schema.prepTime, 'PT20M');
  assert.equal(schema.cookTime, 'PT28M');
  assert.equal(schema.totalTime, 'PT48M');
  assert.ok(Array.isArray(schema.recipeInstructions));
  assert.equal((schema.recipeInstructions as unknown[]).length, brookies.steps.length);

  const crumb = buildBreadcrumbJsonLd([
    { name: 'Home', url: 'https://goldenforkrecipes.com/' },
    { name: 'Baking', url: 'https://goldenforkrecipes.com/categories/cookies-brownies-and-baking-recipes/' },
  ]);
  assert.equal(crumb['@type'], 'BreadcrumbList');
});

test('validateRecipeFrontmatter catches missing fields and accepts valid recipes', () => {
  const errors = validateRecipeFrontmatter({ slug: 'Bad Slug!' });
  assert.ok(errors.length >= 5);

  for (const recipe of getPublishedRecipes(ALL_RECIPES)) {
    assert.deepEqual(
      validateRecipeFrontmatter(recipe),
      [],
      `Recipe ${recipe.slug} should have valid frontmatter`
    );
  }
});

test('parseRoute and filter query params round-trip accurately', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/recipes/'), { page: 'archive' });
  assert.deepEqual(parseRoute('/recipes/crockpot-butter-chicken/'), {
    page: 'recipe',
    slug: 'crockpot-butter-chicken',
  });
  assert.deepEqual(parseRoute('/categories/air-fryer-recipes/'), {
    page: 'category',
    slug: 'air-fryer-recipes',
  });
  assert.deepEqual(parseRoute('/about/'), { page: 'about' });
  assert.deepEqual(parseRoute('/disclosure/'), { page: 'disclosure' });
  assert.deepEqual(parseRoute('/unknown/path'), { page: 'not-found' });

  const serialized = serializeFilterParams({
    q: 'chicken',
    category: 'chicken-dinner-recipes',
    mealType: 'dinner',
    diet: 'gluten-free',
    maxTime: 30,
    mainIngredient: 'chicken',
  });
  const parsed = parseFilterParams(serialized);
  assert.equal(parsed.q, 'chicken');
  assert.equal(parsed.category, 'chicken-dinner-recipes');
  assert.equal(parsed.maxTime, 30);
});
