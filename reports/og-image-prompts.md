# OG (social share) images — page inventory and generation prompts

Date: 2026-11-29. Checked against the production build (`dist/`, 92 HTML pages).

## 1. What every page uses today

| Page group | Pages | Current og:image | Status |
|---|---|---|---|
| Home `/` | 1 | `home.png` (text template) | Replace with art |
| Directory `/yono-games/` | 1 | `directory.png` (text template) | Replace with art |
| Category pages `/yono-games/category/{rummy,slots,spin,777,arcade,multi-game}/` | 6 live (+ bingo, offline) | `category-{slug}.png` text card (done) | **Done — no AI image** (owner decision) |
| App profiles `/yono-games/{slug}/` | 59 | `default.png` | **Needs its own** — generate from real icon, *not* AI (see §5) |
| Blog index `/blogs/` | 1 | `blogs.png` (text template) | Replace with art |
| Articles `/blogs/{slug}/` | 15 | `blog-{slug}.png` (text card, kept) | **Featured images** (15 prompts, §6) |
| About, Editorial policy, Contact | 3 | `default.png` | **Needs its own** (3 prompts) |
| Privacy, Disclaimer, Terms | 3 | `default.png` | Keep default (refresh default art) |
| Search, Contact thanks, 404 | 3 | `default.png` (noindex) | Keep default |

AI artwork: **7 OG images** (home, directory, blog index, default, about, editorial policy, contact) + **15 article featured images**. Categories: text cards, generated (no AI). App profiles: 59 cards built automatically from the approved icons.

## 2. How the images will be assembled

The AI image is **background artwork only**: no words, logos or numbers. AI text is unreliable, and the title must match the page exactly. Once you save the artwork, `scripts/generate-images.mjs` will lay onto it:

- the YonoCompany logo (top left)
- the page title (left side)
- the footer line "yonocompany.com · Independent information directory · Not affiliated with SBI"

So every prompt asks for the main subject on the **right ~45%** and calm, dark, empty space on the **left ~55%**.

**Output spec**
- Generate at **1536×804** or larger, landscape 1.91:1 (16:9 is fine; it is cropped to 1200×630).
- Save as PNG to `src/assets/og-art/<file name in the table>.png`.
- WhatsApp and some chat apps crop a square from the centre. Keep the subject **right of centre, not against the edge**.

**Content rules (apply to every image)**
- No cash, coins, rupee notes or symbols, casino chips, jackpots, "win" imagery or celebrating people.
- No real app logos, store badges, bank logos, SBI branding, phone UI screenshots or recognisable brands.
- No people (avoids implying users, ages or endorsements).
- No text, letters, numbers or watermarks. The only exception is the stylised "7" symbol in the 777 prompt.
- Keep it calm and editorial. The site informs; it does not promote gambling.

### Shared style (already included at the end of every prompt below)
> Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

### Negative prompt (for tools that accept one)
> text, letters, words, numbers, watermark, logo, brand, app store badge, bank logo, SBI, people, hands, faces, cash, banknotes, coins, rupee sign, casino chips, jackpot, confetti, neon, glitter, explosion, lens flare, cluttered, busy background, low contrast, blurry, distorted

---

## 3. Core pages

| # | Page | File name | Alt text (for the page) |
|---|---|---|---|
| 1 | Home `/` | `home` | YonoCompany — Yono Games information and application directory |
| 2 | Directory `/yono-games/` | `directory` | Yono Games application directory on YonoCompany |
| 3 | Blog index `/blogs/` | `blogs` | Yono Games guides and explainers on YonoCompany |
| 4 | Default (privacy, disclaimer, terms, search, 404) | `default` | YonoCompany — independent information on Yono-named gaming apps |
| 5 | About `/about/` | `about` | About YonoCompany — an independent editorial directory |
| 6 | Editorial policy `/editorial-policy/` | `editorial-policy` | How YonoCompany researches and verifies app information |
| 7 | Contact `/contact/` | `contact` | Contact YonoCompany — questions and corrections |

**1 · home**
> A neat grid of nine glossy, rounded-square blank app tiles floating in gentle perspective, each tile a different shade of green with a thin gold rim, one tile slightly lifted and lit from above, a small gold magnifying glass resting against the lifted tile, soft reflections on a dark green surface. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**2 · directory**
> An elegant open card-index drawer in dark wood with gold hardware, filled with upright index cards; the front cards carry small blank rounded-square app-icon tiles in greens and gold, one card pulled up and slightly forward with a mint tab. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**3 · blogs**
> A small stack of three hardbound notebooks with green cloth covers and gold edges, the top one open with blank ruled pages, a gold fountain pen and a mint bookmark ribbon, beside a single blank app tile. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**4 · default**
> A single large ledger book lying open at a slight angle, blank ruled pages with a thin gold margin line, a gold paper clip holding a small blank green card, soft shadow on a dark surface. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**5 · about**
> A tidy editor's desk corner seen from above at an angle: a closed green notebook, a gold magnifying glass, a small brass desk lamp casting a warm pool of light, and a few blank index cards squared neatly. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**6 · editorial-policy**
> A blank document on a clipboard with three gold check marks in a vertical column and short abstract grey lines beside each (no readable text), a mint wax seal stamp at the bottom corner, and a gold magnifying glass resting on top. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**7 · contact**
> A folded paper envelope in warm ivory with a gold wax seal, partly tucked behind a rounded green speech-bubble shape with a thin gold rim, and a small mint pencil. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject on the right 45% of the frame; left 55% is smooth, dark, uncluttered negative space for text. Calm, trustworthy, high-end, 1.91:1 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

