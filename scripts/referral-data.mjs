/**
 * Referral ledger — owner-supplied referral URLs (2026-11-29).
 *
 * These are COMMERCIAL relationships, kept separate from editorial sources and from
 * any "official website". A referral URL is never a canonical URL, publisher
 * identifier or proof of ownership.
 *
 * Destination check (2026-11-29): the root of each domain was fetched WITHOUT the
 * referral parameters (so no referral click was registered), nothing was downloaded,
 * and the page branding was compared with the expected app name.
 *   match    – page branded as the expected app, no redirect, no download on load
 *   mismatch – page branded as a different app
 *   unclear  – mixed branding, empty response, or otherwise unidentifiable
 *   redirect – the domain immediately redirects to a different domain
 * A button is shown only when check === 'match' AND the record is not in a conflict group.
 * URLs are stored exactly as supplied (parameters preserved).
 */
export const REFERRAL_CHECK_DATE = '2026-11-29';

const R = (suppliedName, slug, url, check, destinationBrand, note = null) => ({ suppliedName, slug, url, check, destinationBrand, note });

export const REFERRALS = [
  R('101Z', '101z', 'https://101zvip4.com/?code=398B5241EP5&t=1795056869', 'match', '101 Z'),
  R('123 Rummy', '123-rummy', 'https://www.123rummy34.com/?code=HT9R6LUGDYN&t=1795062311', 'match', '123Rummy'),
  R('567 Slots', '567-slots', 'https://join567slots0.cc/?code=5HAME37CC99&t=1795062381', 'match', '567SLOTS'),
  R('VIP Rummy', 'vip-rummy', 'https://viprummy5.com/?code=QKULKZGUJ2N&t=1795059674', 'match', 'VIP Rummy'),
  R('789 Jackpot', '789-jackpots', 'https://join789jackpots1.com/?code=XYU46A1ZQ2F&t=1795056814', 'match', '789Jackpots'),
  R('Cash Rummy', 'cash-rummy', 'https://www.cashrummy777.com/?code=469ACTCWVTF&t=1795056991', 'match', 'Cash Rummy'),
  R('ABC Rummy', 'abc-rummy', 'https://www.abcrummy3.com/?code=WUKW7FFB6R7&t=1795056901', 'match', 'ABC Rummy'),
  R('Bingo 101', 'bingo-101', 'https://bingo101cc.com/?code=3WFMNGA5D3C&t=1795056928', 'match', 'Bingo101'),
  R('Boss Rummy', 'boss-rummy', 'https://www.bossrummyjj.com/?code=9HFVP1WZAGU&t=1795056957', 'match', 'BossRummy'),
  R('Club INR', 'club-inr', 'https://clubinrvip1.one/?code=9VCEB2DNCYP&t=1795057015', 'match', 'Club INR'),
  R('Game Rummy', 'game-rummy', 'https://gamerummyn.com/?code=Q6WC8KD1LZH&t=1795064623', 'match', 'Game Rummy'),
  R('Gogo Rummy', 'gogo-rummy', 'https://www.rummywithgogo.com/?code=6FQPLYS3HKS&t=1795057926', 'match', 'Gogo Rummy'),
  R('Hi Rummy', 'hi-rummy', 'https://joinhirummy.net/?code=SERCT7JY2NM&t=1795062668', 'match', 'Hi Rummy'),
  R('Hindi777', 'hindi777', 'https://www.hindi777agent1.com/?code=LBSTZZV8ULD&t=1795057988', 'match', 'Hindi 777'),
  R('IND Club', 'ind-club', 'https://indclublll.com/?code=B1GXR1RHTU8&t=1795062789', 'match', 'IND Club'),
  R('IND Rummy', 'ind-rummy', 'https://slots-win.com/?code=YME93JHLEGG&t=1795062828', 'match', 'IND Rummy', 'Page is branded IND Rummy, but the domain (slots-win.com) does not match the app name. Flagged by the owner for review.'),
  R('IND Slots', 'ind-slots', 'https://www.indslotsofficial.in/?code=T2QMKM5XQZH&t=1795058014', 'match', 'INDSLOTS'),
  R('INR Rummy', 'inr-rummy', 'https://inrrummy1.one/?code=JMQU7RZ6G95&t=1795058042', 'match', 'INR Rummy'),
  R('Jaiho 777', 'jaiho-777', 'https://jaiho77791.com/?code=98XZGUZTKLT&t=1795058078', 'match', 'Jaiho 777'),
  R('Jaiho Arcade', 'jaiho-arcade', 'https://jaihoreferral8.com/?code=UFTWZBAWL5Q&t=1795062883', 'match', 'Jaiho Arcade', 'Page links an “official” icon to a different domain, jaihoarcades.cc (not checked).'),
  R('Jaiho Rummy', 'jaiho-rummy', 'https://jaihoclud.com/?code=3NPRFXP2FR2&t=1795058375', 'unclear', 'Jaiho Rummy / Rush Gala', 'Mixed branding: body says Jaiho Rummy, banner says “Join in Rush Gala!” and social links point to rushgala domains.'),
  R('Jaiho Slot', 'jaiho-slots', 'https://mb9w2m1t.gojaiho.com/?code=BNW9D99FLKD&t=1795062925', 'redirect', null, 'Root responds 302 → jaihoplay99.com (a different domain; possibly Jaiho Play). Not followed.'),
  R('Jaiho Spin', 'jaiho-spin', 'https://rummyzip9.com/?code=416UJGRDPU9&t=1795062960', 'mismatch', 'Rummy Zip', 'Domain and page are branded Rummy Zip, not Jaiho Spin. Same referral code as the Rummy Zip entry.'),
  R('Jaiho Win', 'jaiho-win', 'https://www.jaihowin9.com/?code=XZD8JZ6ALB1&t=1795064743', 'match', 'Jaiho Win'),
  R('Jaiho 91', 'jaiho91', 'https://91jaihozone.com/?code=C42EZ8NAEF6&t=1795058149', 'match', 'Jaiho 91'),
  R('Joy Rummy', 'joy-rummy', 'https://www.joyrummyplus.com/?code=J5KXVJP4RUC&t=1795059124', 'match', 'JoyRummy'),
  R('Love Rummy', 'love-rummy', 'https://www.loverummy8.com/?code=GA14A3TDDFM&t=1795059070', 'match', 'Love Rummy'),
  R('Maha Games', 'maha-games', 'https://mahagames-a.com/?code=J249LQ77X4K&t=1795059035', 'match', 'Maha Games', 'Identical URL (same code and timestamp) is also supplied for Rummy77.'),
  R('Max Rummy', 'max-rummy', 'https://www.maxrummy10.com/?code=XVFKHJCGA5Y&t=1795064852', 'match', 'Maxrummy'),
  R('MBM Bet', 'mbm-bet', 'https://www.mbmbet14.com/?code=UPH4U61SK1P&t=1795064943', 'match', 'MBMBet'),
  R('Neta VIP', 'neta-vip', 'https://neta8.vip/?code=DR0X7RMEFPY&t=1795060140', 'match', 'Neta.VIP'),
  R('OK Rummy', 'ok-rummy', 'https://www.okrummy39.com/?code=H2GNRV1NLXN&t=1795059858', 'match', 'OKRummy'),
  R('Rumble Rummy', 'rumble-rummy', 'https://www.rumblerummy1.vip/?code=82M7RFPYJDG&t=1795060016', 'match', 'Rumble Rummy'),
  R('Rummy 91', 'rummy-91', 'https://www.rummy91uu.com/?code=2MCNAH7SCQZ&t=1795060168', 'unclear', null, 'Root returned HTTP 202 with an empty page; branding could not be checked. Recheck.'),
  R('Rummy Zip', 'rummy-zip', 'https://rummyzip9.com/?code=416UJGRDPU9&t=1795058224', 'match', 'Rummy Zip', 'Same domain and referral code also supplied for Jaiho Spin.'),
  R('Rummy77', 'rummy77', 'https://mahagames-a.com/?code=J249LQ77X4K&t=1795059035', 'mismatch', 'Maha Games', 'URL is identical to the Maha Games entry; the page is branded Maha Games, not Rummy77.'),
  R('Rummy 888', 'rummy888', 'https://rummy888vip31.com/?code=CX9JV69XWBR&t=1795060110', 'match', 'Rummy888'),
  R('Rummy Ludo', 'rummy-ludo', 'https://rummyludo6.download/?code=FT88E4VEJQ6&t=1795063266', 'match', 'RummyLudo', 'Landing page is an APK download page (.download domain). Linked as a website, never as a download.'),
  R('Saga Slots', 'saga-slots', 'https://www.sagaslots55.com/?code=0Y7MSAN4T4Y&t=1795059918', 'match', 'Saga Slots'),
  R('Share Slots', 'share-slots', 'https://share377.com/?code=GFVSM3YXJJR&t=1795063358', 'match', 'Share Slots'),
  R('Slot Spin', 'slot-spin', 'https://www.slotsspini.com/?code=XJBN9XTDKBN&t=1795063498', 'match', 'Slots Spin', 'Page spells the brand “Slots Spin”; artwork and inventory say “Slot Spin”.'),
  R('Slots Winner', 'slots-winner', 'https://slotswinnere.com/?code=PGVRT5NLZ2L&t=1795059988', 'match', 'SlotsWinner'),
  R('Spin 101', 'spin-101', 'https://spin101-e.net/?code=Z9BC97JZ451&t=1795059767', 'match', 'Spin 101'),
  R('Spin 777', 'spin-777', 'https://spin777ii.com/?code=33ENS637N76&t=1795059351', 'match', 'Spin 777'),
  R('Spin Crush', 'spin-crush', 'https://spincrush71.com/?code=UVGLZTD4YFN&t=1795059885', 'redirect', null, 'Originally supplied as an opaque domain (bsiusagakaao.2sosbfgsnaosle02.com) that redirected to spincrush71.com; owner replaced it with the direct spincrush71.com URL on 2026-11-29.'),
  R('Spin Gold', 'spin-gold', 'https://spingold4.com/?code=S9VRMMB2DXN&t=1795059956', 'match', 'Spin Gold'),
  R('Spindost', 'spindost', 'https://spindostbonus.click/?code=HVSUTJWWXLJ&t=1796443335', 'match', 'SPIN DOST'), // added 2026-12-05
  R('Spin Rummy', 'spin-rummy', 'https://spinrummy.now/?code=R3JHN23HLWH&t=1795060041', 'match', 'Spin Rummy', 'Same domain and referral code also supplied for Top Rummy.'),
  R('Spin Winner', 'spin-winner', 'https://asspinwinner.com/?code=1FWMLYZJ7AX&t=1795060071', 'match', 'Spin Winner'),
  R('Top Rummy', 'top-rummy', 'https://spinrummy.now/?code=R3JHN23HLWH&t=1795059728', 'mismatch', 'Spin Rummy', 'Domain and page are branded Spin Rummy, not Top Rummy.'),
  R('Yono 777', 'yono-777', 'https://yono777register2027.com/?code=F9MEN3QJN57&t=1795059604', 'unclear', null, 'Root returned HTTP 202 with an empty page; branding could not be checked. Recheck.'),
  R('Yono Arcade', 'yono-arcade', 'https://yonoreferral1.com/?code=8J0EL9QRUS7&t=1795063653', 'match', 'Yono Arcade'),
  R('Yono Games', 'yono-games', 'https://youonogamelotto.com/?code=LHSN3NARHU5&t=1795059508', 'match', 'Yono Games'),
  R('Yono Rummy', 'yono-rummy', 'https://yonorummy065.com/?code=DAARJX9WDGJ&t=1795059464', 'match', 'yonorummy (yono rummy)'),
  R('Yono Slots', 'yono-slots', 'https://www.yonoslotst.com/?code=KU8KBPX5EZB&t=1795059432', 'match', 'Yono Slots'),
  R('Yono VIP', 'yono-vip', 'https://uonovipfast.com/?code=BHG2M4ZP59X&t=1795059387', 'match', 'YonoVIP'),
  R('Jeet Spin', 'jeet-spin', 'https://www.jeetspin11.com/?code=F7RNDRLC4DT&t=1795063082', 'match', 'Jeet Spin'),
  R('WINRUMMY', 'win-rummy', 'https://www.winrummy42.com/?code=8JT6JT4NEJE&t=1795063538', 'match', 'Win Rummy'),
];

