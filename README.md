# Face Value

**To what extent do the safety benefits of facial recognition technology justify its use in public spaces?**

A one-page interactive website for LMC 3403 (Georgia Tech, Fall 2026), Assignment 4: Multimodal Project. It adapts our group's literature review for a general audience.

- Plain HTML, CSS and JavaScript. No build step, no framework.
- Hosted on **GitHub Pages**.
- Polls are stored in **Supabase** (free tier). Without it, the site still works, but visitors can't see each other's results.

Working with an AI agent on this repo? Point it to [`AGENTS.md`](AGENTS.md) first.

---

## Files

| File | What it is |
|---|---|
| `index.html` | All page content: 8 sections, polls, navigation |
| `styles.css` | Theme (colors and fonts in `:root` at the top) and all styling |
| `app.js` | Section navigation, elastic scroll between sections, polls |
| `config.js` | Supabase URL and public key for poll storage |
| `supabase/schema.sql` | Database table and rules for the polls. Run once in Supabase. |
| `.github/workflows/keep-supabase-awake.yml` | Daily ping so the free database doesn't pause |
| `AGENTS.md` | Context for AI coding agents |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 1. Put it on GitHub Pages

1. Create a **public** GitHub repo (for example `face-value`) and push these files to the `main` branch.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**. Save.
4. After a minute or two the site is live at `https://<your-username>.github.io/face-value/`.

Every push to `main` redeploys automatically.

## 2. Connect the poll database (Supabase)

1. Create a free account at [supabase.com](https://supabase.com) and make a **New project**. Any name and region; save the database password somewhere.
2. Open **SQL Editor → New query**, paste all of `supabase/schema.sql`, and click **Run**.
3. Go to **Project Settings → API** (or **Data API**) and copy:
   - the **Project URL**
   - the **anon / public** key
4. Paste both into `config.js`, commit, and push.

The anon key is designed to be public. The database rules only let visitors **add** votes and read **totals**. Nobody can read, edit or delete individual votes through the site.

### Keep the database from pausing

Free Supabase projects pause after about a week of low activity. Data is kept, but polls stop saving until you click **Resume project** in the Supabase dashboard. To avoid that:

1. In the GitHub repo, go to **Settings → Secrets and variables → Actions → New repository secret**.
2. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY`, with the same values as in `config.js`.
3. The included workflow pings the database once a day. You can also run it by hand from the **Actions** tab.

## How the polls work

- Each browser gets a random anonymous ID, stored in `localStorage`. No names, emails or IP addresses are saved.
- Polls: `before` (opening poll), `after` (closing poll), and four yes/no scenarios.
- Every click saves a row. Results count only each visitor's **latest** answer per poll, so changing your mind doesn't double count.
- Results show up after you vote: the scenario cards show "% said yes," and the closing poll shows everyone's before-and-after split.

## Editing

- **Text:** edit `index.html` directly. Each section is a `<section id="s1">` … `<footer id="s8">`.
- **Colors and fonts:** change the variables in `:root` at the top of `styles.css`.
- **Scroll feel:** see the comments in `app.js` (resistance and snap point).

## Sources

Cook et al. (2019) · González et al. (2026) · Lai and Rau (2021) · Mesch and Lam (2025) · Murray (2024) · Roundtree (2021) · Shukri and Fadzil (2024) · Thumma et al. (2025). Full citations are in the site's Sources section.
