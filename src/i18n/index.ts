import type { Locale, UIStrings } from '../types/course';
import { en } from './en';
import { ru } from './ru';
import { tr } from './tr';

export const DEFAULT_LOCALE: Locale = 'en';

const STORAGE_KEY = 'difeq-locale';

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeName: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'tr', shortLabel: 'TR', nativeName: 'Türkçe' },
  { code: 'ru', shortLabel: 'RU', nativeName: 'Русский' },
];

const dictionaries: Record<Locale, UIStrings> = {
  en,
  tr,
  ru,
};

function isValidLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'tr' || value === 'ru';
}

export function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(saved)) return saved;
  } catch {
    // Ignore storage access errors (private browsing / sandboxed iframes)
  }
  return DEFAULT_LOCALE;
}

export function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors
  }
}

export function getStrings(locale: Locale = DEFAULT_LOCALE): UIStrings {
  return dictionaries[locale] ?? en;
}
