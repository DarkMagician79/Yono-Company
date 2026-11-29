# Referral links — matching and verification report

Generated 2026-11-29 by `scripts/generate-reports.mjs` from the live content files.

Owner-supplied referral URLs, matched to the inventory and destination-checked on 2026-11-29. Each domain root was fetched **without** the referral parameters (no referral click registered), nothing was downloaded, and page branding was compared with the app name. Ledger: `scripts/referral-data.mjs`; applied by `npm run apply:referrals`.

## Summary

| Measure | Count |
|---|---|
| Referral URLs supplied | 57 |
| Matched to an inventory record | 57 |
| Unmatched supplied names | 0 |
| Inventory records with no referral URL | 27 |
| Supplied names normalised to the inventory name | 8 |
| Duplicate domains (one URL supplied for two names) | 3 (6 records) |
| Conflicting mappings flagged by the owner | 5 groups (8 records) |
| Destination checks — match / mismatch / unclear / redirect | 49 / 3 / 3 / 2 |
| Links shown (matched or owner-verified, no open conflict) | 57 |
| Of which owner-verified (enabled after review by the site owner) | 12 |
| Links hidden, requiring further verification | 0 |

## Duplicate domains

- **rummyzip9.com** — Jaiho Spin (page branded “Rummy Zip”) and Rummy Zip (page branded “Rummy Zip”). Same referral code. Both owner-verified and shown.
- **mahagames-a.com** — Maha Games (page branded “Maha Games”) and Rummy77 (page branded “Maha Games”). Same referral code. Both owner-verified and shown.
- **spinrummy.now** — Spin Rummy (page branded “Spin Rummy”) and Top Rummy (page branded “Spin Rummy”). Same referral code. Both owner-verified and shown.

## Conflicting and unverified mappings (hidden)

| App | Supplied name | Check | Reason | Destination brand | Note |
|---|---|---|---|---|---|

None — all previously held links were verified by the owner on 2026-11-29 (see below).

## Owner-verified links

These links could not be confirmed by our branding check but were reviewed and verified by the site owner. Our observations are kept for the record.

| App | Destination host | Our observation |
|---|---|---|
| Ind Rummy | slots-win.com | Owner-verified 2026-11-29. Our check (2026-11-29): match, page branded “IND Rummy”. Previously flagged: IND Rummy: domain does not match app name. Page is branded IND Rummy, but the domain (slots-win.com) does not match the app name. Flagged by the owner for review. |
| Jaiho Rummy | jaihoclud.com | Owner-verified 2026-11-29. Our check (2026-11-29): unclear, page branded “Jaiho Rummy / Rush Gala”. Mixed branding: body says Jaiho Rummy, banner says “Join in Rush Gala!” and social links point to rushgala domains. |
| Jaiho Slots | mb9w2m1t.gojaiho.com | Owner-verified 2026-11-29. Our check (2026-11-29): redirect. Root responds 302 → jaihoplay99.com (a different domain; possibly Jaiho Play). Not followed. |
| Jaiho Spin | rummyzip9.com | Owner-verified 2026-11-29. Our check (2026-11-29): mismatch, page branded “Rummy Zip”. Previously flagged: Jaiho Spin / Rummy Zip share one URL. Domain and page are branded Rummy Zip, not Jaiho Spin. Same referral code as the Rummy Zip entry. |
| Maha Games | mahagames-a.com | Owner-verified 2026-11-29. Our check (2026-11-29): match, page branded “Maha Games”. Previously flagged: Rummy77 / Maha Games share one URL. Identical URL (same code and timestamp) is also supplied for Rummy77. |
| Rummy 91 | rummy91uu.com | Owner-verified 2026-11-29. Our check (2026-11-29): unclear. Root returned HTTP 202 with an empty page; branding could not be checked. Recheck. |
| Rummy Zip | rummyzip9.com | Owner-verified 2026-11-29. Our check (2026-11-29): match, page branded “Rummy Zip”. Previously flagged: Jaiho Spin / Rummy Zip share one URL. Same domain and referral code also supplied for Jaiho Spin. |
| Rummy77 | mahagames-a.com | Owner-verified 2026-11-29. Our check (2026-11-29): mismatch, page branded “Maha Games”. Previously flagged: Rummy77 / Maha Games share one URL. URL is identical to the Maha Games entry; the page is branded Maha Games, not Rummy77. |
| Spin Crush | spincrush71.com | Owner-verified 2026-11-29. Our check (2026-11-29): redirect. Previously flagged: Spin Crush: opaque domain redirects elsewhere. Originally supplied as an opaque domain (bsiusagakaao.2sosbfgsnaosle02.com) that redirected to spincrush71.com; owner replaced it with the direct spincrush71.com URL on 2026-11-29. |
| Spin Rummy | spinrummy.now | Owner-verified 2026-11-29. Our check (2026-11-29): match, page branded “Spin Rummy”. Previously flagged: Top Rummy / Spin Rummy share one URL. Same domain and referral code also supplied for Top Rummy. |
| Top Rummy | spinrummy.now | Owner-verified 2026-11-29. Our check (2026-11-29): mismatch, page branded “Spin Rummy”. Previously flagged: Top Rummy / Spin Rummy share one URL. Domain and page are branded Spin Rummy, not Top Rummy. |
| Yono 777 | yono777register2027.com | Owner-verified 2026-11-29. Our check (2026-11-29): unclear. Root returned HTTP 202 with an empty page; branding could not be checked. Recheck. |

