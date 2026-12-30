import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/categories';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Recipes', href: '/recipes/' },
  { label: 'Dinners', href: '/categories/easy-dinner-recipes/' },
  { label: 'Desserts', href: '/categories/easy-dessert-recipes/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#0B4F3A]/12 bg-[#FFF8E7]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Golden Fork Recipes home"
          className="flex shrink-0 items-center py-1 hover:opacity-90 transition-opacity"
        >
          <BrandMark size={44} />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#222222]"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/recipes/'
                ? currentPath.startsWith('/recipes')
                : currentPath === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                  isActive
                    ? 'border-[#0B4F3A] text-[#0B4F3A]'
                    : 'border-transparent hover:border-[#E8B85C] hover:text-[#0B4F3A]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={BRAND_CONFIG.pinterestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-sm bg-[#0B4F3A] px-4 py-2 text-sm font-medium text-[#FFF8E7] whitespace-nowrap shrink-0 hover:bg-[#073829] transition-colors"
          >
            Follow on Pinterest
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden items-center justify-center rounded-sm p-2 text-[#0B4F3A] hover:bg-[#0B4F3A]/8 transition-colors"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#0B4F3A]/12 bg-[#FFF8E7] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-sm px-2 py-2.5 text-base font-medium text-[#222222] hover:bg-[#F7EED6] hover:text-[#0B4F3A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BRAND_CONFIG.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center rounded-sm bg-[#0B4F3A] px-4 py-3 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829]"
            >
              Follow on Pinterest
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
