// Preserve native MathML for copying and assistive technology. Only equations
// wider than their column need a second, visually reflowed representation.
const reader = document.querySelector(".reader");
const equations = [...reader.querySelectorAll("math")];
const ns = "http://www.w3.org/1998/Math/MathML";
const wrapped = new Map();

for (const table of reader.querySelectorAll("table:not(:first-of-type)")) {
  const headings = [...table.querySelectorAll("thead th")].map(th => {
    const label = th.cloneNode(true);
    label.querySelectorAll("annotation").forEach(node => node.remove());
    return label.textContent.trim();
  });
  for (const row of table.tBodies[0].rows) {
    [...row.cells].forEach((cell, i) => { cell.dataset.heading = headings[i]; });
  }
}

function splitRow(nodes) {
  const groups = [];
  let group = [];
  let depth = 0;
  for (const node of nodes) {
    const op = node.localName === "mo" ? node.textContent : "";
    const space = node.localName === "mspace";
    if (depth === 0 && (space || /^(=|≤|≥|≠|⇔|→|⊆|∈|\+|−)$/.test(op)) && group.length) {
      groups.push(group);
      group = [];
    }
    if (space && !group.length) continue;
    group.push(node);
    // Pandoc can attach a power or subscript directly to a closing fence.
    const base = ["msub", "msup", "msubsup"].includes(node.localName) ? node.firstElementChild : node;
    const fence = base.localName === "mo" ? base.textContent : "";
    if (["(", "[", "{"].includes(fence)) depth++;
    if ([")", "]", "}"].includes(fence)) depth = Math.max(0, depth - 1);
    if (op === "," && depth === 0) {
      groups.push(group);
      group = [];
    }
  }
  if (group.length) groups.push(group);
  return groups;
}

function wrap(math) {
  const display = math.getAttribute("display") === "block";
  const outer = document.createElement("span");
  outer.className = display ? "wrapped-display" : "wrapped-inline";
  const source = document.createElement("span");
  source.className = "math-source";
  math.replaceWith(outer);
  outer.append(source);
  source.append(math);
  const root = math.querySelector("semantics").firstElementChild;
  const rows = root.localName === "mtable"
    ? [...root.children].map(row => [...row.children].flatMap(cell => [...cell.children]))
    : [root.localName === "mrow" ? [...root.children] : [root]];
  for (const row of rows) {
    const line = document.createElement("span");
    line.className = "math-line";
    line.setAttribute("aria-hidden", "true");
    for (const nodes of splitRow(row)) {
      const piece = document.createElementNS(ns, "math");
      if (display) piece.setAttribute("displaystyle", "true");
      const content = document.createElementNS(ns, "mrow");
      content.append(...nodes.map(node => node.cloneNode(true)));
      piece.append(content);
      if (line.childNodes.length) line.append(document.createElement("wbr"));
      line.append(piece);
    }
    outer.append(line);
  }
  wrapped.set(math, outer);
}

function reflow() {
  for (const [math, outer] of wrapped) outer.replaceWith(math);
  wrapped.clear();
  const wide = equations.filter(math => {
    const parent = math.closest("p, td, th, li, h3") || reader;
    const style = getComputedStyle(parent);
    const available = parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    return math.getBoundingClientRect().width > available + 0.5;
  });
  wide.forEach(wrap);
}

let lastWidth = -1;
new ResizeObserver(() => {
  if (reader.clientWidth === lastWidth) return;
  lastWidth = reader.clientWidth;
  reflow();
}).observe(reader);
document.fonts.ready.then(reflow);
