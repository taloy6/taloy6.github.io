export const SITE = {
  name: "NeoDaniers’s Blog",
  shortName: "NeoDaniers",
  author: "袁思鹏",
  description:
    "袁思鹏的笔记：嵌入式视觉、边缘 AI、图形渲染，以及关于写作与阅读的零散想法。",
  url: "https://taloy6.github.io",
  github: "https://github.com/taloy6/taloy6.github.io",
  locale: "zh-CN",
};

export const NAV = [
  { label: "Notes", href: "/" },
  { label: "Tags", href: "/tag/" },
  { label: "About", href: "/about/" },
];

/** "2026-12-18" — stable, locale-independent. */
export function formatDate(date: Date | undefined): string {
  if (!date) return "";
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function yearOf(date: Date | undefined): string {
  return date ? String(date.getUTCFullYear()) : "Undated";
}

/** Reading statistics that work for mixed CJK / Latin prose. */
export function readingStats(text: string): { words: number; minutes: number } {
  const cjk = text.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g)?.length ?? 0;
  const latin = text.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g)?.length ?? 0;
  const words = cjk + latin;
  const minutes = Math.max(1, Math.round(cjk / 350 + latin / 220));
  return { words, minutes };
}

export function slugifyTag(tag: string): string {
  return encodeURIComponent(
    tag
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-"),
  );
}

/** Newest first; undated notes sink to the bottom. */
export function sortNotes<
  T extends { data: { date?: Date } },
>(notes: T[]): T[] {
  return [...notes].sort(
    (a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0),
  );
}

/** Title used everywhere a note is listed. */
export function noteTitle(entry: {
  id: string;
  body?: string;
  data: { title?: string };
}): string {
  return entry.data.title ?? firstHeading(entry.body) ?? `Note ${entry.id}`;
}

/** First `# heading` in a Markdown body, used as a title fallback. */
export function firstHeading(body: string | undefined): string | undefined {
  if (!body) return undefined;
  const match = body.match(/^\s*#\s+(.+)$/m);
  return match ? match[1].trim() : undefined;
}

export function stripMarkdown(body: string | undefined): string {
  if (!body) return "";
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}\s+|>\s?|[-*+]\s+|\d+\.\s+)/gm, " ")
    .replace(/[*_~]/g, "");
}