Earlier suggested resolutions (superseded by owner verification):

Suggested resolutions (owner to confirm; nothing is changed automatically): rummyzip9.com is branded Rummy Zip, so it is probably Rummy Zip’s link and Jaiho Spin needs its own URL; mahagames-a.com is branded Maha Games, so Rummy77 needs its own URL; spinrummy.now is branded Spin Rummy, so Top Rummy needs its own URL; the IND Rummy page is branded correctly but on slots-win.com — confirm the domain; Spin Crush’s opaque domain redirects to spincrush71.com — confirm and supply the direct domain; recheck Rummy 91 and Yono 777 (empty responses), Jaiho Rummy (Rush Gala branding) and Jaiho Slots (redirects to jaihoplay99.com).

## Name normalisation

- “789 Jackpot” → **789 Jackpots** (`789-jackpots`)
- “IND Club” → **Ind Club** (`ind-club`)
- “IND Rummy” → **Ind Rummy** (`ind-rummy`)
- “IND Slots” → **Ind Slots** (`ind-slots`)
- “Jaiho Slot” → **Jaiho Slots** (`jaiho-slots`)
- “Jaiho 91” → **Jaiho91** (`jaiho91`)
- “Rummy 888” → **Rummy888** (`rummy888`)
- “WINRUMMY” → **Win Rummy** (`win-rummy`)

## Landing-page brand spellings that differ from the inventory name

- Jaiho Rummy: landing page says “Jaiho Rummy / Rush Gala”
- Jaiho Spin: landing page says “Rummy Zip”
- Rummy77: landing page says “Maha Games”
- Slot Spin: landing page says “Slots Spin”
- Top Rummy: landing page says “Spin Rummy”
- Yono Rummy: landing page says “yonorummy (yono rummy)”

## Shown links

| App | Destination host | Profile status |
|---|---|---|
| 101Z | 101zvip4.com | published |
| 123 Rummy | 123rummy34.com | published |
| 567 Slots | join567slots0.cc | published |
| 789 Jackpots | join789jackpots1.com | published |
| ABC Rummy | abcrummy3.com | published |
| Bingo 101 | bingo101cc.com | published |
| Boss Rummy | bossrummyjj.com | published |
| Cash Rummy | cashrummy777.com | published |
| Club INR | clubinrvip1.one | published |
| Game Rummy | gamerummyn.com | published |
| Gogo Rummy | rummywithgogo.com | published |
| Hi Rummy | joinhirummy.net | published |
| Hindi777 | hindi777agent1.com | published |
| Ind Club | indclublll.com | published |
| Ind Rummy | slots-win.com | published |
| Ind Slots | indslotsofficial.in | published |
| INR Rummy | inrrummy1.one | published |
| Jaiho 777 | jaiho77791.com | published |
| Jaiho Arcade | jaihoreferral8.com | published |
| Jaiho Rummy | jaihoclud.com | published |
| Jaiho Slots | mb9w2m1t.gojaiho.com | published |
| Jaiho Spin | rummyzip9.com | published |
| Jaiho Win | jaihowin9.com | published |
| Jaiho91 | 91jaihozone.com | published |
| Jeet Spin | jeetspin11.com | published |
| Joy Rummy | joyrummyplus.com | published |
| Love Rummy | loverummy8.com | published |
| Maha Games | mahagames-a.com | published |
| Max Rummy | maxrummy10.com | published |
| MBM Bet | mbmbet14.com | published |
| Neta VIP | neta8.vip | draft |
| OK Rummy | okrummy39.com | published |
| Rumble Rummy | rumblerummy1.vip | published |
| Rummy 91 | rummy91uu.com | draft |
| Rummy Ludo | rummyludo6.download | published |
| Rummy Zip | rummyzip9.com | published |
| Rummy77 | mahagames-a.com | published |
| Rummy888 | rummy888vip31.com | published |
| Saga Slots | sagaslots55.com | published |
| Share Slots | share377.com | draft |
| Slot Spin | slotsspini.com | draft |
| Slots Winner | slotswinnere.com | published |
| Spin 101 | spin101-e.net | published |
| Spin 777 | spin777ii.com | draft |
| Spin Crush | spincrush71.com | published |
| Spin Gold | spingold4.com | published |
| Spin Rummy | spinrummy.now | draft |
| Spin Winner | asspinwinner.com | published |
| Top Rummy | spinrummy.now | published |
| VIP Rummy | viprummy5.com | published |
| Win Rummy | winrummy42.com | published |
| Yono 777 | yono777register2027.com | published |
| Yono Arcade | yonoreferral1.com | published |
| Yono Games | youonogamelotto.com | published |
| Yono Rummy | yonorummy065.com | published |
| Yono Slots | yonoslotst.com | published |
| Yono VIP | uonovipfast.com | published |

## How links are rendered

- Label “Visit website” with a visible “Referral link” disclosure; never “Download”. No destination is a verified download source, so no Download button exists.
- `rel="sponsored nofollow noopener noreferrer"`, `target="_blank"`, URL parameters preserved byte-for-byte (tested against this ledger).
- Never used in canonical URLs, Open Graph, JSON-LD, sitemap or llms.txt (enforced by `scripts/validate-build.mjs`).
- Shown only on visible cards and profiles; in production nothing appears until a profile is published.
- Site-wide switch: `REFERRAL_LINKS_ENABLED` in `src/config/site.ts`.
