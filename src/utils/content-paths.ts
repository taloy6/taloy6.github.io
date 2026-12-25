/**
 * @file src/utils/content-paths.ts
 * @description Resolves content locales, slugs, canonical routes, and translations.
 */
import type { CollectionEntry } from 'astro:content';
import type { Locale } from './locale';

export type ContentCollection = 'essays' | 'notes' | 'diary';
export type ContentEntry =
  | CollectionEntry<'essays'>
  | CollectionEntry<'notes'>
  | CollectionEntry<'diary'>;

function getContentIdLocale(id: string): Locale | undefined {
  const filename = id.split('/').at(-1) ?? '';
  const suffix = filename.match(/-(zh|en)$/)?.[1];
  return suffix === 'zh' || suffix === 'en' ? suffix : undefined;
}

export function getContentLocale(id: string): Locale {
  return getContentIdLocale(id) ?? 'zh';
}

export function getLocalizedContentId(id: string): string {
  return id.replace(/-(?:zh|en)$/, '');
}

export function getContentHref(collection: ContentCollection, id: string): string {
  const localePrefix = getContentLocale(id) === 'en' ? '/en' : '';
  const route =
    collection === 'essays'
      ? 'blog'
      : collection === 'notes'
        ? 'library/notes'
        : 'diary';

  return `${localePrefix}/${route}/${getLocalizedContentId(id)}`;
}

export function getAlternateContentHref(
  entry: ContentEntry,
  entries: readonly ContentEntry[],
): string | undefined {
  const { translationKey } = entry.data;
  const localizedId = getLocalizedContentId(entry.id);

  const alternate = entries.find(
    (candidate) =>
      candidate.collection === entry.collection &&
      candidate.id !== entry.id &&
      (translationKey
        ? candidate.data.translationKey === translationKey
        : getLocalizedContentId(candidate.id) === localizedId) &&
      getContentLocale(candidate.id) !== getContentLocale(entry.id),
  );

  return alternate ? getContentHref(alternate.collection, alternate.id) : undefined;
}
