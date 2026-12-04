# itsdevbtw

Dev Jindal's portfolio, live at **https://itsdevbtw.vercel.app**.

React 18 + Vite 5, plain JavaScript, no UI library. Six full-screen "boards" on a whiteboard: Who, Work, Outside the job, Projects, Beyond the code, Say hi. Arrow and page keys move one board at a time, the sticky notes can be dragged around, and project screenshots open in a click-to-enlarge viewer.

## Run it

    npm install
    npm run dev

Then open the URL Vite prints (usually http://localhost:5173). `npm run build` makes a production build in `dist/`.

## Where things live

| Path | What it is |
| --- | --- |
| `src/data.js` | Every word, link, number and image path on the site |
| `src/styles.css` | The whole design system in one file |
| `src/App.jsx` | Page shell, keyboard navigation, the hero photo (`PHOTO`) |
| `src/components/` | One file per board (`Who`, `Work`, `Outside`, `Projects`, `Beyond`, `Talk`) plus shared pieces: `Board`, `Note` (draggable sticky), `Photo`, `Lightbox`, `Rich`, `Links`, `Tabs` |
| `public/` | Static files served as-is: `resume.pdf`, `logos/`, `beyond/`, `projects/`, `builder-enablement-ping.png` |

## Edit content

Everything is in `src/data.js`.

- **Work bullets** (`work[n].bullets`): plain strings. Wrap text in `**double asterisks**` for bold and `==double equals==` for bold with a highlighter mark.
- **Projects** (`projects`): each has `name`, `kind`, `body`, `out`, an optional `href` and `linkLabel`, and `images`, a list of paths in `public/projects/`. The first image is the thumbnail and clicking it opens all of them in the viewer. Leave `images` out and the card is text only.
- **Outside the job** (`outside`): `shots` is a list of `{ src, alt }` screenshots shown under the text.
- **Beyond the code** (`beyond.wins`): each win takes `images`, a list of paths in `public/beyond/`. One image shows as a single photo, several show as a collage.
- **Hero photo**: put it at `public/photo.jpg` and set `PHOTO` in `src/App.jsx` to `'/photo.jpg'`.
- **Resume**: replace `public/resume.pdf`.
- **Sticky notes**: each board's `notes` array; colours are `y` yellow, `p` pink, `b` blue, `g` green, `o` orange, `l` lilac.

## A note on screenshots

The Almabase project screenshots (Arlo, Micro-Campaigns) are redacted before they go in `public/projects/`: deal and company names, AE names, dollar amounts, forecast and pipeline figures, HubSpot list names and every browser address bar are blurred. Do the same for any new screenshot of internal tools.

## Deploy

The site deploys from the `main` branch of this repo through Vercel (framework preset Vite, project name `itsdevbtw`). Pushing to `main` redeploys automatically, usually within a minute.
