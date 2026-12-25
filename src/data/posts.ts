/**
 * @file src/data/posts.ts
 * @description 更新记录数据模型与集合；供 NEW 页面读取文章更新条目。
 */
export interface Post {
  title: string;
  date: string;
  href?: string;
}

export const changelogPosts: Post[] = [];
