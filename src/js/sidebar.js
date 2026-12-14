import { mainList, orderedList } from "../data/index.js";
import { el } from "./dom.js";
import { getStatus, KNOWN, UNKNOWN } from "./progress.js";

const STATUS_LABELS = { [KNOWN]: "viem", [UNKNOWN]: "opakovať" };

// Ignores case and diacritics.
function normalize(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function searchText({ title, subtitle, answer, points, parts }) {
  if (parts) return normalize([title, ...parts.map(searchText)].join(" "));
  return normalize([title, subtitle, answer, ...points.flat()].join(" "));
}

const searchIndex = new Map(
  [...mainList.topics, ...orderedList.topics].map((topic) => [topic, searchText(topic)]),
);

// Accepts "12", "12." and "#12"; other numbers fall back to text search.
function findByNumber(topics, query) {
  const number = Number(query.trim().match(/^#?(\d+)\.?$/)?.[1]);
  return topics.find((topic) => topic.number === number);
}

function topicItem(path, topic, currentId) {
  const status = getStatus(topic.id);
  const link = el(
    "a",
    { href: path + topic.id },
    el("span", { className: "group__number" }, `${topic.number}.`),
    el("span", { className: "group__title" }, topic.title),
    status && el("span", { className: `status status--${status}` }, STATUS_LABELS[status]),
  );
  if (topic.id === currentId) link.setAttribute("aria-current", "page");
  return el("li", {}, link);
}

function overviewItem({ id, title }, currentId) {
  const link = el("a", { className: "group__overview", href: `#/prehlad/${id}` }, title);
  if (id === currentId) link.setAttribute("aria-current", "page");
  return el("li", {}, link);
}

export function renderSidebar({ path, groups, topics }, query, currentId) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const numbered = findByNumber(topics, query);
  const matches = (topic) =>
    numbered ? topic === numbered : words.every((word) => searchIndex.get(topic).includes(word));
  const matchesOverview = ({ title }) =>
    !numbered && words.every((word) => normalize(title).includes(word));

  const sections = groups
    .map((category) => ({
      ...category,
      topics: category.topics.filter(matches),
      overview: category.overview && matchesOverview(category.overview) && category.overview,
    }))
    .filter((category) => category.topics.length > 0 || category.overview)
    .map((category) =>
      el(
        "section",
        { className: "group" },
        el("h2", {}, category.title),
        el(
          "ul",
          {},
          category.topics.map((topic) => topicItem(path, topic, currentId)),
          category.overview && overviewItem(category.overview, currentId),
        ),
      ),
    );

  document.getElementById("topic-list").replaceChildren(
    ...(sections.length ? sections : [el("p", { className: "empty" }, "Žiadna téma nezodpovedá hľadaniu.")]),
  );

  const known = topics.filter((topic) => getStatus(topic.id) === KNOWN).length;
  document.getElementById("progress-text").textContent = `Viem ${known} z ${topics.length}`;
}
