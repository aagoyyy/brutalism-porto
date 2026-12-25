# Yoga Imam Sumbadri portfolio

Single-page portfolio for a video editor, built with React, Vite, and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates the production site in `dist/`, `npm run preview` serves that build, and `npm run lint` checks the code.

## Edit the content

| What | Where |
| --- | --- |
| The four kinds of work, their videos, and the highlights | `src/data/work.js` |
| Story, experience, tools, process, and contact | `src/data/profile.js` |
| Card and video images | `public/work/`, then set `image` in `src/data/work.js` |
| Your photo | `public/`, then set `photo` and `photoIsSample: false` in `src/data/profile.js` |
| Page titles and descriptions | `src/lib/meta.js` |
| Link preview image (1200 x 630) | `public/og-image.png` |
| Colors and fonts | `src/styles/variables.css` |

## Before publishing

- Replace the sample stock footage in `src/data/work.js` and `src/data/profile.js`, then delete `public/sample/`.
- Set `SITE_URL` to the site's address when building (Vercel does this by itself). It is used for link previews and the sitemap.
- Search engines are told to stay away while any `/sample/` file is in use. That lifts by itself once they are replaced.
