/**
 * Research ledger — Phase 2 (2026-11-29).
 *
 * Scope set by the owner: each app's own website (URL) plus ProSafeBet.com as a
 * discovery reference. Google Play was deliberately excluded. Every fact below
 * comes from a page fetched on RESEARCH_DATE; quotes in `supports` are verbatim
 * or close paraphrases of the fetched text.
 *
 * Claims made by an app's own website are recorded as claims ("its website says"),
 * never as independently verified facts. Nothing here sets status to "published":
 * publication requires a named human reviewer and the owner's relationship disclosure.
 */
export const RESEARCH_DATE = '2026-11-29';
const D = RESEARCH_DATE;

// ---------- source factories ----------
const website = (domain, title, supports, path = '/') => ({
  id: 'website',
  url: `https://${domain}${path}`,
  title,
  publisher: 'Self-described app website (operator not independently verified)',
  sourceType: 'app-website',
  accessed: D,
  supports,
});
const website2 = (domain, title, supports) => ({ ...website(domain, title, supports), id: 'website-2' });
const psbDetail = (sign, name, supports) => ({
  id: 'prosafebet',
  url: `https://prosafebet.com/casinos/detail?sign=${sign}`,
  title: `${name} – Pro Safe Bet listing`,
  publisher: 'Pro Safe Bet (gambling affiliate directory)',
  sourceType: 'directory',
  accessed: D,
  supports,
});
const psbList = (name) => ({
  id: 'prosafebet',
  url: 'https://prosafebet.com/casinos',
  title: 'Pro Safe Bet – online casinos list',
  publisher: 'Pro Safe Bet (gambling affiliate directory)',
  sourceType: 'directory',
  accessed: D,
  supports: `Lists "${name}" among its "online casino" entries; no website domain is shown for it on the list page.`,
});
const diwaGaming = (name) => ({
  id: 'diwagaming',
  url: 'https://diwagaming.com/',
  title: 'Diwa Game – All Diwa Games APK (diwagaming.com)',
  publisher: 'DiwaGaming.com (third-party APK information site; states it is not affiliated with any Diwa operator)',
  sourceType: 'directory',
  accessed: D,
  supports: `Lists "${name}" among Diwa-branded games, alongside colour-prediction, crash, Teen Patti and rummy games with deposit and withdrawal features.`,
});

// ---------- shared website templates (observations, not ownership claims) ----------
const TPL_A_GAMES = 'Rummy, Teen Patti, Ludo, Poker, Crash/Aviator, Andar Bahar, Wingo Lottery, 7 Up Down, Dragon & Tiger, Jhandi Munda, Roulette, Baccarat and slots';
const TPL_B_GAMES = 'Rummy, Teen Patti, Texas Poker, Domino, Ludo, Dragon & Tiger, Andar Bahar and Up Down';

const tplA = (name) => ({
  features: [
    { text: `Game types listed on its website: ${TPL_A_GAMES}.`, sourceIds: ['website'] },
    { text: 'Offered as an Android APK through download buttons on the website; no iOS app or app-store listing is described for the app itself.', sourceIds: ['website'] },
    { text: 'The website advertises a bonus on “Add Cash” deposits, withdrawals of winnings by bank transfer or UPI “24X7”, and a referral programme paying up to ₹50,000 per referred friend.', sourceIds: ['website'] },
  ],
  risks: [
    { text: `${name}’s website advertises cash deposits and withdrawals. Real-money gaming carries a risk of losing money and may be restricted or prohibited where you live.`, sourceIds: ['website'] },
    { text: 'The website shows an “ISO Certified Company” badge but no gaming licence number, regulator or postal address. An ISO badge is not a gaming licence.', sourceIds: ['website'] },
    { text: 'Large parts of the website text describe a different product — the fantasy-cricket app Gamezy — and repeat a referral code (AKW8P8) printed on several other app websites, which indicates reused template text.', sourceIds: ['website'] },
    { text: 'Installation is from an APK file rather than an app store, so no store review or store-verified publisher details are available.', sourceIds: ['website'] },
  ],
});

const tplB = (name) => ({
  features: [
    { text: `Game tiles shown on its website: ${TPL_B_GAMES}. The site says it offers “over 60+ Games”.`, sourceIds: ['website'] },
    { text: 'The website has a single download button and contact links (Telegram, WhatsApp, live chat); it does not describe an iOS or app-store version.', sourceIds: ['website'] },
    { text: 'Promotional text on the website: “Play over 60+ Games and Win Cash”, “Get 100 Bonus” and “Cashback”.', sourceIds: ['website'] },
  ],
  risks: [
    { text: `${name}’s website promises cash wins and cashback, which indicates real-money play. Real-money gaming carries a risk of losing money and may be restricted or prohibited where you live.`, sourceIds: ['website'] },
    { text: 'The website names no operating company, licence, address or e-mail address.', sourceIds: ['website'] },
    { text: 'The same page layout and wording appear on several other app websites under different names, so the page itself says little about who runs this app.', sourceIds: ['website'] },
  ],
});

const TPL_A_NOTE = 'The website uses a template shared with several other apps in this directory (same layout, testimonials and Gamezy fantasy-cricket text).';
const TPL_B_NOTE = 'The website uses a “Join in …! Play over 60+ Games and Win Cash” template shared with several other apps in this directory.';

