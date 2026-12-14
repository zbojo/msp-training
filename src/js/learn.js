import { el } from "./dom.js";
import { getStatus, KNOWN, toggleStatus, UNKNOWN } from "./progress.js";
import { topicBody, topicHeader } from "./topic-view.js";

function statusButton(topic, status, label, onChange) {
  const button = el("button", { type: "button", className: "button" }, label);
  const sync = () => {
    const isActive = getStatus(topic.id) === status;
    button.setAttribute("aria-pressed", isActive);
    button.classList.toggle("button--primary", isActive);
  };
  button.addEventListener("click", () => {
    toggleStatus(topic.id, status);
    onChange();
  });
  sync();
  return { button, sync };
}

function pagerLink({ path }, topic, label) {
  return topic && el("a", { href: path + topic.id }, `${label}: ${topic.number}. ${topic.title}`);
}

export function renderLearn(list, id, onProgress) {
  const { topics } = list;
  const index = topics.findIndex((topic) => topic.id === id);
  const topic = topics[index];
  const buttons = [];
  const onChange = () => {
    buttons.forEach(({ sync }) => sync());
    onProgress();
  };
  buttons.push(
    statusButton(topic, KNOWN, "Viem", onChange),
    statusButton(topic, UNKNOWN, "Zopakovať", onChange),
  );

  return el(
    "article",
    { className: "topic" },
    el("a", { className: "topic__back", href: list.home }, "Všetky témy"),
    topicHeader(topic),
    topicBody(topic),
    el("div", { className: "actions" }, buttons.map(({ button }) => button)),
    el(
      "nav",
      { className: "pager", ariaLabel: "Susedné témy" },
      pagerLink(list, topics[index - 1], "Predchádzajúca"),
      pagerLink(list, topics[index + 1], "Ďalšia"),
    ),
  );
}
