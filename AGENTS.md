# AGENTS.md: context for AI coding agents

Read this before changing anything. It explains what this site is for, how it works, and what must not break.

## 1. What this project is

- **Course:** LMC 3403 (Technical Communication), Georgia Tech, Fall 2026. Instructor: Galen Bunting.
- **Assignment:** Assignment 4, Multimodal Project (15 pts, due Dec 7, 2026). Turn the group's literature review ("synthesis") into a multimodal piece for a chosen audience.
- **Research question:** *To what extent do the safety benefits of facial recognition technology (FRT) justify its use in public spaces?*
- **Audience:** the general public. Assume non-experts who skim, often on a phone.
- **Team:** Aakash, Arnav, Muskan, Ved. The site shows `[TEAM NAMES]` as a placeholder until the team fills it in.
- **Site name:** "Face Value" (working title).

### How it's graded (keep these in mind for every change)
1. Good technical design, documented (the About/Sources section says how it was built).
2. A clear thesis (the research question appears on the Home section).
3. Research competence: every claim is tied to one of the 8 sources.
4. Effective non-text form: design, structure and interaction support the argument.
5. Creative realization: things a paper can't do (polls, scroll interaction, CCTV theme).
6. Audience awareness: plain language, short paragraphs, mobile-friendly.

## 2. Content rules (important)

- **Only use claims from the 8 sources below.** Don't add new statistics, studies, real-world cases or quotes unless the team supplies a source.
- Keep in-text citations in the form `(Cook et al.)`, `(Shukri and Fadzil)`, `(Mesch and Lam)`. Always use "and", never "&".
- Points that Roundtree's review **quotes from other articles** must be credited as "Sources in Roundtree's review", not to Roundtree herself. These include consent fatigue, FRT working without active consent, no expectation of privacy in public, and stolen facial data being unchangeable.
- "Chilling effect" is Murray's term. Use it.
- Some figures came from teammates' quotes and **haven't been checked against the original articles**: 74.7%, 79.5% and 67.5% (Mesch and Lam), and 704 participants across nine scenarios (Lai and Rau). Flag them if asked to verify, and don't invent replacements.
- Checked against the articles: Cook et al. (11 systems, 363 volunteers, 2018 DHS test; skin tone had the largest effect; the best system nearly closed the gap), Thumma et al. (Ethical Risk Score: policing 77.6% overall, privacy 85%, bias 78%; transit 60.4%, smart city 58.2%, retail 45.0%; expert-set weights), Murray (chilling effect, city-wide look-back, law lagging behind), and Roundtree (54 articles, privacy as the main concern, benefit claims mostly anecdotal).

### Sources
1. Cook, C. M., et al. (2019). Demographic Effects in Facial Recognition and Their Dependence on Image Acquisition. *IEEE T-BIOM*.
2. González, N. M., et al. (2026). "Face the Facts." *Computer Law and Security Review*.
3. Lai, X., and Rau, P.-L. P. (2021). Has Facial Recognition Technology Been Misused? *Computers in Human Behavior*.
4. Mesch, G., and Lam, I. (2025). Public Perceptions about the Police's Use of Facial Recognition Technologies. *AI & Society*.
5. Murray, D. (2024). Facial Recognition and the End of Human Rights as We Know Them? *Netherlands Quarterly of Human Rights*.
6. Roundtree, A. K. (2021). Ethics and Facial Recognition Technology: An Integrative Review. *WSAI*, IEEE.
7. Shukri, A. A. A., and Fadzil, L. M. (2024). Evil and Fear Detection Using Facial Recognition Algorithms for Crime Prevention. *IJEEE*.
8. Thumma, C., et al. (2025). Ethical Considerations in AI-Driven Surveillance Systems. *CINS*, IEEE.

## 3. Site structure

One page. A fixed header at the top, a scrolling content area (`#scroller`), and a dot navigator on the right.

