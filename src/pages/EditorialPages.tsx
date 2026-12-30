import { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { BRAND_CONFIG, CATEGORIES } from '../data/categories';
import { ALL_RECIPES } from '../data/recipes';
import { getPublishedRecipes } from '../utils/recipeLogic';
import { BrandMark } from '../components/BrandMark';
import { SeoHead } from '../components/SeoHead';

interface NavProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: NavProps) {
  const published = getPublishedRecipes(ALL_RECIPES);
  const pinPairings = [
    { num: 1, title: 'Golden Fork Recipes | Easy Dinners, Desserts & Baking', board: 'Easy Dinners', pinUrl: 'https://www.pinterest.com/pin/258605203600426809/', href: '/about/' },
    ...published
      .filter((r) => r.pinUrl)
      .sort((a, b) => a.pinUrl.localeCompare(b.pinUrl))
      .map((r, i) => ({
        num: i + 2,
        title: r.title,
        board: r.pinBoard,
        pinUrl: r.pinUrl,
        href: `/recipes/${r.slug}/`,
      })),
  ];

  return (
    <>
      <SeoHead
        title="About | Golden Fork Recipes"
        description="Learn how Golden Fork Recipes creates approachable family dinners, desserts, and baking recipes—with every Pinterest Pin paired to its own clean page."
        canonicalPath="/about/"
      />

      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center gap-5">
          <BrandMark size={84} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
              Our Kitchen Philosophy
            </p>
            <h1 className="font-serif text-4xl font-bold text-[#0B4F3A]">About Golden Fork Recipes</h1>
          </div>
        </div>

        <div className="mt-8 space-y-5 text-base leading-[1.8] text-[#222222] max-w-2xl">
          <p className="cookbook-dropcap">
            Golden Fork Recipes is built for busy US home cooks who want reliable, flavorful food
            on the table without scrolling past clutter or hunting down obscure specialty
            ingredients. Every dish starts with familiar supermarket staples, US measurements
            first, and clear step-by-step temperatures in both °F and °C.
          </p>
          <p>
            Our core promise is simple: <strong>one Pinterest Pin, one dedicated recipe page</strong>.
            Whether you discovered us through a crispy air fryer favorite, a comforting ground beef
            casserole, or a pan of fudgy brookies, clicking through always brings you directly to
            the exact printable recipe card.
          </p>
          <p>
            New recipes rotate across eight organized Pinterest boards covering weeknight chicken,
            ground beef, crockpot and one-pot comfort meals, healthy sheet pans, air fryer staples,
            easy desserts, and home baking.
          </p>
        </div>

        <div className="mt-8">
          <a
            href={BRAND_CONFIG.pinterestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0B4F3A] px-5 py-3 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829] transition-colors"
          >
            Follow {BRAND_CONFIG.pinterestHandle} on Pinterest
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Pin ↔ Page Launch Pairing Changelog */}
        <section className="mt-14 border-t border-[#0B4F3A]/14 pt-10" aria-labelledby="pairing-heading">
          <h2 id="pairing-heading" className="font-serif text-2xl font-bold text-[#0B4F3A]">
            Launch Index: 12 Pinterest Pins &amp; Paired Pages
          </h2>
          <p className="mt-2 text-sm text-[#52524E]">
            Complete changelog mapping our initial 12 published Pinterest Pins to their live site
            destinations.
          </p>

          <div className="mt-6 overflow-x-auto border border-[#0B4F3A]/16 bg-[#FFFCF4]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#0B4F3A]/16 bg-[#F7EED6] text-xs font-semibold uppercase tracking-[0.08em] text-[#0B4F3A]">
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Recipe / Pin Title</th>
                  <th className="px-4 py-3">Board</th>
                  <th className="px-4 py-3">Site Page</th>
                  <th className="px-4 py-3">Pin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B4F3A]/10">
                {pinPairings.map((row) => (
                  <tr key={row.pinUrl} className="hover:bg-[#FFF8E7]/70">
                    <td className="px-4 py-3 font-medium text-[#52524E] tabular-nums">{row.num}</td>
                    <td className="px-4 py-3 font-medium text-[#222222]">{row.title}</td>
                    <td className="px-4 py-3 text-xs text-[#52524E]">{row.board}</td>
                    <td className="px-4 py-3">
                      <a
                        href={row.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(row.href);
                        }}
                        className="font-medium text-[#0B4F3A] underline decoration-[#E8B85C] underline-offset-2 hover:text-[#D95336]"
                      >
                        {row.href}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={row.pinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#D95336] hover:underline"
                      >
                        Pinterest
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'disclosure';
}

export function LegalPage({ type }: LegalPageProps) {
  const content = {
    disclosure: {
      title: 'Advertising & Affiliate Disclosure',
      path: '/disclosure/',
      kicker: 'Transparency',
      sections: [
        {
          heading: 'Affiliate Links',
          body: 'Some pages on Golden Fork Recipes may include affiliate links to kitchen tools, bakeware, or pantry staples we recommend. If you purchase through one of those links, we may earn a small commission at no additional cost to you. Affiliate links are clearly styled and marked with rel="sponsored nofollow".',
        },
        {
          heading: 'Display Advertising',
          body: 'Layout spaces are reserved for future display advertising partners (such as Mediavine Journey or Google AdSense) with zero layout shift. Ads help keep our recipes free to browse and print.',
        },
        {
          heading: 'Editorial Independence',
          body: 'All recipes, cooking notes, and substitutions are written independently for busy home cooks. Sponsorships never dictate ingredient accuracy or tested cooking times.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      path: '/privacy/',
      kicker: 'Legal',
      sections: [
        {
          heading: 'Information We Collect',
          body: 'When you browse Golden Fork Recipes, we do not require an account. Ingredient checklist toggles are stored locally in your own browser using localStorage so your cooking progress stays private to your device.',
        },
        {
          heading: 'Analytics & Cookies',
          body: 'At live launch, optional privacy-conscious analytics (such as GA4 and Pinterest Tag) may measure aggregate traffic and popular recipe pages. You may disable cookies anytime in your browser settings.',
        },
        {
          heading: 'Newsletter',
          body: 'Email addresses submitted through our optional Newsletter signup are used solely to send requested recipe updates. We never sell personal email addresses.',
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      path: '/terms/',
      kicker: 'Legal',
      sections: [
        {
          heading: 'Recipe Use & Copyright',
          body: 'All original recipe copy, photography, and poster artwork on Golden Fork Recipes are copyright © 2026 Golden Fork Recipes. You are welcome to cook, print, and share links to our recipe pages on Pinterest or social media, provided you do not republish full recipe text or photos without written permission.',
        },
        {
          heading: 'Nutrition Disclaimer',
          body: 'Nutrition values displayed on recipe cards are automatically calculated estimates based on common US grocery ingredients. They are provided for general informational purposes only and do not constitute medical, dietary, or allergy advice.',
        },
        {
          heading: 'Food Safety',
          body: 'Always verify safe internal cooking temperatures (such as 165°F / 74°C for poultry and 160°F / 71°C for ground beef) with an instant-read thermometer.',
        },
      ],
    },
  }[type];

  return (
    <>
      <SeoHead
        title={`${content.title} | Golden Fork Recipes`}
        description={`${content.title} for Golden Fork Recipes.`}
        canonicalPath={content.path}
      />

      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
          {content.kicker}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B4F3A]">{content.title}</h1>
        <p className="mt-2 text-xs text-[#52524E]">Last updated December 2026</p>

        <div className="mt-8 space-y-8 border-t border-[#0B4F3A]/14 pt-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-bold text-[#222222]">{section.heading}</h2>
              <p className="mt-2.5 text-sm leading-[1.8] text-[#52524E]">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

export function NotFoundPage({ onNavigate }: NavProps) {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    onNavigate(trimmed ? `/recipes/?q=${encodeURIComponent(trimmed)}` : '/recipes/');
  };

  return (
    <>
      <SeoHead
        title="Page Not Found | Golden Fork Recipes"
        description="Search Golden Fork Recipes or browse our eight recipe boards."
        canonicalPath="/404"
      />

      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">404</p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B4F3A]">
          That page isn’t on the menu
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#52524E]">
          The recipe link may have moved or may still be in draft review. Search below or explore
          our recipe boards.
        </p>

        <form onSubmit={handleSearch} className="mx-auto mt-8 flex max-w-md gap-2">
          <label htmlFor="not-found-search" className="sr-only">
            Search recipes
          </label>
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52524E]"
              aria-hidden="true"
            />
            <input
              id="not-found-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes…"
              className="min-h-[44px] w-full border border-[#0B4F3A]/24 bg-[#FFFCF4] pl-9 pr-3 text-sm focus:border-[#0B4F3A] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] bg-[#0B4F3A] px-5 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829]"
          >
            Search
          </button>
        </form>

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onNavigate(`/categories/${category.slug}/`)}
              className="border border-[#0B4F3A]/18 bg-[#FFFCF4] px-3.5 py-2 text-xs font-medium text-[#0B4F3A] hover:border-[#0B4F3A]"
            >
              {category.shortName}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
