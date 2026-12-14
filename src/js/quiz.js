import { topics } from "../data/index.js";
import { el } from "./dom.js";
import { getStatus, KNOWN, setStatus, UNKNOWN } from "./progress.js";
import { topicBody, topicHeader } from "./topic-view.js";

// Prefers topics that are not marked as known yet.
function pickTopic(previousId) {
  const others = topics.filter((topic) => topic.id !== previousId);
  const remaining = others.filter((topic) => getStatus(topic.id) !== KNOWN);
  const pool = remaining.length ? remaining : others;
  return pool[Math.floor(Math.random() * pool.length)];
}

function button(label, onClick, isPrimary = false) {
  const node = el("button", { type: "button", className: "button" }, label);
  node.classList.toggle("button--primary", isPrimary);
  node.addEventListener("click", onClick);
  return node;
}

export function renderQuiz(onProgress) {
  const article = el("article", { className: "topic" });

  function ask(previousId) {
    const topic = pickTopic(previousId);

    const rate = (status) => {
      setStatus(topic.id, status);
      onProgress();
      ask(topic.id);
      window.scrollTo(0, 0);
      article.querySelector("button").focus({ preventScroll: true });
    };

    const reveal = () => {
      const known = button("Viem", () => rate(KNOWN), true);
      article.replaceChildren(
        ...topicHeader(topic).filter(Boolean),
        ...topicBody(topic).filter(Boolean),
        el("div", { className: "actions" }, known, button("Zopakovať", () => rate(UNKNOWN))),
      );
      known.focus({ preventScroll: true });
    };

    article.replaceChildren(
      ...topicHeader(topic).filter(Boolean),
      el("p", { className: "quiz-hint" }, "Odpovedz nahlas 5 až 10 vetami, potom si odpoveď skontroluj."),
      el(
        "div",
        { className: "actions" },
        button("Zobraziť odpoveď", reveal, true),
        button("Iná otázka", () => ask(topic.id)),
      ),
    );
  }

  ask();
  return article;
}
