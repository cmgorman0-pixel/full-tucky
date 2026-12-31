/**
 * The Bluegrass Dispatch — editorial posts.
 *
 * To publish a new one, add an entry to `posts` below. Newest first.
 * Categories come from the brand direction of December 2026.
 *
 * NOTE: the seeded entries below are drawn from Full ’Tucky's own existing brand
 * copy (the website content and brand docs) — not invented stories.
 * Replace or expand them with real trail tips, tailgate lore, and road finds.
 */

export const DISPATCH_CATEGORIES = [
  "Outdoors",
  "Kentucky Culture",
  "Kentucky Lifestyle",
  "People",
  "Places",
  "Field Notes",
] as const;

export type DispatchCategory = (typeof DISPATCH_CATEGORIES)[number];

/** Shown under the filter when a category is picked. */
export const CATEGORY_BLURBS: Record<DispatchCategory, string> = {
  Outdoors: "Hunting, fishing, camping, lakes, rivers, and time spent outside.",
  "Kentucky Culture":
    "Bourbon, horses, basketball, food, traditions, and the things that make Kentucky different.",
  "Kentucky Lifestyle": "The places, the people, the traditions, and the way we live.",
  People:
    "Business owners, farmers, craftsmen, outdoorsmen, personalities, and everyday people with good stories.",
  Places:
    "Small towns, local establishments, destinations, back roads, and overlooked parts of Kentucky.",
  "Field Notes":
    "Behind the scenes at Full ’Tucky, trips, experiences, new gear, and what we're working on.",
};

/** The names used before December 2026, so links to them still open a list. */
const OLD_CATEGORIES: Record<string, DispatchCategory> = {
  "Trails & Trips": "Outdoors",
  "Food & Bourbon": "Kentucky Culture",
  "Local Life": "People",
  "Beyond Southern Stories": "Kentucky Culture",
};

/** The category a link asks for, by its current or old name. */
export function toCategory(name?: string): DispatchCategory | undefined {
  if (!name) return undefined;
  return DISPATCH_CATEGORIES.find((c) => c === name) ?? OLD_CATEGORIES[name];
}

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
  /** Page title for search and shared links, when it differs from the headline. */
  seoTitle?: string;
  /** Description for search and shared links. Falls back to the excerpt. */
  seoDescription?: string;
  /** Closing line of the story, linked. */
  closing?: { text: string; href: string };
  /** Body paragraphs. */
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "the-places-we-keep-going-back-to",
    title: "The Places We Keep Going Back To",
    category: "Kentucky Lifestyle",
    date: "2026-12-31",
    excerpt:
      "Everybody's got a place. It might not mean much to somebody else, but to you, it's a little piece of home.",
    seoTitle: "The Places We Keep Going Back To | Bluegrass Dispatch",
    seoDescription:
      "From Kentucky's family farms and fishing holes to campgrounds and familiar back roads, everybody has a place that feels like home.",
    image: "/images/hero-poster.jpg",
    body: [
      "Everybody's got a place.",
      "Maybe it's your grandparents' farm. A fishing hole you won't give directions to. A campsite your family's been visiting for years.",
      "It might not look like much to somebody else. That's fine. It doesn't have to.",
      "Sometimes it's not even the place itself. It's the people you went there with, the conversations you had, and the things that didn't quite go as planned but somehow became the best stories.",
      "Kentucky's full of places like that.",
      "Some are down a gravel road. Some are right in the middle of town. Some are better left off the map altogether.",
      "We're looking forward to sharing a few of ours through the Bluegrass Dispatch.",
      "We'd love to hear about yours, too.",
    ],
    closing: { text: "What's your Tucky?", href: "/your-tucky" },
  },
  {
    slug: "cats-cards-and-the-handshake-after",
    title: "Cats, Cards, and the Handshake After",
    category: "Kentucky Culture",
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
      "Main street in the late light, then a backyard fire until dark. A look at the day the first Full ’Tucky footage got made.",
    image: "/images/dispatch/campfire.jpg",
    film: true,
    body: [
      "The first real Full ’Tucky shoot happened in May, and it ran the way most good Kentucky evenings do — start downtown while the light is still good, end around a fire once it isn't.",
      "The afternoon half was simple: friends walking a downtown main street, crossing at the light, storefronts and brick behind them, nobody doing anything special. Lightweight hoodies in slate and stone, trucker hats in cream and sage. The kind of footage that only works if the people in it actually know each other, which is why we didn't hire anybody who didn't.",
      "By early evening we moved to a backyard fire pit and stayed until the light went. Adirondack chairs, a cooler doing double duty as a seat, somebody always getting up to move a log around. That stretch is where the footage got good — nobody performing, just a group of people who'd been at it long enough to forget the camera was running.",
      "It was shot on a cinema camera in Canon RAW, which is a technical way of saying the files are enormous and the color holds up. Forty-one clips came out of that evening, a little over ninety minutes of footage and roughly two hundred gigabytes of it. Most of what you see across this site — the fire on the homepage, the downtown photos, the whole lookbook — came from that one night's work.",
      "The first film is finished, and it's right here. There's still more in there than we've used, and we'll put the good stuff up as it comes.",
    ],
  },
  {
    slug: "rooted-where-it-matters",
    title: "Rooted Where It Matters",
    category: "Kentucky Culture",
    date: "2026-08-28",
    excerpt:
      "Rolling hills, horse barns, Friday night lights and gravel. Where the look of Full ’Tucky comes from.",
    image: "/images/dispatch/horses.jpg",
    body: [
      "Our designs come from what's around us: the rolling hills, the horse barns, the Friday night lights, the sound of gravel under your boots.",
      "We keep them simple. Clean fits, one good detail. You shouldn't have to shout to say where you're from.",
      "We wanted a hat and a hoodie that looked like home, and we couldn't find the ones we had in mind. So we made them ourselves.",
      "What started as a local idea is picking up friends along the way. Kentucky is Southern, and then some, and there's plenty of room on the porch.",
    ],
  },
  {
    slug: "made-the-right-way",
    title: "Built With Purpose",
    category: "Field Notes",
    date: "2026-08-28",
    excerpt:
      "We wouldn't be Full ’Tucky if we cut corners. What we care about when we make the gear.",
    image: "/images/dispatch/rickhouse.jpg",
    // No fabric or "made in" claims in this post: those belong on the product
    // they are true of, matching its label.
    body: [
      "We wouldn't be Full ’Tucky if we cut corners. Every piece is designed here in Kentucky, and every detail on it is there for a reason.",
      "A hat that breaks in right. A hoodie that feels like you've had it for years. That's the whole test, and we keep it simple on purpose.",
      "The ideas come from close by: bourbon barrels, horse fences, gravel drives. If it feels like home when you put it on, we did our job.",
    ],
  },
  {
    slug: "whats-your-tucky",
    title: "What's Your Tucky?",
    category: "People",
    date: "2026-08-28",
    excerpt:
      "From farm fences and bonfires to bourbon pours, ball games, and city streets, Kentucky looks different to everybody. That's the point.",
    image: "/images/lifestyle/downtown-walk.jpg",
    body: [
      "For some folks it's a farm fence and a bonfire. For some it's a bourbon pour, a ball game, or a city street with the windows down.",
      "It might be a bend in the creek you've never told anybody about. It might be your grandmother's porch.",
      "East to west, city to country, Cards and Cats, young and old: everybody's got one, and we want to hear about it. Send us yours with a photo, and we'll run the good ones right here.",
      "So, what's your Tucky?",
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
