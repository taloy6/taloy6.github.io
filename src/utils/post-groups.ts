import type { Post } from '../data/posts';

const monthNames = [
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
];

function sortNewestFirst<T extends Post>(posts: readonly T[]) {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function groupPostsByYear<T extends Post>(posts: readonly T[]) {
  const groups = new Map<string, T[]>();

  for (const post of sortNewestFirst(posts)) {
    const year = post.date.slice(0, 4);
    const yearPosts = groups.get(year) ?? [];
    yearPosts.push(post);
    groups.set(year, yearPosts);
  }

  return [...groups].map(([year, yearPosts]) => ({
    year,
    posts: yearPosts,
  }));
}

export function groupPostsByMonth<T extends Post>(posts: readonly T[]) {
  const years = new Map<string, Map<number, T[]>>();

  for (const post of sortNewestFirst(posts)) {
    const year = post.date.slice(0, 4);
    const month = Number(post.date.slice(5, 7));
    const months = years.get(year) ?? new Map<number, T[]>();
    const monthPosts = months.get(month) ?? [];

    monthPosts.push(post);
    months.set(month, monthPosts);
    years.set(year, months);
  }

  return [...years].map(([year, months]) => ({
    year,
    months: [...months].map(([month, monthPosts]) => ({
      month,
      label: `${monthNames[month - 1]} ${year}`,
      posts: monthPosts,
    })),
  }));
}

export function formatMonthDay(date: string) {
  return date.slice(5);
}
