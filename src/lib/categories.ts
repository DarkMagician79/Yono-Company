/**
 * Category definitions. These are editorial definitions of game types, not
 * claims about any particular app. An app belongs to a category only when its
 * record lists the category in `categories` (verified). `candidateCategories`
 * (derived from the name only) is used solely in noindexed preview builds.
 */
export const CATEGORY_SLUGS = ['rummy', 'slots', 'spin', '777', 'arcade', 'bingo', 'multi-game', 'offline'] as const;
export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Short label for chips and filters. */
  short: string;
  /** One-sentence definition shown on cards and used as meta description seed. */
  definition: string;
  /** Longer original explanation rendered on the category page. */
  body: string[];
  /** Questions a reader should ask about apps in this category. */
  checks: string[];
}

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'rummy',
    name: 'Yono Rummy Games',
    short: 'Rummy',
    definition: 'Applications built around rummy, a card game in which players arrange their hand into sequences and sets.',
    body: [
      'Rummy apps listed here are built around the Indian variant of rummy, usually played with 13 cards per player. A round is won by arranging every card into valid groups — sequences of consecutive cards in one suit, and sets of the same rank — and then declaring.',
      'The same rules can be packaged very differently. Some apps offer practice tables against computer opponents with no money involved; others run tables where entry fees and prizes are paid in real money. The name of an app rarely tells you which, so each profile records the business model only when a source confirms it.',
    ],
    checks: [
      'Does the app state whether any table involves real money?',
      'Who publishes the app, and does the publisher name match the store listing?',
      'Which permissions does the app request, and are they needed for a card game?',
    ],
  },
  {
    slug: 'slots',
    name: 'Yono Slots Games',
    short: 'Slots',
    definition: 'Applications centred on slot-machine style games, where outcomes are decided by reels rather than player skill.',
    body: [
      'Slot games show spinning reels and pay out when symbols line up. The result of each spin is decided by the software, not by the player, which makes these games chance-based rather than skill-based.',
      'Slot apps range from free-to-play games with in-game coins to real-money gambling products. Laws and app-store rules treat these very differently, so profiles in this category note the business model only where it is documented.',
    ],
    checks: [
      'Is the app free-to-play, or can coins be bought or withdrawn for money?',
      'Is the app distributed through an official app store, and in which countries?',
      'Does the app explain how outcomes are generated?',
    ],
  },
  {
    slug: 'spin',
    name: 'Yono Spin Games',
    short: 'Spin',
    definition: 'Applications that use a spinning wheel or reel as the main game mechanic.',
    body: [
      'Many application names in this directory include the word “Spin”. In games, a spin usually means a wheel or reel animation that produces a random result — a prize wheel, a lucky draw or a slot reel.',
      'Because “Spin” is a naming convention rather than a genre, this category lists only apps whose game type has been confirmed from a source, not apps that merely share the word in their name.',
    ],
    checks: [
      'What actually happens when you spin — is it a slot, a wheel, or a different game?',
      'Are spins free, purchased, or linked to deposits?',
      'Does the developer publish odds or rules for the spin mechanic?',
    ],
  },
  {
    slug: '777',
    name: 'Yono 777 Games',
    short: '777',
    definition: 'Applications using the “777” name, which traditionally refers to the jackpot symbol on slot machines.',
    body: [
      'Triple seven is the classic winning line on mechanical slot machines, and app names use “777” to signal a casino-style theme. The number alone does not tell you what games the app contains.',
      'Profiles in this category list the game types the app actually offers, as documented by sources, so that readers can compare apps with similar names but different content.',
    ],
    checks: [
      'Which games does the app contain behind the “777” branding?',
      'Is the app a single game or a collection of games?',
      'Are there several apps with near-identical names and icons?',
    ],
  },
  {
    slug: 'arcade',
    name: 'Yono Arcade Games',
    short: 'Arcade',
    definition: 'Applications offering short, action- or reflex-based games in the style of arcade cabinets.',
    body: [
      'Arcade games are short sessions that reward timing, aim or reflexes — think shooting, racing, or tapping games. In this directory the label is used for apps whose main content is this kind of game rather than cards or reels.',
      'Some apps use “Arcade” in the name while mainly offering card or slot games. Profiles are placed in this category only when the game content is confirmed.',
    ],
    checks: [
      'Are the games skill-based, chance-based, or a mix?',
      'Does the app work without an internet connection?',
      'Does the app include in-app purchases or advertising?',
    ],
  },
  {
    slug: 'bingo',
    name: 'Yono Bingo Games',
    short: 'Bingo',
    definition: 'Applications based on bingo or housie (tambola), where numbers are called and marked on tickets.',
    body: [
      'Bingo — known in India as housie or tambola — is a number-calling game. Players mark numbers on a ticket as they are called, and the first to complete a winning pattern wins.',
      'Online bingo apps vary from social games played for points to products involving paid tickets. Each profile records which applies, where a source confirms it.',
    ],
    checks: [
      'Are tickets free or paid?',
      'Are other players real people or computer-controlled?',
      'Who runs the number draw?',
    ],
  },
  {
    slug: 'multi-game',
    name: 'Yono Multi-Game Apps',
    short: 'Multi-game',
    definition: 'Applications that bundle several game types — for example cards, slots and arcade games — in one app.',
    body: [
      'Many apps in this space are collections rather than single games: one download contains rummy tables, slot games, wheels and other mini-games, often behind a shared wallet or coin balance.',
      'For collection apps, the profile lists each documented game type, because the overall name (such as “Games”, “Play” or “Club”) does not describe the content.',
    ],
    checks: [
      'Which individual games are included?',
      'Is there one shared balance across all games?',
      'Do different games inside the app follow different rules on money?',
    ],
  },
  {
    slug: 'offline',
    name: 'Yono Offline Games',
    short: 'Offline',
    definition: 'Applications whose games can be played without an internet connection and without real money.',
    body: [
      'An offline game runs entirely on your phone: no account, no live opponents and no money changing hands. These are the lowest-risk apps in the directory from a privacy and financial standpoint.',
      'Whether an app works offline cannot be determined from its name or icon. It is listed here only after its offline behaviour has been confirmed from the developer, a store listing or direct testing that is recorded in the profile’s sources.',
    ],
    checks: [
      'Does the app still work in aeroplane mode?',
      'Does it ask for an account or phone number anyway?',
      'Does it request network or contacts permissions it should not need?',
    ],
  },
];

export const categoryBySlug = (slug: string): Category | undefined => CATEGORIES.find((c) => c.slug === slug);
