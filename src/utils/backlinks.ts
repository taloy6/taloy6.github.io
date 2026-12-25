/**
 * @file src/utils/backlinks.ts
 * @description 反向链接工具；扫描站内 Markdown 链接并生成文章反向引用索引。
 */
import type { CollectionEntry } from 'astro:content';

type ContentEntry =
  | CollectionEntry<'essays'>
  | CollectionEntry<'notes'>
  | CollectionEntry<'diary'>;

export interface Backlink {
  sourceTitle: string;
  sourceHref: string;
  context: string;
}

const markdownLinkPattern = /\[([^\]]+)\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g;

function getEntryHref(entry: ContentEntry) {
  if (entry.collection === 'essays') {
    return `/blog/${entry.id}`;
  }

  if (entry.collection === 'notes') {
    return `/library/notes/${entry.id}`;
  }

  return `/diary/${entry.id}`;
}

function getContentTargetHref(href: string) {
  const pathname = href.split(/[?#]/, 1)[0];
  const isNote = pathname?.startsWith('/library/notes/');
  const route = isNote ? 'library/notes' : pathname?.match(/^\/(blog|diary)\//)?.[1];

  if (!route || !pathname) {
    return undefined;
  }

  const id = pathname.slice(route.length + 2).replace(/\/+$/, '');
  return `/${route}/${id}`;
}

function cleanContext(markdown: string) {
  const text = markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g, '$1')
    .replace(/[`*_>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return text.length > 180 ? `${text.slice(0, 177).trimEnd()}...` : text;
}

function getParagraph(body: string, index: number, length: number) {
  const start = body.lastIndexOf('\n\n', index) + 2;
  const nextParagraph = body.indexOf('\n\n', index + length);
  const end = nextParagraph === -1 ? body.length : nextParagraph;

  return cleanContext(body.slice(start, end));
}

export function createBacklinksIndex(entries: readonly ContentEntry[]) {
  const entryHrefs = new Set(entries.map(getEntryHref));
  const index: Record<string, Backlink[]> = {};

  for (const entry of entries) {
    index[getEntryHref(entry)] = [];
  }

  for (const source of entries) {
    const body = source.body;
    if (!body) continue;

    for (const match of body.matchAll(markdownLinkPattern)) {
      const targetHref = getContentTargetHref(match[2]);

      if (!targetHref || targetHref === getEntryHref(source) || !entryHrefs.has(targetHref)) {
        continue;
      }

      const backlinks = index[targetHref];
      const matchIndex = match.index;

      if (backlinks && matchIndex !== undefined) {
        backlinks.push({
          sourceTitle: source.data.title ?? source.data.date,
          sourceHref: getEntryHref(source),
          context: getParagraph(body, matchIndex, match[0].length),
        });
      }
    }
  }

  return index;
}
