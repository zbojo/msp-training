import metrics from "./metrics.js";
import estimation from "./estimation.js";
import models from "./models.js";
import agile from "./agile.js";
import specification from "./specification.js";
import implementation from "./implementation.js";
import testing from "./testing.js";
import evaluation from "./evaluation.js";
import itil from "./itil.js";
import ordering from "./ordering.js";

const orderedCategories = [
  metrics,
  estimation,
  models,
  agile,
  specification,
  implementation,
  testing,
  evaluation,
  itil,
];

// Topics are numbered continuously across categories.
let lastNumber = 0;

export const categories = orderedCategories.map((category) => ({
  ...category,
  topics: category.topics.map((topic) => ({
    ...topic,
    number: (lastNumber += 1),
    category: category.title,
  })),
}));

export const topics = categories.flatMap((category) => category.topics);

// Comparison pages are not exam topics, so they have no number.
export const overviews = categories
  .filter((category) => category.overview)
  .map((category) => ({ ...category.overview, category: category.title }));

const orderedTopics = ordering.map((id, index) => ({
  ...topics.find((topic) => topic.id === id),
  number: index + 1,
}));

// Browsable lists: `home` is the route of the list, `path` the prefix of its topics.
export const mainList = { home: "#/", path: "#/tema/", groups: categories, topics };
export const orderedList = {
  home: "#/zoradenie",
  path: "#/zoradenie/",
  groups: [{ title: "Zoznam otázok k ústnej časti", topics: orderedTopics }],
  topics: orderedTopics,
};
