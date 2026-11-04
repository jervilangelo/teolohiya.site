# Teolohiya.site — Brag Plan & Storyboard

**Deliverable:** `teolohiya-brag.mp4` — 1920×1080, 30 fps, 40.0 s, H.264 + AAC
**Vertical cut:** `teolohiya-brag-vertical.mp4` — 1080×1920, 30 fps, 40.0 s
**Workflow:** /brag on Opus 5.5 → `/brag-slim` path, built and rendered with Hyperframes 0.9.11 (`composition/`).
**Tone:** `polished` + `cinematic` (premium editorial launch). The user's direction sets the 40 s length, which is longer than the skill's usual 15–25 s.

---

## 1. What the project actually is (from the source and the live site)

| Question | Answer |
|---|---|
| What is it? | A public listing board for Christian and theological books in the Philippines. |
| Who is it for? | Filipino Christian readers: people looking for a book, and people with a book "ready to pass on". |
| What does it do for them? | Search by title or author. Browse 15 categories. Filter by category, condition, city or province, and price. View listings with real photos of the copy. Contact the seller through their own link. List a book with up to 5 photos. |
| What sets it apart? | It focuses only on theology, has a quiet editorial design, and puts safety first: photos of the real copy, city and province only (never an address), photo location data removed, report-a-listing, and community guidelines. |
| Strongest true claim | "A public book listing for Christian books in the Philippines." (live hero headline) |
| Visual hook | The site's own book-spine shelf motif and its serif wordmark `Teolohiya.site`. |
| Real UI to show | Home hero and search, category links, Browse filters, book detail with photo gallery, the List a book form, Guidelines, and mobile layout. |
| Share caption | See `share-copy.txt`. |

### Feature verification (every showcased item exists on the live site)

| Shown in video | Where it exists |
|---|---|
| Hero "A public book listing for Christian books in the Philippines." + search "Search by title or author" | `/` (live), `src/app/page.tsx` (origin/main) |
| Category links: Reformed Theology, Puritan Literature, Systematic Theology, Church History, … "All 15 categories" | `/` category row; `ALL_CATEGORIES` in `src/lib/sample-data.ts` |
| Browse filters: Title or author · Category · Condition · City or province · Min/Max price (₱) | `/browse` |
| Book detail: photo gallery (1/3), Condition, Location, Transaction, Posted, **Contact seller**, **Report this listing** | `/book/[id]` |
| "Teolohiya.site doesn't handle payments or shipping." | `/book/[id]` disclaimer, footer "Buyers and sellers arrange deals themselves." |
| List a book: real field labels, "Photos of your actual copy (at least one, up to 5)", "Photos are resized in your browser, and location data in them is removed." | `/sell` → `src/app/sell/sell-form.tsx` (origin/main) |
| Community guidelines: buyer safety, reporting, privacy | `/guidelines` |
| Mobile layout | live site at 430 px wide |

### Honesty notes
- The live site has **2 active listings** right now: *Christian Ethics* by Wayne Grudem (₱2,500) and *Keeping the Heart* by John Flavel (₱250). The video shows those two. It never implies a large catalogue.
- Puritan Literature, Systematic Theology and Church History are real **category links**, but they have 0 listings today. They are highlighted as categories you can explore, never as filled shelves.
- No payment or transaction processing is implied. The disclaimer appears on screen.
- **Privacy:** the seller's real display name was replaced with the neutral stand-in "A fellow reader" in every capture. The public contact email was blanked.
- **Sign-in gate:** `/sell` requires sign-in, and the video pipeline did not create an account or sign in. The List a book form (Scene 4b) is therefore **rendered from the real form's source** (`sell-form.tsx` labels, classes and colors). The page heading above it is a real capture. The values typed into it come from the real *Keeping the Heart* listing.
- The local checkout (`main`) is behind `origin/main`. The live site matches `origin/main`, so captures come from the live site and code facts come from `origin/main`.

## 2. Visual identity (from `src/app/globals.css` and the layout)

| Token | Value | Use |
|---|---|---|
| `--cream` | `#f3ecdd` | page ground, closing frame |
| `--ink` | `#24221e` | dark cinematic ground (deepened to `#171613` at the edges) |
| `--green` | `#2f4b3c` | buttons, highlights, underlines |
| `--muted` | `#5f5a4e` | secondary copy |
| sage | `#8fb39c` | `.site` in the dark footer wordmark; highlights on dark |
| seal gold | `#9a7430` | from `public/logo_wobg.png` |
| Display | **Newsreader** (serif) | headlines, wordmark |
| Text | **Hanken Grotesk** | labels, UI copy |
| Motif | the home page's book-spine shelf (real spine colors `#6B2D2A #1F2F4A #2F4B3C #8A6A2F #4A4F2A #24221E #7A5A3A #3A4A5A`) | brand transitions |
| Logo | `public/logo_wobg.png` (seal: "TEOLOHIYA.SITE · 2 PETER 3:18") | final reveal |

## 3. Angle

