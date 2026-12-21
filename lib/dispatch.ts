/**
 * The Bluegrass Dispatch — editorial posts.
 *
 * To publish a new one, add an entry to `posts` below. Newest first.
 * Categories come from the Bluegrass Dispatch positioning doc.
 *
 * NOTE: the seeded entries below are drawn from Full'Tucky's own existing brand
 * copy (the website content and brand docs) — not invented stories.
 * Replace or expand them with real trail tips, tailgate lore, and road finds.
 */

export const DISPATCH_CATEGORIES = [
  "Trails & Trips",
  "Food & Bourbon",
  "Local Life",
  "Field Notes",
  "Beyond Southern Stories",
] as const;

export type DispatchCategory = (typeof DISPATCH_CATEGORIES)[number];

export type Post = {
  slug: string;
  title: string;
  category: DispatchCategory;
  /** ISO date — drives ordering and the displayed date. */
  date: string;
  excerpt: string;
  /** Optional hero image path under /public. */
  image?: string;
  /** Shows the brand film (the one on Home) under the story. */
  film?: boolean;
  /** Body paragraphs. */
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "cats-cards-and-the-handshake-after",
    title: "Cats, Cards, and the Handshake After",
    category: "Beyond Southern Stories",
    date: "2026-12-08",
    excerpt:
      "The only argument in Kentucky that ends with both sides still invited to supper.",
    image: "/images/lifestyle/downtown-group.jpg",
    body: [
      "There are houses in this state where a marriage is described as mixed, and nobody means religion.",
      "Blue or red. You're born into it, or you marry into it, or you moved here and somebody handed you a side before you'd finished unpacking. There's no opting out. Saying you don't follow basketball in Kentucky is like saying you don't have a preference about weather.",
      "For one week a year it gets loud. Group texts go quiet between certain people. Somebody's uncle says something at the table that he'll be reminded of until spring. Flags go up on porches that face each other across the same street.",
      "And then the game ends, and here's the part outsiders miss: everybody still shows up. The same two people who wouldn't speak on Saturday are under the same truck hood on Sunday, because the truck doesn't care who won. The same families fill the same pews, the same bleachers, the same folding chairs in the same backyard.",
      "That's the thing about this place that doesn't fit on a map. East to west, city to country, we'll argue about nearly anything: basketball, barbecue, which county has the best lake. But the argument was never the point. It's how we keep talking to each other.",
      "Pick your color. Wear it loud. Shake hands after.",
    ],
  },
  {
    slug: "behind-the-shoot-golden-hour",
    title: "Behind the Shoot: Golden Hour, One Fire, Forty-One Clips",
    category: "Field Notes",
    date: "2026-08-28",
    excerpt:
      "Main street in the late light, then a backyard fire until dark. A look at the day the first Full'Tucky footage got made.",
    image: "/images/dispatch/campfire.jpg",
    film: true,
    body: [
      "The first real Full'Tucky shoot happened in May, and it ran the way most good Kentucky evenings do — start downtown while the light is still good, end around a fire once it isn't.",
      "The afternoon half was simple: friends walking a downtown main street, crossing at the light, storefronts and brick behind them, nobody doing anything special. Lightweight hoodies in slate and stone, trucker hats in cream and sage. The kind of footage that only works if the people in it actually know each other, which is why we didn't hire anybody who didn't.",
      "By early evening we moved to a backyard fire pit and stayed until the light went. Adirondack chairs, a cooler doing double duty as a seat, somebody always getting up to move a log around. That stretch is where the footage got good — nobody performing, just a group of people who'd been at it long enough to forget the camera was running.",
      "It was shot on a cinema camera in Canon RAW, which is a technical way of saying the files are enormous and the color holds up. Forty-one clips came out of that evening, a little over ninety minutes of footage and roughly two hundred gigabytes of it. Most of what you see across this site — the fire on the homepage, the downtown photos, the whole lookbook — came from that one night's work.",
      "The first film is finished, and it's right here. There's still more in there than we've used, and we'll put the good stuff up as it comes.",
    ],
  },
  {
    slug: "rooted-where-it-matters",
    title: "Rooted Where It Matters",
    category: "Beyond Southern Stories",
    date: "2026-08-28",
    excerpt:
      "We didn't make this to fit in — we made it to stand out. Kentucky has a culture all its own, and we're not watering it down.",
    image: "/images/dispatch/horses.jpg",
    body: [
      "We didn't make this to fit in — we made it to stand out. Kentucky has a culture all its own, and we're not watering it down. Our designs pull from what's real: the rolling hills, the horse barns, the Friday night lights, the sound of gravel under your boots.",
      "We keep things simple — clean fits, bold detail. Because when you live Full'Tucky, you don't have to shout to be heard. You just have to wear it.",
      "Full'Tucky was born out of pride — pride in where we're from, how we were raised, and what we stand for. We didn't want another cookie-cutter brand pretending to understand Kentucky. We wanted something real. Something built from the same dirt roads, smoky barrooms, and Friday night lights that raised us.",
      "So, we made it ourselves. What started as a local idea turned into a movement — a lifestyle that celebrates Kentucky's grit, its heart, and its no-BS way of living. We didn't follow a trend; we built our own. Because this isn't just southern — it's beyond southern.",
    ],
  },
  {
    slug: "made-the-right-way",
    title: "Built With Purpose",
    category: "Field Notes",
    date: "2026-08-28",
    excerpt:
      "We wouldn't be Full'Tucky if we cut corners. What we care about when we make the gear.",
    image: "/images/dispatch/rickhouse.jpg",
    // No fabric or "made in" claims in this post: those belong on the product
    // they are true of, matching its label.
    body: [
      "We wouldn't be Full'Tucky if we cut corners. Every piece is designed here in Louisville, and it isn't just clothing — it's a statement. You're wearing Kentucky pride and a commitment to doing things better.",
      "Every piece we design is built with purpose. Details that mean something. We don't overthink it — we just do it right. Whether it's a hat that breaks in perfectly or a hoodie that feels like it's been yours for years, everything we make is meant to last and meant to represent.",
      "Our inspiration runs deep — bourbon barrels, horse fences, gravel drives, and that unmistakable Kentucky toughness. We're not chasing mass-produced style; we're creating something that feels like home.",
    ],
  },
  {
    slug: "whats-your-tucky",
    title: "What's Your Tucky?",
    category: "Local Life",
    date: "2026-08-28",
    excerpt:
      "From farm fences and bonfires to bourbon pours, ball games, and city streets — Kentucky looks different to everybody. That's the point.",
    image: "/images/dispatch/backroad.jpg",
    body: [
      "Full'Tucky isn't just a brand — it's a way of life. We celebrate the spirit of Kentucky in all its forms — from farm fences and bonfires, to bourbon pours, ball games, and city streets.",
      "Full'Tucky is about more than where you're from. It's about the pride, community, and everyday moments that make Kentucky home.",
      "Our promise: to create a brand that every Kentuckian can see themselves in — east to west, city to country, Cards and Cats, young and old. We'll tell our story with authenticity, celebrate our culture with pride, and build a community that feels like family.",
      "Because at the end of the day — what's your Tucky?",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function sortedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
