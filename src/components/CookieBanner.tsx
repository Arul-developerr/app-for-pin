import { useEffect, useState } from 'react';

const COOKIE_KEY = 'gf-cookie-notice-ack';

interface CookieBannerProps {
  onNavigate: (path: string) => void;
}

export function CookieBanner({ onNavigate }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  const handleDismiss = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl border border-[#0B4F3A]/20 bg-[#FFFCF4] p-4 shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-5 no-print"
    >
      <p className="text-xs leading-relaxed text-[#52524E]">
        We use local browser storage to save your ingredient checkboxes and cookie preferences.{' '}
        <a
          href="/privacy/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/privacy/');
          }}
          className="font-medium text-[#0B4F3A] underline underline-offset-2 hover:text-[#D95336]"
        >
          Privacy Policy
        </a>
      </p>
      <div className="mt-3 flex shrink-0 items-center gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => handleDismiss('essential')}
          className="min-h-[34px] border border-[#0B4F3A]/25 px-3 text-xs font-medium text-[#0B4F3A] hover:border-[#0B4F3A] transition-colors"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => handleDismiss('accepted')}
          className="min-h-[34px] bg-[#0B4F3A] px-3.5 text-xs font-medium text-[#FFF8E7] hover:bg-[#073829] transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
