---
# @file src/content/essays/blog-system/bilingual-reading-and-typography-standard-en.md
# @description 项目整体设计与实现说明；覆盖双语内容模型、排版、交互、可访问性、验证与部署。
title: "One website, two reading systems"
date: "2026-12-23"
description: "An evidence-based tour of Daniers: bilingual routing, self-hosted typography, Astro islands, accessibility, validation, and deployment."
tags: ["typography", "bilingual publishing", "web design", "static sites"]
---

This essay documents the design and implementation of Daniers as it exists today. It is not only a style guide for two languages; it is a map of the whole project: how content is stored and validated, how routes and language editions are derived, how typography and interaction are layered, and how the static site is built and deployed. The goal is to make the system legible enough that a reader can learn from it, reproduce it, and criticize it with evidence.

The central idea is that a personal site should behave like a small, well-documented publication rather than a pile of pages. Content should be structured data, presentation should be governed by tokens and language-aware rules, interaction should be isolated where it is needed, and every claim about accessibility or typography should be tied to a check, a standard, or a clearly stated design choice. This is also why the site takes its visual cues from [Gwern.net's design](https://gwern.net/design) and [Manual of Style](https://gwern.net/style-guide): long-form reading benefits from restraint, consistency, and explicit rules.

> Typography exists to honor content.
>
> —[Robert Bringhurst](https://en.wikipedia.org/wiki/Robert_Bringhurst), *[The Elements of Typographic Style](https://en.wikipedia.org/wiki/The_Elements_of_Typographic_Style)*

## Architecture at a glance

Daniers is a statically generated [Astro](https://docs.astro.build/) site deployed to GitHub Pages. It has no server runtime and no database. Markdown files are the source of truth, and the build converts them into static HTML, CSS, and small JavaScript islands. The project deliberately separates four concerns:

1. **Content and metadata** live in `src/content/` and are validated by `src/content.config.ts` in the [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/) model.
2. **Presentation** lives in `src/styles/` (global tokens, component styles, page styles) and in scoped component templates.
3. **Interaction** lives in `src/islands/` as Preact components hydrated only where needed, following Astro's [islands architecture](https://docs.astro.build/en/concepts/islands/).
4. **Site data and routing** live in `src/data/`, `src/pages/`, and `src/utils/`, keeping editorial copy and navigation out of page templates.

The top-level navigation is intentionally fixed to four entries: ME, NEW, BLOG, and LIBRARY. Notes are part of LIBRARY rather than a separate top-level section, and diary entries are aggregated in NEW and archived in LIBRARY. This constraint reduces the cost of navigation decisions and keeps the site's information architecture stable as content grows.

## Content as structured data

The content directory contains three collections:

- `src/content/essays/<topic>/<slug>-<lang>.md`
- `src/content/notes/<project>/<slug>-<lang>.md`
- `src/content/diary/<year>/<month>-<day>-<lang>.md`

The `<lang>` suffix is either `zh` or `en`. It is not cosmetic: `src/utils/content-paths.ts` derives both the content locale and the public URL from the file identity. The same base slug in the same directory produces a Chinese route at `/blog/<topic>/<slug>` and an English route at `/en/blog/<topic>/<slug>`; an optional `translationKey` can pair editions whose slugs differ. `getAlternateContentHref()` uses the `translationKey` when present and otherwise looks for the same base slug in the opposite locale. This lets the topbar show a language switch only when a real translation page exists, and it lets `SiteLayout` emit a `hreflang` alternate only for genuine editions.

Every Markdown file begins with YAML frontmatter. The schema in `src/content.config.ts` requires `date` in `YYYY-MM-DD` format and makes `title` required for essays and notes but optional for diary entries; `description`, `tags`, and `translationKey` are optional. The writing rules in `docs/CONTENT_GUIDE.md` add editorial constraints that are not all encoded in the schema: titles are concise and unpunctuated, descriptions state the subject in a single sentence (at most 60 Chinese characters or 160 English characters), and tags are limited to one through five values. The guide is the human-readable contract; the schema is the machine-enforced floor.

For example, an English essay with a title, description, and tags starts like this:

```md
---
title: "A short descriptive title"
date: "2026-12-23"
description: "One sentence that tells the reader what the essay is about."
tags: ["typography", "web design"]
---
```

Images are governed by the same path logic. Local images must live under `public/images/<lang>/<collection>/<slug>/`, and `scripts/check-content.mjs` checks both Markdown image syntax and raw `<img>` tags for the expected prefix. It also checks that the referenced file exists. This prevents a common failure mode in static sites: a Markdown file looks correct in the editor while the built page silently points at a missing asset.

## Two reading systems, one site

The site has one content collection but two typographic reading systems. Language is a property of each content entry, derived from its filename suffix, and the detail page receives a `locale` value from `src/utils/content-page-paths.ts`. `SiteLayout` turns that value into `<html lang="zh-Hans">` or `<html lang="en">`, which allows CSS language selectors to do the typographic work without duplicating templates.

Chinese routes have no language prefix and live in `src/pages/blog/[...slug].astro`, `src/pages/diary/[...slug].astro`, and `src/pages/library/notes/[...slug].astro`. English routes mirror them under `src/pages/en/`. Both route families call the same `getLocalizedContentPaths()` helper, which gathers entries, filters by collection and locale, and computes backlinks. When an entry exists only in English, the Chinese route emits a lightweight `ContentRedirect` page at the legacy unprefixed path instead of a dead end; the page uses a canonical link and `meta refresh` to forward to the English edition.

The two BLOG indexes intentionally display the complete essay collection rather than hiding entries by language. The language distinction is preserved in detail-page URLs and typography, while the archive remains a single searchable shelf. The topbar links to `/blog` or `/en/blog` according to the current page locale, and the language switch is rendered only when `alternateUrl` is defined. `src/components/PostPage.astro` uses the same locale to choose localized interface labels, back links, and copy-button messages; after the removal of the former `src/i18n/` directory, those labels are defined inline rather than in separate translation files. This is a deliberate simplification: the project does not maintain a separate interface dictionary, but it still distinguishes content editions.

## Typography and self-hosted fonts

Typography is controlled by CSS custom properties in `src/styles/tokens.css`, and all fonts are self-hosted under `public/fonts/`. Self-hosting avoids third-party requests, makes rendering reproducible, and lets the site control `font-display` and file formats. Each font family lives in its own subdirectory with its license: Source Serif 4, Source Sans 3, Source Han Serif SC, and LXGW WenKai Lite. The fonts are distributed under the [SIL Open Font License](https://scripts.sil.org/OFL) or the respective font license included in the directory.

The English reading system uses the Text optical cut of Source Serif 4 in 400, 600, and 700 weights, with normal and italic files. The Text cut matters at body sizes: optical-size designs adjust stroke contrast and spacing for continuous reading, and the font includes OpenType features such as `onum`, `smcp`, `c2sc`, `lnum`, and `ordn`. English body text enables oldstyle numerals (`font-variant-numeric: oldstyle-nums`), while role labels and technical UI use Source Sans 3. English quotations use the same Source Serif 4 Text family set in italic, matching the epigraph treatment on Gwern.net. The choice follows the evidence-conscious, book-like model described on [Gwern.net](https://gwern.net/design) and in [Butterick's Practical Typography](https://practicaltypography.com/), where serif text, restrained hierarchy, and consistent measures support long reading sessions.

The Chinese reading system uses Source Han Serif SC for body text and headings, with regular and bold faces subsetted to the 7,946 most common Simplified Chinese characters plus the characters used by the site; the subsetting keeps the downloaded font practical while missing rare glyphs fall back to system CJK fonts. Chinese quotations use LXGW WenKai Lite Light, a lighter, calligraphic-leaning face that distinguishes quoted material from the main text. Chinese prose is left-aligned without first-line indentation, with paragraph space preserved; line height is 1.7 on desktop and 1.65 on narrow screens. The Chinese page title uses `clamp(2rem, 4.2vw, 2.4rem)`, `##` headings use 1.6rem, and `###` headings use 1.25rem.

English paragraphs follow a different rhythm because English and Chinese do not break lines in the same way. The English article body has no visible gap between paragraphs (`margin: 0`); instead, paragraphs after the first (and after headings or block elements) use a first-line indent of 2.5em on desktop and 1.75em on narrow screens. Line height is responsive: 1.6 at viewports of 1200px and wider, 1.55 below 1200px, 1.5 below 1000px, and 1.45 below 650px. Paragraphs are justified with automatic hyphenation, using `-webkit-hyphens: auto` alongside the standard `hyphens: auto` for broader browser support; the [CSS Text Module Level 3](https://www.w3.org/TR/css-text-3/) and [MDN's `hyphens` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/hyphens) document the relevant behavior. The first paragraph uses a 3.2em drop cap on desktop (disabled on phones) and a small-caps first line, echoing the introductory-paragraph convention used on Gwern.net.

English headings have their own hierarchy. The page title is 2.5em at 600 weight, set in small caps with `letter-spacing: -1px`, a 1.15 line height, and `text-wrap: balance`; on phones it becomes 2em. Level-two headings are transformed to uppercase by CSS, set at 1.4em with line-height 1, padded on the right by 0.75 times the body font size, and underlined with a 1px dotted rule whose color is `#888` in light mode and `#999` in dark mode. Level-three headings are 1.35em bold and level-four headings are 1.2em; all three levels use line-height 1. Markdown authors write headings in ordinary sentence case and let CSS apply the display treatment. The full-width English prose column is not capped at `72ch`: its desktop width is `calc(var(--GW-body-max-width) - 2 * var(--GW-body-side-padding))`, approximately 895px, matching the main content width used by the reference design. Chinese prose remains capped at `72ch`, where the wider CJK glyphs need a different measure.

Body links use one unified house style across pages and languages: the link color follows the body color, the underline is dotted with a 0.15em offset, and it becomes solid on hover, matching the `.me-link` style on the ME page. This deliberately replaces the earlier experiment with color-shifted, text-shadow-based underlines; the current rule is simpler, predictable, and consistent with the rest of the site. Long links can wrap with `overflow-wrap: anywhere` so they do not create horizontal scrolling on narrow screens.

Tokens also carry the color system for both themes. Light and dark palettes are defined in CSS custom properties, with dark values applied either by `prefers-color-scheme: dark` or by an explicit `data-theme="dark"` attribute on the root element. Text and background remain high-contrast in both themes; [WCAG 2.2](https://www.w3.org/TR/WCAG22/) contrast requirements are used as the baseline reference, with the understanding that a house style is not by itself a conformance certificate.

## Quotations, mathematics, and rich Markdown

Markdown is processed by a single unified pipeline configured in `astro.config.mjs`: `remark-math` parses `$...$` and `$$...$$`, `rehype-katex` renders formulas with [KaTeX](https://katex.org/), and a small custom rehype plugin implements the epigraph convention. The plugin looks at the last paragraph of a blockquote; if that paragraph begins with an em dash (`—`), it removes the dash and adds the `attribution` class. CSS then sets the quote block in the Gwern epigraph style: centered `fit-content` width, italic body text, large opening and closing quotation marks in a gray token color, and a right-aligned smaller attribution line. Inside the quote, italic emphasis is inverted to upright text, while emphasis inside the attribution line stays italic. This is a concrete example of keeping editorial intent in Markdown while letting the build add machine-readable structure.

GFM tables, footnotes, task lists, strike-through text, and fenced code blocks are supported by Astro's Markdown processor. Tables are allowed to scroll horizontally inside their own block (`overflow-x: auto`) instead of forcing the whole page to scroll sideways, following the [WCAG reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). Display formulas receive generous vertical spacing (`margin: 1.75em 0` with `padding-block: 0.25em`) and their own horizontal scroll region when they are too wide. Images use semantic `<figure>` and `<figcaption>` where a caption adds meaning; small images can use `post-figure--float-left` or `post-figure--float-right`, with floats disabled on phones so reading order remains intact.

Code blocks are deliberately quiet: the built-in syntax-highlighting background is removed, the block is slightly narrower than body text (`width: 96%`), and it sits between one line of vertical space. Every fenced code block receives a copy button through a Preact island rather than through duplicated markup in each article. The copy button is transparent until the block is hovered or focused, is always visible on touch devices, uses the Clipboard API with a fallback error state, and exposes localized `aria-label` and `title` text.

## Islands, interaction, and reading aids

Astro ships almost no JavaScript by default, and Daniers keeps it that way. Three Preact islands handle the interactions that require client state:

- `ThemeToggle` reads and writes `localStorage` (`daniers-theme`), respects `prefers-color-scheme` when no explicit choice is stored, updates `data-theme`, and exposes an accessible pressed state and label.
- `PostTocIsland` renders the table of contents from the `h2` and `h3` headings produced by the Markdown renderer. On wide screens it stays in a sticky sidebar; on narrower screens it becomes a fixed handle that can be dragged, opened as a drawer, swiped, or operated with `ArrowUp`, `ArrowDown`, `Home`, `End`, and `Escape`. It also computes reading progress and highlights the current section.
- `CodeCopyIsland` augments every rendered `<pre>` element with the copy control described above.

`SiteLayout` prevents a flash of the wrong theme by running a tiny inline script before the page body paints, reading the saved preference and setting `data-theme` early. CSS transitions are disabled under `prefers-reduced-motion: reduce`, including the ME portrait filter, footer wave, theme button, library cards, and mobile TOC drawer. Focus styles use `:focus-visible`, controls have text labels or `aria-label` attributes, and decorative symbols and waves are marked `aria-hidden="true"`.

The article template also supports two quieter reading aids. Headings of levels two and three become the table of contents automatically, and internal Markdown links are scanned at build time by `src/utils/backlinks.ts` to build a reverse index. When backlinks exist, they are shown under a keyboard-accessible `<details>` disclosure element with the source title and a short excerpt of the linking paragraph. The scanner intentionally handles inline Markdown links only; reference-style links and raw HTML links are outside its current contract.

## Data, components, and page composition

Editorial and site-wide data are kept out of page templates. `src/data/me.ts` holds the ME page metadata and section content; `src/data/navigation.ts` holds the four topbar entries and their labels; `src/data/library.ts` holds the four library categories and their artwork names; `src/data/page-meta.ts` holds shared listing metadata; and `src/data/posts.ts` holds the changelog model (currently empty and ready for future updates). Pages such as `index.astro`, `new.astro`, and `library.astro` map over these structures rather than hardcoding paragraphs or cards.

Components are small and composable: `PageHeader` renders a centered title, tags, description, dates, and metrics; `Hr` renders a semantic separator with a level modifier; `LibraryCard` renders a subject card from data; `Collapse` wraps native `<details>`; `Symbol` maps a named icon to its SVG; `PostPage` composes the article template; and `ContentRedirect` provides the static forwarding page for legacy URLs. Styling follows the same separation: design tokens live in `src/styles/tokens.css`, global base rules in `src/styles/global.css`, reusable component styles in `src/styles/components/`, and page-specific styles in `src/styles/pages/`. Page templates import only the styles they need, while Astro bundles and hashes the resulting CSS.

The visual reference is not decoration for its own sake. The ME page uses a data-driven personal introduction with a portrait that receives a grayscale/inversion filter in dark mode; NEW groups changelog entries, essays, and diary entries by year and month; LIBRARY combines subject cards with a complete archive of the three collections. Keeping these views data-driven means adding content does not require editing a template, and changing a label or navigation entry does not require touching page markup.

## Validation, build, and deployment

The project treats validation as part of the editorial process. `npm run check` runs two layers:

1. `astro check` performs type and component diagnostics for Astro, TypeScript, and Preact files.
2. `scripts/check-content.mjs` validates content paths, the `-zh` / `-en` suffix convention, kebab-case slugs, diary date consistency, duplicate `translationKey` values within a collection and locale, image directory prefixes for Markdown images and raw `<img>` tags, and the existence of local image files.

`scripts/new-post.mjs` creates new Markdown skeletons for essays, notes, and diary entries. It generates frontmatter only and intentionally does not insert a body `# H1`, because the page title is rendered from frontmatter and the article body begins at `##`. This keeps every new entry inside the same heading hierarchy and prevents duplicate titles in the document outline.

`npm run build` runs the Astro static build and writes the output to `dist/`. The GitHub Actions workflow in `.github/workflows/deploy.yml` checks out the repository, installs dependencies with `npm ci` on Node 22, runs `npm run check`, runs `npm run build`, uploads the `dist/` directory as a Pages artifact, and deploys it with GitHub Pages. The custom domain is declared in `CNAME`. Because every page is statically generated, the deployed site has no application server, no database connection, and no runtime secret surface; the only client JavaScript is the small set of islands described above.

## Scientific rigor, limitations, and maintenance

A useful way to read this project is to separate three kinds of claims. **Standards** describe external contracts: HTML language attributes affect pronunciation and line breaking, WCAG 2.2 defines accessibility success criteria, CSS Text defines line breaking and hyphenation behavior, and SIL licenses define font redistribution terms. **Checks** enforce the subset of rules that can be automated: path conventions, dates, translation keys, image existence, type errors, and successful builds. **House style** is everything else: the choice of Source Serif 4 Text, the 895px English measure, the 2.5em indentation, the epigraph quotation marks, and the palette. House style is not a law of nature; it is a documented design position that should be revised when reading tests or accessibility audits provide better evidence.

This distinction matters because a green build is not proof that a page is accessible or well typeset. Automated checks cannot detect every contrast failure, keyboard trap, awkward line break, font fallback, or confusing heading. The site therefore treats [WCAG 2.2](https://www.w3.org/TR/WCAG22/), the [text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing) and [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) guidance, and [contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) as review references rather than as a certificate. Future work should include manual keyboard and screen-reader passes, zoom and text-spacing override checks, long-content stress tests, and reading-comfort evaluation with real articles.

The same honesty applies to font coverage. The Chinese fonts are subsetted to common characters to keep page weight manageable, so rare glyphs rely on system fallbacks; a future content audit may expand the subset or choose different faces for specific genres. The code-highlighting colors and footnote heading localization are known open issues recorded in the project's progress log rather than silently ignored. Treating these as tracked limitations is part of the scientific habit: state what was measured, state what was not, and make the next test easy to reproduce.

## Further reading

For the web standards behind the implementation, see the W3C's [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [CSS Text Module Level 3](https://www.w3.org/TR/css-text-3/), MDN's references for [`hyphens`](https://developer.mozilla.org/en-US/docs/Web/CSS/hyphens) and [`font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric), and the [Astro documentation](https://docs.astro.build/) on [content collections](https://docs.astro.build/en/guides/content-collections/) and [islands](https://docs.astro.build/en/concepts/islands/). For typography and editorial design, see [Gwern.net's design essay](https://gwern.net/design), its [Manual of Style](https://gwern.net/style-guide), Robert Bringhurst's [*The Elements of Typographic Style*](https://en.wikipedia.org/wiki/The_Elements_of_Typographic_Style), and [Butterick's Practical Typography](https://practicaltypography.com/). For the fonts, see the [Source Serif 4](https://github.com/adobe-fonts/source-serif), [Source Han Serif](https://github.com/adobe-fonts/source-han-serif), and [LXGW WenKai Lite](https://github.com/lxgw/LxgwWenKai-Lite) projects; for mathematics, see [KaTeX](https://katex.org/). Chinese punctuation and numeral conventions are documented in [GB/T 15834—2011](https://www.moe.gov.cn/ewebeditor/uploadfile/2012/06/01/20120601102833791.pdf) and [GB/T 15835—2011](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=F5DAC3377DA99C8D78AE66735B6359C7&refer=outter).
