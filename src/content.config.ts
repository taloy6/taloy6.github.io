/**
 * @file src/content.config.ts
 * @description 内容集合配置；定义 essays、notes、diary 的加载器与数据结构校验。
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const contentSchema = z.object({
  title: z.string().optional(),
  date: dateString,
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  translationKey: z.string().min(1).optional(),
});

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: contentSchema.extend({ title: z.string() }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: contentSchema.extend({ title: z.string() }),
});

const diary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diary' }),
  schema: contentSchema,
});

export const collections = { essays, notes, diary };
