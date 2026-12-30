import { BRAND_CONFIG, CATEGORIES } from '../data/categories';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkTo = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0B4F3A] text-[#FFF8E7] no-print">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <div className="flex items-center">
              <BrandMark size={48} onDark />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FFF8E7]/82">
              {BRAND_CONFIG.tagline}. US measurements first, practical weeknight steps, and every
              Pinterest Pin paired with its own printable recipe page.
            </p>
            <div className="mt-6 flex flex-col items-start gap-2.5">
              <a
                href={BRAND_CONFIG.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#E8B85C] pb-1 text-sm font-medium text-[#E8B85C] hover:text-[#FFF8E7] hover:border-[#FFF8E7] transition-colors"
              >
                Pinterest {BRAND_CONFIG.pinterestHandle}
              </a>
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                className="text-xs text-[#FFF8E7]/78 hover:text-[#E8B85C] transition-colors"
              >
                {BRAND_CONFIG.contactEmail}
              </a>
            </div>
          </div>

          {/* 8 Pinterest Boards / Categories */}
          <div className="lg:col-span-5">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E8B85C]">
              Recipe Boards
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <a
                    href={`/categories/${category.slug}/`}
                    onClick={(e) => linkTo(e, `/categories/${category.slug}/`)}
                    className="text-sm text-[#FFF8E7]/86 hover:text-[#E8B85C] transition-colors"
                  >
                    {category.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Site & Legal Links */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E8B85C]">
              Publication
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/recipes/"
                  onClick={(e) => linkTo(e, '/recipes/')}
                  className="text-[#FFF8E7]/86 hover:text-[#E8B85C] transition-colors"
                >
                  All Recipes
                </a>
              </li>
              <li>
                <a
                  href="/about/"
                  onClick={(e) => linkTo(e, '/about/')}
                  className="text-[#FFF8E7]/86 hover:text-[#E8B85C] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/contact/"
                  onClick={(e) => linkTo(e, '/contact/')}
                  className="text-[#FFF8E7]/86 hover:text-[#E8B85C] transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/disclosure/"
                  onClick={(e) => linkTo(e, '/disclosure/')}
                  className="text-[#FFF8E7]/86 hover:text-[#E8B85C] transition-colors"
                >
                  Disclosure
                </a>
              </li>
              <li>
                <a
                  href="/privacy/"
                  onClick={(e) => linkTo(e, '/privacy/')}
                  className="text-[#FFF8E7]/86 hover:text-[#E8B85C] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms/"
                  onClick={(e) => linkTo(e, '/terms/')}
                  className="text-[#FFF8E7]/86 hover:text-[#E8B85C] transition-colors"
                >
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#FFF8E7]/15 pt-8 text-xs text-[#FFF8E7]/72 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Golden Fork Recipes. All rights reserved.</p>
          <p>Nutrition figures are estimates only and not medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
