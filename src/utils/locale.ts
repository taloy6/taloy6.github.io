/**
 * @file src/utils/locale.ts
 * @description Locale types and validation shared by routes and content tooling.
 */
export const locales = ['zh', 'en'] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}
