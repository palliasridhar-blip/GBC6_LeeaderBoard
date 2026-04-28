# GBC Leaderboard

A static leaderboard dashboard for the GBC (Grit Champions) program.
Tracks participant scores across daily challenges and shows live standings, podium, and per-day breakdowns.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | All styling |
| `data.js` | **The only file you'll usually edit** — participant scores |
| `app.js` | Rendering logic (sorting, ranking, charts) |
| `README.md` | This file |

## Updating scores

Open `data.js`. Each participant has a `days` array — position 0 is Day 1, position 1 is Day 2, and so on.

When a new day is scored, just add the score to each participant's array:

```js
{ name: 'Aryaman', days: [31, 39, 35, 35] }       // before
{ name: 'Aryaman', days: [31, 39, 35, 35, 28] }   // after Day 5
```

Totals are calculated automatically. The day columns and daily breakdown cards expand on their own as you add more days.

## Hosting on GitHub Pages

1. Create a new public repository on GitHub (e.g. `gbc-leaderboard`).
2. Upload all files in this folder to the repo (or push via git).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Pick the `main` branch and the `/ (root)` folder, then **Save**.
6. Wait ~1 minute. Your site will be live at `https://<your-username>.github.io/gbc-leaderboard/`.

To update scores later: edit `data.js`, commit the change, and the site refreshes within a minute.

## Hosting elsewhere

Because this is a plain static site, it works on any static host:

- **Netlify Drop** — drag this folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
- **Vercel** — import the repo at [vercel.com](https://vercel.com)
- **Cloudflare Pages** — connect the repo at [pages.cloudflare.com](https://pages.cloudflare.com)

## Local preview

Just open `index.html` in a browser. No build step, no server needed.

## Customization

- **Title thresholds** (LEGEND / CHAMPION / FIGHTER): edit the `TITLES` array in `data.js`.
- **Total program length**: change `TOTAL_DAYS` in `data.js` (default 21).
- **Colors and fonts**: edit the CSS variables at the top of `styles.css`.
