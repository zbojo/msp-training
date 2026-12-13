const SVG_NS = "http://www.w3.org/2000/svg";
const NODE_RADIUS = 20;
const ARROW_GAP = 3;

function svg(tag, attributes = {}, ...children) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children);
  return node;
}

// Moves a point from the node centre to its border, towards the target.
function toBorder({ x, y }, target, distance) {
  const length = Math.hypot(target.x - x, target.y - y);
  return {
    x: x + ((target.x - x) / length) * distance,
    y: y + ((target.y - y) / length) * distance,
  };
}

function renderEdge({ from, to, via, label, labelDy = -8 }, nodes) {
  const source = nodes[from - 1];
  const target = nodes[to - 1];
  const control = via
    ? { x: via[0], y: via[1] }
    : { x: (source.x + target.x) / 2, y: (source.y + target.y) / 2 };
  const start = toBorder(source, control, NODE_RADIUS);
  const end = toBorder(target, control, NODE_RADIUS + ARROW_GAP);
  const middle = {
    x: (start.x + 2 * control.x + end.x) / 4,
    y: (start.y + 2 * control.y + end.y) / 4,
  };

  return [
    svg("path", {
      class: "graph__edge",
      d: `M${start.x} ${start.y} Q${control.x} ${control.y} ${end.x} ${end.y}`,
      "marker-end": "url(#graph-arrow)",
    }),
    svg("text", { class: "graph__edge-label", x: middle.x, y: middle.y + labelDy }, label),
  ];
}

function renderNode({ x, y, label, labelX = x, labelY = y + 40, anchor = "middle" }, index) {
  return [
    svg("circle", { class: "graph__node", cx: x, cy: y, r: NODE_RADIUS }),
    svg("text", { class: "graph__number", x, y: y + 5 }, String(index + 1)),
    svg("text", { x: labelX, y: labelY, "text-anchor": anchor }, label),
  ];
}

// Draws a control flow graph; edges refer to nodes by their 1-based number.
export function renderGraph({ height, description, nodes, edges }) {
  const arrow = svg(
    "marker",
    { id: "graph-arrow", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
    svg("path", { class: "graph__arrow", d: "M0 0 L10 5 L0 10 Z" }),
  );
  return svg(
    "svg",
    { class: "graph__drawing", viewBox: `0 0 500 ${height}`, role: "img", "aria-label": description },
    svg("defs", {}, arrow),
    ...edges.flatMap((edge) => renderEdge(edge, nodes)),
    ...nodes.flatMap(renderNode),
  );
}
