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
    const key = entry.id.split('/')[0] ?? entry.id;
    const groupEntries = groups.get(key) ?? [];
    groupEntries.push(entry);
    groups.set(key, groupEntries);
  }

  return [...groups].map(([key, groupEntries]) => ({ key, entries: groupEntries }));
}
