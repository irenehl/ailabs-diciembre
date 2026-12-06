# December at Ai Labs

A Christmas calendar for [Ai Labs](https://www.ailabs.sv/) AI workshops and events in San Salvador, December 2026. The page is bilingual (Spanish and English) with a switcher in the top bar.

It's a static page with one Vercel function for the wishlist counts. Nothing to build.

## Run it locally

Open `index.html` in a browser, or start a local server:

```bash
npx serve .
```

## Edit the events

Everything lives in [`events.js`](events.js). Each event has:

| Field | What it is |
|---|---|
| `day` | Day of December (1–31) |
| `start`, `end` | 24-hour time, e.g. `"18:30"` |
| `track` | `builders`, `teams` or `community` (sets the color) |
| `format`, `title`, `place`, `desc` | Text fields, each as `{ es: "…", en: "…" }` |
| `confirmed` | `true` once the date is official. Removes the "date TBC" label |
| `url` | Luma link. The event sheet button points here |
| `wishlist` | Optional key from [`wishlist.js`](wishlist.js). Shows that wishlist in the event sheet |

## Wishlist

An event with `wishlist: "<key>"` shows a list of things people can bring, each with an "I'll bring this" button. The items live in [`wishlist.js`](wishlist.js). Counts are stored by item `id`, so you can rename a label but changing an `id` starts that item over at 0.

The shareable link is `/wishlist` (`vercel.json` rewrites it to the page; `#wishlist` also works). It opens the event sheet scrolled to the wishlist, and the sheet has a button to copy or share that link. Above the list, the optional `cause` block in `wishlist.js` explains who the donations are for, with photos from `img/`.

Nothing personal is saved. The server keeps only a count per item in Neon Postgres, and the visitor's browser remembers what they marked so they can undo it.

- `api/wishlist.js`: Vercel function. `GET /api/wishlist?list=<key>` returns the counts, `POST` with `{ list, item, delta: 1 | -1 }` adds or removes one
- `db/schema.sql`: the table, already created
- Needs the `DATABASE_URL` environment variable in Vercel (Production and Preview). Never commit it

To check the totals directly:

```sql
select item, count from wishlist_counts where list = 'devin-cowork' order by count desc;
```

The API only works on Vercel (or `vercel dev`). With `npx serve .` the wishlist shows up but can't load or save counts.

## Edit the interface text

All UI copy is in [`i18n.js`](i18n.js), with one block for `es` and one for `en`. Static HTML elements point to those keys with `data-i18n`, `data-i18n-html` or `data-i18n-aria`.

The language is picked from the visitor's saved choice, then the browser language, and defaults to Spanish.

## Files

- `index.html`: page structure
- `styles.css`: styles
- `i18n.js`: Spanish and English interface text
- `events.js`: event data
- `wishlist.js`: wishlist items
- `api/wishlist.js`, `db/schema.sql`: wishlist counts
- `main.js`: Santa's journey, dotted tree and title, snow, event sheet, `.ics` download, language switch and music

## Music

Jingle Bells (public domain), synthesized in the browser with Web Audio. Browsers block sound until the visitor interacts, so it starts on the first click, tap or key press.

## Deploy

Deploy on Vercel with `DATABASE_URL` set. Netlify or GitHub Pages would serve the page but not the wishlist function.
