#!/usr/bin/env node

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [collection, locale, ...parts] = process.argv.slice(2);
const layouts = {
  essay: { directory: 'essays', grouping: 'topic' },
  note: { directory: 'notes', grouping: 'project' },
  diary: { directory: 'diary' },
};

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

function isSlug(value) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

async function createPost() {
  const layout = layouts[collection];
  if (!layout || !['zh', 'en'].includes(locale)) {
    fail('Usage: npm run new:essay|new:note -- <zh|en> <topic|project> <slug>; new:diary takes <zh|en> <YYYY-MM-DD>.');
    return;
  }

  let relativePath;
  let frontmatter;
  let heading;

  if (collection === 'diary') {
    const [date, ...extra] = parts;
    if (extra.length || !isValidDate(date ?? '')) {
      fail('Diary date must be a real date in YYYY-MM-DD format.');
      return;
    }
    const [year, month, day] = date.split('-');
    relativePath = path.join('src/content', layout.directory, locale, year, `${month}-${day}.md`);
    frontmatter = `date: "${date}"`;
    heading = date;
  } else {
    const [group, slug, ...extra] = parts;
    if (
      !group ||
      !isSlug(group) ||
      !slug ||
      !isSlug(slug) ||
      extra.length
    ) {
      fail(`Usage: npm run new:${collection} -- <zh|en> <${layout.grouping}> <slug>.`);
      return;
    }
    const title = slug
      .split('-')
      .map((word) => `${word[0].toUpperCase()}${word.slice(1)}`)
      .join(' ');
    relativePath = path.join('src/content', layout.directory, locale, group, `${slug}.md`);
    frontmatter = `title: "${title}"\ndate: "${new Date().toISOString().slice(0, 10)}"`;
    heading = title;
  }

  const filePath = path.resolve(relativePath);
  await mkdir(path.dirname(filePath), { recursive: true });
  const contents = `---\n${frontmatter}\n---\n\n# ${heading}\n\n`;

  try {
    await writeFile(filePath, contents, { flag: 'wx' });
  } catch (error) {
    if (error.code === 'EEXIST') {
      fail(`Content already exists: ${relativePath}`);
      return;
    }
    throw error;
  }

  console.log(`Created ${relativePath}`);
}

createPost().catch((error) => {
  console.error('Unable to create content:', error);
  process.exitCode = 1;
});
