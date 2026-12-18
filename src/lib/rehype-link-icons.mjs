import { visit } from "unist-util-visit";

/**
 * rehype-link-icons
 *
 * Gwern.net marks links with a small superscript icon so that the reader knows
 * where a link goes before hovering. This is the same idea, using typographic
 * marks (Gwern itself uses text icons such as "MS", "Vox" and "GPP" for the
 * same purpose) instead of an SVG sprite.
 */

const SITES = [
  [/(^|\.)github\.com$/i, "GH", "mono"],
  [/(^|\.)github\.io$/i, "GH", "mono"],
  [/(^|\.)arxiv\.org$/i, "AR", "mono"],
  [/(^|\.)x\.com$|(^|\.)twitter\.com$/i, "X", "mono"],
  [/(^|\.)youtube\.com$|^youtu\.be$/i, "YT", "mono"],
  [/(^|\.)reddit\.com$/i, "r/", "mono"],
  [/(^|\.)news\.ycombinator\.com$/i, "HN", "mono"],
  [/(^|\.)stackoverflow\.com$/i, "SO", "mono"],
  [/(^|\.)npmjs\.com$/i, "npm", "mono"],
  [/(^|\.)developer\.mozilla\.org$/i, "MDN", "mono"],
  [/(^|\.)bilibili\.com$/i, "B", "mono"],
  [/(^|\.)zhihu\.com$/i, "知", "sans"],
  [/(^|\.)douban\.com$/i, "豆", "sans"],
  [/(^|\.)substack\.com$/i, "SS", "mono"],
  [/(^|\.)gwern\.net$/i, "G", "serif"],
  [/(^|\.)wikipedia\.org$/i, "W", "serif"],
  [/(^|\.)archive\.org$/i, "A", "mono"],
  [/(^|\.)doi\.org$/i, "DOI", "mono"],
];

export default function rehypeLinkIcons() {
  return (tree) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "a") return;
      const href = node.properties?.href;
      if (typeof href !== "string" || !/^https?:\/\//i.test(href)) return;

      let url;
      try {
        url = new URL(href);
      } catch {
        return;
      }

      const host = url.hostname.replace(/^www\./i, "");
      const hit = SITES.find(([pattern]) => pattern.test(host));

      node.properties.dataLinkIcon = hit ? hit[1] : "↗";
      node.properties.dataLinkIconType = hit ? hit[2] : "mono";
      node.properties.target = "_blank";
      node.properties.rel = "noopener noreferrer";
      node.properties.className = [
        ...new Set([
          ...(node.properties.className || []),
          "link-external",
          hit ? "link-annotated" : "link-plain",
        ]),
      ];
    });
  };
}
