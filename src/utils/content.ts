/**
 * @file src/utils/content.ts
 * @description Safely queries content collections, including empty optional collections.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ContentCollection } from './content-paths';

const contentFiles = import.meta.glob('/src/content/**/*.md');

export async function getContentCollection<K extends ContentCollection>(
  collection: K,
): Promise<CollectionEntry<K>[]> {
  const prefix = `/src/content/${collection}/`;
  if (!Object.keys(contentFiles).some((file) => file.startsWith(prefix))) return [];
  return getCollection(collection);
}
