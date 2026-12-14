import { mainList, orderedList, overviews } from "../data/index.js";
import { renderLearn } from "./learn.js";
import { renderOverview } from "./overview.js";
import { resetProgress } from "./progress.js";
import { renderQuiz } from "./quiz.js";
import { renderSidebar } from "./sidebar.js";

const content = document.getElementById("content");
const search = document.getElementById("search");

// Routes: #/ (home), #/tema/<id>, #/prehlad/<id>, #/zoradenie[/<id>], #/skusanie
function parseRoute() {
  const [, page, id] = location.hash.split("/");
  if (page === "skusanie") return { mode: "quiz", view: "topic", list: mainList };
  const overview = page === "prehlad" && overviews.find((item) => item.id === id);
  if (overview) return { mode: "learn", view: "topic", list: mainList, id, overview };
  const isOrdering = page === "zoradenie";
  const mode = isOrdering ? "ordering" : "learn";
  const list = isOrdering ? orderedList : mainList;
  const isTopic = (isOrdering || page === "tema") && list.topics.some((topic) => topic.id === id);
  return isTopic
    ? { mode, view: "topic", list, id }
    : { mode, view: "home", list, id: list.topics[0].id };
}

function updateSidebar() {
  const { list, id } = parseRoute();
  renderSidebar(list, search.value, id);
}

function renderContent({ mode, list, id, overview }) {
  if (mode === "quiz") return renderQuiz(updateSidebar);
  return overview ? renderOverview(overview) : renderLearn(list, id, updateSidebar);
}

function render() {
  const route = parseRoute();
  const { mode, view } = route;
  document.body.dataset.view = view;
  document.querySelectorAll("[data-mode-link]").forEach((link) => {
    if (link.dataset.modeLink === mode) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  content.replaceChildren(renderContent(route));
  updateSidebar();
}

window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
  content.focus({ preventScroll: true });
});

search.addEventListener("input", updateSidebar);

document.getElementById("reset-button").addEventListener("click", () => {
  if (!window.confirm("Vynulovať označené témy?")) return;
  resetProgress();
  render();
});

render();
