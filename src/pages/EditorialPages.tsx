import { useState } from 'react';
import { Check, ExternalLink, Mail, Search } from 'lucide-react';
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

  return (
    <>
      <SeoHead
        title="About | Golden Fork Recipes"
        description="Learn how Golden Fork Recipes creates approachable family dinners, desserts, and baking recipes—with every Pinterest Pin paired to its own clean page."
        canonicalPath="/about/"
      />

      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <BrandMark size={64} showWordmark={false} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
              Our Kitchen Philosophy
            </p>
            <h1 className="font-serif text-4xl font-bold text-[#0B4F3A]">
              About Golden Fork Recipes
            </h1>
          </div>
        </div>

        <div className="mt-8 max-w-2xl space-y-5 text-base leading-[1.8] text-[#222222]">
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
            the exact printable recipe card or curated collection.
          </p>
          <p>
            Our recipe archive currently publishes {published.length} tested recipe pages and dinner
            guides organized across eight matching Pinterest boards covering weeknight chicken,
            ground beef, crockpot and one-pot comfort meals, healthy sheet pans, air fryer staples,
            easy desserts, and home baking.
          </p>
        </div>

        {/* Author / Editorial Standards Box (E-E-A-T) */}
        <section
          aria-labelledby="editorial-team-heading"
          className="mt-12 max-w-2xl border border-[#0B4F3A]/16 bg-[#FFFCF4] p-6 sm:p-7"
        >
          <div className="flex items-start gap-4">
            <BrandMark size={48} showWordmark={false} className="mt-0.5" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B84229]">
                Editorial &amp; Recipe Testing
              </p>
              <h2
                id="editorial-team-heading"
                className="mt-1 font-serif text-2xl font-bold text-[#0B4F3A]"
              >
                {BRAND_CONFIG.authorName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52524E]">
                {BRAND_CONFIG.authorBio}
              </p>
              <ul className="mt-4 grid gap-2 text-xs text-[#222222] sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8B85C]" aria-hidden="true" />
                  US &amp; Metric conversions built in
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8B85C]" aria-hidden="true" />
                  USDA FoodData Central estimates
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8B85C]" aria-hidden="true" />
                  Verified safe internal temperatures
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8B85C]" aria-hidden="true" />
                  Everyday US grocery ingredients
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={BRAND_CONFIG.pinterestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0B4F3A] px-5 py-3 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829] transition-colors"
          >
            Follow {BRAND_CONFIG.pinterestHandle}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/contact/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact/');
            }}
            className="inline-flex items-center gap-2 border border-[#0B4F3A]/25 bg-[#FFFCF4] px-5 py-3 text-sm font-medium text-[#0B4F3A] hover:border-[#0B4F3A] transition-colors"
          >
            Contact our kitchen
          </a>
        </div>
      </div>
    </>
  );
}

