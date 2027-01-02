import type { CategorySlug, Recipe } from '../types/recipe';

/**
 * Amazon Associates configuration.
 * Links are Amazon search links carrying our Associates tag — no ASINs,
 * prices, or availability claims, so nothing goes stale.
 */
export const AMAZON_ASSOCIATES_TAG = 'goldenforkrec-20';

export const AFFILIATE_DISCLOSURE =
  'As an Amazon Associate, Golden Fork Recipes earns from qualifying purchases made through links on this page — at no extra cost to you.';

export interface AffiliatePick {
  label: string;
  note: string;
  query: string;
}

export function amazonSearchUrl(query: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_ASSOCIATES_TAG}`;
}

const pick = (label: string, note: string, query: string): AffiliatePick => ({
  label,
  note,
  query,
});

/** Dish-specific picks for published recipes, keyed by slug. */
const PICKS_BY_SLUG: Record<string, AffiliatePick[]> = {
  'crockpot-butter-chicken': [
    pick('6-quart slow cooker', 'The set-it-and-forget-it workhorse for this recipe.', '6 quart slow cooker programmable'),
    pick('Garam masala', 'The warm spice blend that makes the sauce.', 'garam masala spice blend'),
    pick('Basmati rice', 'Fluffy, fragrant, and made for soaking up sauce.', 'basmati rice'),
    pick('Instant-read thermometer', 'Chicken done at 165°F, every time.', 'instant read meat thermometer'),
  ],
  'air-fryer-chicken-parmesan': [
    pick('Basket air fryer', 'Crisp cutlets without deep frying.', 'air fryer basket 5 quart'),
    pick('Panko breadcrumbs', 'The secret to that shattering golden crust.', 'panko breadcrumbs'),
    pick('Parchment air fryer liners', 'Easier cleanup, still crispy.', 'air fryer parchment paper liners'),
    pick('Instant-read thermometer', 'Juicy chicken, safely cooked through.', 'instant read meat thermometer'),
  ],
  'garlic-parmesan-chicken-potatoes': [
    pick('Cast iron skillet', 'One pan, crispy edges, oven to table.', 'cast iron skillet 12 inch'),
    pick('Rimmed sheet pan', 'For extra-crispy potatoes in a single layer.', 'rimmed baking sheet pan'),
    pick('Microplane grater', 'Feathery parmesan that melts on contact.', 'microplane grater'),
    pick('Instant-read thermometer', 'No guessing on chicken doneness.', 'instant read meat thermometer'),
  ],
  'cheesy-ground-beef-rice-casserole': [
    pick('9x13 casserole dish', 'The classic family-size baker.', '9x13 casserole baking dish'),
    pick('Cast iron skillet', 'Brown the beef and build flavor first.', 'cast iron skillet 12 inch'),
    pick('Long-grain white rice', 'Tender grains that soak up the cheesy broth.', 'long grain white rice'),
    pick('Box grater', 'Freshly shredded cheddar melts smoothest.', 'box grater cheese'),
  ],
  'best-brookies': [
    pick('9x13 metal baking pan', 'Sharp corners, even bake, clean slices.', '9x13 metal baking pan'),
    pick('Parchment paper sheets', 'Lift the whole slab out, zero sticking.', 'parchment paper sheets baking'),
    pick('Dutch-process cocoa powder', 'Deep, dark brownie flavor.', 'dutch process cocoa powder'),
    pick('Semi-sweet chocolate chips', 'Melty pockets in every bite.', 'semi sweet chocolate chips'),
    pick('Flaky sea salt', 'A tiny sprinkle makes chocolate pop.', 'flaky sea salt'),
  ],
  'parmesan-chicken-sheet-pan': [
    pick('Rimmed sheet pan', 'One pan, full dinner, minimal cleanup.', 'rimmed baking sheet pan'),
    pick('Parchment paper sheets', 'No sticking, faster washing up.', 'parchment paper sheets baking'),
    pick('Microplane grater', 'Fine parmesan for an even crust.', 'microplane grater'),
    pick('Instant-read thermometer', 'Perfectly cooked chicken, no dry bites.', 'instant read meat thermometer'),
  ],
  'smore-bars': [
    pick('9x13 metal baking pan', 'Even layers, clean bar slices.', '9x13 metal baking pan'),
    pick('Parchment paper sheets', 'Lift, slice, serve — no stuck marshmallow.', 'parchment paper sheets baking'),
    pick('Graham cracker crumbs', 'The buttery base, ready to press.', 'graham cracker crumbs'),
    pick('Mini marshmallows', 'Gooey, toasty topping in every square.', 'mini marshmallows'),
  ],
  'honey-mustard-chicken-thighs': [
    pick('Cast iron skillet', 'Golden skin and a glossy pan sauce.', 'cast iron skillet 12 inch'),
    pick('Dijon mustard', 'Tangy backbone of the honey glaze.', 'dijon mustard'),
    pick('Raw honey', 'Sweet shine without scorching.', 'raw honey'),
    pick('Instant-read thermometer', 'Thighs at their juiciest, safely done.', 'instant read meat thermometer'),
  ],
  'creamy-tuscan-skillet-chicken': [
    pick('Cast iron skillet', 'Sear, simmer, and serve from one pan.', 'cast iron skillet 12 inch'),
    pick('Sun-dried tomatoes', 'Sweet, concentrated Tuscan flavor.', 'sun dried tomatoes'),
    pick('Microplane grater', 'Parmesan that melts right into the sauce.', 'microplane grater'),
    pick('Instant-read thermometer', 'Tender chicken, cooked through.', 'instant read meat thermometer'),
  ],
  'cheesy-baked-spinach-artichoke-dip': [
    pick('1-quart ceramic baking dish', 'Bubbles evenly, goes straight to the table.', '1 quart ceramic baking dish'),
    pick('Silicone spatula set', 'Folds the dip together, scrapes every bit.', 'silicone spatula set'),
    pick('Tortilla chip serving bowl', 'A wide bowl made for scooping.', 'chip and dip serving bowl'),
    pick('Garlic press', 'Fresh garlic in seconds, no sticky fingers.', 'garlic press stainless steel'),
  ],
  'honey-garlic-air-fryer-chicken-wings': [
    pick('Basket air fryer', 'Crispy wings without deep frying.', 'air fryer basket 5 quart'),
    pick('Instant-read thermometer', 'Wings done at 165°F, every time.', 'instant read meat thermometer'),
    pick('Raw honey', 'The sticky-sweet heart of the glaze.', 'raw honey'),
    pick('Silicone tongs', 'Flip and toss wings without tearing skin.', 'silicone tongs'),
  ],
  'no-bake-chocolate-peanut-butter-bars': [
    pick('9x9 metal baking pan', 'Even layers, clean bar slices.', '9x9 metal baking pan'),
    pick('Parchment paper sheets', 'Lift the whole slab out, zero sticking.', 'parchment paper sheets baking'),
    pick('Creamy peanut butter', 'Smooth base and glossy chocolate top.', 'creamy peanut butter'),
    pick('Semi-sweet chocolate chips', 'Melts smooth for that shiny top layer.', 'semi sweet chocolate chips'),
  ],
  'lemon-herb-salmon-sheet-pan-dinner': [
    pick('Large rimmed sheet pan', 'Room for salmon and vegetables in one layer.', 'rimmed baking sheet pan large'),
    pick('Parchment paper sheets', 'No sticking, faster washing up.', 'parchment paper sheets baking'),
    pick('Instant-read thermometer', 'Salmon at a perfect 145°F, never dry.', 'instant read meat thermometer'),
    pick('Lemon juicer', 'Every drop of juice, zero seeds.', 'lemon juicer handheld'),
  ],
  'crockpot-chicken-tortilla-soup': [
    pick('6-quart slow cooker', 'Set it in the morning, eat at night.', '6 quart slow cooker programmable'),
    pick('Tortilla strip topper', 'The crunchy finish every bowl wants.', 'tortilla strips salad topper'),
    pick('Avocado slicer', 'Neat avocado cubes in seconds.', 'avocado slicer tool'),
    pick('Freezer soup containers', 'Freeze half the pot for a busy night.', 'freezer soup containers'),
  ],
  'greek-yogurt-banana-bread': [
    pick('9x5 loaf pan', 'Tall, even slices every bake.', '9x5 loaf pan'),
    pick('Parchment loaf liners', 'Lift the loaf out cleanly, no tearing.', 'parchment loaf pan liners'),
    pick('Potato masher', 'Mashes ripe bananas in seconds.', 'potato masher stainless steel'),
    pick('Cooling rack', 'Crisp bottom, no soggy loaf.', 'cooling rack baking'),
  ],
  'high-protein-chicken-meal-prep-bowls': [
    pick('Glass meal prep containers', 'Four neat bowls, sealed and stackable.', 'glass meal prep containers with lids'),
    pick('Instant-read thermometer', 'Chicken done at 165°F, every time.', 'instant read meat thermometer'),
    pick('Large rimmed sheet pan', 'Room for sweet potato and broccoli in one layer.', 'rimmed baking sheet pan large'),
    pick('Quinoa', 'The fluffy, protein-rich base for every bowl.', 'quinoa grain'),
  ],
  'lean-ground-beef-stuffed-peppers': [
    pick('Ceramic baking dish', 'Holds six peppers upright, oven to table.', 'ceramic baking dish 9x13'),
    pick('Instant-read thermometer', 'Beef filling cooked through, checked.', 'instant read meat thermometer'),
    pick('Bell pepper corer', 'Clean pepper prep in seconds.', 'bell pepper corer vegetable prep'),
    pick('Freezer-safe storage containers', 'Freeze a second batch for a busy night.', 'freezer safe storage containers'),
  ],
  'air-fryer-crispy-brussels-sprouts': [
    pick('Parchment air fryer liners', 'Easier cleanup, still crispy.', 'air fryer parchment paper liners'),
    pick('Balsamic glaze', 'Sweet-tangy drizzle, ready to pour.', 'balsamic glaze'),
    pick('Paring knife set', 'Trim and halve sprouts fast.', 'paring knife set'),
    pick('Silicone tongs', 'Shake and serve without scratching the basket.', 'silicone tongs'),
  ],
};

/** Sensible category-level picks (also used for roundups). */
const PICKS_BY_CATEGORY: Record<CategorySlug, AffiliatePick[]> = {
  'easy-dinner-recipes': [
    pick('Cast iron skillet', 'The weeknight pan that does almost everything.', 'cast iron skillet 12 inch'),
    pick('Rimmed sheet pan', 'Sheet-pan dinners with easy cleanup.', 'rimmed baking sheet pan'),
    pick('6-quart slow cooker', 'Dinner ready when you walk in.', '6 quart slow cooker programmable'),
    pick('Instant-read thermometer', 'Perfectly cooked protein, every night.', 'instant read meat thermometer'),
  ],
  'chicken-dinner-recipes': [
    pick('Cast iron skillet', 'Golden chicken with crispy edges.', 'cast iron skillet 12 inch'),
    pick('Instant-read thermometer', 'Juicy chicken at a safe 165°F.', 'instant read meat thermometer'),
    pick('Rimmed sheet pan', 'One-pan chicken and vegetables.', 'rimmed baking sheet pan'),
    pick('Meat mallet', 'Even cutlets that cook evenly.', 'meat mallet tenderizer'),
  ],
  'ground-beef-dinner-recipes': [
    pick('Cast iron skillet', 'The best sear for ground beef.', 'cast iron skillet 12 inch'),
    pick('9x13 casserole dish', 'Family-size bakes and casseroles.', '9x13 casserole baking dish'),
    pick('Meat chopper', 'Crumbles ground beef in seconds.', 'ground beef meat chopper'),
    pick('Box grater', 'Fresh cheese melts smoothest.', 'box grater cheese'),
  ],
  'crockpot-and-one-pot-meals': [
    pick('6-quart slow cooker', 'Set it in the morning, eat at night.', '6 quart slow cooker programmable'),
    pick('Slow cooker liners', 'Cleanup in one lift.', 'slow cooker liners'),
    pick('Enameled Dutch oven', 'Soups, stews, and one-pot pastas.', 'enameled cast iron dutch oven'),
    pick('Instant-read thermometer', 'Tender and safely cooked, checked.', 'instant read meat thermometer'),
  ],
  'healthy-dinner-recipes': [
    pick('Rimmed sheet pan', 'Roasted vegetables, one pan.', 'rimmed baking sheet pan'),
    pick('Parchment paper sheets', 'Less oil, no sticking.', 'parchment paper sheets baking'),
    pick('Instant-read thermometer', 'Lean proteins cooked just right.', 'instant read meat thermometer'),
    pick('Salad spinner', 'Crisp greens for fresh sides.', 'salad spinner'),
  ],
  'air-fryer-recipes': [
    pick('Basket air fryer', 'Crispy results, weeknight fast.', 'air fryer basket 5 quart'),
    pick('Parchment air fryer liners', 'Easier cleanup, still crispy.', 'air fryer parchment paper liners'),
    pick('Panko breadcrumbs', 'Maximum crunch on cutlets and chops.', 'panko breadcrumbs'),
    pick('Instant-read thermometer', 'Crispy outside, juicy inside.', 'instant read meat thermometer'),
  ],
  'easy-dessert-recipes': [
    pick('9x13 metal baking pan', 'Bars and bakes with clean slices.', '9x13 metal baking pan'),
    pick('Parchment paper sheets', 'Lift desserts out, zero sticking.', 'parchment paper sheets baking'),
    pick('Semi-sweet chocolate chips', 'The pantry staple every dessert wants.', 'semi sweet chocolate chips'),
    pick('Offset spatula', 'Smooth frostings and glazes.', 'offset spatula baking'),
  ],
  'cookies-brownies-and-baking-recipes': [
    pick('9x13 metal baking pan', 'Brownies and bars, evenly baked.', '9x13 metal baking pan'),
    pick('Parchment paper sheets', 'No-stick bakes, easy lifting.', 'parchment paper sheets baking'),
    pick('Dutch-process cocoa powder', 'Deep chocolate flavor.', 'dutch process cocoa powder'),
    pick('Cookie scoop', 'Even cookies, bakery-style.', 'cookie scoop'),
    pick('Flaky sea salt', 'The finishing touch on chocolate.', 'flaky sea salt'),
  ],
};

export function getAffiliatePicks(recipe: Recipe): AffiliatePick[] {
  return PICKS_BY_SLUG[recipe.slug] ?? PICKS_BY_CATEGORY[recipe.category] ?? [];
}
