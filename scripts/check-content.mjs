// Validates study content; run before every deployment.
import { topics } from "../src/data/index.js";

const EXPECTED_TOPICS = 70;
const MIN_SENTENCES = 5;
const MAX_SENTENCES = 10;
const ORIGINS = ["slides", "partial", "general"];

const errors = [];
const segmenter = new Intl.Segmenter("sk", { granularity: "sentence" });

if (topics.length !== EXPECTED_TOPICS) {
  errors.push(`expected ${EXPECTED_TOPICS} topics, found ${topics.length}`);
}
if (new Set(topics.map(({ id }) => id)).size !== topics.length) {
  errors.push("topic ids are not unique");
}

for (const { id, title, answer, points, origin, source, table, graph } of topics) {
  const sentences = [...segmenter.segment(answer)].length;
  if (sentences < MIN_SENTENCES || sentences > MAX_SENTENCES) {
    errors.push(`${id}: answer has ${sentences} sentences`);
  }
  if (!title || !source || !points.length) errors.push(`${id}: missing title, source or points`);
  if (!ORIGINS.includes(origin)) errors.push(`${id}: unknown origin "${origin}"`);
  if (table?.rows.some((row) => row.length !== table.head.length)) errors.push(`${id}: uneven table`);
  if (graph?.edges.some(({ from, to }) => !graph.nodes[from - 1] || !graph.nodes[to - 1])) {
    errors.push(`${id}: graph edge without a node`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`${topics.length} topics OK`);
