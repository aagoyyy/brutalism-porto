# AGOYY Portfolio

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
| Projects in the Work section | `src/data/projects.js` |
| About text, email, and social links | `src/data/profile.js` |
| Showreel, in the headline and full screen | `public/reel/`, then set `showreel` in `src/data/profile.js` |
| Project thumbnails | `public/work/`, then set `image` in `src/data/projects.js` |
| Your photo | `public/`, then set `photo` in `src/data/profile.js` |
| Page title, description, and link preview | `index.html` |
| Link preview image (1200 x 630) | `public/og-image.png` |
| Colors and fonts | `src/styles/variables.css` |

## Before publishing

- Replace the placeholder projects in `src/data/projects.js`, and add your photo, email, and social links in `src/data/profile.js`.
- Replace the test footage in `public/reel/` with your own.
- Set `og:image` in `index.html` to a full URL with the site's domain.
