# December at Ai Labs

A Christmas calendar for [Ai Labs](https://www.ailabs.sv/) AI workshops and events in San Salvador, December 2026. The page is bilingual (Spanish and English) with a switcher in the top bar.

It's a static page: nothing to install or build.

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

## Edit the interface text

All UI copy is in [`i18n.js`](i18n.js), with one block for `es` and one for `en`. Static HTML elements point to those keys with `data-i18n`, `data-i18n-html` or `data-i18n-aria`.

The language is picked from the visitor's saved choice, then the browser language, and defaults to Spanish.

## Files

- `index.html`: page structure
- `styles.css`: styles
- `i18n.js`: Spanish and English interface text
- `events.js`: event data
- `main.js`: Santa's journey, dotted tree and title, snow, event sheet, `.ics` download, language switch and music

## Music

Jingle Bells (public domain), synthesized in the browser with Web Audio. Browsers block sound until the visitor interacts, so it starts on the first click, tap or key press.

## Deploy

Since it's static, it works on Vercel, Netlify or GitHub Pages with no configuration.
