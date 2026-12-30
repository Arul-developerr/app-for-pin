/**
 * Build-time prerendering: renders every public route to static HTML so
 * crawlers and Pinterest see the correct title/meta/canonical/OG tags,
 * Recipe/Breadcrumb/FAQ JSON-LD, and real body content in the initial
 * HTML instead of an empty SPA shell.
 *
 * Runs after `vite build` (see package.json "build" script). Uses
 * dist/index.html as the template and writes dist/<route>/index.html
 * per route, plus dist/404.html and a generated dist/sitemap.xml.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { BRAND_CONFIG, CATEGORIES, getCategoryName } from '../src/data/categories';
import { ALL_RECIPES } from '../src/data/recipes';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildRecipeJsonLd,
  getPublishedRecipes,
} from '../src/utils/recipeLogic';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

interface RouteSeo {
  /** URL path with trailing slash, e.g. "/recipes/best-brookies/" ("/404" for 404.html). */
  routePath: string;
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: Array<Record<string, unknown>>;
  /** Sitemap priority; omit to exclude from sitemap (404). */
  sitemapPriority?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function absoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//i.test(pathOrUrl)
    ? pathOrUrl
    : `${BRAND_CONFIG.siteUrl}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function buildRoutes(): RouteSeo[] {
  const routes: RouteSeo[] = [
    {
      routePath: '/',
      title: 'Golden Fork Recipes | Easy Dinner & Dessert Recipes',
      description:
        'Easy family dinners, slow cooker meals, air fryer favorites, and simple desserts for busy home cooks. Every Pinterest Pin paired with its own recipe page.',
      canonicalPath: '/',
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '1.0',
    },
    {
      routePath: '/recipes/',
      title: 'Recipe Archive | Golden Fork Recipes',
      description:
        'Search and filter every published dinner, slow cooker, air fryer, healthy, dessert, and baking recipe from Golden Fork Recipes.',
      canonicalPath: '/recipes/',
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '0.9',
    },
    {
      routePath: '/about/',
      title: 'About | Golden Fork Recipes',
      description:
        'Learn how Golden Fork Recipes creates approachable family dinners, desserts, and baking recipes—with every Pinterest Pin paired to its own clean page.',
      canonicalPath: '/about/',
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '0.7',
    },
    {
      routePath: '/contact/',
      title: 'Contact | Golden Fork Recipes',
      description:
        'Get in touch with Golden Fork Recipes for recipe questions, ingredient substitutions, corrections, or collaboration inquiries.',
      canonicalPath: '/contact/',
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '0.7',
    },
    {
      routePath: '/disclosure/',
      title: 'Advertising & Affiliate Disclosure | Golden Fork Recipes',
      description: 'Advertising & Affiliate Disclosure for Golden Fork Recipes.',
      canonicalPath: '/disclosure/',
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '0.4',
    },
    {
      routePath: '/privacy/',
      title: 'Privacy Policy | Golden Fork Recipes',
      description: 'Privacy Policy for Golden Fork Recipes.',
      canonicalPath: '/privacy/',
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '0.4',
    },
    {
      routePath: '/terms/',
      title: 'Terms of Use | Golden Fork Recipes',
      description: 'Terms of Use for Golden Fork Recipes.',
      canonicalPath: '/terms/',
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '0.4',
    },
  ];

  for (const category of CATEGORIES) {
    routes.push({
      routePath: `/categories/${category.slug}/`,
      title: `${category.name} | Golden Fork Recipes`,
      description: category.description,
      canonicalPath: `/categories/${category.slug}/`,
      ogType: 'website',
      ogImage: BRAND_CONFIG.heroOgImage,
      jsonLd: [],
      sitemapPriority: '0.85',
    });
  }

  for (const recipe of getPublishedRecipes(ALL_RECIPES)) {
    const canonicalPath = `/recipes/${recipe.slug}/`;
    const canonicalUrl = `${BRAND_CONFIG.siteUrl}${canonicalPath}`;
    const categoryHref = `/categories/${recipe.category}/`;
    routes.push({
      routePath: canonicalPath,
      title: `${recipe.title} | Golden Fork Recipes`,
      description: recipe.description,
      canonicalPath,
      ogType: 'article',
      ogImage: recipe.heroImage ?? BRAND_CONFIG.heroOgImage,
      jsonLd: [
        ...(!recipe.isRoundup ? [buildRecipeJsonLd(recipe, canonicalUrl)] : []),
        buildBreadcrumbJsonLd([
          { name: 'Home', url: `${BRAND_CONFIG.siteUrl}/` },
          { name: getCategoryName(recipe.category), url: `${BRAND_CONFIG.siteUrl}${categoryHref}` },
          { name: recipe.title, url: canonicalUrl },
        ]),
        ...(recipe.faqs && recipe.faqs.length > 0 ? [buildFaqJsonLd(recipe.faqs)] : []),
      ],
      sitemapPriority: recipe.isRoundup ? '0.85' : '0.9',
    });
  }

  routes.push({
    routePath: '/404',
    title: 'Page Not Found | Golden Fork Recipes',
    description: 'Search Golden Fork Recipes or browse our eight recipe boards.',
    canonicalPath: '/404',
    ogType: 'website',
    ogImage: BRAND_CONFIG.heroOgImage,
    jsonLd: [],
  });

  return routes;
}

/** Replace a meta tag's content, or insert it before </head> if missing. */
function setMeta(html: string, attr: 'name' | 'property', key: string, content: string): string {
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
  const pattern = new RegExp(`<meta\\s+[^>]*${attr}="${key}"[^>]*>`, 'i');
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function renderRoute(template: string, route: RouteSeo): string {
  const canonicalUrl = `${BRAND_CONFIG.siteUrl}${route.canonicalPath}`;
  const ogImage = absoluteUrl(route.ogImage);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = setMeta(html, 'name', 'description', route.description);
  html = setMeta(html, 'property', 'og:title', route.title);
  html = setMeta(html, 'property', 'og:description', route.description);
  html = setMeta(html, 'property', 'og:type', route.ogType);
  html = setMeta(html, 'property', 'og:url', canonicalUrl);
  html = setMeta(html, 'property', 'og:image', ogImage);
  html = setMeta(html, 'name', 'twitter:title', route.title);
  html = setMeta(html, 'name', 'twitter:description', route.description);
  html = setMeta(html, 'name', 'twitter:image', ogImage);
  html = setMeta(html, 'name', 'pinterest-rich-pin', 'true');

  const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;
  if (/<link\s+[^>]*rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link\s+[^>]*rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    html = html.replace('</head>', `    ${canonicalTag}\n  </head>`);
  }

  if (route.jsonLd.length > 0) {
    const scripts = route.jsonLd
      .map(
        (payload) =>
          `    <script type="application/ld+json" data-gf-dynamic-schema="true">${JSON.stringify(
            payload
          ).replace(/</g, '\\u003c')}</script>`
      )
      .join('\n');
    html = html.replace('</head>', `${scripts}\n  </head>`);
  }

  const body = renderToString(<App initialPath={route.routePath} />);
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html template is missing <div id="root"></div>');
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html;
}

function buildSitemap(routes: RouteSeo[]): string {
  const urls = routes
    .filter((route) => route.sitemapPriority)
    .map(
      (route) =>
        `  <url><loc>${BRAND_CONFIG.siteUrl}${route.routePath}</loc><priority>${route.sitemapPriority}</priority></url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function main(): void {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing ${templatePath} — run vite build before prerendering.`);
  }
  const template = fs.readFileSync(templatePath, 'utf8');
  const routes = buildRoutes();

  for (const route of routes) {
    const html = renderRoute(template, route);
    const outPath =
      route.routePath === '/404'
        ? path.join(distDir, '404.html')
        : path.join(distDir, route.routePath, 'index.html');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html);
    console.log(`prerendered ${route.routePath} -> ${path.relative(rootDir, outPath)}`);
  }

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemap(routes));
  console.log(`generated sitemap.xml with ${routes.filter((r) => r.sitemapPriority).length} URLs`);
}

main();
