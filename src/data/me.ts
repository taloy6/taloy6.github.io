interface MeSection {
  title: string;
  body: string;
  links: { label: string; href: string }[];
}

export const meMeta = {
  title: 'About Daniers',
  description: 'You don’t have to understand me, just care about my words.',
  tags: ['Writing', 'Security', 'Programming', 'Learning', 'Life'],
  created: '2026-12-19',
  modified: 'now',
  metrics: [
    { label: 'finished', value: 0 },
    { label: 'writing', value: 1 },
    { label: 'archive', value: 0 },
  ],
};

export const meSections: MeSection[] = [];