| id | Section | Purpose |
|---|---|---|
| `s1` | Home | Hero, **opening poll** (`before`), section previews, research question |
| `s2` | Benefits | How FRT works (Murray), crime prevention (Shukri and Fadzil), public expectations (Mesch and Lam), "the catch" (Roundtree) |
| `s3` | Accuracy | Cook et al. test, why bias happens, 78% bias score (Thumma et al.), media misidentification (González et al.) |
| `s4` | Privacy | City-wide tracking and the chilling effect (Murray), consent (Roundtree's review), 85% privacy score, the law lagging behind |
| `s5` | Public opinion | Trust (Lai and Rau), Pew survey (Mesch and Lam), **"Would you accept it here?"** yes/no cards |
| `s6` | Risk by setting | Ethical Risk Score bar chart (Thumma et al.), recommendations |
| `s7` | Your turn | For vs. against summary, **closing poll** (`after`), everyone's before/after results |
| `s8` | Sources (footer) | About, how it was built, works cited |

Every section ends with a "Takeaway" line tied to the research question. Between sections sits a dark divider link (`a.band`, labeled "Switching feed → 0N · Name").

## 4. Current theme: "CCTV Feed (light)"

The concept: the visitor is watching a security monitor while reading about being watched.

- **Colors:** all are in `:root` at the top of `styles.css`. Key ones:
  - `--bg #EEF2EF` (page), `--surface #FFFFFF` (cards), `--ink #0E1A13` (text)
  - `--good #0B7A3E` (benefits, primary buttons, active state)
  - `--risk #D11F1F` (risks, REC labels)
  - `--dark #0E1A13` (dividers and footer, like a monitor bezel) with `--good-on-dark #3BFF8A`
- **Fonts:** `VT323` (pixel monitor font) for headings and labels, `IBM Plex Mono` for body text. Both load from Google Fonts in `index.html`.
- **Signature effects:** faint scanlines and vignette over `main` (`main::after`); a blinking "● REC · CAM 0N" in the corner of each section (`.sec::before`, reading the `data-x` attribute); "● LIVE FEED" in the header; face-detection corner brackets on cards (`.vf::before/::after`); a red/green glitch fringe on card hover; a flickering hero illustration; uppercase headings.
- **Semantics:** green means benefits/for, red means risks/against, gray means neutral. Keep this consistent.
- The team may still change the theme. Keep colors in the `:root` variables. Don't hard-code new hex values in the HTML.

## 5. Interaction (in `app.js`). Don't break these.

1. **Elastic section boundaries:** the user explicitly asked for these and tuned them.
   - Normal scrolling inside a section is never interfered with.
   - A flick's momentum that glides into a divider keeps going with half the give (`coast`), can't pass 60% of the snap distance, and springs back once it stops. Only a deliberate new scroll pulls through. Momentum = a continuous stream of shrinking deltas; equal large steps are mouse notches.
   - When a divider (`.band`) comes into view, mouse-wheel scrolling meets **rubber-band resistance** (moves less the further you pull).
   - Once **50% of the divider's height** is showing, the page **springs** (ease-out-back, 600 ms; under reduced motion, a 220 ms ease-out glide with no overshoot) to the top of the next section. Release earlier and it springs back to the end of the current section. Scrolling up works the same way in reverse.
   - Leftover trackpad momentum is ignored during a spring (`lock`) and afterwards (`rest`), so the page stays still until the user scrolls again.
   - Chrome and Safari make the rest of a gesture uncancelable if its first wheel event wasn't handled, so a fast swipe from mid-section scrolls natively. The `scroll` handler catches it (`crossed`): once a native scroll passes a divider's snap point, it hides overflow to kill the glide (`freeze`/`thaw`) and springs to the section on the other side. Jumps bigger than one screen (scrollbar drags, page loads at a #link) are ignored.
   - On touch devices, scrolling stays native; it only springs to the nearest edge when the finger lifts.
   - Tuning lives in the `wheel` handler: `T` = half the divider height, and the resistance factor `0.18 + 0.42 * max(0.18, 0.55 * (1 - pulled))`.
2. **Navigation:** top menu links and right-side dots glide to their section (ease-in-out, 350–900 ms). The current section's dot stretches and turns green, and hovering a dot shows the section name. A progress bar under the header fills as you scroll.
3. **Reveal animations:** cards and headings rise in on scroll using CSS `animation-timeline: view()`, only where supported and not under `prefers-reduced-motion`.

## 6. Polls and storage

- **Backend:** Supabase (Postgres) through its REST API, called directly with `fetch`. No SDK. Settings are in `config.js`, and an empty config means no shared results (local-only mode).
- **Schema:** `supabase/schema.sql`. Table `votes(session_id uuid, poll text, choice text, created_at)`. RLS allows **insert only** for `anon`. Totals come from the RPC `poll_results()` (security definer), which counts each session's **latest** answer per poll.
- **Poll keys:** `before`, `after` (choices `strongly_agree | agree | unsure | disagree | strongly_disagree`); `scenario_airport | scenario_street | scenario_store | scenario_protest` (choices `yes | no`). Adding a poll means updating the `check` constraints in the schema too.
- **Privacy:** an anonymous random ID in `localStorage` (`fv_session`), with picks cached in `fv_picks`. Don't add tracking, analytics or personal data.
- Free Supabase projects pause after about a week of low activity. `.github/workflows/keep-supabase-awake.yml` pings it daily using repo secrets.

## 7. Hosting

GitHub Pages, from the `main` branch root. It's a static site with no build step, so keep it that way: no bundlers or frameworks unless the team asks.

## 8. Conventions

- Plain HTML, CSS and vanilla JS. Keep `index.html` readable, and put new styles in `styles.css` using the `:root` variables.
- Accessibility: real `<button>` and `<a href>` elements, `aria-pressed` on poll buttons, `aria-label` on icon-only links, text contrast at least 4.5:1, respect `prefers-reduced-motion`.
- Must work at phone width: grids collapse, the header wraps.
- Placeholder to fill in: `[TEAM NAMES]` in the Sources section.
