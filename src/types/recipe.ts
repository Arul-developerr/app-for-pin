export type CategorySlug =
  | 'easy-dinner-recipes'
  | 'chicken-dinner-recipes'
  | 'ground-beef-dinner-recipes'
  | 'crockpot-and-one-pot-meals'
  | 'healthy-dinner-recipes'
  | 'air-fryer-recipes'
  | 'easy-dessert-recipes'
  | 'cookies-brownies-and-baking-recipes';

export type MealType = 'dinner' | 'dessert' | 'baking';

export type UnitSystem = 'us' | 'metric';

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  boardOrder: number;
  posterTheme: 'forest' | 'cream' | 'tomato' | 'espresso';
  accentLine: string;
  pinterestBoardUrl: string;
}

export interface IngredientGroup {
  group: string;
  items: string[];
}

export interface NutritionEstimate {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
  note?: string;
}

export interface RecipeFaq {
  question: string;
  answer: string;
}

export interface RoundupItem {
  number: number;
  title: string;
  summary: string;
  totalTimeMinutes: number;
  linkedSlug?: string;
  keyIngredient: string;
}

export interface Recipe {
  title: string;
  slug: string;
  description: string;
  date: string;
  draft: boolean;
  featured: boolean;
  isRoundup?: boolean;
  category: CategorySlug;
  secondaryCategories?: CategorySlug[];
  tags: string[];
  mealType: MealType;
  diet: string[];
  mainIngredient: string;
  difficulty: 'Easy' | 'Moderate';
  prepTime: number;
  cookTime: number;
  totalTime: number;
  servings: number;
  heroImage?: string;
  heroAlt: string;
  posterSubtitle?: string;
  posterTheme?: 'forest' | 'cream' | 'tomato' | 'espresso';
  posterStat?: string;
  pinTitle: string;
  pinDescription: string;
  pinBoard: string;
  pinUrl: string;
  intro: string[];
  whyYoullLoveIt: string[];
  ingredients: IngredientGroup[];
  steps: string[];
  notes: string[];
  nutrition?: NutritionEstimate;
  faqs?: RecipeFaq[];
  roundupItems?: RoundupItem[];
}

export interface RecipeFilterState {
  q: string;
  category: CategorySlug | '';
  mealType: MealType | '';
  diet: string;
  maxTime: number | null;
  mainIngredient: string;
}

export interface RouteMatch {
  page:
    | 'home'
    | 'archive'
    | 'recipe'
    | 'category'
    | 'about'
    | 'contact'
    | 'privacy'
    | 'terms'
    | 'disclosure'
    | 'not-found';
  slug?: string;
}
