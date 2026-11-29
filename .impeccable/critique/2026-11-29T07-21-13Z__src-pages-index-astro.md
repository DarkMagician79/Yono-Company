---
target: home page and supporting views
p3_count: 0
url: "http://127.0.0.1:4321/"
pr: 
title: "Yono Company – Yono Games Information & App Directory"
total_score: 27
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 2
p2_count: 2
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":3},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":3}]
target_identity: "file:D:\\Yonocompany\\src\\pages\\index.astro"
target_fingerprint: "sha256:4f53b6a1699a4464cb5ae4a01946c90686dee668896926f8dbb75319acd4fa5b"
target_path: "D:\\Yonocompany\\src\\pages\\index.astro"
timestamp: 2026-11-29T07-21-13Z
slug: src-pages-index-astro
---
Method: dual-agent (A: design review sub-agent · B: detector + browser sub-agent)

## Design Health Score (before fixes)
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Search shows no loading state |
| 2 | Match system / real world | 3 | "Verified" overloaded (card date vs "Not verified" publisher) |
| 3 | User control and freedom | 3 | — |
| 4 | Consistency and standards | 2 | Blogs / Explainers / guides naming; search page lacked the ledger hero |
| 5 | Error prevention | 2 | Card referral button lacked risk context; fuzzy search false hits |
| 6 | Recognition rather than recall | 3 | One chip + "+N" on phone cards |
| 7 | Flexibility and efficiency | 3 | Sort hidden in More filters |
| 8 | Aesthetic and minimalist design | 2 | Gold commission buttons dominate grids; duplicated brand H1 |
| 9 | Error recovery | 3 | Search never said "no match" |
| 10 | Help and documentation | 3 | — |
| **Total** | | **27/40** | **Acceptable** |

## Design specificity
LLM: product-specific in copy and epistemic states (Not verified / Not stated / Claim only), disclosure built into components; home skeleton generic (eight stacked sections). Detector: source scan 0 findings (also with --no-config); rendered 5 URLs × 2 viewports: `marquee` ×1 (home, intentional, pausable, static under reduced motion), `repeating-stripes-gradient` ×5 advisory (ledger motif, intentional). Overlay injected on 4 pages via headless Playwright (no user-visible overlay); live-server stopped with --keep-inject.

## Priority issues
1. [P0] Profile referral button contradicted "does not link / does not send readers" copy; referral host differed from examined domain on all 51 referral profiles. → clarify
2. [P1] Gold referral buttons dominated card grids over "View details". → quieter
3. [P1] "Verified" date on cards/home vs "Not verified" publisher; FAQ/method claimed identity confirmation and package IDs the research did not establish. → clarify
4. [P2] Home H1 spent on brand name; 8 category cards incl. 2 empty ("No verified profiles yet") vs "6 game types". → distill
5. [P2] Search inconsistent with directory (no hero, no icons, fuzzy false hits, no "no match"). → harden

## Persona red flags
Jordan (first-timer): brand-only H1, "Verified" read as approval. Casey (mobile): long preview grid, pause pill at first paint. Riley (stress tester): "zzqx" → 101Z, domain mismatch, category pills vs select. Priya (cautious first-time Indian user): risk text small and after the exit button; "What to check" far down.

## Minor
Mobile menu had no scrim; blog index unpinned (SBI explainer last); `.h-accent` gold on every h2; stat labels wrap on phones.
