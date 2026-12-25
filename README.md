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
| Page title, description, and link preview | `index.html` |
| Link preview image (1200 x 630) | `public/og-image.png` |
| Colors and fonts | `src/styles/variables.css` |

## Before publishing

- Replace the sample stock footage in `src/data/work.js` and `src/data/profile.js`, then delete `public/sample/`.
- Set `og:image` in `index.html` to a full URL with the site's domain.
- Set the host to serve `index.html` for every path, so `/work/...` pages open directly.
