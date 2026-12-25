/**
 * @file src/utils/content-page-paths.ts
 * @description Builds localized static route props for all content collections.
 */
import type { Backlink } from './backlinks';
import { createBacklinksIndex } from './backlinks';
import { getContentCollection } from './content';
import {
  getAlternateContentHref,
  getContentHref,
  getContentLocale,
  getLocalizedContentId,
  type ContentCollection,
  type ContentEntry,
} from './content-paths';
import type { Locale } from './locale';

type ContentPath = {
  params: { slug: string };
  props: {
    kind: 'content';
    post: ContentEntry;
    locale: Locale;
    alternateUrl: string | undefined;
    backlinks: Backlink[];
  };
};

type LegacyEnglishPath = {
  params: { slug: string };
  props: { kind: 'redirect'; redirectTo: string };
};

export function getLocalizedContentPaths(
  collection: ContentCollection,
  locale: 'en',
): Promise<ContentPath[]>;
export function getLocalizedContentPaths(
  collection: ContentCollection,
  locale: 'zh',
): Promise<Array<ContentPath | LegacyEnglishPath>>;
export async function getLocalizedContentPaths(
  collection: ContentCollection,
  locale: Locale,
) {
  const [essays, notes, diary] = await Promise.all([
    getContentCollection('essays'),
    getContentCollection('notes'),
    getContentCollection('diary'),
  ]);
  const entries: ContentEntry[] = [...essays, ...notes, ...diary];
  const backlinksIndex = createBacklinksIndex(entries);

  const localizedEntries = entries.filter(
    (entry) => entry.collection === collection && getContentLocale(entry.id) === locale,
  );
  const localizedPaths: ContentPath[] = localizedEntries.map((post) => ({
    params: { slug: getLocalizedContentId(post.id) },
    props: {
      kind: 'content',
      post,
      locale,
      alternateUrl: getAlternateContentHref(post, entries),
      backlinks: backlinksIndex[getContentHref(post.collection, post.id)] ?? [],
    },
  }));

  if (locale !== 'zh') return localizedPaths;

  const localizedIds = new Set(localizedEntries.map((entry) => getLocalizedContentId(entry.id)));
  const legacyEnglishPaths: LegacyEnglishPath[] = entries
    .filter(
      (entry) =>
        entry.collection === collection &&
        getContentLocale(entry.id) === 'en' &&
        !localizedIds.has(getLocalizedContentId(entry.id)),
    )
    .map((entry) => ({
      params: { slug: getLocalizedContentId(entry.id) },
      props: { kind: 'redirect' as const, redirectTo: getContentHref(entry.collection, entry.id) },
    }));

  return [...localizedPaths, ...legacyEnglishPaths];
}
