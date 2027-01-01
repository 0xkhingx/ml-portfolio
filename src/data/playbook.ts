/**
 * Concept and interaction work, shown on /playbook as short looping clips.
 *
 * Each piece needs public/playbook/<slug>.mp4 (800×500, silent) and a <slug>.webp still.
 * Leave out `href` when there is nothing online to open.
 */
export interface Play {
  slug: string;
  name: string;
  /** What it is. */
  line: string;
  /** The thing to do with your hands. */
  play: string;
  /** What happens in the clip, for people who can't see it. */
  alt: string;
  href?: string;
  /** Takes the full column instead of half. */
  wide?: boolean;
}

export const CONCEPTS: Play[] = [
  {
    slug: "crumple",
    name: "Crumple",
    line: "A delete button made of paper. Nothing is gone until you throw it in the bin.",
    play: "Drag a page, hold still to crumple it, then throw it.",
    alt: "A to do list is dragged across a desk, crumpled into a ball and thrown in a round bin, then it flies back out and unfolds with its creases still there",
    href: "https://crumple-delete.vercel.app",
    wide: true,
  },
  {
    slug: "sundown",
    name: "Sundown",
    line: "A dark mode switch with the sun on one side and the moon on the other.",
    play: "Roll it over slowly, or tap the wall to throw sparks.",
    alt: "A burning sun rolls along a slot full of clouds, turns over and becomes the moon as the wall goes from day to sunset to a starry night",
    href: "https://sundown-toggle.vercel.app",
    wide: true,
  },
  {
    slug: "lights-back",
    name: "Light's back",
    line: "A dark mode switch for anyone who has lived with power cuts.",
    play: "Drag the bulb and leave it halfway.",
    alt: "A hanging bulb slides along a slot and dims, and the street of houses below loses power one by one until it comes back on",
    href: "https://lights-back-toggle.vercel.app",
  },
  {
    slug: "moths",
    name: "Moths",
    line: "A dark mode switch with a cloud of moths living around the lamp.",
    play: "Turn the lamp off, then move your hand around.",
    alt: "Moths gathered on a paper lamp scatter as it goes dark, their dust turning into stars, then come back when it lights up",
    href: "https://moths-toggle.vercel.app",
  },
  {
    slug: "loose-ends",
    name: "loose ends",
    line: "A dating page made of thread. Each answer two people share pulls their ends closer.",
    play: "Tie the knot, then rub the hoop to sew the portrait.",
    alt: "Two threads are pulled into a bow, then a portrait is sewn stitch by stitch inside an embroidery hoop",
    href: "https://looseends-dating.vercel.app",
    wide: true,
  },
  {
    slug: "go-slow",
    name: "go slow",
    line: "Meeting someone through a foggy bus window in Lagos traffic.",
    play: "Wipe the glass, draw on it, or knock.",
    alt: "A hand wipes a rainy, fogged-up window until a smiling woman in the next bus comes into view",
    href: "https://goslow-dating.vercel.app",
  },
  {
    slug: "samewave",
    name: "samewave",
    line: "Dating as an old radio, with strangers between the stations.",
    play: "Turn the dial and strum the waves.",
    alt: "A radio dial turns through static while a face made of lines sharpens into two photographs",
    href: "https://samewave-dating.vercel.app",
  },
  {
    slug: "again",
    name: "Again",
    line: "One day of sky, from sunrise through an eclipse to the stars and back. Nothing to finish.",
    play: "Scroll, and nudge the moon.",
    alt: "The sky over a city by the water moves from sunrise to midday, an eclipse, sunset and a starry night",
    href: "https://again-sky.vercel.app",
    wide: true,
  },
  {
    slug: "biro-fight",
    name: "Biro Fight",
    line: "The classroom desk game, with pens that slide, spin and fall off like the real thing.",
    play: "Pull back, let go, knock the other biro off.",
    alt: "A blue biro is pulled back and flicked across a wooden desk at a red one",
    href: "https://timesfun.vercel.app/biro-fight",
  },
  {
    slug: "art-museum",
    name: "Art Museum",
    line: "Paintings on bent glass cards, hung in a room.",
    play: "Drag to flip through the paintings.",
    alt: "Van Gogh paintings on curved glass cards flip past in a gallery room",
    href: "https://art-museum-olive.vercel.app",
  },
  {
    slug: "solar",
    name: "Solar System",
    line: "The planets where they really are today, with Earth lit by the real Sun.",
    play: "Pick a planet and land on it.",
    alt: "Planets move along their orbits around a glowing Sun",
    href: "https://solar-system-three-swart.vercel.app",
    wide: true,
  },
];

export const STUDIES: Play[] = [
  {
    slug: "cat",
    name: "Studio cat",
    line: "A studio site with a cat that goes after whatever you click.",
    play: "Click something out of its reach.",
    alt: "A grey tabby cat watches the cursor, walks over, stretches up for a word in the headline, misses and sits back down",
  },
  {
    slug: "enode",
    name: "Enode Live",
    line: "A study of the Enode fitness app's screens, wired together so one tap moves them all.",
    play: "Finish a set and watch it spread.",
    alt: "A board of fitness app panels updates together as an exercise is completed",
  },
];
