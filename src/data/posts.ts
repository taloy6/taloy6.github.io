export interface Post {
  title: string;
  date: string;
  href: string;
}

// Keep dates in YYYY-MM-DD form so both indexes can sort and group them.
export const blogPosts: Post[] = [
  {
    title: 'The first test post',
    date: '2026-12-19',
    href: '/blog/2026/test-post',
  },
];

export const changelogPosts: Post[] = [
  {
    title: 'Comics: “Buduckan”, “Oreonager”, “That Face”',
    date: '2026-11-12',
    href: '/blog/2026/buduckan',
  },
  {
    title: '“She’s She, and I’m I” &, Claude-5.1-Fable & Gwern 2026',
    date: '2026-10-28',
    href: '/blog/2026/shes-she',
  },
  {
    title: 'Samon: a Zen sand garden puzzle game',
    date: '2026-10-15',
    href: '/blog/2026/samon',
  },
  {
    title: 'Comics: “Cooking With Butter”',
    date: '2026-10-03',
    href: '/blog/2026/cooking-with-butter',
  },
];
