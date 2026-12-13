# msp-training

Study app for the oral exam in software project management (MSP): 70 topics in Slovak with short answers, bullet points, search and a quiz mode.

**App:** https://zbojo.github.io/msp-training/

Topics that go beyond the lecture slides are marked in the app. Progress is stored only in the browser.

## Development

```sh
python3 -m http.server 8000 -d src
node scripts/check-content.mjs
```

Every push to `main` validates the content and deploys `src/` to GitHub Pages.
