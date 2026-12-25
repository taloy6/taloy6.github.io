// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { unified } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

/**
 * @param {any} node
 */
function addEpigraphAttributions(node) {
  if (!node || typeof node !== 'object') return;

  if (node.type === 'element' && node.tagName === 'blockquote' && Array.isArray(node.children)) {
    const paragraphs = node.children.filter(
      (/** @type {any} */ child) => child.type === 'element' && child.tagName === 'p',
    );
    const lastParagraph = paragraphs.at(-1);
    const firstChild = lastParagraph?.children?.[0];

    if (lastParagraph && firstChild?.type === 'text' && firstChild.value.startsWith('—')) {
      firstChild.value = firstChild.value.slice(1);
      lastParagraph.properties ??= {};
      const existing = lastParagraph.properties.className;
      lastParagraph.properties.className = Array.isArray(existing)
        ? [...existing, 'attribution']
        : ['attribution'];
    }
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) addEpigraphAttributions(child);
  }
}

function rehypeEpigraphAttribution() {
  return addEpigraphAttributions;
}

export default defineConfig({
  site: 'https://taloy6.github.io',
  integrations: [preact()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, rehypeEpigraphAttribution],
    }),
  },
});
