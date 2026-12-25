#!/usr/bin/env node

import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const contentRoot = path.resolve('src/content');
const publicRoot = path.resolve('public');
const collectionNames = ['essays', 'notes', 'diary'];
const errors = [];
const translationLocales = new Map();

async function findMarkdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await findMarkdownFiles(entryPath)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(entryPath);
    }
  }

  return files;
}

function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

for (const collection of collectionNames) {
  const directory = path.join(contentRoot, collection);
  let markdownFiles;
  try {
    markdownFiles = await findMarkdownFiles(directory);
  } catch (error) {
    if (error.code === 'ENOENT') continue;
    throw error;
  }

  for (const filePath of markdownFiles) {
    const relativePath = path.relative(contentRoot, filePath).split(path.sep).join('/');
    const segments = relativePath.split('/');
    const filename = segments.at(-1) ?? '';
    const localizedFilename = filename.match(/^(.+)-(zh|en)\.md$/);
    const locale = localizedFilename?.[2];
    let validPath = false;

    if (collection === 'diary') {
      validPath =
        segments.length === 3 &&
        locale !== undefined &&
        /^\d{4}$/.test(segments[1]) &&
        /^\d{2}-\d{2}$/.test(localizedFilename?.[1] ?? '');
      if (validPath) {
        const [, month, day] = localizedFilename[1].match(/^(\d{2})-(\d{2})$/);
        const date = `${segments[1]}-${month}-${day}`;
        if (!isRealDate(date)) {
          errors.push(`${relativePath}: diary filename is not a real calendar date.`);
          validPath = false;
        }
      }
    } else {
      const slug = localizedFilename?.[1];
      validPath =
        segments.length === 3 &&
        locale !== undefined &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(segments[1]) &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? '');
    }

    if (!validPath) {
      errors.push(
        `${relativePath}: path must end in a kebab-case slug followed by -zh.md or -en.md.`,
      );
      continue;
    }

    const source = await readFile(filePath, 'utf8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
    if (!frontmatter) {
      errors.push(`${relativePath}: missing YAML frontmatter.`);
      continue;
    }

    if (collection === 'diary') {
      const [, month, day] = localizedFilename[1].match(/^(\d{2})-(\d{2})$/);
      const expectedDate = `${segments[1]}-${month}-${day}`;
      const dateMatch = frontmatter.match(/^date:\s*(?:"([^"]+)"|'([^']+)'|([^\s#]+))\s*$/m);
      const contentDate = dateMatch?.[1] ?? dateMatch?.[2] ?? dateMatch?.[3];
      if (contentDate !== expectedDate) {
        errors.push(
          `${relativePath}: frontmatter date must match the diary filename (${expectedDate}).`,
        );
      }
    }

    const translationMatch = frontmatter.match(
      /^translationKey:\s*(?:"([^"]+)"|'([^']+)'|([^#\s]+))\s*$/m,
    );
    const translationKey = translationMatch?.[1] ?? translationMatch?.[2] ?? translationMatch?.[3];
    if (translationKey) {
      const pairKey = `${collection}:${translationKey}`;
      const locales = translationLocales.get(pairKey) ?? new Set();
      if (locales.has(locale)) {
        errors.push(
          `${relativePath}: translationKey "${translationKey}" is duplicated for ${locale}.`,
        );
      }
      locales.add(locale);
      translationLocales.set(pairKey, locales);
    }

    const markdownImagePattern = /!\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g;
    const htmlImagePattern = /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
    const imagePaths = [
      ...[...source.matchAll(markdownImagePattern)].map((match) => match[1]),
      ...[...source.matchAll(htmlImagePattern)].map((match) => match[1]),
    ];
    for (const rawImagePath of imagePaths) {
      const imagePath = rawImagePath.split(/[?#]/, 1)[0];
      if (!imagePath.startsWith('/images/')) continue;
      const expectedPrefix = `/images/${locale}/${collection}/${localizedFilename[1]}/`;
      if (!imagePath.startsWith(expectedPrefix)) {
        errors.push(`${relativePath}: local image must be stored under ${expectedPrefix}`);
      } else if (!existsSync(path.resolve(publicRoot, `.${imagePath}`))) {
        errors.push(`${relativePath}: local image does not exist: ${imagePath}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(
    `Content validation failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`,
  );
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('Content paths, frontmatter, image locations, and translation keys are valid.');
}
