/**
 * @file src/content.config.ts
 * @description 内容集合配置；定义 essays、notes、diary 的加载器与数据结构校验。
 */
import { defineCollection } from 'astro:content';
import { glob, type Loader, type LoaderContext } from 'astro/loaders';
import { z } from 'astro/zod';

function quietGlob(options: Parameters<typeof glob>[0]): Loader {
  const loader = glob(options);
  return {
    ...loader,
    async load(context: LoaderContext) {
      const logger = new Proxy(context.logger, {
        get(target, property, receiver) {
          if (property === 'warn') {
            return (message: string) => {
              if (message.startsWith('No files found matching')) return;
              target.warn(message);
            };
          }
          const value = Reflect.get(target, property, receiver);
          return typeof value === 'function' ? value.bind(target) : value;
        },
      });
      await loader.load({ ...context, logger });
    },
  };
}

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const contentSchema = z.object({
  title: z.string().optional(),
  date: dateString,
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  translationKey: z.string().min(1).optional(),
});

const essays = defineCollection({
  loader: quietGlob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: contentSchema.extend({ title: z.string() }),
});

const notes = defineCollection({
  loader: quietGlob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: contentSchema.extend({ title: z.string() }),
});

const diary = defineCollection({
  loader: quietGlob({ pattern: '**/*.md', base: './src/content/diary' }),
  schema: contentSchema,
});

export const collections = { essays, notes, diary };