// ---------- researched profiles (own website read) ----------
export const RESEARCHED = {
  'spin-gold': {
    name: 'Spin Gold',
    aliases: ['Spin Gold App'],
    categories: ['multi-game', 'rummy', 'slots', 'spin'],
    domains: ['spingold.com'],
    sources: [
      website('www.spingold.com', 'Spin Gold | Trusted Online Gaming site', 'Game list, APK download, “Add Cash” bonus, withdrawals, referral programme; names “Yono Tech Co.Ltd. Inc.” as operator; contact support@spingold.com.'),
      psbDetail('SPIN-GOLD', 'SPIN GOLD', 'Shows the website text “www.spingold.com” for SPIN GOLD; its download link points to an APK file.'),
    ],
    operator: { name: 'Yono Tech Co.Ltd. Inc. (as named on the website)', contact: 'support@spingold.com' },
    tpl: 'A',
    related: ['maha-games', '567-slots', 'yono-arcade'],
    summary:
      'Spin Gold is a multi-game Android app promoted at spingold.com, where it is offered as an APK download with rummy, card, crash and slot games. Its website advertises cash deposits, withdrawals and referral earnings, and names “Yono Tech Co.Ltd. Inc.” as the company behind it — a name we could not match to any registered business.',
    faq: [
      { question: 'Is Spin Gold only a spin-the-wheel game?', answer: 'No. Despite the name, its website lists more than a dozen game types, from rummy and Teen Patti to roulette and crash games. “Spin” here is branding, not a description of the content.' },
      { question: 'Why does the Spin Gold website mention Gamezy?', answer: 'Long passages on the page describe Gamezy, a fantasy-cricket product, with a referral code that also appears on other app websites. It looks like template text that was never edited, not a feature of Spin Gold.' },
    ],
  },
  'maha-games': {
    name: 'Maha Games',
    aliases: ['Maha Games App'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['mahagames.com'],
    sources: [
      website('www.mahagames.com', 'Maha Games – home page', 'Game list, APK download, deposit bonus, withdrawals to bank or UPI, referral programme; names “Yono Tech Co.Ltd. Inc.”; contact support@mahagames.com.'),
      psbDetail('MAHA-GAMES', 'MAHA GAMES', 'Shows “https://www.mahagames.com/” as text and a promo domain “mahagames52.com”; the link itself downloads an APK.'),
    ],
    operator: { name: 'Yono Tech Co.Ltd. Inc. (as named on the website)', contact: 'support@mahagames.com' },
    tpl: 'A',
    related: ['spin-gold', '567-slots', 'ind-club'],
    conflicts: [{ field: 'Website address', note: 'ProSafeBet shows both mahagames.com and a numbered promo domain, mahagames52.com. We read mahagames.com only.' }],
    summary:
      '“Maha” means great in Hindi, and Maha Games presents itself as a collection app: its website at mahagames.com lists rummy, Ludo, poker, crash and table games behind a single APK download. The site promotes cash deposits and withdrawals and attributes the app to “Yono Tech Co.Ltd. Inc.”, the same name found on other app websites.',
    faq: [
      { question: 'Why do I see more than one Maha Games website address?', answer: 'Promotional listings mention both mahagames.com and mahagames52.com. Numbered domains are common in this space and make it harder to tell which address is authoritative.' },
      { question: 'Is there a Maha Games app for iPhone?', answer: 'Its website describes only an Android APK download. We found no iOS version.' },
    ],
  },
  '567-slots': {
    name: '567 Slots',
    aliases: ['567Slots', '567 Slot', '567Slot'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['567slot.app'],
    sources: [
      website('567slot.app', '567Slots | Play Best Slot Games in India & Win Real Cash', 'Title and game list (slots, rummy, Teen Patti and table games), APK download, deposits, withdrawals, referral; names “Yono Tech Co.Ltd. Inc.”; contact support@567slots.com.'),
      psbList('567 SLOTS'),
    ],
    operator: { name: 'Yono Tech Co.Ltd. Inc. (as named on the website)', contact: 'support@567slots.com' },
    tpl: 'A',
    related: ['spin-gold', 'maha-games', 'yono-arcade'],
    summary:
      '567 Slots, also written 567Slots, is an Android app promoted at 567slot.app under the title “Play Best Slot Games in India & Win Real Cash”. Despite the slots branding, the site lists rummy, Teen Patti and casino table games as well, and advertises cash deposits, withdrawals and referral rewards.',
    faq: [
      { question: 'Is 567 Slots only a slots app?', answer: 'No. Its website lists slots alongside rummy, Teen Patti, Ludo, poker, roulette and other games.' },
      { question: 'How is 567 Slots spelled?', answer: 'The website itself uses 567Slots, 567 Slots, 567 Slot and 567Slot interchangeably. We use “567 Slots” and list the other spellings as aliases.' },
    ],
  },
  'yono-arcade': {
    name: 'Yono Arcade',
    aliases: ['YonoArcade'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['yonoarcade.vip'],
    sources: [
      website('yonoarcade.vip', 'Yonoarcade | Yono Arcade | Slots, Rummy, Aviator, Teenpatti, Cash Games', 'Game list, APK download, deposits, withdrawals, referral; names “Yono Tech Co.Ltd. Inc.” and “© YonoArcade 2017”; contact support@yonoarcade.com; title claims 50 million registered users.'),
      psbList('YONO ARCADE'),
    ],
    operator: { name: 'Yono Tech Co.Ltd. Inc. (as named on the website)', contact: 'support@yonoarcade.com' },
    tpl: 'A',
    related: ['jaiho-arcade', 'spin-gold', 'ind-club'],
    extraRisks: [{ text: 'The page title claims “Cumulative registered users 50 million”. No evidence is given and we could not verify it.', sourceIds: ['website'] }],
    summary:
      'Yono Arcade is a multi-game Android app promoted at yonoarcade.vip. Despite “Arcade” in its name, its website centres on rummy, Teen Patti, crash and casino-style games played with cash deposits. We found no connection to SBI’s YONO banking service; the site credits “Yono Tech Co.Ltd. Inc.”',
    faq: [
      { question: 'Is Yono Arcade connected to YONO SBI?', answer: 'We found nothing linking it to the State Bank of India. Its website names “Yono Tech Co.Ltd. Inc.” as its operator and does not mention SBI.' },
      { question: 'Is Yono Arcade an arcade game?', answer: 'Mostly not. Its website lists card, crash, lottery-style and casino table games; only “casual games” are a minor item in the list.' },
    ],
  },
  'jaiho-arcade': {
    name: 'Jaiho Arcade',
    aliases: [],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['jaihoarcade.app'],
    sources: [
      website('www.jaihoarcade.app', 'Jaiho Arcade | Trusted Online Gaming site', 'Game list, APK download (“Wait For Apk…”), deposits, withdrawals to bank or UPI, referral programme; names “Yono Tech Co.Ltd. Inc.”; contact support@jaihoarcade.com.'),
      psbList('JAIHO ARCADE'),
    ],
    operator: { name: 'Yono Tech Co.Ltd. Inc. (as named on the website)', contact: 'support@jaihoarcade.com' },
    tpl: 'A',
    related: ['yono-arcade', 'ind-club', 'jaiho-slots'],
    summary:
      'Jaiho Arcade is an Android gaming app promoted at jaihoarcade.app with rummy, Ludo, Teen Patti, crash and roulette games. Its website text is nearly identical to IND Club’s and Yono Arcade’s, advertises deposits and withdrawals, and names the same operator, “Yono Tech Co.Ltd. Inc.”',
    faq: [
      { question: 'Are Jaiho Arcade and Jaiho Win the same app?', answer: 'Nothing we found says so. They have separate websites and logos built on the same green-and-gold icon frame, and both websites use the same template text — which shows shared design, not shared ownership.' },
      { question: 'What does “Jaiho” mean?', answer: '“Jai ho” is a Hindi expression of celebration, roughly “let there be victory”. Many unrelated apps use it in their names.' },
    ],
  },
  'ind-club': {
    name: 'Ind Club',
    aliases: ['IND Club'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['indclub.vip'],
    sources: [
      website('indclub.vip', 'IND Club | Trusted Online Gaming site', 'Game list, APK download, deposits, withdrawals, referral; names “Yono Tech Co.Ltd. Inc.”; contact indclub.org@gmail.com.'),
      psbList('IND Club'),
    ],
    operator: { name: 'Yono Tech Co.Ltd. Inc. (as named on the website)', contact: 'indclub.org@gmail.com' },
    tpl: 'A',
    related: ['jaiho-arcade', 'ind-rummy', 'yono-arcade'],
    summary:
      'Ind Club (styled IND Club) is an Android gaming app promoted at indclub.vip. Its website lists rummy, Teen Patti, Ludo, crash and table games and advertises deposits and withdrawals. The text is near-identical to Jaiho Arcade’s site, and support is offered through a Gmail address.',
    faq: [
      { question: 'Are Ind Club and Ind Rummy the same app?', answer: 'Nothing we found says so. They use different websites with different templates: indclub.vip names “Yono Tech Co.Ltd. Inc.”, while the Ind Rummy site names no company.' },
      { question: 'How do I contact Ind Club?', answer: 'Its website lists indclub.org@gmail.com and a live-chat page. A free e-mail address gives little information about who operates the app.' },
    ],
  },
  '123-rummy': {
    name: '123 Rummy',
    aliases: ['123Rummy'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['123rummy.cash'],
    sources: [
      website('123rummy.cash', '123Rummy | Trusted Online Gaming site', 'Game list incl. Domino and UNO, APK download, deposits, withdrawals, referral; names “123Rummy Tech Co.Ltd. Inc.”; contact 123rummyofficial@gmail.com.'),
      psbList('123RUMMY'),
    ],
    operator: { name: '123Rummy Tech Co.Ltd. Inc. (as named on the website)', contact: '123rummyofficial@gmail.com' },
    tpl: 'A',
    related: ['boss-rummy', 'rummy888', 'money-rummy'],
    summary:
      '123 Rummy (written 123Rummy on its website, 123rummy.cash) is a multi-game Android app whose site lists rummy, Teen Patti, Ludo, Domino and UNO alongside casino games. It advertises deposits, withdrawals and referral rewards, and credits “123Rummy Tech Co.Ltd. Inc.”, contactable at a Gmail address.',
    faq: [
      { question: 'Does 123 Rummy only offer rummy?', answer: 'No. Its website calls it “skilled games in one APP” and lists poker, Ludo, Domino, UNO and casino games as well as rummy.' },
      { question: 'Is “123Rummy Tech Co.Ltd. Inc.” a registered company?', answer: 'We could not find one. The name follows the same pattern as other app websites that use the same template, each naming a “Tech Co.Ltd. Inc.” after the app.' },
    ],
  },
  'boss-rummy': {
    name: 'Boss Rummy',
    aliases: ['BossRummy'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['bossrummyofficial.com'],
    sources: [
      website('bossrummyofficial.com', 'BossRummy | Trusted Online Gaming site', 'Game list, APK download, deposits, withdrawals, referral; names “BossRummy Tech Co.Ltd. Inc.”; contact bossrummy@outlook.com; “Zero Fraud Guarantee” wording.'),
      psbList('BossRummy'),
    ],
    operator: { name: 'BossRummy Tech Co.Ltd. Inc. (as named on the website)', contact: 'bossrummy@outlook.com' },
    tpl: 'A',
    related: ['rummy888', '123-rummy', 'money-rummy'],
    summary:
      'Boss Rummy, written BossRummy on its website at bossrummyofficial.com, is an Android app offering rummy, Teen Patti, crash, slots and casino table games through an APK download. The site advertises cash deposits and withdrawals, promises a “Zero Fraud Guarantee”, and names “BossRummy Tech Co.Ltd. Inc.” with an Outlook.com contact address.',
    faq: [
      { question: 'What does Boss Rummy’s “Zero Fraud Guarantee” mean?', answer: 'The website does not explain it, name a regulator or describe any complaint process, so the phrase cannot be evaluated.' },
      { question: 'Is bossrummyofficial.com the official site?', answer: 'The domain contains “official”, but the page text never says so and names no verifiable company. We treat it as the app’s self-described website.' },
    ],
  },
  rummy888: {
    name: 'Rummy888',
    aliases: ['Rummy 888'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['rummy888.vip'],
    sources: [
      website('rummy888.vip', 'Rummy888 | Trusted Online Gaming site', 'Game list, APK download, deposits, withdrawals, referral; names “Rummy888 Tech Co.Ltd. Inc.”; contact support@rummy888.com.'),
      psbList('Rummy888'),
    ],
    operator: { name: 'Rummy888 Tech Co.Ltd. Inc. (as named on the website)', contact: 'support@rummy888.com' },
    tpl: 'A',
    related: ['boss-rummy', '123-rummy', 'money-rummy'],
    summary:
      'Rummy888 is an Android app promoted at rummy888.vip with rummy, Teen Patti, slots, crash and table games. Its website is almost word-for-word the same as Boss Rummy’s, advertises deposits, withdrawals and referral payouts, and names “Rummy888 Tech Co.Ltd. Inc.”',
    faq: [
      { question: 'Why does the Rummy888 website look like Boss Rummy’s?', answer: 'Both pages share the same template, copy and game list, with only the brand name changed. Shared website templates are common in this space and do not on their own prove shared ownership.' },
      { question: 'Does Rummy888 offer only rummy?', answer: 'No. Its website lists around fifteen game types, including slots, Aviator-style crash games and roulette.' },
    ],
  },
  'money-rummy': {
    name: 'Money Rummy',
    aliases: [],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['moneyrummy.vip'],
    sources: [
      website('moneyrummy.vip', 'Money Rummy | Trusted Online Gaming site', 'Game list, APK download, deposits, withdrawals, referral; names “Money Rummy Tech Co.Ltd. Inc.”; contact moneyrummyofficial@gmail.com.'),
      psbList('MONEY RUMMY'),
    ],
    operator: { name: 'Money Rummy Tech Co.Ltd. Inc. (as named on the website)', contact: 'moneyrummyofficial@gmail.com' },
    tpl: 'A',
    related: ['123-rummy', 'boss-rummy', 'rummy888'],
    summary:
      'Money Rummy is an Android gaming app promoted at moneyrummy.vip. As its name suggests, it is positioned around cash play: the website advertises deposit bonuses, withdrawals of winnings and referral rewards across rummy, Teen Patti, slots and casino games. It names “Money Rummy Tech Co.Ltd. Inc.” and a Gmail contact.',
    faq: [
      { question: 'How does Money Rummy say it pays out?', answer: 'Its website lists withdrawals by bank transfer or UPI and promises “Instant Withdrawals of Winnings in 24X7”. We could not test this.' },
      { question: 'Is Money Rummy part of the Diwa games?', answer: 'Some third-party Diwa download sites list “Money Rummy” among Diwa games, but the Money Rummy website itself does not mention Diwa. We found no evidence connecting them.' },
    ],
  },
  'ok-rummy': {
    name: 'OK Rummy',
    aliases: ['OKRummy'],
    categories: ['multi-game', 'rummy'],
    domains: ['okrummy88.com'],
    sources: [website('okrummy88.com', 'OKRummy – “Join in OKRummy!”', 'Game tiles, download button, “Play over 60+ Games and Win Cash”, “Get 100 Bonus”; no operator, licence or address stated; contact via Telegram, WhatsApp and live chat.'), psbList('OK RUMMY')],
    tpl: 'B',
    related: ['ind-rummy', 'win-rummy', 'rummy-ludo'],
    conflicts: [{ field: 'Website address', note: 'The site we read is okrummy88.com, a numbered domain. Other OK Rummy addresses may exist; none states that it is the only official site.' }],
    summary:
      'OK Rummy (OKRummy) is a card-game app promoted at okrummy88.com with rummy, Teen Patti, Texas Poker, Domino and Ludo tiles and the promise “Play over 60+ Games and Win Cash”. The website names no company, licence or address — only chat, Telegram and WhatsApp contacts.',
    faq: [
      { question: 'Why does OK Rummy’s website have “88” in the address?', answer: 'Numbered domains such as okrummy88.com are often used when earlier addresses stop working or are blocked. A number in the domain makes it harder to know whether you have the authoritative site.' },
      { question: 'Does OK Rummy offer more than rummy?', answer: 'Yes. Its website shows tiles for Teen Patti, Texas Poker, Domino, Ludo, Dragon & Tiger, Andar Bahar and Up Down as well as rummy.' },
    ],
  },
  'ind-rummy': {
    name: 'Ind Rummy',
    aliases: ['IND Rummy', 'INDRUMMY'],
    categories: ['multi-game', 'rummy'],
    domains: ['indrummyvip12.com'],
    sources: [website('indrummyvip12.com', 'Sign Up & Play on IND Rummy – Free Bonus Awaits!', 'Game tiles, download button, “365 Days of Non-Stop Cash Drops”, “Two Welcome Bonus”; no operator, licence or address stated.'), psbList('INDRUMMY')],
    tpl: 'B',
    related: ['ok-rummy', 'ind-club', 'win-rummy'],
    summary:
      'Ind Rummy (styled IND Rummy) is a card-game app promoted at indrummyvip12.com, a numbered domain, with the heading “Sign Up & Play on IND Rummy – Free Bonus Awaits!”. Its page offers rummy, Teen Patti, poker, Domino and Ludo, promises “365 Days of Non-Stop Cash Drops”, and gives no operator details.',
    faq: [
      { question: 'Is Ind Rummy related to Ind Club, Ind Slots or Ind Bingo?', answer: 'They share the “Ind” prefix, but we found no source connecting them. Ind Club’s website uses a different template and names an operator; Ind Rummy’s names none.' },
      { question: 'What does “Ind” stand for?', answer: 'It most likely refers to India, but the website does not explain the name.' },
    ],
  },
  'win-rummy': {
    name: 'Win Rummy',
    // The download button on winrummy.bet did not link to a file when checked.
    availability: 'unknown',
    aliases: ['WinRummy'],
    categories: ['multi-game', 'rummy'],
    domains: ['winrummy.bet'],
    sources: [website('winrummy.bet', 'Win Rummy – “Join in Win Rummy!”', 'Game tiles, “Play over 60+ Games and Win Cash”, “Get 100 Bonus”, “Cashback”; download button not linked; no operator stated.'), psbList('WINRUMMY')],
    tpl: 'B',
    related: ['ok-rummy', 'bingo-101', 'top-rummy'],
    summary:
      'Win Rummy is a card-game app promoted at winrummy.bet — a .bet domain, which itself signals a betting product. The page offers rummy, Teen Patti, poker and Ludo tiles, a welcome bonus and cashback, and names no operator; its layout is identical to the Bingo 101 website.',
    faq: [
      { question: 'Why is Win Rummy’s website on a .bet domain?', answer: 'The .bet ending is a generic top-level domain intended for betting businesses. It does not by itself indicate a licence.' },
      { question: 'Can I download Win Rummy from its website?', answer: 'When we checked, the download button on winrummy.bet did not link to a file. YonoCompany does not provide download links.' },
    ],
  },
  'bingo-101': {
    name: 'Bingo 101',
    aliases: ['Bingo101'],
    categories: ['multi-game', 'rummy'],
    domains: ['bin3go101.com'],
    sources: [website('bin3go101.com', 'Bingo 101 – “Join in Bingo 101!”', 'Game tiles (rummy, Teen Patti, poker, Domino, Ludo, Dragon & Tiger, Andar Bahar, Up Down), “Play over 60+ Games and Win Cash”; no bingo game is named; no operator stated.'), psbList('Bingo101')],
    tpl: 'B',
    related: ['win-rummy', 'ok-rummy', 'rummy-ludo'],
    conflicts: [{ field: 'Game type', note: 'The name suggests bingo, but the website’s game tiles name no bingo game — only rummy, card and table games.' }],
    summary:
      'Bingo 101 is an app promoted at bin3go101.com — note the “3” replacing the “g” in the domain. Despite its name, the website shows no bingo game: its tiles are rummy, Teen Patti, poker, Domino and Ludo, presented with the slogan “Play over 60+ Games and Win Cash”.',
    faq: [
      { question: 'Does Bingo 101 actually have bingo?', answer: 'Its website does not show one. The listed games are card, dice and table games. The app may contain more than the page shows, but we could not confirm a bingo game.' },
      { question: 'Why is the domain spelled bin3go101.com?', answer: 'The website does not explain it. Look-alike spellings make it harder to know whether you are on an authoritative site.' },
    ],
  },
  'rummy-ludo': {
    name: 'Rummy Ludo',
    aliases: ['RummyLudo'],
    categories: ['multi-game', 'rummy'],
    domains: ['rummyludoofficial10.com'],
    sources: [website('rummyludoofficial10.com', 'Download RummyLudo App | Official APK for Rummy, Ludo & Slots', 'Title, game tiles, “Play over 60+ Games and Win Cash”, “Users Secure&Legal”; no operator, licence or address stated.'), psbList('RummyLudo')],
    tpl: 'B',
    related: ['ok-rummy', 'bingo-101', 'love-rummy'],
    summary:
      'Rummy Ludo (RummyLudo) is an Android app promoted at rummyludoofficial10.com, whose title offers an “Official APK for Rummy, Ludo & Slots”. The page is mostly images, lists rummy, Teen Patti, poker and Ludo tiles, and calls itself “Secure&Legal” without naming a company or licence.',
    faq: [
      { question: 'Is rummyludoofficial10.com the official Rummy Ludo site?', answer: 'It calls itself official, but the “10” in the address suggests one of a series of domains, and the page names no operator. We could not verify which address, if any, is authoritative.' },
      { question: 'What does the “Secure&Legal” label mean?', answer: 'The website does not support it with a licence number, regulator or company details.' },
    ],
  },
  'love-rummy': {
    name: 'Love Rummy',
    aliases: ['LoveRummy'],
    categories: ['multi-game', 'rummy'],
    domains: ['6loverummy.com'],
    sources: [
      website('www.6loverummy.com', 'Love Rummy – “Join in Love Rummy!”', 'Game tiles, “Play over 60+ Games and Win Cash”, “Get 100 Bonus”, “Cashback”; no operator stated; contact via loverummy.chat and Telegram.'),
      psbDetail('LOVE-RUMMY', 'LOVE RUMMY', 'Links to 6loverummy.com with a ₹500 download bonus offer; describes the app as “Android only”.'),
    ],
    tpl: 'B',
    related: ['rummy-ludo', 'top-rummy', 'ok-rummy'],
    summary:
      'Love Rummy is an Android card-game app promoted at 6loverummy.com, a domain that starts with a number. The site follows the same “Play over 60+ Games and Win Cash” template as several other apps, with rummy, Teen Patti, poker and Ludo tiles, and names no operator.',
    faq: [
      { question: 'Is Love Rummy available on iPhone?', answer: 'Nothing we found describes an iOS version. A listing that links to its website describes it as “Android only”.' },
      { question: 'Why are there two Love Rummy icons?', answer: 'The owner’s artwork folder contains the Love Rummy icon twice — once under a random filename. Both images show the same logo.' },
    ],
  },
  'top-rummy': {
    name: 'Top Rummy',
    aliases: [],
    categories: ['multi-game', 'rummy'],
    domains: ['toprummy.xyz'],
    sources: [
      website('www.toprummy.xyz', 'Top Rummy – “Join in Top Rummy!”', 'Game tiles, “Play over 60+ Games and Win Cash”, “Get 100 Bonus”, “Cashback”; no operator stated.'),
      psbDetail('Top-rummy', 'TOP RUMMY', 'Links to toprummy.xyz; describes “Fast withdrawals” and “Fast recharge”, Android, version 1.0.0.'),
    ],
    tpl: 'B',
    related: ['love-rummy', 'win-rummy', 'ok-rummy'],
    summary:
      'Top Rummy is an Android card-game app promoted at toprummy.xyz. Its website uses the same “Join in …! Play over 60+ Games and Win Cash” page found on several other apps, offering rummy, Teen Patti, poker and Ludo tiles, a sign-up bonus and cashback, without naming who runs it.',
    faq: [
      { question: 'Is Top Rummy connected to Yono apps?', answer: 'The artwork for Top Rummy includes a “you only need one games app” tagline, but its website does not mention Yono and we found no source linking them.' },
      { question: 'Why does Top Rummy’s website look like other apps’ sites?', answer: 'It uses the same “Join in …! Play over 60+ Games and Win Cash” template as OK Rummy, Love Rummy and others. A shared template does not show who runs the app.' },
    ],
  },
  'rush-gala': {
    name: 'Rush Gala',
    aliases: ['RushGala'],
    categories: ['multi-game', 'rummy'],
    domains: ['rushgala.net'],
    sources: [
      website('rushgala.net', 'Rush Gala – home page', 'Game tiles, “Play over 60+ Games and Win Cash”, “365 Days of Non-Stop Cash Drops”, “Cashback”; no operator or licence stated.'),
      psbDetail('RUSH-GALA', 'RUSH GALA', 'Links to rushgala.net; claims a Curaçao gaming licence “GLH-OCCHKTW0703052023” that the Rush Gala website itself does not show.'),
    ],
    tpl: 'B',
    related: ['top-rummy', 'love-rummy', 'win-rummy'],
    conflicts: [{ field: 'Licence', note: 'A third-party listing claims a Curaçao licence (GLH-OCCHKTW0703052023); the Rush Gala website shows no licence. We could not verify the claim.' }],
    summary:
      'Rush Gala is a card-game app promoted at rushgala.net with rummy, Teen Patti, poker and Ludo tiles under the slogan “365 Days of Non-Stop Cash Drops”. Its own website names no licence or company, although a third-party promotional listing claims it holds a Curaçao gaming licence.',
    faq: [
      { question: 'Is Rush Gala licensed?', answer: 'Its own website does not claim a licence. A promotional listing elsewhere quotes a Curaçao licence number, but we could not verify it, and the app’s site does not repeat it.' },
      { question: 'Why are there two identical Rush Gala icons?', answer: 'The owner’s artwork folder contains the same image under “Rush Gala.png” and “Rush-Gala.png”. They are byte-for-byte identical.' },
    ],
  },
  'jaiho-777': {
    name: 'Jaiho 777',
    aliases: ['Jaiho777'],
    categories: ['multi-game', 'rummy', '777'],
    domains: ['jaiho777agent2.com'],
    sources: [
      website('www.jaiho777agent2.com', 'Jaiho 777 – “Join in Jaiho 777!”', 'Game tiles, “Play over 60+ Games and Win Cash”, “Get 100 Bonus”; no operator, licence or e-mail stated.'),
      psbDetail('JAIHO-777', 'JAIHO 777', 'Links to jaiho777agent2.com with a referral code; mentions a ₹10 starting deposit and “Fast withdrawals”.'),
    ],
    tpl: 'B',
    related: ['jaiho-arcade', 'jaiho-slots', 'hindi777'],
    conflicts: [
      { field: 'Website address', note: 'The only site we found is jaiho777agent2.com — an “agent” domain reached through a referral link, not a site that calls itself official.' },
      { field: 'Icon', note: 'Two different Jaiho 777 artworks exist in the owner’s folder (a silver-and-blue logo and a green one). We could not determine which is current.' },
    ],
    summary:
      'Jaiho 777 is a card-game app whose only website we could find is jaiho777agent2.com — an “agent” address reached through a referral link. The page uses the “Play over 60+ Games and Win Cash” template with rummy, Teen Patti and poker tiles, and gives no company, licence or contact e-mail.',
    faq: [
      { question: 'What is an “agent” website?', answer: 'In referral-driven gaming apps, “agents” earn commission for bringing in players and are often given their own links or domains. An agent site is a promoter’s page, not necessarily the operator’s.' },
      { question: 'Is Jaiho 777 a slots game?', answer: 'The “777” suggests slots, but the website shows rummy, Teen Patti, poker, Domino and Ludo tiles.' },
    ],
  },
  'jaiho-slots': {
    renameFrom: 'jaiho-slot',
    name: 'Jaiho Slots',
    // The website mentions no deposits, withdrawals or cash prizes, so the business model stays unknown.
    businessModel: 'unknown',
    aliases: ['JaiHoSlots', 'JAIHO SLOTS', 'Jaiho Slot'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['jaihoslots.com'],
    sources: [website('jaihoslots.com', 'JaiHoSlots Official – JAIHO SLOTS | Play Slot Games in India', 'Game list, APK download, “This website has no verified iOS installer”, “does not promise a fixed bonus or guaranteed earnings”, “18+ | Play Responsibly”, “Gaming is not a source of income”; no operator named.'), psbList('JAIHO SLOTS')],
    related: ['jaiho-arcade', 'jaiho-777', 'hindi777'],
    features: [
      { text: 'Game types listed on its website: Rummy, Ludo, Poker, Crash, Andar Bahar, Wingo Lottery, 7 Up Down, Dragon Tiger, Jhandi Munda and Roulette.', sourceIds: ['website'] },
      { text: 'Offered as an Android APK; the site states “This website has no verified iOS installer.”', sourceIds: ['website'] },
      { text: 'Unusually for this group of sites, it says it “does not promise a fixed bonus or guaranteed earnings” and carries an “18+ | Play Responsibly” notice and the line “Gaming is not a source of income.”', sourceIds: ['website'] },
    ],
    risks: [
      { text: 'The website names no operating company, licence or address; its contact e-mail is hidden behind a script.', sourceIds: ['website'] },
      { text: 'Installation is from an APK file rather than an app store.', sourceIds: ['website'] },
      { text: 'The site advises readers to “Use only services permitted by the law where you are located.” Real-money gaming may be restricted or prohibited where you live.', sourceIds: ['website'] },
    ],
    summary:
      'Jaiho Slots — written JaiHoSlots on its website, jaihoslots.com — is an Android gaming app with rummy, Ludo, poker, crash and lottery-style games. Unlike most sites in this group, its page makes no bonus promises, carries an 18+ responsible-gaming notice and says plainly that gaming “is not a source of income”, but it still names no operator.',
    faq: [
      { question: 'Is it “Jaiho Slot” or “Jaiho Slots”?', answer: 'The website and the app artwork both say “Jaiho Slots” (also written JaiHoSlots). An earlier filename in our asset folder said “Jaiho Slot”.' },
      { question: 'Does Jaiho Slots work on iPhone?', answer: 'Its own website says it has “no verified iOS installer”.' },
    ],
  },
  'hi-rummy': {
    name: 'Hi Rummy',
    aliases: ['HiRummy', 'HiRummy Slots'],
    categories: ['multi-game', 'rummy', 'slots'],
    domains: ['hi-rummy.co'],
    sources: [website('hi-rummy.co', 'HiRummy Slots – Welcome Bonus up to ₹50,000 + 100 Free Spins', 'Categories (Slots, Flight, Chicken Road, Rummy, Fishing), APK download, first-deposit bonus, daily cashback, referral revenue share, UPI/Paytm/PhonePe; “Powered by YONO Corporation”; “18+ Only. Play Responsibly.”'), psbList('HI RUMMY')],
    operator: { name: 'YONO Corporation (stated as “Powered by” on the website)', contact: null },
    related: ['123-rummy', 'hindi777', 'money-rummy'],
    features: [
      { text: 'Game categories on its website: Slots, Flight (crash-style), Chicken Road, Rummy and Fishing; it claims “100+ Games”.', sourceIds: ['website'] },
      { text: 'Offered as an Android APK download; payments listed as UPI, Paytm and PhonePe.', sourceIds: ['website'] },
      { text: 'Promotions on the website: a first-deposit bonus “up to ₹50,000 + 100 Free Spins”, “10% Daily Cashback”, a VIP club and “Up to 60% revenue share” for referrers.', sourceIds: ['website'] },
    ],
    risks: [
      { text: 'The website advertises deposits, cashback and VIP cash rewards. Real-money gaming carries a risk of losing money and may be restricted or prohibited where you live.', sourceIds: ['website'] },
      { text: 'It says it is “Powered by YONO Corporation” but gives no registration, address or licence; “RNG Certified” and SSL badges are not a gaming licence.', sourceIds: ['website'] },
      { text: 'A “60% revenue share” for referrers means promoters earn from referred players’ activity — a reason to be cautious of recommendations from people sharing referral links.', sourceIds: ['website'] },
    ],
    summary:
      'Hi Rummy (HiRummy) is a slots-and-rummy Android app promoted at hi-rummy.co, where its offer is headlined as “Welcome Bonus up to ₹50,000 + 100 Free Spins”. Besides rummy it lists slots, crash-style “Flight”, Chicken Road and fishing games, and says it is “Powered by YONO Corporation” — a name we could not verify and found no link to SBI.',
    faq: [
      { question: 'What is “YONO Corporation”?', answer: 'It is the name Hi Rummy’s website gives as its power source. We found no registration or address for it, and nothing linking it to the State Bank of India’s YONO.' },
      { question: 'What does a referral “revenue share” mean?', answer: 'Hi Rummy’s website offers referrers up to 60% of revenue from players they bring in. People sharing such links therefore have a financial interest in your sign-up.' },
    ],
  },
  hindi777: {
    name: 'Hindi777',
    aliases: ['Hindi 777'],
    categories: ['multi-game', 'slots', '777'],
    domains: ['hindi777.top'],
    sources: [
      website('hindi777.top', 'Hindi777 – India Trusted Gaming Platform', 'Navigation categories (Slots, Multiple, Fight, Skill, Fishing, Lucky Wheel), “PLAY GAMES WIN REAL CASH”, “GET 5% BONUS ON FIRST DEPOSIT”, “Instant Withdrawal”, “Refer & Earn”. Page only partly readable.'),
      psbDetail('HINDI777', 'HINDI777', 'Shows the promo domain “hindi777.top”; its download link points to an APK file.'),
    ],
    related: ['jaiho-777', 'hi-rummy', 'diwa777'],
    features: [
      { text: 'Game categories in its website navigation: Slots, Multiple, Fight, Skill, Fishing and Lucky Wheel; it advertises “150+ Games”.', sourceIds: ['website'] },
      { text: 'The website advertises “PLAY GAMES WIN REAL CASH”, a 5% first-deposit bonus, “Instant Withdrawal” and a refer-and-earn scheme.', sourceIds: ['website'] },
    ],
    risks: [
      { text: 'Hindi777 presents itself as a real-money platform. Real-money gaming carries a risk of losing money and may be restricted or prohibited where you live.', sourceIds: ['website'] },
      { text: 'Most of the Hindi777 web page is embedded image data; in the readable parts we found no operator, licence, address or age notice.', sourceIds: ['website'] },
    ],
    summary:
      'Hindi777 is a real-money gaming platform promoted at hindi777.top under the banner “PLAY GAMES WIN REAL CASH”. Its site organises more than 150 games into slots, fishing, “fight”, “skill” and lucky-wheel sections and advertises a first-deposit bonus and instant withdrawals; the readable parts of the page name no operator.',
    faq: [
      { question: 'Is Hindi777 a Hindi-language app?', answer: 'The name suggests a Hindi-speaking audience, but its website is in English. We could not confirm which languages the app supports.' },
      { question: 'What kinds of games does Hindi777 list?', answer: 'Slots, fishing (shooting-style arcade games played for coins), “fight” and “skill” games, multiplayer games and a lucky wheel.' },
    ],
  },
  '789-jackpots': {
    renameFrom: '789-jackpot',
    name: '789 Jackpots',
    aliases: ['789-Jackpots', '789Jackpots', '789 Jackpot'],
    categories: ['multi-game', 'slots', 'arcade'],
    domains: ['789jackpots.info'],
    sources: [website('789jackpots.info', 'Welcome to 789-Jackpots – Your Gateway to Online Jackpot', 'Slots, jackpot slots, casino classics, live dealer, instant win, card and arcade games; “Win Real Money Games India”; “Play responsibly”; calls itself “789-Jackpots official site”; FAQ calls it “a secure, skill-based online rummy gaming platform”; mentions “YonoSlots” and “JaiHoWin”.'), psbList('789 JACKPOTS')],
    operator: { name: '789-Jackpots Casino India (as named on the website)', contact: null },
    related: ['567-slots', 'hindi777', 'spin-gold'],
    features: [
      { text: 'Game types on its website: slots and jackpot slots, blackjack, roulette, baccarat, live-dealer games, instant-win games, card and arcade games.', sourceIds: ['website'] },
      { text: 'The website says it works on mobile, tablet and desktop and has a separate “Download App” page.', sourceIds: ['website'] },
      { text: 'It promotes “Win Real Money Games India”, “Real cash prizes”, cashback offers and a welcome bonus, and includes a “Play responsibly” reminder.', sourceIds: ['website'] },
    ],
    risks: [
      { text: '789 Jackpots presents itself as a real-money casino. Real-money gaming carries a risk of losing money and may be restricted or prohibited where you live.', sourceIds: ['website'] },
      { text: 'The website names “789-Jackpots Casino India” but shows no licence, address or registration number.', sourceIds: ['website'] },
    ],
    conflicts: [{ field: 'Game type', note: 'The website describes a slots-and-casino product, but its FAQ calls 789 Jackpots “a secure, skill-based online rummy gaming platform” — contradictory self-descriptions.' }],
    summary:
      '789 Jackpots (written 789-Jackpots on its site, 789jackpots.info) is a casino-style app focused on slots and jackpot slots, with blackjack, roulette, baccarat and live-dealer games. Its website contradicts itself — its FAQ calls it a “skill-based online rummy” platform — and names “789-Jackpots Casino India” without a licence.',
    faq: [
      { question: 'Is 789 Jackpots a rummy app or a casino?', answer: 'Its website does both: the main content describes slots and casino games, while the FAQ calls it a skill-based rummy platform. The casino description matches the games listed.' },
      { question: 'Does the 789 Jackpots website mention other apps?', answer: 'Yes, it mentions “YonoSlots” and “JaiHoWin” in guides. That does not establish any business relationship between them.' },
    ],
  },
  'yono-rummy': {
    name: 'Yono Rummy',
    aliases: ['Yonorummy', 'YonoRummy'],
    categories: ['multi-game', 'rummy'],
    domains: ['gameyonorummy.com'],
    sources: [
      website('gameyonorummy.com', 'Yonorummy Official – Yono Rummy APK Download 2026', 'Games (Teen Patti, Mines, Aviator, Ludo, Andar Bahar, Crash, Roulette, 13-card rummy), Android APK “without using an app store”, deposit/withdrawal and bank-account guides, referral and agent programmes, responsible-gaming section; names “www.yonorummy-official.com” as the official site.'),
      psbList('Yono Rummy'),
    ],
    related: ['yono-arcade', 'yono-games', 'hi-rummy'],
    features: [
      { text: 'Games named on the website: 13-card rummy, Teen Patti, Mines, Aviator, Ludo, Andar Bahar, Crash and Roulette.', sourceIds: ['website'] },
      { text: 'The site says the Android APK lets users install the app “without using an app store”; no iOS version is described.', sourceIds: ['website'] },
      { text: 'It publishes guides on deposits (UPI), withdrawals, linking a bank account, a first-deposit bonus, promo codes, “invite and earn” and an agent programme.', sourceIds: ['website'] },
      { text: 'It includes a responsible-gaming section that tells players to “Never treat gaming as a guaranteed income source.”', sourceIds: ['website'] },
    ],
    risks: [
      { text: 'The website describes deposits, withdrawals and a bank-account link — a real-money service. Real-money gaming carries a risk of losing money and may be restricted or prohibited where you live.', sourceIds: ['website'] },
      { text: 'It names no operating company, licence or address. Do not share banking passwords or OTPs with any gaming app.', sourceIds: ['website'] },
      { text: 'The “Yono” name is shared with State Bank of India’s YONO banking product. We found no connection between this game and SBI.', sourceIds: ['website'] },
    ],
    conflicts: [
      { field: 'Official website', note: 'gameyonorummy.com calls itself “Yonorummy Official” but names a different address, www.yonorummy-official.com, as the official site. Many other sites also claim to be the official Yono Rummy site.' },
      { field: 'Identity', note: 'Several unrelated apps and download pages use the name “Yono Rummy”. This profile describes the app presented on gameyonorummy.com.' },
    ],
    summary:
      'Yono Rummy is one of the most widely copied names in this group: many websites claim to be its official home. The one we examined, gameyonorummy.com, presents a real-money Android app with 13-card rummy, Teen Patti, Aviator and casino games, deposit and withdrawal guides and an agent programme — yet it names a different domain as the official site, and identifies no company. It has no link to SBI’s YONO that we could find.',
    faq: [
      { question: 'Which is the official Yono Rummy website?', answer: 'We could not establish one. gameyonorummy.com calls itself official but points to yonorummy-official.com, and many other sites make the same claim. No site we read names a verifiable company.' },
      { question: 'Is Yono Rummy made by SBI?', answer: 'No evidence suggests so. YONO is a State Bank of India banking product; Yono Rummy is a gaming app whose websites never mention SBI.' },
      { question: 'Why does the Yono Rummy website ask about bank accounts?', answer: 'Because it is a real-money app: its guides explain linking a bank account or UPI for withdrawals. Never share banking passwords or OTPs with a game.' },
    ],
  },
  diwa777: {
    name: 'Diwa777',
    platforms: ['Android', 'Web'],
    aliases: ['Diwa 777', 'Diva 777', 'Diwa777 Casino'],
    categories: ['multi-game', 'slots', '777'],
    domains: ['diwa-777.com', 'diva-777.com'],
    sources: [
      website('diwa-777.com', 'Diwa 777 Official | Diwa777 Game Apk Download', 'Slots, live casino, fishing, table and crash games; deposits and withdrawals; footer names operator “M.JJ.B GREAT THE FUTURE” (registration HE453694) running “Diwa.bet” and licence “B067” said to be issued by a provider regulated by the Government of Cyprus.'),
      website2('diva-777.com', 'Diva 777 is India’s Leading Online Casino & Sports Betting Platform', 'Same footer and operator text as diwa-777.com; adds sports betting; spells the brand “Diva”.'),
      { ...diwaGaming('Diwa 777'), supports: 'Third-party APK site listing Diwa 777 among Diwa-branded games; says it is not operated by any official Diwa company.' },
    ],
    operator: { name: 'M.JJ.B GREAT THE FUTURE, operating “Diwa.bet” (as stated in the website footer)', contact: null },
    related: ['hindi777', 'jaiho-777', 'diwaplay'],
    features: [
      { text: 'Game types on its website: slots, live casino, fishing, table games (blackjack, roulette, baccarat, poker) and crash games; the diva-777.com variant adds sports betting.', sourceIds: ['website', 'website-2'] },
      { text: 'Both sites have an “App Download” page and a web login; no iOS app is described.', sourceIds: ['website', 'website-2'] },
      { text: 'The websites describe deposits, withdrawals, net banking and percentage bonuses.', sourceIds: ['website', 'website-2'] },
    ],
    risks: [
      { text: 'Diwa777 presents itself as an online casino and betting platform. Gambling carries a risk of losing money and may be restricted or prohibited where you live.', sourceIds: ['website'] },
      { text: 'The footer licence statement (“B067”, Cyprus) is garbled and refers to a different domain, Diwa.bet. We could not verify the company or the licence.', sourceIds: ['website'] },
    ],
    conflicts: [
      { field: 'Website and spelling', note: 'Two sites (diwa-777.com and diva-777.com) use the same footer but spell the brand differently; at least two other domains also claim to be the official Diwa777 site, and one of them did not resolve when checked.' },
      { field: 'Operator', note: 'Both footers say the site is operated as “Diwa.bet”, a domain neither of them uses.' },
    ],
    summary:
      'Diwa777 — also written Diwa 777 and, on one site, “Diva 777” — is an online casino brand promoted on several look-alike domains. The two we read, diwa-777.com and diva-777.com, offer slots, live casino, crash and table games (one adds sports betting), and are the only sites in this research to name a company and licence: “M.JJ.B GREAT THE FUTURE” with a Cyprus-issued licence “B067”, both unverified.',
    faq: [
      { question: 'Is it Diwa777 or Diva 777?', answer: 'Both spellings are used, on separate websites that share the same footer text. We treat them as the same brand presentation, but could not verify that one operator controls both.' },
      { question: 'Is Diwa777 licensed?', answer: 'Its website footer claims licence “B067” from a provider regulated by the Government of Cyprus, for a company registered as HE453694. The text is garbled and we could not verify it.' },
      { question: 'Are all “Diwa” apps from the same company?', answer: 'We found no evidence of that. A third-party Diwa download site explicitly says it is not connected to any official Diwa operator.' },
    ],
  },
};

// ---------- directory-only evidence (no readable own website) ----------
export const DIRECTORY_ONLY = {
  'yono-games': { source: psbDetail('YONO-GAMES', 'YONO GAMES', 'Lists YONO GAMES as an “online casino” with an APK download, a “₹100 bonus” and “Fast withdrawals”; shows no website domain.'), note: 'ProSafeBet detail page shows no website domain, only an APK link and Telegram. No own website identified. Many unrelated “Yono Games” portals exist.' },
  'yono-slots': { source: psbDetail('YONO-SLOTS', 'YONO SLOTS', 'Lists YONO SLOTS with a “200% First Deposit” offer and “Quick withdrawals”; shows no website domain.'), note: 'No own website identified; ProSafeBet detail page has APK + Telegram only. 789jackpots.info mentions “YonoSlots” in a guide.' },
  'yono-777': { source: psbDetail('YONO-777', 'YONO 777', 'Lists YONO 777 with a ₹51–₹500 welcome bonus and UPI, Paytm, PhonePe and crypto payments; shows no website domain.'), note: 'No own website identified.' },
  'yono-vip': { source: psbDetail('YONOVIP', 'YONOVIP', 'Describes YONOVIP as “a premier rummy platform”; shows no website domain.'), note: 'No own website identified.' },
  '101z': { source: psbDetail('101Z', '101Z', 'Lists 101Z with slots, poker, fishing and Aviator games and “Fast and Secure Cash In & Out”; shows only an APK link.'), note: 'No own website identified.' },
  'spin-winner': { source: psbDetail('SPIN-WINNER', 'SPIN WINNER', 'Lists SPIN WINNER with slots, card and fishing games and “Instant withdrawals”; shows only an APK link.'), note: 'No own website identified.' },
  'spin-crush': { source: psbDetail('SPIN-CRUSH', 'SPIN CRUSH', 'Lists SPIN CRUSH with an APK download and the promo text “spincrush.us@prosafebet” (not a website).'), note: 'Promo code text suggests a spincrush.us domain; not fetched or confirmed.' },
  'spin-777': { source: psbDetail('SPIN777', 'SPIN777', 'Lists SPIN777 with slots, card and dice games and names spin777-1.com as its website.'), note: 'spin777-1.com failed with a TLS error when fetched on 2026-11-29; recheck.' },
  'jaiho-play': { source: psbDetail('JAIHO-PLAY', 'JAIHO PLAY', 'Lists JAIHO PLAY with rummy, Ludo, Teen Patti, slots and Aviator and VIP bonuses; shows only Telegram and an APK link.'), note: 'No own website identified.' },
  jaiho91: { source: psbDetail('Jaiho91', 'Jaiho91', 'Lists Jaiho91 with an instant bonus and withdrawal claims; shows only Telegram and an APK link.'), note: 'No own website identified.' },
  'jaiho-rummy': { source: psbDetail('JAIHO-RUMMY', 'JAIHO RUMMY', 'Lists JAIHO RUMMY with slots, Aviator, roulette, rummy and Teen Patti and links to jaihorummy.bond.'), note: 'jaihorummy.bond returned only a “Wait…” placeholder when fetched; content unreadable.' },
  'jeet-spin': { source: psbDetail('JEET-SPIN', 'JEET SPIN', 'Lists JEET SPIN with deposit bonuses up to 200% and UPI payments; links to jeetspinchannel.com.'), note: 'jeetspinchannel.com is a social-links hub pointing to www.jeetspin.com (not fetched). Fetch jeetspin.com next.' },
  'spin-rummy': { source: psbList('Spin Rummy'), note: 'Listed only.' },
  'share-slots': { source: psbList('SHARE SLOTS'), note: 'Listed only.' },
  'ind-slots': { source: psbList('IND SLOTS'), note: 'Listed only.' },
  'inr-rummy': { source: psbList('INR Rummy'), note: 'Listed only.' },
  'club-inr': { source: psbList('Club INR'), note: 'Listed only.' },
  'joy-rummy': { source: psbList('Joy Rummy'), note: 'Listed only.' },
  'game-rummy': { source: psbList('GAME RUMMY'), note: 'Listed only.' },
  'abc-rummy': { source: psbList('ABCRummy'), note: 'Listed only.' },
  'gogo-rummy': { source: psbList('GOGO RUMMY'), note: 'Listed only.' },
  'rumble-rummy': { source: psbList('Rumble Rummy'), note: 'Listed only.' },
  rummy77: { source: psbList('Rummy77'), note: 'Listed only.' },
  'slots-winner': { source: psbList('SLOTS WINNER'), note: 'Listed only.' },
  'spin-101': { source: psbList('spin101'), note: 'Listed only.' },
  'yes-spin': { source: psbList('Yes spin'), note: 'Listed only.' },
  '777-game': { source: psbList('777 GAME'), note: 'Listed only.' },
  'rummy-zip': { source: psbList('RUMMY ZIP'), note: 'Listed only.' },
  'rummy-91': { source: psbList('RUMMY91'), note: 'Listed only.' },
  diwaplay: { source: diwaGaming('DiwaPlay'), note: 'Listed by a third-party Diwa APK site only.' },
  diwaking: { source: diwaGaming('Diwa King'), note: 'Listed by a third-party Diwa APK site only.' },
  diwawin: { source: diwaGaming('Diwa Win'), note: 'Listed by a third-party Diwa APK site only.' },
  diwagame: { source: diwaGaming('Diwa Game'), note: 'Listed by a third-party Diwa APK site only.' },
  diwax: { source: diwaGaming('DiwaX'), note: 'Listed by a third-party Diwa APK site only.' },
  diwalucky: { source: diwaGaming('Diwa Lucky'), note: 'Listed by a third-party Diwa APK site only.' },
  diwaace: { source: diwaGaming('Diwa Ace'), note: 'Listed by a third-party Diwa APK site only.' },
  diwafun: { source: diwaGaming('Diwa Fun'), note: 'Listed by a third-party Diwa APK site only.' },
  diwabonus: { source: diwaGaming('Diwa Bonus'), note: 'Listed by a third-party Diwa APK site only.' },
  diwatop: { source: diwaGaming('Diwa Top'), note: 'Listed by a third-party Diwa APK site only.' },
  diwavip: { source: diwaGaming('Diwa VIP'), note: 'Listed by a third-party Diwa APK site only.' },
  diwaslot: { source: diwaGaming('Diwa Slots'), note: 'Listed by a third-party Diwa APK site only.' },
  diwarummy: {
    source: { id: 'diwaplaystore', url: 'https://www.diwaplaystore.com/', title: 'DiwaplayStore.Com', publisher: 'DiwaPlayStore.com (third-party APK listing site)', sourceType: 'directory', accessed: D, supports: 'Lists “Diwa Rummy” among Diwa APK downloads with bonus offers.' },
    note: 'Listed by a third-party APK site only.',
  },
};

/** Names outside the 84-name inventory that discovery sources list (for owner awareness). */
export const OUTSIDE_INVENTORY = ['Dhan game (ProSafeBet)', 'Gold Rummy (ProSafeBet)', 'Spin Dost (ProSafeBet, “New”)', 'Diwa Bet, Diwa Casino Games, Diwa Teen Patti Games (diwagaming.com)'];

export const TEMPLATE_NOTES = { A: TPL_A_NOTE, B: TPL_B_NOTE };
export const TEMPLATES = { A: tplA, B: tplB };
