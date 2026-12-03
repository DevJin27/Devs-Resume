# itsdevbtw

Dev Jindal's portfolio. React + Vite, plain JavaScript, no UI library.

## Run it

    npm install
    npm run dev

Then open the URL Vite prints (usually http://localhost:5173).

## Edit content

All words live in `src/data.js`. Layout and components are in `src/components/`. Styling is one file, `src/styles.css`.

- Your photo: put it at `public/photo.jpg` and change `PHOTO` in `src/App.jsx` to `'/photo.jpg'`.
- Project snapshots: put images in `public/` and set each project's `image` in `src/data.js` (for example `'/rise.png'`).
- Competition photos: same, via `beyond.wins[n].image`.
- Resume: replace `public/resume.pdf`.
- Sticky notes: each board's `notes` array in `src/data.js`; colours are `y` yellow, `p` pink, `b` blue, `g` green, `o` orange, `l` lilac.

## Deploy to Vercel

    npm run build

Push the folder to a GitHub repo, import it in Vercel, framework preset Vite. Or run `npx vercel` from this folder. Set the project name to `itsdevbtw` so it lands on itsdevbtw.vercel.app.
