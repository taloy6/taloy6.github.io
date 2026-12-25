/**
 * @file src/data/navigation.ts
 * @description 主导航数据；定义 ME、NEW、BLOG、LIBRARY 的固定入口。
 */
export const navigationItems = [
  { key: 'me', label: 'ME', href: '/' },
  { key: 'new', label: 'NEW', href: '/new' },
  { key: 'blog', label: 'BLOG', href: '/blog' },
  { key: 'library', label: 'LIBRARY', href: '/library' },
] as const;
