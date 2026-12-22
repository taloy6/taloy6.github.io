export const meMeta = {
  title: 'About Daniers',
  description: 'Who am I online & what have I done?',
  tags: ['Writing', 'Security', 'Programming', 'Learning', 'Life'],
  created: '2026-12-19',
  modified: 'now',
  metrics: [
    { label: 'finished', value: 0 },
    { label: 'writing', value: 1 },
    { label: 'archive', value: 0 },
  ],
};

export const meSections = [
  {
    title: 'Personal',
    body: 'I am Daniers. This site is my public notebook: notes on security, programming, learning, and life — things I am still trying to understand.',
    links: [],
  },
  {
    title: 'Writing',
    body: 'Longer essays and research notes are indexed on the',
    links: [
      { label: 'blog', href: '/blog' },
      { label: 'recent updates', href: '/new' },
      { label: 'library', href: '/library' },
    ],
  },
  {
    title: 'Contact',
    body: 'Email: ',
    links: [{ label: 'daniers@tuta.io', href: 'mailto:daniers@tuta.io' }],
  },
];