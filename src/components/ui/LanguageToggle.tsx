'use client';

import { useEffect } from 'react';
import { useLocaleStore, type Locale } from '@/i18n';

const OPTIONS: { locale: Locale; label: string }[] = [
  { locale: 'en', label: 'EN' },
  { locale: 'zh-TW', label: '繁中' },
];

export function LanguageToggle() {
  const { locale, setLocale } = useLocaleStore();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div
      role="group"
      aria-label="Language / 語言"
      className="absolute top-4 right-4 z-50 flex gap-1 rounded-lg border border-muted/30 bg-surface/80 p-1 backdrop-blur-lg"
    >
      {OPTIONS.map((option) => (
        <button
          key={option.locale}
          type="button"
          lang={option.locale}
          aria-pressed={locale === option.locale}
          onClick={() => setLocale(option.locale)}
          className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
            locale === option.locale
              ? 'bg-primary/20 text-primary'
              : 'text-muted hover:text-text'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
