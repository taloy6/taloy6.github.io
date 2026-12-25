/**
 * @file src/data/library.ts
 * @description Library 分类数据；集中维护卡片编号、主题、描述、插画与链接。
 */
export interface LibraryCategory {
  number: string;
  section: string;
  title: string;
  description: string;
  topics: string[];
  artwork: string;
  href?: string;
  status?: string;
}

// Add a category here; set href when its dedicated archive page exists.
export const libraryCategories: LibraryCategory[] = [
  {
    number: '01',
    section: 'MATHEMATICS',
    title: 'Mathematics',
    description: 'Proofs, worked examples, and the connective tissue between mathematical ideas.',
    topics: ['Algebra', 'Analysis', 'Probability'],
    artwork: 'mathematics',
  },
  {
    number: '02',
    section: 'SECURITY FIELD NOTES',
    title: 'Cybersecurity',
    description: 'A field notebook for networks, systems, and thoughtful defensive practice.',
    topics: ['Networks', 'Web security', 'Systems'],
    artwork: 'cybersecurity',
  },
  {
    number: '03',
    section: 'LANGUAGE STUDIES',
    title: 'English',
    description: 'Vocabulary, grammar, and reading notes gathered for deliberate, lifelong study.',
    topics: ['Vocabulary', 'Grammar', 'Reading'],
    artwork: 'english',
  },
  {
    number: '04',
    section: 'WEB PLATFORM',
    title: 'Front-End',
    description: 'Notes on browsers, web standards, interfaces, and the craft of building for the web.',
    topics: ['HTML / CSS', 'JavaScript', 'Browsers'],
    artwork: 'frontend',
  },
];
