# Teolohiya.site — Brag video

A 40-second cinematic launch film for https://teolohiya.site, built with the **/brag** skill (the `/brag-slim` path on Opus 5.5) and **Hyperframes 0.9.11**.

## Deliverables

| File | What it is |
|---|---|
| `teolohiya-brag.mp4` | Final film: 1920×1080, 30 fps, 40.0 s, H.264 + AAC stereo |
| `teolohiya-brag-vertical.mp4` | 9:16 cut for Facebook/Instagram Reels and TikTok: 1080×1920, 30 fps, 40.0 s |
| `teolohiya-brag.jpg`, `teolohiya-brag-vertical.jpg` | Poster frames. Each is also baked in as frame 0 of its MP4, so platforms show it as the thumbnail. |
| `brag-plan.md` | Storyboard, feature verification table, honesty and privacy notes, brand tokens |
| `share-copy.txt` | Post caption (long and short) |
| `composition/` | **Editable source**: the landscape Hyperframes project (`index.html` + assets) |
| `composition-vertical/` | Vertical Hyperframes project, generated from `composition/` by `work/scripts/make-vertical.cjs` |
| `work/` | Reproducibility: capture/measure scripts, raw 2× screenshots, score generator, QA sheets |

## How it was made
- **Real UI only.** Every browser frame is a 2× screenshot of the live site, taken by `work/scripts/capture.cjs` (headless Chrome). Highlights are positioned from DOM measurements in `work/rects.json`. The single exception is the "List a book" form: it sits behind sign-in, so it is rendered from the real `src/app/sell/sell-form.tsx` labels and styles. The page header above it is a real capture.
- **Privacy:** seller display names are shown as "A fellow reader". The contact email is blanked.
- **Brand:** Newsreader + Hanken Grotesk (self-hosted in `composition/assets/fonts`), with cream `#f3ecdd`, ink `#24221e`, green `#2f4b3c` and sage `#8fb39c` from `globals.css`, plus the seal from `public/logo_wobg.png`.
- **Music:** an original score synthesized by `work/scripts/score.mjs`. It needs no license and has no attribution requirement. It runs at 120 BPM in D major, and every cut lands on a beat.

## Rendering instructions

Requirements: Node 18+, Google Chrome, FFmpeg on `PATH` (`winget install --id Gyan.FFmpeg -e`), and the Hyperframes CLI (`npm i -g hyperframes@0.9.11`, or use `npx hyperframes@0.9.11`).

```bash
# 1. (optional) regenerate the score
node work/scripts/score.mjs composition/assets/audio/score.wav 40
cp composition/assets/audio/score.wav composition-vertical/assets/audio/score.wav

# 2. preview / edit (Studio in the browser)
cd composition && npx hyperframes preview

# 3. validate, then render the landscape film
npx hyperframes check
npx hyperframes render --fps 30 --quality delivery --workers 4 -o ../work/render-landscape.mp4

# 4. regenerate + render the vertical cut (after any edit to composition/index.html)
cd .. && node work/scripts/make-vertical.cjs
cd composition-vertical && npx hyperframes check && npx hyperframes render --fps 30 --quality delivery --workers 4 -o ../work/render-vertical.mp4

# 5. pick posters, bake them as frame 0, write the final MP4s
cd .. && bash work/scripts/finalize.sh
```

To refresh the screenshots after the site changes:

```bash
node work/scripts/capture.cjs   # writes work/shots/*.png (2x, seller names masked)
node work/scripts/measure.cjs   # writes work/rects.json (overlay coordinates)
for f in home-full browse-full book-0 book-1 guidelines-full sell m-home-full m-book-0 m-browse-full; do
  ffmpeg -y -i work/shots/$f.png -q:v 2 composition/assets/shots/$f.jpg
done
```

Then update any overlay coordinates in `composition/index.html` that moved.

Git keeps out the files that can be regenerated (see `.gitignore`): the Hyperframes caches, intermediate renders, raw PNG captures, and `composition-vertical/assets/`. `make-vertical.cjs` copies that last one from `composition/assets/`.

## Editing tips
- All timing is in one GSAP timeline at the bottom of `composition/index.html`. Times are absolute seconds, and the scene comments match the storyboard.
- Text lives in plain HTML: the `#t2`/`#t3`/`#t4` columns, `#s5-text` and `#s6-*`.
- The camera is the `#browser` tweens. Page changes are the `clipPath` wipes on `#pg-*`.
