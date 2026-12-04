# Face Value

**To what extent do the safety benefits of facial recognition technology justify its use in public spaces?**

A single-page, scroll-through website for LMC 3403 (Georgia Tech, Fall 2026), Assignment 4: Multimodal Project. It turns our group's literature review into a short visual piece that we present live in class. We scroll through it, do the interactions on screen, and ask the class questions out loud.

- Plain HTML, CSS and JavaScript. No build step, no framework.
- Hosted on GitHub Pages from the `main` branch.
- Polls are a show of hands in class. The final poll (s7) only displays the question and choices.

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

| File | What it is |
|---|---|
| `index.html` | All page content, one `<section>` per block |
| `styles.css` | Shared theme (colors and fonts in `:root`) and shared classes |
| `app.js` | Navigation, progress bar, active dot, and the older poll code |
| `css/<name>.css` | Each person's own styles (for example `css/ved.css`) |
| `config.js`, `supabase/`, `.github/workflows/` | Older poll storage setup (see below) |
| `AGENTS.md` | Notes for AI coding agents |

## Working together

- Each person edits only their own section in `index.html` and their own `css/<name>.css` file, with their own class prefix (for example `ve-`).
- Shared files (`styles.css`, `app.js`, the header, nav, dots and dividers) only change after the group agrees.

## Scrolling

Snap scrolling between sections is off. To turn it back on, set `useSnapScrolling` to `true` near the top of `app.js`.

## Older poll code

The opening poll (s1) and the yes/no cards (s5) still use the earlier Supabase setup in `app.js` and `config.js`, so clicking those buttons saves an anonymous vote. Nothing in class depends on it. The key in `config.js` is Supabase's public key, and the rules in `supabase/schema.sql` only let visitors add votes and read totals.

## Sources

Cook et al. (2019) · González et al. (2026) · Lai and Rau (2021) · Mesch and Lam (2025) · Murray (2024) · Roundtree (2021) · Shukri and Fadzil (2024) · Thumma et al. (2025). Full MLA citations are in the site's Works Cited section.
