# Icon asset audit — duplicates and review items

Generated 2026-12-05T05:07:51.419Z by `scripts/audit-assets.mjs`. Source of truth: `icons/` (originals untouched).

- Image files: **91** (webp: 59, png: 11, jpeg: 21)
- Distinct slug groups after name normalisation: **85**
- Groups with naming collisions: **6**
- Byte-identical sets: **3**
- Visually near-identical pairs (dHash distance ≤ 6): **55**

File counts are not application counts. Shared or similar artwork does not establish shared ownership or identity.

## Slug collisions (same name, different files)

| Slug | Primary (used for variants) | Alternates kept in icons/ |
|---|---|---|
| `jaiho-777` | Jaiho 777.png | Jahio 777.webp |
| `jaiho-arcade` | Jaiho Arcade.webp | Jaiho-Arcade.webp |
| `jeet-spin` | Jeet Spin.png | Jeetspin.jpg |
| `love-rummy` | Love Rummy.webp | at9zwghcmujmrj8fze1h.webp |
| `rush-gala` | Rush Gala.png | Rush-Gala.png |
| `spin-rummy` | spin-rummy.webp | Spin rummy.jpg |

## Byte-identical files

- Jaiho Arcade.webp = Jaiho-Arcade.webp
- Rush Gala.png = Rush-Gala.png
- Yono Games.webp = Yono Rummy.webp = Yono Slots.webp

## Visually near-identical artwork

Distance 0–2 often means the same artwork, but dHash cannot read wordmarks: Jaiho Arcade and Jaiho Win score 0 yet show different words. 3–6 usually means a shared template
(same frame and colour scheme, different wordmark). Visual review is required either way.

| File A | File B | dHash distance | Interpretation | Same name group? |
|---|---|---|---|---|
| Jaiho Arcade.webp | Jaiho Win.webp | 0 | same or near-same image — check wordmark | **no — review identity** |
| Jaiho Arcade.webp | Jaiho-Arcade.webp | 0 | same or near-same image — check wordmark | yes |
| Jaiho Win.webp | Jaiho-Arcade.webp | 0 | same or near-same image — check wordmark | **no — review identity** |
| Rush Gala.png | Rush-Gala.png | 0 | same or near-same image — check wordmark | yes |
| Yono Games.webp | Yono Rummy.webp | 0 | same or near-same image — check wordmark | **no — review identity** |
| Yono Games.webp | Yono Slots.webp | 0 | same or near-same image — check wordmark | **no — review identity** |
| Yono Rummy.webp | Yono Slots.webp | 0 | same or near-same image — check wordmark | **no — review identity** |
| at9zwghcmujmrj8fze1h.webp | Love Rummy.webp | 1 | same or near-same image — check wordmark | yes |
| Diwa777.jpg | diwafun.jpg | 2 | same or near-same image — check wordmark | **no — review identity** |
| Ind Bingo.webp | Ind Rummy.webp | 2 | same or near-same image — check wordmark | **no — review identity** |
| Ind Rummy.webp | Ind Slots.webp | 2 | same or near-same image — check wordmark | **no — review identity** |
| Spin 777.webp | Spin Crush.webp | 2 | same or near-same image — check wordmark | **no — review identity** |
| Spin 777.webp | Spin Gold.webp | 2 | same or near-same image — check wordmark | **no — review identity** |
| Spin Crush.webp | Spin Gold.webp | 2 | same or near-same image — check wordmark | **no — review identity** |
| Jaiho Arcade.webp | Yes Spin.webp | 3 | similar template | no |
| Jaiho Win.webp | Yes Spin.webp | 3 | similar template | no |
| Jaiho-Arcade.webp | Yes Spin.webp | 3 | similar template | no |
| Spin 101.webp | Spin 777.webp | 3 | similar template | no |
| Spin 101.webp | Spin Crush.webp | 3 | similar template | no |
| Spin 777.webp | Spin Lucky.webp | 3 | similar template | no |
| Spin 777.webp | Spin Winner.webp | 3 | similar template | no |
| Spin Crush.webp | Spin Lucky.webp | 3 | similar template | no |
| Spin Gold.webp | Spin Lucky.webp | 3 | similar template | no |
| Ind Bingo.webp | Ind Slots.webp | 4 | similar template | no |
| Jaiho Rummy.webp | Jaiho Slot.webp | 4 | similar template | no |
| Spin Lucky.webp | Spin Winner.webp | 4 | similar template | no |
| Yono 777.webp | Yono Arcade.webp | 4 | similar template | no |
| Yono Arcade.webp | Yono Vip.webp | 4 | similar template | no |
| DiwaPlay.jpg | Diwaslot.jpg | 5 | similar template | no |
| Hi Rummy.webp | Jahio 777.webp | 5 | similar template | no |
| Jahio 777.webp | Jaiho Arcade.webp | 5 | similar template | no |
| Jahio 777.webp | Jaiho Win.webp | 5 | similar template | no |
| Jahio 777.webp | Jaiho-Arcade.webp | 5 | similar template | no |
| Jahio 777.webp | Yono 777.webp | 5 | similar template | no |
| Jaiho Rummy.webp | Yono 777.webp | 5 | similar template | no |
| Spin 101.webp | Spin Gold.webp | 5 | similar template | no |
| Spin Crush.webp | Spin Winner.webp | 5 | similar template | no |
| Spin Gold.webp | Spin Winner.webp | 5 | similar template | no |
| 567 Slots.webp | Spin 101.webp | 6 | similar template | no |
| 789 Jackpot.webp | Yes Spin.webp | 6 | similar template | no |
| ABC Rummy.webp | Jahio 777.webp | 6 | similar template | no |
| ABC Rummy.webp | Jaiho Rummy.webp | 6 | similar template | no |
| ABC Rummy.webp | Jaiho Slot.webp | 6 | similar template | no |
| Game Rummy.webp | Ind Bingo.webp | 6 | similar template | no |
| Hi Rummy.webp | Yono 777.webp | 6 | similar template | no |
| Ind Bingo.webp | Maha Games.webp | 6 | similar template | no |
| Jahio 777.webp | Jaiho Rummy.webp | 6 | similar template | no |
| Jahio 777.webp | Jaiho Slot.webp | 6 | similar template | no |
| Jahio 777.webp | Max rummy.png | 6 | similar template | no |
| Jaiho Arcade.webp | Yono Arcade.webp | 6 | similar template | no |
| Jaiho Slot.webp | Share Slots.webp | 6 | similar template | no |
| Jaiho Win.webp | Yono Arcade.webp | 6 | similar template | no |
| Jaiho-Arcade.webp | Yono Arcade.webp | 6 | similar template | no |
| Spin 101.webp | Spin Lucky.webp | 6 | similar template | no |
| Spin 101.webp | Spin Winner.webp | 6 | similar template | no |

