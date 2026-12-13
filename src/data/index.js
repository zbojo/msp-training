import metrics from "./metrics.js";
import estimation from "./estimation.js";
import models from "./models.js";
import agile from "./agile.js";
import specification from "./specification.js";
import implementation from "./implementation.js";
import testing from "./testing.js";
import evaluation from "./evaluation.js";
import itil from "./itil.js";

export const categories = [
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

export const topics = categories.flatMap((category) =>
  category.topics.map((topic) => ({ ...topic, category: category.title })),
);