---

## 4. Category pages — no AI image

Owner decision: no generated artwork. Each category now has its own text card, `public/images/og/category-{slug}.png` (logo, "Game type", category name, disclaimer footer), generated by `scripts/generate-images.mjs` from `src/lib/categories.ts`.

---

## 5. App profiles (59) — no AI generation

Do **not** generate AI art for individual apps. An invented image of "Yono Rummy" or "Jaiho Win" would look like official artwork for a third-party product, which conflicts with the "not official, not affiliated" position. Instead, `scripts/generate-images.mjs` can build one card per profile automatically:

- the app's approved icon (the same one shown on the site)
- the app name
- the line "Independent profile · not the official app or website"
- the YonoCompany logo and footer

Output goes to `public/images/og/app-{slug}.png`, alt text "{App name} profile on YonoCompany". This needs no prompts and updates itself when profiles are added.

---

## 6. Articles (15) — FEATURED images (not OG)

These are **featured images**. They appear at the top of each article and as thumbnails on the blog index, the home page "Explainers" list and related-article lists. No text is laid over them. The articles keep their current text share cards as `og:image`.

**Spec:** 16:9, generate at **1600×900 or larger**, subject **centred** with room around it (thumbnails crop to 4:3). Save as `src/assets/featured/<file name>.png`. Same style, palette and content rules as above.

| # | Article | File name |
|---|---|---|
| 16 | Android App Permissions – What a Game Should and Shouldn't Ask For | `blog-android-app-permissions` |
| 17 | Android Package Names Explained – How to Identify an App | `blog-android-package-names` |
| 18 | APK Files Explained – Risks of Installing Apps from Links | `blog-apk-files-explained` |
| 19 | Teen Patti, Ludo and the Other Games Inside Yono Apps | `blog-card-and-table-games-in-yono-apps` |
| 20 | Gaming Licence Claims Explained – What Badges Do and Don't Mean | `blog-gaming-licence-claims-explained` |
| 21 | How Indian Rummy Works – Rules in Plain Language | `blog-how-indian-rummy-works` |
| 22 | How to Tell if a Gaming App Uses Real Money | `blog-how-to-tell-if-a-gaming-app-uses-real-money` |
| 23 | What We Found Researching 84 Yono App Names | `blog-how-we-researched-84-yono-app-names` |
| 24 | Look-Alike App Names and Clones – How to Tell Apps Apart | `blog-lookalike-app-names` |
| 25 | Offline vs Online Games – What Changes for Your Money and Data | `blog-offline-vs-online-games` |
| 26 | Referral and Agent Programmes in Gaming Apps, Explained | `blog-referral-and-agent-programmes-explained` |
| 27 | What Are Yono Games? A Plain-Language Explainer | `blog-what-are-yono-games` |
| 28 | Why Gaming App Websites Keep Changing Address | `blog-why-gaming-app-websites-change-address` |
| 29 | Why So Many Yono App Websites Look the Same | `blog-why-yono-app-websites-look-the-same` |
| 30 | Yono Games vs YONO SBI – Are They Connected? | `blog-yono-games-vs-yono-sbi` |

Alt text: written per image when wired (describes the picture, not the title).

