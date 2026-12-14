// Validates study content; run before every deployment.
import { orderedList, overviews, topics } from "../src/data/index.js";
import ordering from "../src/data/ordering.js";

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

const topicIds = new Set(topics.map(({ id }) => id));
for (const { id, head, groups } of overviews) {
  for (const [topicId, ...cells] of groups.flatMap(({ rows }) => rows)) {
    if (!topicIds.has(topicId)) errors.push(`${id}: unknown topic "${topicId}"`);
    if (cells.length !== head.length) errors.push(`${id}: uneven row "${topicId}"`);
  }
}

const orderedIds = ordering.flatMap(([ids]) => ids);
for (const id of orderedIds) {
  if (!topicIds.has(id)) errors.push(`ordering: unknown topic "${id}"`);
}
if (new Set(orderedIds).size !== orderedIds.length) errors.push("ordering: repeated topic");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`${topics.length} topics OK, ${orderedList.topics.length} in the alternative order`);
