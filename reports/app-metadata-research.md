# App metadata research — package names, developers, versions

Gathered 2026-11-29 with **agent-reach** (Exa web search, one query per app) for the 59 profiled apps. Raw extraction: `reports/app-metadata-candidates.json`; rebuild with `node scripts/report-namesakes.mjs`.

## Result

- 32 of 59 apps have at least one candidate Android package name somewhere online.
- Only 3 have a candidate on a page that also mentions the website examined for that app — and on inspection those are blog posts *comparing* store listings or a promotional aggregator, not evidence that the package belongs to the app we profiled.
- **No package name, developer, version or release date has been attributed to any profile.** The facts table says “Not stated on its website” for these rows.

## Why the candidates are not used

1. **Namesakes.** Each name maps to several packages from unrelated developers — e.g. “Jeet Spin” → `com.game.jeetspin` by DAS ELECTRIC, a Google Play “15 mini-games, earn coins” app launched October 2026, while the Jeet Spin profiled here is the real-money product at jeetspin.com distributed as an APK. Attributing a namesake’s data would misidentify the app.
2. **Source scope.** Most candidate data is Google Play-derived (AppBrain, AppGoblin, APK mirrors of Play listings). The owner excluded Google Play as a research source.
3. **Editorial policy.** Unofficial APK sites and promotional aggregators (several “Yono Games / Yono Vault / YonoPlay” sites list invented-looking packages such as `com.yonogames.<name>`) are not accepted as evidence.
4. **No APK inspection.** The authoritative package name and version are inside each APK file. YonoCompany does not download APKs from these sites.

## Recurring developers behind same-name store apps (namesakes, not attributed)

BLG PLASTO PRIVATE LIMITED, DAYALA TECH ENTERPRISES, GIRRAJA FUTURE COACHING CLASSES, V-Tech Studios, JAYHO TECH ENTERPRISES, DAS ELECTRIC, MOHIT SELLER TECHNOLOGY, SUOLULA TECH ENTERPRISES and others publish store apps that reuse these names. This is useful context for readers (see the look-alike apps article) but says nothing about who runs the APK-distributed apps.

## Per app

