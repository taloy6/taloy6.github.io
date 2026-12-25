/**
 * @file src/data/navigation.ts
 * @description 主导航数据；定义 ME、NEW、BLOG、LIBRARY 的固定入口。
 */
export const navigationItems = [
  { key: 'me', href: '/' },
  { key: 'new', href: '/new' },
  { key: 'blog', href: '/blog' },
  { key: 'library', href: '/library' },
] as const;