**16 · blog-android-app-permissions**
> A blank rounded smartphone standing upright, surrounded by five small floating toggle switches and simple line icons for camera, microphone, location pin, contacts card and folder; two toggles are switched off in mint, one is highlighted with a gold outline as if being questioned. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**17 · blog-android-package-names**
> A row of three identical-looking blank app tiles, each hanging from a small gold luggage tag on a thin chain; the tags are blank but differ in shape, and a gold magnifying glass hovers over one tag, suggesting each app has a unique identifier. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**18 · blog-apk-files-explained**
> A small sealed parcel box in green card with gold tape, slightly opened to reveal a blank app tile inside; beside it a chain-link icon and a mint shield with a gentle caution notch, conveying "check before you install". Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**19 · blog-card-and-table-games-in-yono-apps**
> A tabletop still life on dark green felt: three plain playing cards face-down with gold-patterned backs, a small wooden ludo-style board corner with four coloured pawns in green, mint, gold and ivory, and a single ivory die showing pips. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**20 · blog-gaming-licence-claims-explained**
> A shiny gold certificate-style badge with a ribbon, held up to a large magnifying glass that reveals its back is hollow and plain; a blank document with a mint seal sits behind it. Calm "examine the claim" mood. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**21 · blog-how-indian-rummy-works**
> Thirteen elegant playing cards with ivory faces and only suit pips (no numbers or letters) laid out neatly in three melded groups on dark green felt, with thin gold lines linking the cards of each group like a diagram. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**22 · blog-how-to-tell-if-a-gaming-app-uses-real-money**
> A blank app tile on a small brass balance scale; on the other pan a plain green wallet, closed, with a gold clasp. A magnifying glass leans against the scale. No coins or notes visible. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**23 · blog-how-we-researched-84-yono-app-names**
> A researcher's evidence board seen at an angle: many small blank app tiles pinned in neat rows on a dark green board, several connected by thin gold threads, a few tagged with mint pins, and a gold magnifying glass in the foreground. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**24 · blog-lookalike-app-names**
> Two nearly identical blank app tiles side by side in green with gold rims, reflected in a mirror-like surface; one tile has a tiny subtle difference in its rim shape highlighted by a gold outline, conveying "spot the clone". Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**25 · blog-offline-vs-online-games**
> A split composition on the right side: one blank smartphone resting on a soft surface with a plain puzzle shape on screen and no signal, and a second smartphone connected by a glowing mint data line to a small cloud shape with a gold padlock. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**26 · blog-referral-and-agent-programmes-explained**
> A simple network diagram made of physical objects: one central gold node linked by thin gold rods to several smaller mint and green spheres, which branch to further tiny spheres, like a tree-shaped chain. Clean and diagrammatic, no figures. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**27 · blog-what-are-yono-games**
> A friendly overview still life: a blank green app tile in the centre with small orbiting objects around it (a playing card, a tiny reel, a small wheel, a joystick) on thin gold orbit lines, like a simple explainer diagram. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**28 · blog-why-gaming-app-websites-change-address**
> A row of three small house-shaped signposts on thin poles, the first two faded and tilted with blank boards, the third bright with a gold board, connected by a curved mint arrow path showing a move from one to the next. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**29 · blog-why-yono-app-websites-look-the-same**
> Four identical blank web-page cards in a fanned stack, each with the same simple layout blocks in green and gold, stamped out by a small brass rubber-stamp or cookie-cutter template resting beside them. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Subject centred with generous empty margin on all sides so it still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no people, no money, no coins, no casino chips.

**30 · blog-yono-games-vs-yono-sbi**
> Two separate objects with a clear gap between them: on the left a generic classical bank building miniature in ivory stone (no signage, no logo), on the right a blank green game tile with a gold rim, a thin vertical mint line dividing them to show they are unconnected. Premium editorial 3D illustration, soft diffused studio light, matte and satin materials, subtle depth of field. Deep forest-green background (#0B2A22 to #123D32) with very faint horizontal ruled lines like a ledger page. Accents in warm muted gold (#E8D09C) and soft mint (#93E3C1). Both objects centred in the frame with generous empty margin on all sides so the image still works cropped to 4:3 or square. Calm, trustworthy, high-end, 16:9 landscape. No text, no letters, no numbers, no logos, no bank branding, no people, no money, no coins.

---

## 7. After you generate them

1. Save each image as `src/assets/og-art/<file name>.png` (any size ≥1200×630, landscape).
2. Tell me when they're in. I'll:
   - update `generate-images.mjs` to put the logo, title and footer onto each artwork, and keep the text-only template for any page whose artwork is missing;
   - add the 59 app-profile cards from the real icons;
   - point category, About, Editorial policy and Contact pages at their own images;
   - check every page's `og:image` in the build validator.
3. Check each image before saving. Remove any that contains stray letters, numbers, logos, money or casino imagery; generators sometimes add them despite the prompt.

---

## Status — implemented 2026-11-29

- **OG artwork (7):** `src/assets/og-art/*.png` composited by `scripts/generate-images.mjs` (left/bottom scrims, logo, kicker, title, "Not affiliated with SBI" footer) into `public/images/og/{home,directory,blogs,default,about,editorial-policy,contact}.jpg` (64–87 KB each). Pages point to the `.jpg` files; the default covers profiles, legal pages, search and 404.
- **Category cards (8):** text cards `public/images/og/category-{slug}.png`, no AI art.
- **Featured images (15):** `src/assets/featured/blog-*.png`, optimised by Astro to AVIF/WebP/JPEG at 480–1600 px. Shown at the top of each article (eager, high priority) and as thumbnails on `/blogs/` and the home "Explainers" cards. Descriptive alt text lives in `src/lib/featured.ts`. BlogPosting JSON-LD `image` = [featured JPEG 1600 px, social card]. `validate-content` fails the build if a published article has no featured image.
- **Article OG:** unchanged text cards `blog-*.png` (owner decision).
- Checks: production 81/81, staging 81/81, fixtures 12/12; CLS 0.000 on home, directory, blog index and an article at 390 and 1440 px.
- **App profile cards (59 live, 84 generated):** `public/images/og/app-{slug}.jpg` built by `scripts/generate-images.mjs` from each app's approved source icon (no AI art), with "APP PROFILE", the name, "Independent profile · not the official app or website" and the SBI footer. Apps without an approved icon (staging only) get a monogram tile. A profile falls back to `default.jpg` if its card has not been generated yet.