| App | Distinct package candidates | Examples | Developers named | Play-derived results | On pages mentioning our examined domain |
|---|---|---|---|---|---|
| 101Z | 4 | com.z101.app, com.skblgpl.app101Zyonogame, com.yono101z.casinocardgame | YonoPlay; Yono Vault; BLG PLASTO PRIVATE LIMITED | 4/7 | 0 |
| 567 Slots | 5 | com.yonogames.567slots, com.skblgpl.app567slotsapp, com.slots567.app | Yono Games; BLG PLASTO PRIVATE LIMITED; DROPTI EDUCATION ACADEMY | 3/6 | 0 |
| 789 Jackpots | 5 | com.suolulatech.app789jackpots, com.jackpots777.gameplay, com.blgpotsgamebysk.app | Verification; All Yono Official Editorial Team; DROPTI EDUCATION ACADEMY | 6/7 | 0 |
| Boss Rummy | 3 | com.sknex.bossrummyapp, com.dayalbossrummy.app, com.bossrummy.app | — | 4/8 | 0 |
| Cash Rummy | 2 | com.kashrummy.development, com.mega.app.rummy | VC Gmae; Mega Rummy | 1/3 | 0 |
| Club INR | 3 | com.girajjaiiclubinr.app, com.dayalclubinr.app, com.clubinr.app | GIRRAJA FUTURE COACHING CLASSES; DAYALA TECH ENTERPRISES; YonoPlay | 3/7 | 0 |
| Gogo Rummy | 2 | com.gogorummy.app, com.yonogames.gogorummy | YonoPlay; Yono Games | 0/4 | 0 |
| Hi Rummy | 5 | com.mohithirummyapp.app, com.hirummy.onlinegameplay, com.sonuguhirummyapp.app | MOHIT SELLER TECHNOLOGY; Casual Game Wala Fun Category Games; YonoPlay | 4/8 | 0 |
| Hindi777 | 6 | com.skblgpl.hindi777app, com.yonogames.hindi777, com.blggamehindingamebysk.app | BLG PLASTO PRIVATE LIMITED; Yono Games; GIRRAJA FUTURE COACHING CLASSES | 5/8 | 0 |
| Ind Slots | 4 | com.skblgpl.indslotsapp, com.app.casinoindslotsappsk, com.bfxfrs.velmora | BLG PLASTO PRIVATE LIMITED; BLG PLASTO PRIVATE LIMITED Category Games; IND Slots | 5/8 | 0 |
| INR Rummy | 6 | com.inrrummy.app, com.agriinrrummy.app, com.yonorummy.fancard | Yono Vault; WinCash & Money | 2/6 | 0 |
| Jaiho 777 | 6 | com.jaiho777.game, com.skblgpl.jaiho777app, com.Jaiho777.app | BLG PLASTO PRIVATE LIMITED; Ridhi siddhi enterprise; Quantix Digital | 3/7 | 0 |
| Jaiho Play | 4 | com.game.jaihoplay, com.gamed.jaihoplayapps, com.example.app | Verification; DAS ELECTRIC; Zebotax private limited | 2/5 | 0 |
| Jaiho Slots | 4 | com.yonogames.jaihoslots, com.jaihoslots.app, com.nmbr.duel | Yono Games; Yono Vault; Colors Venture | 1/7 | 0 |
| Jaiho Spin | 5 | com.vtech.jaihospin, com.jaihospin.game, com.jaihospinrummygame.app | DhanGame Editorial Team; JAYHO TECH ENTERPRISES; Jagoan K3 | 3/6 | 0 |
| Jaiho Win | 5 | com.vtech.jaihowin, com.sntcf.tpfru, com.jahoinmahagamgame.app | JAYHO TECH ENTERPRISES; All Yono Official Editorial Team; Geet Media & Tech Solutions | 4/6 | 0 |
| Love Rummy | 5 | com.loverummy.app, com.dayalloverummy.app, com.girajjloverummyarcade.app | YonoPlay; GIRRAJA FUTURE COACHING CLASSES; Game TechWing | 3/8 | 0 |
| Maha Games | 2 | com.mahagames.app, com.MahaGames.app | Yono Vault; YonoPlay; Maha Games | 0/5 | 0 |
| Max Rummy | 7 | com.yonogames.maxrummy, com.brfsvfsv.velvetkestrel, com.skabi.rummymaxapp | Yono Games; LUWARIS SUPPLIERS LIMITED; ABI-SHOWATECH (INDIA) PRIVATE LIMITED | 2/4 | 0 |
| Rumble Rummy | 4 | com.dayalrumblerummy.app, com.yonogames.rumblerummy, com.rumblerummy.app | DAYALA TECH ENTERPRISES; Yono Games; JITANSHO PVT LTD | 3/6 | 0 |
| Rummy Ludo | 4 | com.vtech.rummyludo, com.rummyludo.app, com.artoon.indianrummyoffline | V-Tech Studios Category Games; SUOLULA TECH ENTERPRISES | 2/5 | 0 |
| Rummy888 | 3 | com.yonogames.rummy888, com.skdp.rummyeightapp, com.skridhis.rummyeighteight | Yono Games; Ridhi siddhi enterprise | 2/3 | 0 |
| Saga Slots | 3 | com.joysaga.slots.games, com.sagaslots.app, com.sagaslots.jackpot | — | 0/4 | 0 |
| Slots Winner | 5 | com.slotswinner.app, com.yonogames.slotswinner, com.vtech.slotswinner | Yono Games; NextGen Apps Studios | 3/6 | 1 (see note) |
| Spin 101 | 8 | com.skblgpl.spin101app, com.spin101.game, com.dayalspin101.app | BLG PLASTO PRIVATE LIMITED; DAYALA TECH ENTERPRISES; NextGen Apps Studios | 5/8 | 0 |
| Spin Winner | 5 | com.spin.winner.game, com.diwagames.spinwinner, com.vtech.spinwinner | Diwa Games Studio; Mesob To do list Category Games; Verification | 3/5 | 1 (see note) |
| Top Rummy | 3 | com.yonogames.toprummy, com.ttop.rummy, com.plnt.gurdn | Yono Games | 0/3 | 0 |
| Win Rummy | 3 | com.vtech.winrummy, com.diwagames.winrummy, com.game.winrummy | V-Tech Studios; Diwa Games Studio | 3/6 | 0 |
| Yono 777 | 6 | com.skabi.yono777app, com.suolulatech.yuno777app, com.skridhis.yonosavensaven | GIRRAJA FUTURE COACHING CLASSES; BLG PLASTO PRIVATE LIMITED | 3/8 | 1 (see note) |
| Yono Games | 8 | com.yngame.yonoculb, com.skblgpl.yono777app, com.idle.game.af | — | 1/6 | 0 |
| Yono Rummy | 7 | com.sknex.yonorummyapp, com.mohityonorummy.app, com.yonorummy.fancard | DAYALA TECH ENTERPRISES | 4/6 | 0 |
| Yono Slots | 5 | com.vtech.yonoslots, com.girajyonoslotes.app, com.sonugetyonoslotos.app | V-Tech Studios Category Games; GIRRAJA FUTURE COACHING CLASSES; Global Gaming Inc | 3/6 | 0 |

## How these fields can be filled legitimately

- The app operator confirms its package name and version in writing (e.g. via the contact form), and the editor records it as a developer source.
- An editor installs the app in an isolated test device from the app’s own website and records the package name, version and date as a `direct-test` source (owner decision; carries device-security risk).
- The app’s own website starts publishing these details.