/**
 * Owner verification (2026-11-29): the owner reviewed and verified these 12 held links and asked for them
 * to be inserted. They are enabled with check "owner-verified"; our own destination observations stay in `note`.
 */
export const OWNER_VERIFIED_DATE = '2026-11-29';
export const OWNER_VERIFIED = new Set([
  'jaiho-rummy', 'jaiho-spin', 'jaiho-slots', 'ind-rummy', 'maha-games', 'rummy-91',
  'rummy-zip', 'rummy77', 'spin-crush', 'spin-rummy', 'top-rummy', 'yono-777',
]);

/** Conflicting mappings named by the owner — disabled until manually reviewed (resolved where owner-verified). */
export const CONFLICT_GROUPS = {
  'jaiho-spin': 'Jaiho Spin / Rummy Zip share one URL',
  'rummy-zip': 'Jaiho Spin / Rummy Zip share one URL',
  rummy77: 'Rummy77 / Maha Games share one URL',
  'maha-games': 'Rummy77 / Maha Games share one URL',
  'top-rummy': 'Top Rummy / Spin Rummy share one URL',
  'spin-rummy': 'Top Rummy / Spin Rummy share one URL',
  'ind-rummy': 'IND Rummy: domain does not match app name',
  'spin-crush': 'Spin Crush: opaque domain redirects elsewhere',
};
