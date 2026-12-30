import { useState } from 'react';
import { Check } from 'lucide-react';

export function NewsletterBox() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-y border-[#0B4F3A]/14 bg-[#F7EED6] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B4F3A]">
          Weekly Recipe Note
        </p>
        <h2
          id="newsletter-heading"
          className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#222222]"
        >
          Easy dinners delivered quietly to your inbox
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
          Three fresh weeknight dinners and one simple bake each Sunday morning. Ready to connect
          with your preferred newsletter provider at launch—zero popups.
        </p>

        {submitted ? (
          <div
            role="status"
            className="mx-auto mt-6 inline-flex items-center gap-2 border border-[#0B4F3A]/25 bg-[#FFFCF4] px-5 py-3 text-sm font-medium text-[#0B4F3A]"
          >
            <Check className="h-4 w-4 shrink-0" />
            <span>You are on the preview list. Thank you for subscribing!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-7 max-w-md">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@example.com"
                autoComplete="email"
                className="min-h-[44px] flex-1 border border-[#0B4F3A]/25 bg-[#FFFCF4] px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#52524E]/65 focus:border-[#0B4F3A] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] bg-[#0B4F3A] px-5 py-2.5 text-sm font-medium text-[#FFF8E7] whitespace-nowrap hover:bg-[#073829] transition-colors"
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-2 text-left text-xs font-medium text-[#B84229]">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
