// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

import rehypeAdmonitions from "./src/lib/rehype-admonitions.mjs";
import rehypeLinkIcons from "./src/lib/rehype-link-icons.mjs";
import rehypeSidenotes from "./src/lib/rehype-sidenotes.mjs";
import rehypeStripLeadingH1 from "./src/lib/rehype-strip-h1.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://taloy6.github.io",
  trailingSlash: "always",
  markdown: {
    // Astro 7 ships its own Markdown processor by default; the Gwern-style
    // transforms are rehype plugins, so opt into the unified pipeline.
    processor: unified({
      // Order matters: admonitions and the H1 strip rewrite block structure,
      // sidenotes lift footnotes into their paragraph, link icons decorate the
      // links that survive.
      rehypePlugins: [
        rehypeAdmonitions,
        rehypeStripLeadingH1,
        rehypeSidenotes,
        rehypeLinkIcons,
      ],
    }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      wrap: false,
    },
  },
});
