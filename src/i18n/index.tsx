import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { setState, useAppState } from '../lib/store';
import { ar } from './ar';
import { en, type Dictionary } from './en';

export type Language = 'en' | 'ar';
export type Localized = Record<Language, string>;

const dictionaries: Record<Language, Dictionary> = { en, ar };

function createI18n(language: Language) {
  // Latin digits in both languages, so distances match signs and phone keypads.
  const locale = language === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
  const unit = (value: number, name: string, unitDisplay: 'short' | 'long' = 'short', maximumFractionDigits = 1) =>
    new Intl.NumberFormat(locale, { style: 'unit', unit: name, unitDisplay, maximumFractionDigits }).format(value);

  return {
    language,
    t: dictionaries[language],
    /** Picks the current language from sample data. */
    pick: (text: Localized) => text[language],
    km: (value: number) => unit(value, 'kilometer'),
    metres: (value: number) => unit(value, 'meter', 'short', 0),
    /** Isolated left-to-right, or Arabic text moves the minus sign after the number. */
    celsius: (value: number) => `\u2066${Math.round(value) || 0}°C\u2069`,
    speed: (kmh: number) => unit(kmh, 'kilometer-per-hour', 'short', 0),
    millimetres: (value: number) => unit(value, 'millimeter'),
    percent: (value: number) => new Intl.NumberFormat(locale, { style: 'percent' }).format(value / 100),
    /** Weekday and date for a calendar date at the trail. */
    day: (iso: string) =>
      new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`)),
    hours: (value: number) => unit(value, 'hour', 'long'),
    /** Metres when close, kilometres when far. */
    distance: (metres: number) =>
      metres < 1000 ? unit(metres, 'meter', 'short', 0) : unit(metres / 1000, 'kilometer', 'short', metres < 100_000 ? 1 : 0),
    ago: (seconds: number) =>
      seconds < 60
        ? new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(-seconds, 'second')
        : seconds < 3600
          ? new Intl.RelativeTimeFormat(locale).format(-Math.floor(seconds / 60), 'minute')
          : new Intl.RelativeTimeFormat(locale).format(-Math.floor(seconds / 3600), 'hour'),
    date: (iso: string) => new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(`${iso}T12:00:00`)),
  };
}

type I18n = ReturnType<typeof createI18n>;
const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const saved = useAppState().language;
  const language: Language = saved ?? (navigator.language.startsWith('ar') ? 'ar' : 'en');
  const value = useMemo(() => createI18n(language), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  return <I18nContext value={value}>{children}</I18nContext>;
}

export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside I18nProvider');
  return value;
}

export const setLanguage = (language: Language) => setState({ language });
