---
# @file src/content/essays/en/blog-system/bilingual-reading-and-typography-standard.md
# @description 双语排版规范文章；说明中英文站点的切换、版式、引用和无障碍标准。
title: "One website, two reading systems"
date: "2026-12-23"
description: "A web-first house style for English and Chinese editions, from language switching and typography to citations, images, and accessibility."
tags: ["typography", "bilingual publishing", "web design", "editorial"]
---

A bilingual website is not a monolingual website wearing a translation toggle. English and Chinese do not occupy a line in the same way: English is divided chiefly by spaces, while Chinese is not; English may hyphenate, while Chinese depends on ideographic line breaking and punctuation rules. Their shared design should therefore be a contract, not a template.

This standard sets that contract for Daniers. It combines the evidence-consciousness of scholarly writing, the hierarchy and pace of edited journalism, and the practical demands of reading on a screen. The result is a house style, not a claim that every publisher, newspaper, or academic journal follows the same rules.

The central rule is simple: keep the editions related, but let each language read naturally. A reader sees one language at a time. The Chinese page is not a line-by-line mirror of the English page, and neither edition is forced into the other's line lengths, punctuation, or paragraph breaks.

## A language switch is not a translation strategy

Each page has one primary language: `en` for English or `zh-Hans` for Simplified Chinese. The language switch changes the edition of the same article; it does not merely change labels, fonts, or a few interface strings. Titles, summaries, navigation, captions, alternative text, dates, error messages, and table-of-contents labels all belong to the edition and must be localized with the body.

Translations should be edited as writing. Preserve the claims and evidence, but let sentences, examples, headings, and paragraph boundaries change where the target language needs them to. Brand names, code, DOIs, standard numbers, and official work titles generally stay in their original form; explain them when that helps the reader, but do not alter an identifier.

The language control should say “中文” and “English,” or use equally clear text. A flag is not a language name. The active choice should be visible and available to assistive technology, and switching should preserve the corresponding section when the translation has one. If an edition has not been translated, say so. Do not send the reader to the home page, an empty page, or an untranslated page masquerading as a translation.

Each edition needs a stable URL. The existing English routes can remain unchanged while new Chinese routes use an explicit `/zh/` prefix. A translation pair should be connected through a stable content identifier such as `translationKey`; a slug should never be guessed from another slug. Use reciprocal `hreflang` links for actual translations, and make each page's canonical URL point to itself. The URL is the truth about the page currently open. A saved language preference may guide later navigation, but it must not overrule a language-specific link the reader chose.

This structure also makes incomplete translation honest. A page can exist in one language without a blank placeholder in the other. Translation status belongs in the content data, and only a published edition should be offered as a switch destination. The original and translated editions keep their own publication and modification dates; a translation date is not the original publication date.

## Type has to fit the writing system

For long English prose, Daniers uses Source Serif 4, with Georgia, Times New Roman, and the generic serif family as fallbacks. Source Sans 3 is available for navigation and compact interface labels. Chinese prose needs a CJK-capable face: a properly licensed Source Han Serif SC or Noto Serif CJK SC is a suitable serif direction, while Source Han Sans SC or Noto Sans CJK SC can serve interface text. System fonts remain in the fallback chain.

The distinction is not cosmetic. A Latin-only font file does not contain Chinese glyphs, and a CSS declaration cannot make missing glyphs appear. The current repository's Source Serif 4 and Source Sans 3 files are Latin subsets, so Chinese currently depends on the reader's installed fallback fonts. Consistent Chinese rendering across devices requires adding a licensed CJK font and testing its glyph coverage, weight, baseline, and loading behavior.

Use no more than one principal serif family and one interface sans-serif family, with monospace reserved for code. Match perceived size and weight rather than assuming that identical CSS values look identical in Latin and CJK faces. The English and Chinese page roots must declare `lang="en"` and `lang="zh-Hans"` respectively; mark substantial passages in another language as well. This affects pronunciation, line breaking, and assistive technology.

English words should stay intact at line endings. Automatic hyphenation is appropriate only when the document language is correctly set and the browser supports it. Chinese should use normal CJK breaking and punctuation rules. Do not insert spaces between Chinese characters or apply `word-break: keep-all` to ordinary Chinese prose. A single half-width space may separate a Chinese phrase from an embedded Latin name or number when it improves recognition, but the practice should be consistent. Long URLs, hashes, and filenames need safe wrapping without changing normal word boundaries.

## The line is the basic unit of the page

A useful English measure is about 65–75 Latin characters per line; `68ch` is a reasonable starting point. Chinese usually needs about 34–40 full-width characters; `40em` is a practical initial measure. Neither CSS unit guarantees a precise character count, because fonts and browsers differ. Calibrate with real paragraphs in both languages.

The reading column is not the same as the page width. The outer layout may have room for a contents list, figures, or sidenotes, while the prose remains narrow enough to follow. Daniers can retain its current 935-pixel outer limit, but the body should have its own language-appropriate measure. On small screens, reduce side padding before shrinking text, and never lock prose to a fixed width that causes horizontal scrolling.

