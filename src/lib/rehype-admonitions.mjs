/**
 * rehype-admonitions
 *
 * GitHub-style alerts (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`)
 * become Gwern.net-style admonition blocks: a coloured left rule, a tinted
 * background and a small-caps title. No extra Markdown syntax to learn.
 */

const KINDS = {
  NOTE: "note",
  TIP: "tip",
  IMPORTANT: "warning",
  WARNING: "warning",
  CAUTION: "error",
  ERROR: "error",
};

const MARKER = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION|ERROR)\]\s*/i;

const textOf = (node) => {
  if (node.type === "text") return node.value;
  if (!node.children) return "";
  return node.children.map(textOf).join("");
};

export default function rehypeAdmonitions() {
  return (tree) => {
    const walk = (node) => {
      const children = node.children || [];
      for (const child of children) {
        if (child.type === "element" && child.tagName === "blockquote") {
          const first = child.children.find((n) => n.type === "element");
          const paragraph = first?.tagName === "p" ? first : null;
          const match = paragraph ? textOf(paragraph).match(MARKER) : null;

          if (paragraph && match) {
            const kind = KINDS[match[1].toUpperCase()] || "note";
            const label =
              match[1].charAt(0).toUpperCase() +
              match[1].slice(1).toLowerCase();

            // Strip the marker from the first text node.
            const strip = (n) => {
              if (n.type === "text" && MARKER.test(n.value)) {
                n.value = n.value.replace(MARKER, "");
                return true;
              }
              return (n.children || []).some(strip);
            };
            strip(paragraph);

            const isEmptyParagraph = !textOf(paragraph).trim();
            const rest = child.children.filter((n) => n !== paragraph);

            child.tagName = "div";
            child.properties = {
              ...(child.properties || {}),
              className: ["admonition", kind],
            };
            child.children = [
              {
                type: "element",
                tagName: "div",
                properties: { className: ["admonition-title"] },
                children: [
                  {
                    type: "element",
                    tagName: "p",
                    properties: {},
                    children: [
                      {
                        type: "element",
                        tagName: "strong",
                        properties: {},
                        children: [{ type: "text", value: label }],
                      },
                    ],
                  },
                ],
              },
              ...(isEmptyParagraph ? [] : [paragraph]),
              ...rest,
            ];
          }
        }
        walk(child);
      }
    };

    walk(tree);
  };
}
