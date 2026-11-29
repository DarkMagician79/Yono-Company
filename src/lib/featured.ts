import type { ImageMetadata } from 'astro';

/**
 * Article featured images (owner-generated artwork in src/assets/featured/blog-<post id>.png).
 * Astro optimises them at build time (AVIF/WebP/JPEG, several widths). Alt text describes the picture.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/featured/*.png', { eager: true });

const ALT: Record<string, string> = {
  'android-app-permissions':
    'Illustration of a phone surrounded by permission switches for camera, microphone, location, contacts and files, with the contacts switch highlighted and a question mark beside it',
  'android-package-names': 'Illustration of three identical app tiles, each hanging from a differently shaped gold tag, one examined under a magnifying glass',
  'apk-files-explained': 'Illustration of an opened parcel holding an app tile, next to a chain link and a warning shield',
  'card-and-table-games-in-yono-apps': 'Illustration of three face-down playing cards, a ludo board with pawns and a die on green felt',
  'gaming-licence-claims-explained': 'Illustration of a gold award badge examined under a magnifying glass that shows its back is hollow, beside a certificate',
  'how-indian-rummy-works': 'Illustration of playing cards arranged in three melded groups — a sequence of spades, clubs and diamonds — linked by gold lines',
  'how-to-tell-if-a-gaming-app-uses-real-money': 'Illustration of a balance scale weighing an app tile against a closed wallet, with a magnifying glass at its base',
  'how-we-researched-84-yono-app-names': 'Illustration of a research board with app tiles pinned in rows and connected by gold threads, examined with a magnifying glass',
  'lookalike-app-names': 'Illustration of two nearly identical app tiles, a magnifying glass revealing a small difference in one tile’s corner',
  'offline-vs-online-games': 'Illustration of two phones with the same puzzle game: one offline with no signal, one connected to a locked cloud',
  'referral-and-agent-programmes-explained': 'Illustration of a network diagram: one gold node branching into smaller and smaller linked spheres',
  'what-are-yono-games': 'Illustration of an app tile orbited by a playing card, a slot reel, a prize wheel and a game controller',
  'why-gaming-app-websites-change-address': 'Illustration of three house-shaped signposts with arrows moving from two faded old addresses to a bright new one',
  'why-yono-app-websites-look-the-same': 'Illustration of four identical web page layouts stamped out by the same gold stamp',
  'yono-games-vs-yono-sbi': 'Illustration of a classical bank building and a game app tile separated by a vertical line, showing they are unconnected',
};

export interface Featured {
  src: ImageMetadata;
  alt: string;
}

export function featuredImage(postId: string): Featured | null {
  const mod = files[`../assets/featured/blog-${postId}.png`];
  return mod ? { src: mod.default, alt: ALT[postId] ?? '' } : null;
}
