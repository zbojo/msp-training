import { el } from "./dom.js";
import { renderGraph } from "./graph.js";

const ORIGIN_NOTES = {
  partial: ["Čiastočne doplnené.", " Prednáška má k téme len schému alebo krátke body, zvyšok je zo všeobecných znalostí."],
  general: ["Doplnené.", " Vysvetlenie nie je z dodaných prednášok, over si ho podľa svojich poznámok."],
};

function renderPoint(point) {
  if (!Array.isArray(point)) return el("li", {}, point);
  const [term, text] = point;
  return el("li", {}, el("strong", {}, term), ` – ${text}`);
}

function renderTable({ head, rows }) {
  return el(
    "div",
    { className: "table-wrap" },
    el(
      "table",
      {},
      el("thead", {}, el("tr", {}, head.map((cell) => el("th", { scope: "col" }, cell)))),
      el("tbody", {}, rows.map((row) => el("tr", {}, row.map((cell) => el("td", {}, cell))))),
    ),
  );
}

function renderOrigin({ origin, source }) {
  const note = ORIGIN_NOTES[origin];
  return el(
    "footer",
    { className: "topic__origin" },
    note && el("p", {}, el("strong", {}, note[0]), note[1]),
    el("p", {}, `Zdroj: ${source}`),
  );
}

export function topicHeader(topic) {
  return [
    el("p", { className: "topic__category" }, topic.category),
    el("h1", {}, `${topic.number}. ${topic.title}`),
    topic.subtitle && topic.subtitle !== topic.title && el("p", { className: "topic__subtitle" }, topic.subtitle),
  ];
}

export function topicBody(topic) {
  if (topic.parts) {
    return topic.parts.flatMap((part) => [
      el("h2", { className: "topic__part" }, part.title),
      ...topicBody(part),
    ]);
  }
  return [
    el("p", { className: "topic__answer" }, topic.answer),
    topic.graph && el(
      "figure",
      { className: "graph" },
      renderGraph(topic.graph),
      el("figcaption", {}, "Krúžky sú uzly (n), šípky sú hrany (e)."),
    ),
    topic.formulas && el("ul", { className: "formulas" }, topic.formulas.map((text) => el("li", {}, text))),
    topic.table && renderTable(topic.table),
    el("h2", {}, "V bodoch"),
    el("ul", { className: "topic__points" }, topic.points.map(renderPoint)),
    renderOrigin(topic),
  ];
}