Left alignment is the default in both languages. A natural ragged edge avoids forced gaps in narrow English columns and unnatural expansion in Chinese. Full justification may suit a sufficiently wide English article when hyphenation is reliable, but it must be tested at narrow widths and under zoom; it is an exception for a specific component, not a site-wide reflex. Chinese justification should be judged against actual punctuation and font behavior rather than copied from print.

For English body copy, start around 19–20 CSS pixels on desktop and 17–18 on phones. A line height of 1.58–1.68 on desktop and 1.5–1.6 on phones gives the text room to breathe. Chinese can begin around 18–20 pixels on desktop and 16–18 on phones, with line height near 1.65–1.8 and 1.6–1.75 respectively. Chinese often needs more leading because the glyphs occupy a fuller square, but the final choice depends on the actual font.

Body tracking stays `normal` in both scripts. Adding letter spacing to long English prose breaks word shapes; adding it to Chinese makes the page look loose. Short all-caps English labels may use modest tracking, around `0.04em–0.08em`, but that treatment does not transfer to Chinese. Use weight, size, and color before making small labels tiny or widely spaced.

## Spacing is structure

Daniers' default paragraph style is no first-line indent and a visible but modest gap between paragraphs: about `0.8em–1em` for English and `0.9em–1.1em` for Chinese. Do not combine large paragraph gaps with first-line indentation. Each paragraph should carry one coherent point, not an arbitrary word count; split when the subject, time, or evidence changes, and do not break a complex argument into a string of isolated sentences.

Use one `h1` for the page title, followed by a continuous `h2`–`h4` hierarchy. A visual size is not a reason to skip a semantic level. As starting points, English headings may use an `h1` of 2.1–2.6rem, an `h2` of 1.5–1.8rem, and an `h3` of 1.15–1.35rem. Chinese can use an `h1` of 2.0–2.4rem, an `h2` of 1.45–1.7rem, and an `h3` of 1.15–1.35rem. Let long titles wrap; do not crush them to fit one line. Heading line height should sit near 1.15–1.35, with more space before a heading than after it.

English headings use sentence case. Chinese headings follow natural Chinese phrasing, not English Title Case or all-caps. A translated heading keeps its semantic level, not necessarily its length, line count, or width. The opening paragraph should act as a lead: give the reader a reason to continue, rather than repeat the title.

