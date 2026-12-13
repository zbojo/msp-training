import { el } from "./dom.js";

function renderRow([topicId, name, ...cells]) {
  return el(
    "tr",
    {},
    el("th", { scope: "row" }, el("a", { href: `#/tema/${topicId}` }, name)),
    cells.map((cell) => el("td", {}, cell)),
  );
}

function renderGroup({ title, rows }, columnCount) {
  return el(
    "tbody",
    {},
    el("tr", { className: "overview__group" }, el("th", { colSpan: columnCount, scope: "rowgroup" }, el("span", {}, title))),
    rows.map(renderRow),
  );
}

export function renderOverview({ category, title, intro, head, groups, notes, source }) {
  return el(
    "article",
    { className: "topic topic--wide" },
    el("a", { className: "topic__back", href: "#/" }, "Všetky témy"),
    el("p", { className: "topic__category" }, category),
    el("h1", {}, title),
    el("p", {}, intro),
    el(
      "div",
      { className: "table-wrap", tabIndex: 0, role: "region", ariaLabel: title },
      el(
        "table",
        { className: "overview" },
        el("thead", {}, el("tr", {}, head.map((cell) => el("th", { scope: "col" }, cell)))),
        groups.map((group) => renderGroup(group, head.length)),
      ),
    ),
    el("h2", {}, "Ako si to zapamätať"),
    el("ul", { className: "topic__points" }, notes.map(([term, text]) => el("li", {}, el("strong", {}, term), ` – ${text}`))),
    el("footer", { className: "topic__origin" }, el("p", {}, source)),
  );
}
