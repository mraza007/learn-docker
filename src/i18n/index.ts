import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { zhTW } from './zh-TW';

export type Locale = 'en' | 'zh-TW';

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: 'en',
      setLocale: (locale) => set({ locale }),
    }),
    { name: 'docker-tutorial-locale' }
  )
);

type Vars = Record<string, string | number>;

// The English text is the key, so anything untranslated falls back to English.
export function useT() {
  const locale = useLocaleStore((state) => state.locale);

  return (text: string, vars: Vars = {}) =>
    (locale === 'zh-TW' ? zhTW[text] ?? text : text).replace(
      /\{(\w+)\}/g,
      (match, name) => String(vars[name] ?? match)
    );
}
