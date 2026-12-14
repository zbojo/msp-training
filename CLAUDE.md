# msp-training

Static study app for the oral exam in software project management (MSP). It contains 70 exam topics in Slovak, each with a 5–10 sentence answer followed by bullet points, and a quiz mode.

## Commands

- Run locally: `python3 -m http.server 8000 -d src`, then open http://localhost:8000 (ES modules do not load from `file://`)
- Validate content: `node scripts/check-content.mjs`
- Deploy: push to `main`; `.github/workflows/deploy.yml` validates content and publishes `src/` to GitHub Pages

## Structure

- `src/index.html` – page shell
- `src/css/` – `base.css` (tokens, buttons), `layout.css` (top bar, sidebar), `topic.css` (topic content)
- `src/data/` – study content, one file per category; `index.js` defines their order
- `src/js/main.js` – entry point and hash routing
- `src/js/sidebar.js` – topic list, search and progress
- `src/js/learn.js` / `quiz.js` – the two modes
- `src/js/overview.js` – comparison table page of a category
- `src/js/topic-view.js` – shared topic rendering
- `src/js/graph.js` – control flow graphs drawn as SVG
- `src/js/progress.js` – known/repeat marks, stored in localStorage
- `src/js/dom.js` – element helper
- `scripts/check-content.mjs` – content validation

## Content

Topic shape: `id`, `title`, `origin`, `source`, `answer`, `points`, optional `graph`, `formulas` and `table`. Graph edges refer to nodes by their 1-based number. A point is a string or a `[term, text]` pair.

- Topic numbers are generated in `src/data/index.js` from the display order; do not write them into titles.
- A category may have an `overview` (see `models-overview.js`): an unnumbered comparison page, not part of the 70 topics or the quiz.
- Keep topic titles exactly as in the official exam list.
- `answer` must have 5–10 sentences.
- `origin`: `slides` (covered by lectures), `partial` (lectures have only a diagram or short notes), `general` (not from the lectures). Never mark supplemented content as `slides`.
- `source` names the lecture file and page.
- Do not commit lecture PDFs or images from them.
- `ordering.js` lists the topics in an alternative order with English titles (page `#/zoradenie`). It only refers to topic ids, so answers are never duplicated; one entry may join several topics.

## Rules

- Plain HTML, CSS and JavaScript only. No frameworks, dependencies or build step.
- Keep the Content-Security-Policy strict: no inline scripts or styles, no external resources.
- UI text and study content are in Slovak; code, comments, docs and commit messages are in English.
- Keep comments brief, and only where the code is not self-explanatory.

## Git

- Never add `Co-Authored-By` or any other AI attribution to commits or pull requests.
- Write short commit messages in the imperative mood.
