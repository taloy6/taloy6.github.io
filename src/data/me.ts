/**
 * @file src/data/me.ts
 * @description ME 页面数据；集中维护标题、个人介绍、联系方式和页面指标。
 */
type MeLink = {
  label: string;
  href: string;
};

type MeContactMethod = {
  introduction: string;
  link: MeLink;
};

type MeSection = {
  title: string;
  image?: string;
  body?: string;
  links?: MeLink[];
  contactMethods?: MeContactMethod[];
};

export const meMeta = {
  title: 'About Daniers',
  description: 'You don’t have to know me, you just need to care about my words.',
  tags: ['Writing', 'Security', 'Programming', 'Learning', 'Life'],
  created: '2026-12-19',
  modified: 'now',
  metrics: [
    { label: 'finished', value: 0 },
    { label: 'writing', value: 1 },
    { label: 'archive', value: 0 },
  ],
};

export const meSections: MeSection[] = [
  {
    title: 'Personal',
    image: 'me-head.png',
    body: [
      'I am Daniers. This site is my public notebook ——',
      'a place to share my thoughts, ideas, and research notes on various topics,',
      'learning, and the parts of life that do not fit neatly into categories.',
      'Most of what is here is unfinished, and that is the point.',
      'Aulus Gellius called his notes "a kind of literary storehouse"—',
      'things jotted down without order, kept so they would not be forgotten.',
      'I think, I write, I record; everything is life.',
      'If you want to know more about me, you can find me on the links below.',
    ].join(' '),
    links: [],
  },
  {
    title: 'Writing',
    body: [
      'Longer essays and research notes are indexed on the blog,',
      'with recent updates listed separately and the library holding',
      'what I am currently reading, quoting, or arguing with.',
      'Writing here is not polished—it is closer to a working file:',
      'security notes, programming fragments, and occasional essays',
      'that grew out of a question I could not put down.',
      'If you only follow one link, make it the recent updates.',
    ].join(' '),
    links: [
      { label: 'blog', href: '/blog' },
      { label: 'recent updates', href: '/new' },
      { label: 'library', href: '/library' },
    ],
  },
  {
    title: 'Contact',
    contactMethods: [
      {
        introduction: 'The fastest way to reach me is by email:',
        link: { label: 'daniers@tuta.io', href: 'mailto:daniers@tuta.io' },
      },
      {
        introduction: 'For my projects and code, visit',
        link: { label: 'GitHub', href: 'https://github.com/taloy6' },
      },
    ],
  },
];