English prose uses consistent US spelling and punctuation, including the serial comma when it avoids ambiguity. Chinese prose uses full-width Chinese punctuation and follows [GB/T 15834—2011](https://www.moe.gov.cn/ewebeditor/uploadfile/2012/06/01/20120601102833791.pdf). Preserve original punctuation inside quotations, code, formal names, and titles. Chinese numbers follow the context-sensitive guidance of [GB/T 15835—2011](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=F5DAC3377DA99C8D78AE66735B6359C7&refer=outter); English and Chinese editions should remain internally consistent about dates, ranges, decimals, units, and significant figures.

Use `YYYY-MM-DD` in metadata. In prose, spell dates unambiguously in the page language; `03/04/26` is not self-explanatory. SI units are the default. Separate a value from its unit with a space unless the relevant convention says otherwise, and explain any conversion that could affect interpretation.

## Images should enter the argument

Place an image near the passage that first discusses it. A semantic `figure` with a `figcaption` works well for an image, chart, or diagram that contributes to the argument. The caption should tell readers what matters in the image; alternative text should concisely convey its informative content. Decorative images use empty alternative text. Credit creators, sources, dates, licenses, and adaptations where applicable, and provide dimensions or an aspect ratio to prevent layout shifts.

An image containing text cannot be the only way to access essential information. Localize captions and alternative text independently in each edition. Represent data tables as real HTML tables rather than screenshots, and mention significant figures in the article so they are not orphaned from the argument.

Block placement is the reliable default. On a wide desktop column, a small portrait or illustration directly related to the adjacent text may float at roughly 35–40% of the reading width, but only when several complete lines still fit beside it. Short articles, large images, narrow Chinese columns, and paragraphs that would become choppy are better served by a block figure. Contain floats so later sections cannot overlap them, and turn them off on phones. The DOM order of the image, text, and caption must remain the reading order; visual CSS rearrangement must not create a contradictory sequence.

## Sources belong beside claims

Put a citation close to the claim it supports. A link somewhere else on the page is not claim-level attribution. Scholarly writing can use a consistent author–date citation linked to a retrievable reference. Give enough information to find the work—author or organization, title, publication, date, and DOI or stable URL—and add a page, section, figure, or timestamp when a claim depends on a particular passage.

Primary research, reviews, journalism, commentary, and personal communication are different kinds of evidence. Do not present a news report as the underlying primary study. Preserve source wording and context in quotations; mark omissions and editorial insertions, and give important quotations precise locations when possible. Bold should be rare and purposeful. Italics work for English work titles, terms, and light emphasis; Chinese can use book-title marks or phrasing rather than faux-slanted glyphs. Underlining belongs to links, not emphasis.

Footnotes are for short qualifications or definitions, not essential evidence. Sidenotes can carry brief context on wide screens, but must move into the reading order or become notes on narrow screens. Longer methods, derivations, data, and excerpts belong in appendices or supplements with a descriptive heading, source, and explanation of their relation to the article. A collapsed region must describe what it contains; its summary and contents must remain keyboard-accessible. Never hide the main conclusion or an essential warning by default.

Link text should identify its destination or the claim it supports. “Click here” and a bare URL rarely tell a reader enough. Keep prose links visibly underlined in both themes, provide keyboard focus, and do not distinguish them by color alone. When a destination is ambiguous, identify it as a publisher, archive, file, or external site. A download should disclose its type and, when useful, its size. Avoid forcing a new tab; if a link opens one, make that behavior clear.

Check links before publication and prefer a DOI, publisher page, or legitimate stable archive for scholarly sources. Link text should be localized, but a Chinese label must not imply that an English destination has been translated. A link is a route to evidence, not evidence by itself; explain its relevance in the surrounding prose.

## Lists are useful when the material is a list

Lists are not forbidden. They are useful for actual sequences, sets, and comparisons, provided the reader is told what the items represent and the items are grammatically parallel. They are not a substitute for explaining a connected argument. This article is a reading standard, so its rules are explained in paragraphs; a short checklist can still be appropriate when a reader genuinely needs to verify separate conditions.

Tables serve structured comparisons and data, not page layout. Give them a meaningful title, headers, units, and source notes where necessary. On a phone, reflow a wide table or place it in a clearly indicated, independently scrollable region; do not make the entire page scroll sideways. Code should remain selectable, carry the correct language identifier, and keep its commands and identifiers unchanged when the surrounding prose is translated. Color should never be the only way to distinguish values, chart series, code states, or warnings.

## Accessibility is part of the typesetting

Text and controls must remain legible in light and dark themes. WCAG 2.2 AA is the baseline: target a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text, subject to the standard's exceptions. Keep keyboard focus visible, headings in logical order, link names descriptive, and controls usable without a mouse.

At 320 CSS pixels, prose should reflow without page-level two-dimensional scrolling. A table whose meaning depends on two dimensions may use its own scroll region. Zoom, font overrides, and increased text spacing must not clip or overlap content. WCAG 2.2 SC 1.4.12 tests that resilience at a line height of 1.5, paragraph spacing of twice the font size, letter spacing of `0.12em`, and word spacing of `0.16em`; those are override values, not Daniers' default settings.

WCAG 2.2 SC 1.4.8 (AAA) describes a visual-presentation option that includes limits on line width, non-justified text, and increased line and paragraph spacing. Daniers' narrower line targets draw on the same concern for readable measures. This house style does not, by itself, certify the site as conformant. A conformant result requires evaluating the applicable criteria across the whole site.

## Publication is an editorial pass, not a build step

Before release, review each language edition on its own. Confirm that its title, summary, body, metadata, captions, and alternative text are complete; that the language is idiomatic; and that the font actually renders the intended glyphs. Test long titles, long English words, Chinese punctuation, mixed-language terms, narrow screens, figures, tables, links, and code using real content rather than a short placeholder.

Then switch between editions from the article itself. The destination should be the same work, and a matching anchor should be preserved where possible. If no translation exists, the notice must be clear and no link should lead to a 404. Check keyboard use, focus, screen-reader language, zoom, contrast, dark mode, and text-spacing overrides. Finally, verify citations, image rights, external destinations, and each edition's publication date.

## The Daniers baseline

The current site uses a 935-pixel outer page limit, 20-pixel desktop body text, and a 1.55 line height; on phones, body text is 18 pixels with a 1.45 line height. Individual article text is limited to 72ch. These are the implementation baseline, not the final values for both scripts. English article pages should move toward a 1.6 desktop line height and 1.55 on phones; Chinese needs a separate CJK font and a fresh visual calibration.

Shared colors, type sizes, widths, and spacing belong in design tokens. Language-specific values should use language-scoped tokens instead of being repeated across pages. The route and content metadata determine the page language and the root `lang` attribute; structured content data holds edition mappings, translation status, and corresponding anchors. CSS changes presentation, not the underlying language edition.

At the time this standard was drafted, the Astro site layout accepted a `lang` property defaulting to `en`, but the site did not yet have a complete translation map or language switcher. Define the route and edition-pairing model before building that control. A button that changes its label while leaving the same article in place is not language switching.

## Further reading

For web accessibility, see the W3C's guidance on [visual presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html), [text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing), [contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), and [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). These pages explain the relevant WCAG 2.2 success criteria and their scope.

For Chinese typography, consult [GB/T 15834—2011 on punctuation](https://www.moe.gov.cn/ewebeditor/uploadfile/2012/06/01/20120601102833791.pdf) and [GB/T 15835—2011 on numerals in publications](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=F5DAC3377DA99C8D78AE66735B6359C7&refer=outter). For a long-form site's broader design principles and editorial voice, see [Gwern.net's design essay](https://gwern.net/design) and its [Manual of Style](https://gwern.net/style-guide).