export function ContactPage({ onNavigate }: NavProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Recipe question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email address, and a message.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`[Golden Fork Recipes] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${BRAND_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact | Golden Fork Recipes"
        description="Get in touch with Golden Fork Recipes for recipe questions, ingredient substitutions, corrections, or collaboration inquiries."
        canonicalPath="/contact/"
      />

      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B84229]">
          Get in Touch
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B4F3A]">Contact Us</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#52524E]">
          Have a question about a recipe, noticed a substitution you want to share, or interested in
          working together? Email us directly or prepare a message below.
        </p>

        <div className="mt-8 grid gap-4 border-y border-[#0B4F3A]/14 py-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B4F3A]">
              Direct Email
            </p>
            <a
              href={`mailto:${BRAND_CONFIG.contactEmail}`}
              className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#222222] underline decoration-[#E8B85C] underline-offset-4 hover:text-[#0B4F3A]"
            >
              <Mail className="h-4 w-4 text-[#0B4F3A]" aria-hidden="true" />
              {BRAND_CONFIG.contactEmail}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B4F3A]">
              Pinterest
            </p>
            <a
              href={BRAND_CONFIG.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#222222] underline decoration-[#E8B85C] underline-offset-4 hover:text-[#0B4F3A]"
            >
              {BRAND_CONFIG.pinterestHandle}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {submitted ? (
          <div
            role="status"
            className="mt-8 border border-[#0B4F3A]/20 bg-[#FFFCF4] p-6 text-sm text-[#0B4F3A]"
          >
            <p className="flex items-center gap-2 font-serif text-xl font-bold">
              <Check className="h-5 w-5" aria-hidden="true" />
              Your email draft is ready
            </p>
            <p className="mt-2 leading-relaxed text-[#52524E]">
              If your email app did not open automatically, please send your note directly to{' '}
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                className="font-medium text-[#0B4F3A] underline"
              >
                {BRAND_CONFIG.contactEmail}
              </a>
              . We typically respond within 2–3 business days.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="mt-4 border border-[#0B4F3A]/25 px-4 py-2 text-xs font-medium text-[#0B4F3A] hover:border-[#0B4F3A]"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#222222]">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 min-h-[44px] w-full border border-[#0B4F3A]/25 bg-[#FFFCF4] px-3.5 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#222222]">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[44px] w-full border border-[#0B4F3A]/25 bg-[#FFFCF4] px-3.5 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#222222]">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-[#0B4F3A]/25 bg-[#FFFCF4] px-3.5 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
              >
                <option value="Recipe question">Recipe question</option>
                <option value="Correction or typo">Correction or typo</option>
                <option value="Partnership inquiry">Partnership inquiry</option>
                <option value="Privacy or data request">Privacy or data request</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#222222]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us which recipe you are making or how we can help…"
                className="mt-1.5 w-full border border-[#0B4F3A]/25 bg-[#FFFCF4] p-3.5 text-sm text-[#222222] focus:border-[#0B4F3A] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#B84229]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="min-h-[44px] bg-[#0B4F3A] px-6 py-2.5 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829] transition-colors"
            >
              Open Email Draft
            </button>
            <p className="text-xs text-[#52524E]">
              Submitting opens your default mail client addressed to {BRAND_CONFIG.contactEmail}. For
              data inquiries, review our{' '}
              <a
                href="/privacy/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy/');
                }}
                className="text-[#0B4F3A] underline"
              >
                Privacy Policy
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </>
  );
}

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'disclosure';
  onNavigate?: (path: string) => void;
}

export function LegalPage({ type, onNavigate }: LegalPageProps) {
  const email = BRAND_CONFIG.contactEmail;
  const content = {
    disclosure: {
      title: 'Advertising & Affiliate Disclosure',
      path: '/disclosure/',
      kicker: 'Transparency',
      sections: [
        {
          heading: 'Affiliate Links',
          body: 'Pages on Golden Fork Recipes may include affiliate links to kitchen tools, bakeware, or pantry staples we use and recommend. When you purchase through an affiliate link, Golden Fork Recipes may earn a small commission at no additional cost to you. Affiliate links are marked with rel="sponsored nofollow noopener" and a disclosure appears directly above them on the page.',
        },
        {
          heading: 'Amazon Associates',
          body: 'Golden Fork Recipes is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate, Golden Fork Recipes earns from qualifying purchases made through links on this site (Associates tag: goldenforkrec-20) — at no extra cost to you. Amazon links on recipe pages open Amazon search results so you can choose the size and brand that fit your kitchen; we do not display Amazon prices or availability, which can change at any time.',
        },
        {
          heading: 'Display Advertising',
          body: 'Golden Fork Recipes works with display advertising partners (such as Google AdSense or Mediavine Journey) to keep our recipes free to read, save, and print. Advertising spaces are reserved in advance to prevent page layout shifts while you cook.',
        },
        {
          heading: 'Editorial Independence',
          body: 'All recipes, ingredient ratios, and substitution notes are written independently for busy home cooks. Partner relationships never influence cooking instructions, temperatures, or recipe ratings.',
        },
        {
          heading: 'Questions',
          body: `If you have questions about a disclosure or sponsorship, contact us at ${email}.`,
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
          body: 'Golden Fork Recipes does not require visitors to create an account. Ingredient checklist states and your cookie notice selection are stored locally inside your browser using localStorage and never leave your device. If you email us directly, we receive your name, email address, and message content.',
        },
        {
          heading: 'Cookies, Analytics & Advertising Partners',
          body: 'We may use standard cookies and privacy-conscious analytics tools (such as Google Analytics 4 and Pinterest Tag) as well as third-party advertising partners to understand popular recipe pages and fund free recipe content. You can select "Essential only" in our cookie notice or disable cookies anytime in your browser settings.',
        },
        {
          heading: 'Data Retention',
          body: 'Local browser data stays on your device until you clear your browser storage. Email inquiries sent to our kitchen team are retained only as long as necessary to answer your question or maintain business correspondence records.',
        },
        {
          heading: 'Your Rights & Choices',
          body: `Depending on your jurisdiction (including California/CCPA and EEA/GDPR), you have the right to request access to, correction of, or deletion of personal information we hold about you, as well as the right to opt out of non-essential cookies or targeted advertising. Email ${email} to submit any privacy request.`,
        },
        {
          heading: 'Contact for Privacy Requests',
          body: `Golden Fork Recipes — Email: ${email}`,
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
          body: 'All original recipe copy, photography, and visual artwork on Golden Fork Recipes are copyright © 2026 Golden Fork Recipes. You are welcome to cook from, print, bookmark, and share links to our recipe pages on Pinterest or social media. You may not republish full recipe instructions or images on another website without written permission.',
        },
        {
          heading: 'Nutrition Estimates Disclaimer',
          body: 'Nutrition values shown on recipe cards are calculated estimates based on standard USDA FoodData Central ingredient values per serving. Actual values vary with ingredient brands and portion sizes. Nutrition figures are informational estimates only and not medical, dietary, or allergy advice.',
        },
        {
          heading: 'Food Safety & Liability',
          body: 'Always verify safe internal cooking temperatures (165°F / 74°C for poultry and 160°F / 71°C for ground beef) with an instant-read thermometer. Golden Fork Recipes is not liable for kitchen outcomes, allergic reactions, or foodborne illness.',
        },
        {
          heading: 'Governing Law',
          body: 'These Terms of Use are governed by the applicable laws of the United States, without regard to conflict-of-law principles. By using this site, you agree to these terms and our Privacy Policy.',
        },
        {
          heading: 'Contact',
          body: `For copyright, licensing, or Terms inquiries, contact Golden Fork Recipes at ${email}.`,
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
        <p className="mt-2 text-xs text-[#52524E]">Last updated December 30, 2026</p>

        <div className="mt-8 space-y-8 border-t border-[#0B4F3A]/14 pt-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-bold text-[#222222]">{section.heading}</h2>
              <p className="mt-2.5 text-sm leading-[1.8] text-[#52524E]">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 border-t border-[#0B4F3A]/14 pt-6 text-sm text-[#52524E]">
          Need to reach us? Visit our{' '}
          <a
            href="/contact/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/contact/');
              }
            }}
            className="font-medium text-[#0B4F3A] underline decoration-[#E8B85C] underline-offset-4 hover:text-[#D95336]"
          >
            Contact page
          </a>{' '}
          or email{' '}
          <a href={`mailto:${email}`} className="font-medium text-[#0B4F3A] underline">
            {email}
          </a>
          .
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
          The recipe link may have moved or is no longer available. Search below or explore our
          recipe boards.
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
