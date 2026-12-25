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

export function getContentLocale(id: string): Locale {
  const firstSegment = id.split('/')[0];
  return firstSegment === 'en' ? 'en' : 'zh';
}

export function getLocalizedContentId(id: string): string {
  const [firstSegment, ...remainingSegments] = id.split('/');
  return firstSegment === 'en' || firstSegment === 'zh'
    ? remainingSegments.join('/')
    : id;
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
  if (!translationKey) return undefined;

  const alternate = entries.find(
    (candidate) =>
      candidate.collection === entry.collection &&
      candidate.data.translationKey === translationKey &&
      getContentLocale(candidate.id) !== getContentLocale(entry.id),
  );

  return alternate ? getContentHref(alternate.collection, alternate.id) : undefined;
}
