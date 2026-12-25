/**
 * @file src/content.config.ts
 * @description 内容集合配置；定义 essays、notes、diary 的加载器与数据结构校验。
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: z.object({
    title: z.string(),
    date: dateString,
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: dateString,
    description: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const diary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diary' }),
  schema: z.object({
    title: z.string().optional(),
    date: dateString,
  }),
});

export const collections = { essays, notes, diary };
