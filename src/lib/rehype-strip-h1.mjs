/**
 * rehype-strip-leading-h1
 *
 * Notes often start with `# Title`. The page layout already renders the title
 * from front-matter (or from that very heading), so the leading H1 inside the
 * body would duplicate it. Remove it.
 */

export default function rehypeStripLeadingH1() {
  return (tree) => {
    const children = tree.children || [];
    const index = children.findIndex(
      (node) =>
        !(node.type === "text" && !node.value.trim()) && node.type !== "comment",
    );
    if (index === -1) return;
    const node = children[index];
    if (node.type === "element" && node.tagName === "h1") {
      children.splice(index, 1);
    }
  };
}
