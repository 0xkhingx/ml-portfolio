/**
 * Products shown as a header row + screenshot rail (home and /work).
 *
 * Screens live in public/images/work/<slug>/rail/NN.webp (1600×1000).
 * To add a product: drop its screens in that folder, add an entry here,
 * and list its slug in HOME_SHOWCASE if it should appear on the homepage.
 */

export interface Showcase {
  slug: string;
  name: string;
  /** Only for products without a case study, which carries its own. */
  role?: string;
  /** One sentence: what it is, for whom. */
  line: string;
  /** Where the header link goes; omit for private work. */
  href?: string;
  linkLabel?: string;
  external?: boolean;
  /** Shown instead of a link, e.g. for work still being built. */
  status?: string;
  icon?: string;
  shots: { src: string; alt: string }[];
}

/**
 * `version` goes into the filename (01-v2.webp). Bump it whenever a
 * product's screens are replaced, so no browser or image cache serves
 * the old ones under the same URL.
 */
const rail = (slug: string, alts: string[], version?: string) =>
  alts.map((alt, i) => ({
    src: `/images/work/${slug}/rail/${String(i + 1).padStart(2, "0")}${version ? `-${version}` : ""}.webp`,
    alt,
  }));

export const SHOWCASE: Showcase[] = [
  {
    slug: "matchday",
    name: "Matchday",
    line: "Football predictions for Europe's top five leagues, benchmarked in public against the bookmaker.",
    href: "/work/matchday",
    linkLabel: "Case study",
    icon: "/images/work/matchday/icon.svg",
    shots: rail("matchday", [
      "Matchday home page, Call every fixture, with the five league badges",
      "This week's ties: Premier League fixture cards with predict buttons",
      "Name your tie: the manual predictor with Arsenal against Chelsea",
      "Who lifts it? Title odds from 2,000 simulated seasons",
      "Premier League table with simulated title and top-four chances",
      "Honest numbers: log-loss over time against the bookmaker",
    ], "v2"),
  },
  {
    slug: "architektureart",
    name: "Architekture",
    line: "777 painted landmarks and Archidle, a daily game where you name the building from a detail.",
    href: "/work/architektureart",
    linkLabel: "Case study",
    icon: "/images/work/architektureart/icon-v2.png",
    shots: rail("architektureart", [
      "Home page with the headline The world's great buildings, painted in light and shadow",
      "The collection with era and continent filters beside a grid of paintings",
      "Archidle on two phones: guesses with clues, and a solved puzzle",
      "Piece page for the Great Pyramid of Giza painting",
    ], "v3"),
  },
  {
    slug: "moodmix",
    name: "MoodMix",
    line: "Say or type how you feel; a classifier reads the mood and builds a Spotify playlist to match.",
    href: "/work/moodmix",
    linkLabel: "Case study",
    icon: "/images/work/moodmix/icon.png",
    shots: rail("moodmix", [
      "MoodMix input screen asking How are you feeling?",
      "A happy result with mood breakdown and a matching playlist",
      "How it works, and the seven moods MoodMix recognises",
    ]),
  },
  {
    slug: "yggdrasil",
    name: "Yggdrasil",
    role: "Full-stack · AI product",
    line: "Turns any topic into a growing tree of lessons that wilts if you stop reviewing. Used by 78 people across campus.",
    href: "https://yggdrasil-two.vercel.app",
    linkLabel: "Live app",
    external: true,
    shots: rail("yggdrasil", [
      "Yggdrasil home page, Grow your knowledge, one leaf at a time, beside a drawing of someone reading on a tree swing",
    ]),
  },
  {
    slug: "kynigma",
    name: "Kynigma",
    line: "The studio site for a two-person design and engineering practice in Lagos.",
    href: "/work/kynigma",
    linkLabel: "Case study",
    icon: "/images/work/kynigma/icon.svg",
    shots: rail("kynigma", [
      "Kynigma home page, Websites that sell. Software that thinks.",
      "Selected work grid",
      "Services page covering design, brand, web and commerce",
      "Pricing page with Launch, Studio and Commerce packages",
    ]),
  },
  {
    slug: "solar-system",
    name: "Solar System",
    line: "An interactive tour from the Big Bang to the surface of eight worlds, with Earth lit by where the Sun really is right now.",
    href: "https://solar-system-three-swart.vercel.app",
    linkLabel: "Live app",
    external: true,
    icon: "/images/work/solar-system/icon.svg",
    shots: rail("solar-system", [
      "The story of everything: the universe timeline at the first stars, 100 million years in",
      "The Solar System hub with the Sun and eight planets on their orbits",
      "Earth with live day and night, city lights on the dark side",
      "The Himalaya highlighted on Earth beside the list of eight landing sites",
      "Landing on Mount Everest with gravity, day length and surface facts",
      "Saturn with its rings and moons, and an about panel",
    ]),
  },
  {
    slug: "attune",
    name: "Attune",
    line: "Ear training and sight reading in a few focused minutes a day.",
    href: "https://attune-sand.vercel.app",
    linkLabel: "Live app",
    external: true,
    shots: rail("attune", [
      "Attune home page, A musical ear, one round at a time, with a playable interval drill",
    ], "v2"),
  },
  {
    slug: "art-museum",
    name: "Art Museum",
    line: "A spatial, visionOS-style gallery in the browser: Van Gogh, Monet and Hokusai on bent glass cards in a room.",
    href: "https://art-museum-olive.vercel.app",
    linkLabel: "Live app",
    external: true,
    icon: "/images/work/art-museum/icon.svg",
    shots: rail("art-museum", [
      "The Starry Night on a glass card in the gallery, with Van Gogh's other works curving away on either side",
    ]),
  },
  {
    slug: "again",
    name: "Again",
    line: "One day as a scroll story: a WebGL sky from sunrise through an eclipse, sunset and stars, and back to sunrise. Nothing to do, nothing to finish.",
    href: "https://again-sky.vercel.app",
    linkLabel: "Live app",
    external: true,
    icon: "/images/work/again/icon.svg",
    shots: rail("again", [
      "Again at sunrise: The sun's up again, over a city skyline reflected in water",
      "Mid-morning sky asking What sounds nice today?, with A long walk, Something cold and Doing nothing",
    ]),
  },
];

export const HOME_SHOWCASE = ["matchday", "architektureart", "moodmix", "kynigma"];
