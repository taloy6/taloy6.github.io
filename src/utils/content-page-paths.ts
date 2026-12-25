/**
 * @file src/utils/content-page-paths.ts
 * @description Builds localized static route props for all content collections.
 */
import { getCollection } from 'astro:content';
import { createBacklinksIndex } from './backlinks';
import {
  getAlternateContentHref,
  getContentHref,
  getContentLocale,
  getLocalizedContentId,
  type ContentCollection,
  type ContentEntry,
} from './content-paths';
import type { Locale } from './locale';

export async function getLocalizedContentPaths(
  collection: ContentCollection,
  locale: Locale,
) {
  const [essays, notes, diary] = await Promise.all([
    getCollection('essays'),
    getCollection('notes'),
    getCollection('diary'),
  ]);
  const entries: ContentEntry[] = [...essays, ...notes, ...diary];
  const backlinksIndex = createBacklinksIndex(entries);

  return entries
    .filter((entry) => entry.collection === collection && getContentLocale(entry.id) === locale)
    .map((post) => ({
      params: { slug: getLocalizedContentId(post.id) },
      props: {
        post,
        locale,
        alternateUrl: getAlternateContentHref(post, entries),
        backlinks: backlinksIndex[getContentHref(post.collection, post.id)] ?? [],
      },
    }));
}
