# Rickroll Portfolio

A static Astro site that looks like a Spanish-language portfolio and reveals the official Rick Astley video. The player requests muted autoplay on page load. Use the player controls to turn on sound or to start playback if the browser blocks autoplay. The direct YouTube link remains available if the embed fails.

## Preview locally

With a supported Node.js version (22.23.4+, using an even-numbered release), run:

```sh
npm install
npm run dev
```

Open the URL printed by Astro (normally `http://localhost:4321/`). Do not open the HTML output through `file://`: YouTube can return error 153 when it does not receive an HTTP referrer.

To preview the production build, run `npm run build` followed by `npm run preview`. After building, run `node --test` to check the generated HTML.

## Deploy to Vercel

Import the Git repository and use the **Astro** preset. This project uses static output and does not require a Vercel adapter. Check the link preview and video playback on the assigned URL before sharing.