**"Theology, passed hand to hand."** The film moves from a dark, quiet library mood (the problem: good books are scattered) into the warm cream of the real site (the answer). The whole thing is staged like a premium product launch. The site's own restraint sets the style: serif type, generous space, a single green accent, and slow, confident camera moves.

## 4. Music & sound

Original score, synthesized for this video by `work/scripts/score.mjs`. It needs no license and carries no attribution. The tempo is **120 BPM** (beat = 0.5 s, bar = 2.0 s). Every scene boundary (5, 12, 20, 29, 35 s) lands on a beat. The key is D major.
- 0–5: low D drone + airy shimmer, swell into a soft low "bloom" at 3.4 s (wordmark).
- 5–20: warm pad chords (Gmaj7 → D/F# → Em7 → Bm7 → G → D → A) + gentle plucked arpeggio in eighths.
- 20–29: adds soft bass pulse and a light kick on beats 1 and 3.
- 29–35: montage. Kick on every beat, quiet closed-hat eighths, soft filtered whooshes on each cut.
- 35–40: resolves to D major with a bell on the logo; reverb tail rings to the end.
- SFX sit under the music, in the same reverb: soft ticks for category highlights, faint key clicks for typing, airy whooshes on the main transitions.

## 5. Storyboard (40.0 s)

| # | Time | Picture | Text (on screen) | Motion / transition | Sound |
|---|---|---|---|---|---|
| 1 | 0.0–5.0 | Deep ink ground, warm vignette, slow drifting light. | "Great books deserve to be discovered." (Newsreader, word-by-word blur-to-sharp, fully settled by 1.9 s, held to 3.1 s) → **Teolohiya.site** wordmark (cream + sage `.site`) with a light sweep, the spine shelf rises beneath it. | Line lifts out 3.1–3.4. Wordmark 3.4–4.2, sweep 3.8–4.6. Dip through warm light to cream at 4.7–5.0. | Drone, shimmer, bloom on wordmark, whoosh into 5.0 |
| 2 | 5.0–12.0 | Floating 3D browser (URL `teolohiya.site`) showing the real home page, tilted (rotateY −22°, rotateX 10°), settling as the camera pushes in to the hero and search bar. Typing "John Flavel" into the real search field. | Left column: "Discover Christian theological books." (settled by 6.3 s, held to 11.6 s) | Browser glides in from depth 5.0–6.6, slow push-in 6.6–11.5, typing 8.6–9.8. | Pad enters, pluck arpeggio, faint key clicks |
| 3 | 12.0–20.0 | (a) 12–16.2: browser scrolls the real home page down to the category row and spine shelf. Reformed Theology → Puritan Literature → Systematic Theology → Church History light up in green, one per beat. (b) 16.2–20: the real Browse page with its filters (Category, Condition, City or province, Price), and each filter highlights in turn. | "Explore. Discover. Learn." (each word lands on a beat, 12.5/13.0/13.5, held to 19.6) | Smooth scroll (ease in-out). Highlight chips slide between items. Browser re-tilts and swaps page with a masked wipe at 16.2. | Light kicks start, soft ticks per highlight |
| 4 | 20.0–29.0 | (a) 20–24.6: real book page *Christian Ethics*. Camera pans across the photo gallery (thumbnails 1/3) and then the details. **Contact seller** is highlighted, along with the disclaimer "Teolohiya.site doesn't handle payments or shipping." (b) 24.6–29: "List a book" (real heading capture) + form rendered from source. Fields fill: Book title *Keeping the Heart*, Author *John Flavel*, Category *Devotional Literature*, Condition *New*, Price ₱250, City *Manila*. Photo slots show 3 real photos. "Photos are resized in your browser, and location data in them is removed." | Lower third: "Connecting Christian readers across the Philippines." (settled 20.9, held to 28.6) | Camera dolly across the page. Cross-wipe at 24.6. Fields fill on beats. | Bass pulse, typing clicks, tick on Contact seller |
| 5 | 29.0–35.0 | Fast montage, one cut per beat pair (≈1 s): search bar → photo gallery (*Keeping the Heart*) → Browse filters → Community guidelines → Report this listing → phone mockup of the mobile site → footer wordmark. | Centered: "Built for readers. Made for the community." (two lines, settled by 29.6, held to 34.6) | Hard cuts on beats with short push-ins, subtle motion blur on the moving crops. | Kick every beat, hats, whooshes on cuts |
| 6 | 35.0–40.0 | Clean cream frame. Logo seal rises and settles, with a light sweep across it. | "TEOLOHIYA.SITE" (tracked caps) · "Discover your next theological read." · green button "Visit teolohiya.site" (all settled by 36.9, held to 40.0) | Dip from ink to cream at 35.0. Seal scales 0.9→1 with a slight 6° rotate-settle. Lines stagger 0.25 s apart. | D-major resolve, bell, tail |

The scene durations are 5 + 7 + 8 + 9 + 6 + 5 = **40.0 s**.

## 6. Vertical (9:16) adaptation
The vertical cut uses the same beats, timing, text and score. It uses the **mobile captures** (430 px viewport) inside a phone frame. The text stacks above the device, and scene 5 crops are re-framed for portrait. Its source is `composition-vertical/`.
