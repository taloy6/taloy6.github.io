import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Notes live in `note/` at the repository root, one Markdown file per note
 * (`note/1.md` → `/note/1/`). Front-matter is optional: the title falls back to
 * the note's leading `# heading`, then to the file name.
 */
const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./note" }),
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
