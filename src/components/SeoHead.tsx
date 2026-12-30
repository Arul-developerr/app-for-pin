import { useEffect } from 'react';
import { BRAND_CONFIG } from '../data/categories';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Array<Record<string, unknown>>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = BRAND_CONFIG.heroImage,
  jsonLd = [],
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const fullUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${canonicalPath}`
        : `${BRAND_CONFIG.siteUrl}${canonicalPath}`;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'pinterest-rich-pin', 'true');

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = fullUrl;

    // Replace dynamic route JSON-LD scripts cleanly
    document.head.querySelectorAll('script[data-gf-dynamic-schema="true"]').forEach((node) => {
      node.remove();
    });

    jsonLd.forEach((payload) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-gf-dynamic-schema', 'true');
      script.textContent = JSON.stringify(payload);
      document.head.appendChild(script);
    });
  }, [title, description, canonicalPath, ogType, ogImage, jsonLd]);

  return null;
}
