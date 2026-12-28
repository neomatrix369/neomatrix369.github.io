# neomatrix369.github.io

Static GitHub Pages site for standalone HTML, live benchmarks, explorers, and systems.

**Live site:** https://neomatrix369.github.io/

## Featured builds (hosted)

| Build | URL |
|------|-----|
| Home — all builds & pages | https://neomatrix369.github.io/ |
| Projects hub (AgentVetter, SIE, rag-params-finder, …) | https://neomatrix369.github.io/pages/projects.html |
| Digital Twins — Reality Check robotics hackathon | https://neomatrix369.github.io/pages/digital-twins-reality-check.html |
| Halo competition — results and lessons | https://neomatrix369.github.io/pages/halo-competition.html |
| Halo competition — post-mortem report | https://neomatrix369.github.io/demos/halo-postmortem/ |
| Doc extract — project write-up | https://neomatrix369.github.io/pages/playgroup-202602-docextract.html |
| Doc extract — playground archive (33 snapshots) | https://neomatrix369.github.io/demos/playgroup-202602-docextract/ |
| Doc extract — Doubleword guide | https://neomatrix369.github.io/demos/playgroup-202602-docextract/extractor-all-doubleword.html |
| Learning hub — Superlinked SIE | https://neomatrix369.github.io/demos/superlinked-sie-learning-hub/ |
| Learning hub — AgentVetter & security | https://neomatrix369.github.io/demos/agentvetter-learning-hub/ |
| Learning hub — Doubleword | https://neomatrix369.github.io/demos/doubleword-learning-hub/ |
| Learning hub — Modal | https://neomatrix369.github.io/demos/modal-learning-hub/ |
| Laguna py-bug-trace — project page | https://neomatrix369.github.io/pages/laguna-py-bug-trace.html |
| Laguna py-bug-trace — reports & explorer | https://neomatrix369.github.io/demos/laguna-py-bug-trace/ |
| AgentVetter dashboard | https://neomatrix369.github.io/demos/agentvetter-dashboard/ |
| Claude Code concept map | https://neomatrix369.github.io/demos/claude-code-concept-map.html |

## Folder layout

```text
neomatrix369.github.io/
├── index.html              # landing page
├── .nojekyll               # skip Jekyll processing on GitHub Pages
├── assets/
│   ├── css/site.css        # shared styling
│   └── js/site.js          # index page loader
├── pages/
│   ├── manifest.json       # page catalog for the home page
│   └── *.html              # project summaries
└── demos/                  # URL path kept for permanence — interactive builds
    └── */                  # interactive archives & explorers
```

## Add a page

1. Put static HTML in `pages/` or interactive builds in `demos/`.
2. Add an entry to `pages/manifest.json`.

Use `"kind": "interactive"` for canvas, WebGL, or other JS-heavy pages. Group related pages with `"kind": "group"` and `children`.

## Local preview

```bash
cd neomatrix369.github.io
python3 -m http.server 8080
```

Open http://localhost:8080

## AgentVetter dashboard (mock-only)

Hosted at https://neomatrix369.github.io/demos/agentvetter-dashboard/

Source of truth is the AgentVetter repo (`prototypes/dc-dashboard/`). This site keeps a **mock-only** snapshot (empty Supabase keys). Refresh after AgentVetter dashboard changes:

```bash
./scripts/sync-agentvetter-dashboard.sh
# or: bash .claude/skills/sync-agentvetter-pages/scripts/sync.sh
```

Agent skill (project-local, gitignored): `.claude/skills/sync-agentvetter-pages` — invoke as `/sync-agentvetter-pages`.
Also linked from `.cursor/skills/` and `.codex/skills/` in the AgentVetter repo.

Preview: http://localhost:8080/demos/agentvetter-dashboard/

## Publish to GitHub Pages

1. Push this folder to the `main` branch of **`neomatrix369/neomatrix369.github.io`**.
2. In repo settings → Pages, set source to **Deploy from branch** → `main` → `/ (root)`.
3. Site: https://neomatrix369.github.io/

Optional custom domain: add a `CNAME` file at the repo root with your domain, then configure DNS at your registrar.
