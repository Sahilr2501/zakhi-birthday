# Zakhi's Birthday Surprise

A romantic, section-by-section birthday site for Zakhi from Sahil. It is a frontend-only Next.js app: welcome, countdown, candle wish, scratch cards, memories, a short quiz, open-when letters, and a final letter.

The celebration clock reaches zero at **midnight IST on 3 January 2027**.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before you publish

Personal text lives in `src/data/content.ts`. Read every scratch card, letter, quiz line, and the final note, then replace the samples with Sahil's own words.

Memory frames use illustrated placeholders in `public/images/memories/`. Swap them for photos you both approve, point `src` at the new files, and set `placeholder` to `false`. Keep images reasonably small. Do not commit private photos to a public repository without consent.

Music is optional. If you have permission to use a track, save it as `public/music/your-song.mp3`. The play button starts it. If the file is missing, the rest of the site still works.

## Deploy

Push the project to GitHub and import it in Vercel. No environment variables are required.

```bash
npm run build
```

The production build should succeed before you deploy.
