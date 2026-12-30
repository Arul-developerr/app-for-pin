import { ExternalLink, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../data/categories';

export function NewsletterBox() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-y border-[#0B4F3A]/14 bg-[#F7EED6] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B4F3A]">
          Stay Connected
        </p>
        <h2
          id="newsletter-heading"
          className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#222222]"
        >
          Save new weeknight dinners &amp; bakes first
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
          We publish fresh family recipes across eight organized Pinterest boards every week. Follow{' '}
          {BRAND_CONFIG.pinterestHandle} for daily Pin drops, or email our kitchen team with a
          recipe request.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={BRAND_CONFIG.pinterestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#0B4F3A] px-5 py-2.5 text-sm font-medium text-[#FFF8E7] hover:bg-[#073829] transition-colors"
          >
            Follow on Pinterest
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${BRAND_CONFIG.contactEmail}?subject=Recipe%20Request`}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#0B4F3A]/25 bg-[#FFFCF4] px-5 py-2.5 text-sm font-medium text-[#0B4F3A] hover:border-[#0B4F3A] transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {BRAND_CONFIG.contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
