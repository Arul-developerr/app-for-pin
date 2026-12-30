import type { Category, CategorySlug } from '../types/recipe';

const envSiteUrl =
  typeof import.meta !== 'undefined' &&
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL;

export const BRAND_CONFIG = {
  name: 'Golden Fork Recipes',
  tagline: 'Easy dinners, desserts & baking for busy home cooks',
  siteUrl: (envSiteUrl || 'https://goldenforkrecipe.vercel.app').replace(/\/+$/, ''),
  pinterestUrl: 'https://www.pinterest.com/goldenforkrecipesdaily/',
  pinterestHandle: '@goldenforkrecipesdaily',
  pinterestDisplayName: 'Golden Fork Recipes | Easy Dinner & Dessert Recipes',
  contactEmail: 'hello@goldenforkrecipes.com',
  authorName: 'Golden Fork Test Kitchen',
  authorRole: 'Recipe Development & Editorial Team',
  authorBio:
    'Every recipe is written for busy US home cooks using everyday supermarket staples, volume-first US measurements with Metric equivalents, and oven/internal temperatures verified for consistent weeknight results.',
  heroImage: '/images/hero-editorial-spread.webp',
  heroOgImage: '/images/hero-editorial-spread-og.jpg',
};

export const CATEGORIES: Category[] = [
  {
    slug: 'easy-dinner-recipes',
    name: 'Easy Dinner Recipes for Busy Weeknights',
    shortName: 'Easy Dinners',
    description: 'Fast, reliable family dinners built for real weeknight schedules.',
    intro:
      'When 6:00 PM arrives and everyone is hungry, dinner should feel straightforward and rewarding. These reliable weeknight recipes lean on pantry staples, short prep windows, and practical cleanup.',
    boardOrder: 1,
    posterTheme: 'forest',
    accentLine: 'Weeknight staples',
    pinterestBoardUrl:
      'https://www.pinterest.com/goldenforkrecipesdaily/easy-dinner-recipes-for-busy-weeknights/',
  },
  {
    slug: 'chicken-dinner-recipes',
    name: 'Chicken Dinner Recipes',
    shortName: 'Chicken Dinners',
    description: 'Crispy, creamy, and roasted chicken dinners the whole table loves.',
    intro:
      'Chicken is the backbone of busy home cooking for good reason. From crisp skillet bites and herb-roasted sheet pans to cozy sauces, every dish here keeps breasts juicy and flavors bold.',
    boardOrder: 2,
    posterTheme: 'cream',
    accentLine: 'Juicy everyday mains',
    pinterestBoardUrl: 'https://www.pinterest.com/goldenforkrecipesdaily/chicken-dinner-recipes/',
  },
  {
    slug: 'ground-beef-dinner-recipes',
    name: 'Ground Beef Dinner Recipes',
    shortName: 'Ground Beef',
    description: 'Hearty skillets, cheesy casseroles, and budget-friendly family meals.',
    intro:
      'Budget-friendly and deeply comforting, ground beef turns pantry rice, pasta, and cheese into satisfying dinners in one pan. Ideal for feeding hungry families with minimal fuss.',
    boardOrder: 3,
    posterTheme: 'tomato',
    accentLine: 'Hearty family plates',
    pinterestBoardUrl:
      'https://www.pinterest.com/goldenforkrecipesdaily/ground-beef-dinner-recipes/',
  },
  {
    slug: 'crockpot-and-one-pot-meals',
    name: 'Crockpot and One Pot Meals',
    shortName: 'Crockpot & One Pot',
    description: 'Set-it-and-forget-it slow cooker classics and single-skillet suppers.',
    intro:
      'Let the slow cooker or Dutch oven carry the evening. These dump-and-go and single-pot meals fill the kitchen with warm aroma while keeping the sink nearly empty.',
    boardOrder: 4,
    posterTheme: 'forest',
    accentLine: 'Low effort, rich flavor',
    pinterestBoardUrl:
      'https://www.pinterest.com/goldenforkrecipesdaily/crockpot-and-one-pot-meals/',
  },
  {
    slug: 'healthy-dinner-recipes',
    name: 'Healthy Dinner Recipes',
    shortName: 'Healthy Dinners',
    description: 'Lighter, balanced sheet-pan and protein-forward evening meals.',
    intro:
      'Fresh, colorful weeknight cooking without sacrificing real flavor. Expect lean proteins, crisp roasted vegetables, simple olive-oil dressings, and balanced macros that leave you energized.',
    boardOrder: 5,
    posterTheme: 'cream',
    accentLine: 'Balanced & bright',
    pinterestBoardUrl: 'https://www.pinterest.com/goldenforkrecipesdaily/healthy-dinner-recipes/',
  },
  {
    slug: 'air-fryer-recipes',
    name: 'Air Fryer Recipes',
    shortName: 'Air Fryer',
    description: 'Golden, crunchy results in half the oven time with less oil.',
    intro:
      'Your countertop air fryer shines when you want restaurant-style crispiness on a Tuesday night. Every recipe includes tested temperatures in °F and °C so nothing dries out.',
    boardOrder: 6,
    posterTheme: 'tomato',
    accentLine: 'Fast & golden crisp',
    pinterestBoardUrl: 'https://www.pinterest.com/goldenforkrecipesdaily/air-fryer-recipes/',
  },
  {
    slug: 'easy-dessert-recipes',
    name: 'Easy Dessert Recipes',
    shortName: 'Easy Desserts',
    description: 'Crowd-pleasing bars, no-stress sweets, and nostalgic treats.',
    intro:
      'Desserts meant for sharing straight from the baking dish. Simple ingredients, forgiving techniques, and sweet finishes that come together quickly for weeknights or potlucks.',
    boardOrder: 7,
    posterTheme: 'espresso',
    accentLine: 'Simple sweet finishes',
    pinterestBoardUrl: 'https://www.pinterest.com/goldenforkrecipesdaily/easy-dessert-recipes/',
  },
  {
    slug: 'cookies-brownies-and-baking-recipes',
    name: 'Cookies, Brownies and Baking Recipes',
    shortName: 'Cookies & Baking',
    description: 'Fudgy brownies, chewy cookies, brookies, and home bakery favorites.',
    intro:
      'From glossy crinkly brownie tops to golden chewy cookie edges, these tested bakes use exact US measurements and clear visual cues so every tray leaves the oven just right.',
    boardOrder: 8,
    posterTheme: 'espresso',
    accentLine: 'Warm from the oven',
    pinterestBoardUrl:
      'https://www.pinterest.com/goldenforkrecipesdaily/cookies-brownies-and-baking-recipes/',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.slug === (slug as CategorySlug));
}

export function getCategoryName(slug: CategorySlug): string {
  return getCategoryBySlug(slug)?.name ?? slug;
}

export function getCategoryShortName(slug: CategorySlug): string {
  return getCategoryBySlug(slug)?.shortName ?? slug;
}
