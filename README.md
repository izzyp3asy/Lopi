# Lopi

Lopi is an English practice app for intermediate learners who already speak some English but feel stuck, or who want to sharpen one specific area. Each day it gives you one short mission: a real situation, a suggested tone, and a few sentences to write. You see what worked and one thing to refine, then try again.

Levels follow the CEFR scale (A1–C1).

> **Status:** early beta. The web version in `public/` is the first working build. The app direction, built around a single daily mission, is being designed in `app-prototype/`.

## What's in this repository

| Folder | What it is |
| --- | --- |
| `public/` | Web beta. A static site that runs entirely in the browser. |
| `app-prototype/` | Click-through mobile prototype (390×844) of one daily mission, from home to finish. |

## Web beta (`public/`)

- Three learning tracks: Business, Everyday and Foundations, each with its own level
- Short writing lessons with instant, rule-based feedback: a score, a minimally edited version, a more natural alternative and notes on nuance
- A review box that collects expressions from your answers
- A weekly routine with study days you choose, plus a dated learning log
- Export to Markdown (for Notion) and JSON, and restore from JSON

**Privacy:** there is no account and no server. Your answers are stored only in this browser, unencrypted, until you export them. If you share a device, avoid saving sensitive answers.

### Run it locally

Open `public/index.html` in a modern browser. No build step or install is needed.

## App prototype (`app-prototype/`)

Open `app-prototype/index.html` and tap through five screens:

1. **Home:** today's mission at the top
2. **Mission brief:** today's goal, the situation and a suggested tone
3. **Answer:** write a short reply
4. **Refine:** one thing to refine, then rewrite
5. **Done:** what went well and what changed

This is static HTML. Feedback text is sample copy, and menus outside this flow are not wired up yet.

## Deployment

Pushing to `main` runs `.github/workflows/pages.yml`, which publishes `public/` to GitHub Pages. `app-prototype/` is not published.
