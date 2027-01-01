import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ArchivePage } from './pages/ArchivePage';
import { CategoryPage } from './pages/CategoryPage';
import { AboutPage, ContactPage, LegalPage, NotFoundPage } from './pages/EditorialPages';
import { HomePage } from './pages/HomePage';
import { RecipeDetailPage } from './pages/RecipeDetailPage';
import { parseRoute } from './utils/recipeLogic';

interface LocationState {
  pathname: string;
  search: string;
}

function getLocationState(): LocationState {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '' };
  }
  return { pathname: window.location.pathname, search: window.location.search };
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [location, setLocation] = useState<LocationState>(() =>
    initialPath ? { pathname: initialPath, search: '' } : getLocationState()
  );

  useEffect(() => {
    const onPopState = () => {
      setLocation(getLocationState());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [pathname, rawSearch] = to.split('?');
    const search = rawSearch ? `?${rawSearch}` : '';
    window.history.pushState({}, '', `${pathname}${search}`);
    setLocation({ pathname, search });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const route = parseRoute(location.pathname);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF8E7] text-[#222222]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#0B4F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFF8E7]"
      >
        Skip to content
      </a>

      <Header currentPath={location.pathname} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'archive' && <ArchivePage search={location.search} onNavigate={navigate} />}
        {route.page === 'category' && route.slug && (
          <CategoryPage slug={route.slug} onNavigate={navigate} />
        )}
        {route.page === 'recipe' && route.slug && (
          <RecipeDetailPage slug={route.slug} onNavigate={navigate} />
        )}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
        {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
        {route.page === 'privacy' && <LegalPage type="privacy" onNavigate={navigate} />}
        {route.page === 'terms' && <LegalPage type="terms" onNavigate={navigate} />}
        {route.page === 'disclosure' && <LegalPage type="disclosure" onNavigate={navigate} />}
        {route.page === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      <CookieBanner onNavigate={navigate} />
      <Analytics />
    </div>
  );
}
