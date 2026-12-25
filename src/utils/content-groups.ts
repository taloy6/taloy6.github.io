/**
 * @file src/utils/content-groups.ts
 * @description 内容分组工具；按首级路径将集合条目分组并按日期排序。
 */
interface DatedContent {
  id: string;
  data: {
    date: string;
  };
}

export function groupEntriesByFirstPathSegment<T extends DatedContent>(entries: readonly T[]) {
  const groups = new Map<string, T[]>();
  const sortedEntries = [...entries].sort((a, b) => b.data.date.localeCompare(a.data.date));

  for (const entry of sortedEntries) {
    const segments = entry.id.split('/');
    const key = (segments[0] === 'en' || segments[0] === 'zh' ? segments[1] : segments[0]) ?? entry.id;
    const groupEntries = groups.get(key) ?? [];
    groupEntries.push(entry);
    groups.set(key, groupEntries);
  }

  return [...groups].map(([key, groupEntries]) => ({ key, entries: groupEntries }));
}
