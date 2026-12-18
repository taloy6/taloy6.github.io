/**
 * rehype-sidenotes
 *
 * Turns Markdown footnotes into Gwern.net-style margin notes.
 *
 * remark turns `text[^1]` + `[^1]: note` into a superscript reference and a
 * `<section data-footnotes>` list at the end of the document. This plugin moves
 * each referenced note out of that list and into the paragraph that cites it,
 * wrapped in `<div class="graf has-sidenote">` so it can be absolutely
 * positioned in the page margin (see `.sidenote` in src/styles/gwern.css).
 *
 * Notes that cannot be lifted (a reference with no `<p>` ancestor) stay in the
 * bottom list, which keeps the page complete without JavaScript.
 */

const classList = (node) =>
  [].concat(node.properties?.className ?? []).map(String);

const isBackref = (node) => {
  if (node.type !== "element" || node.tagName !== "a") return false;
  if (node.properties && node.properties.dataFootnoteBackref !== undefined) {
    return true;
  }
  const href = String(node.properties?.href ?? "");
  if (href.includes("fnref")) return true;
  return classList(node).some((name) => name.includes("footnote-backref"));
};

const isFootnoteRef = (node) =>
  node.type === "element" &&
  node.tagName === "a" &&
  node.properties &&
  node.properties.dataFootnoteRef !== undefined;

const clone = (node) => JSON.parse(JSON.stringify(node));

/** Remove every back-reference arrow, at any depth. */
const stripBackrefs = (node) => {
  if (!node.children) return;
  node.children = node.children.filter((child) => !isBackref(child));
  node.children.forEach(stripBackrefs);
};

/** Trim the whitespace the arrow used to occupy at the end of the note. */
const trimTrailingSpace = (nodes) => {
  for (let i = nodes.length - 1; i >= 0; i -= 1) {
    const node = nodes[i];
    if (node.type === "text") {
      node.value = node.value.replace(/\s+$/, "");
      if (node.value) return;
      nodes.splice(i, 1);
      continue;
    }
    if (node.children) trimTrailingSpace(node.children);
    return;
  }
};

export default function rehypeSidenotes() {
  return (tree) => {
    let section = null;
    let sectionParent = null;
    let sectionIndex = -1;

    const top = tree.children || [];
    top.forEach((node, index) => {
      if (
        node.type === "element" &&
        node.tagName === "section" &&
        node.properties &&
        node.properties.dataFootnotes !== undefined
      ) {
        section = node;
        sectionParent = tree;
        sectionIndex = index;
      }
    });

    if (!section) return;

    /** footnote id -> <li> node */
    const items = new Map();
    const collect = (node) => {
      if (node.type === "element" && node.tagName === "li" && node.properties?.id) {
        items.set(String(node.properties.id), node);
      }
      (node.children || []).forEach(collect);
    };
    collect(section);
    if (!items.size) return;

    /** Find every reference together with its paragraph and that paragraph's slot. */
    const matches = [];
    const walk = (node, para, paraParent, paraIndex) => {
      (node.children || []).forEach((child, childIndex) => {
        if (isFootnoteRef(child) && para) {
          matches.push({
            ref: child,
            para,
            paraParent,
            paraIndex,
          });
        }
        if (child.type === "element" && child.tagName === "p") {
          walk(child, child, node, childIndex);
        } else {
          walk(child, para, paraParent, paraIndex);
        }
      });
    };
    walk(tree, null, null, -1);

    const consumed = new Set();
    const converted = new Set();
    let counter = 0;

    for (const match of matches) {
      const href = String(match.ref.properties.href || "");
      const id = decodeURIComponent(href.replace(/^#/, ""));
      const item = items.get(id);
      if (!item || consumed.has(id) || converted.has(match.para)) continue;
      if (!match.paraParent) continue;

      consumed.add(id);
      converted.add(match.para);

      counter += 1;
      const asideId = `sidenote-${counter}`;
      const refId = `sidenote-ref-${counter}`;
      const number = String(match.ref.children?.[0]?.value || counter).trim();

      // Reference: keep the number, point it at the margin note instead.
      match.ref.properties.href = `#${asideId}`;
      match.ref.properties.id = refId;
      match.ref.properties.className = [
        ...(match.ref.properties.className || []),
        "sidenote-ref",
      ];
      // The aria-describedby points at the footnotes heading, which is gone.
      delete match.ref.properties.ariaDescribedBy;
      delete match.ref.properties["aria-describedby"];

      // Aside: the footnote body, minus its back-reference arrow.
      const body = clone(item);
      stripBackrefs(body);
      trimTrailingSpace(body.children || []);

      const aside = {
        type: "element",
        tagName: "aside",
        properties: {
          className: ["sidenote"],
          id: asideId,
          dataRef: refId,
          dataNumber: number,
        },
        children: [
          {
            type: "element",
            tagName: "a",
            properties: {
              className: ["sidenote-number"],
              href: `#${refId}`,
              ariaLabel: `Back to reference ${number}`,
            },
            children: [{ type: "text", value: `${number}` }],
          },
          ...body.children,
        ],
      };

      // Turn the paragraph into a .graf wrapper so the aside can live inside it
      // (an <aside> inside <p> would be re-parsed as a sibling by browsers).
      // The original <p> node is reused as the wrapper's first child, which
      // keeps its children intact and avoids copying the subtree.
      const graf = {
        type: "element",
        tagName: "div",
        properties: {
          className: ["graf", "has-sidenote"],
          ...(match.para.properties?.id ? { id: match.para.properties.id } : {}),
        },
        children: [match.para, aside],
      };

      match.paraParent.children[match.paraIndex] = graf;
    }

    if (!consumed.size) return;

    // Drop the lifted notes; remove the whole section when nothing is left.
    const list = [];
    const collectLists = (node) => {
      if (node.type === "element" && node.tagName === "ol") list.push(node);
      (node.children || []).forEach(collectLists);
    };
    collectLists(section);
    for (const ol of list) {
      ol.children = ol.children.filter((li) => {
        const id = String(li.properties?.id || "");
        return !consumed.has(id);
      });
    }

    const remaining = list.some((ol) =>
      ol.children.some((child) => child.type === "element"),
    );
    if (!remaining && sectionParent) {
      sectionParent.children.splice(sectionIndex, 1);
    }
  };
}
