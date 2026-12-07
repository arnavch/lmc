# AGENTS.md: notes for AI coding agents

Read this before changing anything.

## What this is

- LMC 3403 (Technical Communication), Georgia Tech, Fall 2026. Assignment 4: Multimodal Project.
- Central question: **"To what extent do the safety benefits of facial recognition technology justify its use in public spaces?"**
- A single-page, scroll-through site that the team presents live to the class (about 20 people, about 5 minutes). Nobody visits it on their own. The presenter scrolls, clicks the interactions, and asks the class questions out loud.
- Polls are a quick show of hands. They are not recorded for the presentation.
- Graded on: documented technical design, a clear thesis, evidence of research, creative use of the medium, and audience awareness.

## Who edits what

Each person edits only their own section in `index.html` and their own `css/<name>.css` (with a class prefix such as `ve-`). Don't change anyone else's section.

- Aakash: opening (hero, opening poll, quick facts)
- Arnav: accuracy and privacy
- Muskan: scenario and survey
- Ved: risk by setting and final poll (`s6`, `s7`, `css/ved.css`)

Shared files (`styles.css`, `app.js`, `config.js`, the header, nav, dots and "Switching feed" dividers) only change when the group agrees.

## Files

- `index.html`: all content. Sections are `<section id="s1" class="sec">` to `<footer id="s8">` (Works Cited), with an `a.band` divider between each.
- `styles.css`: shared theme. Colors and fonts are variables in `:root`. Use them instead of new hex values.
- `css/<name>.css`: one file per person.
- `app.js`: nav and dot gliding, progress bar, active dot, and the older poll code.
- `config.js`, `supabase/schema.sql`, `.github/workflows/keep-supabase-awake.yml`: older poll storage (see below).

Run locally with `python3 -m http.server 8000` and open http://localhost:8000. Hosted on GitHub Pages from `main`. No build step, no frameworks.

## Scrolling

Snap scrolling is off: `useSnapScrolling` is `false` near the top of `app.js`. Scrolling is normal and free. Nav links and dots still glide to their section, and the progress bar, active dot and rise-in animations still work. Set it to `true` to bring back the old snap and rubber-band at each divider. Without snap, sections don't need a minimum height.

## Polls

- The final poll in `s7` is display only: no clicks, no storage.
- The opening poll (`s1`) and yes/no cards (`s5`) still use the older Supabase code in `app.js` (buttons with `data-poll` / `data-choice`), so clicking them saves an anonymous vote. Don't reuse those attributes for new display-only polls.
- No tracking, analytics or personal data.

## Content rules

- Only use claims from the 8 sources in the Works Cited section. Don't add new statistics, studies or quotes.
- In-text citations look like `(Cook et al.)` or `(Mesch and Lam)`. Use "and", never "&".
- Points that Roundtree's review quotes from other articles are credited as "Sources in Roundtree's review".
- These figures haven't been checked against the original articles: 74.7%, 79.5% and 67.5% (Mesch and Lam), and 704 participants across nine scenarios (Lai and Rau).
- Section 03 camera comparison shows ≈15% and ≈20%, which are our estimates from Cook's raw score differences (0.12, 0.16) assuming a typical score of about 0.8. Keep the 'Estimates…' caption with them.
- Green means benefits/for, red means risks/against, gray means neutral.

## Conventions

- Plain HTML, CSS and vanilla JS. Use classes, not inline styles, in new code.
- Accessibility: real `<button>` and `<a href>` elements, text contrast of at least 4.5:1, respect `prefers-reduced-motion`.
- Must work on a projector (1280×720) and at phone width.