## Human review notes (scripts/asset-aliases.json)

- **at9zwghcmujmrj8fze1h.webp** → filed under `love-rummy`: Opaque filename; artwork wordmark reads 'LOVE RUMMY' and is near-identical (dHash distance 1) to 'Love Rummy.webp'.
- **Jahio 777.webp** → filed under `jaiho-777`: Filename misspelling; artwork wordmark reads 'JAIHO 777'. Two different artworks exist for 'Jaiho 777' (Jaiho 777.png and Jahio 777.webp). Confirm which is current before approval.
- **Jaiho Slot.webp** Resolved 2026-11-29: artwork reads 'JAIHO SLOTS' and the app's website (jaihoslots.com) uses 'Jaiho Slots'. The app record is now jaiho-slots; the asset slug stays jaiho-slot.
- **Jaiho Win.webp** Corrected 2026-11-29: artwork reads 'JAIHO WIN'. An earlier review misread it as Jaiho Arcade because both use the same frame (dHash distance 0 is the shared template, not the same logo; SHA-256 differs). Owner confirmed this is the Jaiho Win logo; site jaihowin.cc.
- **Yono Games.webp** Owner-verified 2026-11-29 as the real logo: one shared logo is used by Yono Games, Yono Rummy and Yono Slots (byte-identical to Yono Rummy.webp and Yono Slots.webp).
- **Yono Rummy.webp** Owner-verified 2026-11-29 as the real logo: one shared logo is used by Yono Games, Yono Rummy and Yono Slots (byte-identical to Yono Games.webp and Yono Slots.webp).
- **Yono Slots.webp** Owner-verified 2026-11-29 as the real logo: one shared logo is used by Yono Games, Yono Rummy and Yono Slots (byte-identical to Yono Games.webp and Yono Rummy.webp).

## Groups with no displayable artwork

None.

## Quality flags

- at9zwghcmujmrj8fze1h.webp: random/opaque filename — application identity cannot be derived from the name
- Spin rummy.jpg: not square (714x672)
- VIP Rummy.png: not square (536x504)
