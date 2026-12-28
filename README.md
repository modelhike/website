# ModelHike — marketing site

Static, dependency-free site for **ModelHike** — a typed application modeling language and compiler.
Own the WHAT. Automate the HOW. Built for senior developers and optimized for AI agents.

## Stack

- Plain HTML at repo root; everything else static lives under `assets/`. No bundler, no framework.
- **Wremena** (public domain, by The Temporary State) self-hosted in `assets/fonts/` for editorial serif headings — the previous jsDelivr CDN source went 404, so the font is now shipped with the site.
- Inter + Geist Mono via Google Fonts.
- Vanilla `IntersectionObserver` for reveals, the story rail, and the code-avalanche player; players are state machines with Step/Replay controls and full reduced-motion fallbacks. No JS is required to read any page.

## Run locally

Any static server works. Two zero-install options:

```bash
# Python
python3 -m http.server 4000

# Node
npx serve -l 4000 .
```

Then open http://localhost:4000.

## Pages

| File             | Purpose                                                                 |
|------------------|-------------------------------------------------------------------------|
| `index.html`     | Homepage: product narrative, Homebrew install, Live Lab discovery, and API blueprint comparison. |
| `language.html`  | Language + compiler reference: annotated DSL, workflow, pipeline, JSON CLI examples, three public project blueprints, agent loop, roadmap. |
| `faq.html`       | 22-question FAQ covering installation, supported platforms, blueprints, and Live Lab. |
| `labs.html`      | Live Lab explainer for the embedded browser/WASM experience.             |
| `labs.md`        | Markdown mirror for the Labs explainer.                                  |
| `index.md` etc.  | Per-page markdown mirrors for humans + AI (same basename convention).   |

## Assets

| Path                          | Purpose                                                                 |
|-------------------------------|-------------------------------------------------------------------------|
| `assets/styles.css`           | Design system: warm paper, aubergine technical surfaces, olive accent, Wremena/Inter/Geist Mono. |
| `assets/app.js`               | Hero transformation, vs-spec toggle, code avalanche, blueprint switch, tabs/steppers, FAQ, copy buttons, mobile nav. |
| `assets/demo/airport-manifest.json` | Measured demo data: 38-line model → 38 text/source files, 1,458 newline-terminated lines, 21 Java files. Excludes binary files and build outputs. |
| `assets/demo/airport/*`       | Recorded model + generated-file excerpts used in snippets.              |
| `assets/fonts/`               | Self-hosted Wremena.                                                    |
| `llms.txt`, `llms-full.txt`   | Machine-readable summary and full copy ([llmstxt.org](https://llmstxt.org)). |
| `robots.txt`, `sitemap.xml`   | Crawler config + sitemap.                                               |

## AI-agent optimization

Semantic HTML5, JSON-LD (Organization, SoftwareApplication, FAQPage), `llms.txt`/`llms-full.txt`, per-page `*.md` companions, permissive `robots.txt`, and full rendering without JavaScript.

## Claims policy

Every quantitative claim on the site is measured or labeled. The avalanche counts come from a fresh compiler run of `assets/demo/airport/app.modelhike.txt`; the manifest includes UTF-8 text/source files and counts lines using newline terminators (`wc -l` semantics), excluding the binary Gradle wrapper and build outputs.

## Install

The recommended install path is `brew install modelhike/tap/modelhike`. Homebrew requires Blood 0.0.25 to build the CLI during installation; the installed binary does not need Blood at runtime. See the [Quickstart](https://docs.modelhike.com/quickstart/) for platform support and setup details.

## Deploying

Drop the folder on any static host: Vercel, Netlify, Cloudflare Pages, S3, GitHub Pages. No build step required.
