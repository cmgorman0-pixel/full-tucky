/** What the Porch allows, in one place. */

export const CATEGORIES = [
  { slug: "front-porch", name: "Front Porch", blurb: "This week's question and whatever's on your mind." },
  { slug: "fishing-holes", name: "Fishing Holes", blurb: "Spots you don't mind sharing, and what's biting." },
  { slug: "camp-and-family", name: "Camp & Family", blurb: "Campsites, grandparents, and the trips you still talk about." },
  { slug: "show-your-tucky", name: "Show Your Tucky", blurb: "Photos of you out there in the gear." },
  { slug: "kentucky-roads", name: "Kentucky Roads", blurb: "Backroads, small towns, and places worth the drive." },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export const categoryName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? "Front Porch";
export const isCategory = (slug: string): slug is CategorySlug => CATEGORIES.some((c) => c.slug === slug);

export const LIMITS = {
  title: 120,
  body: 5000,
  reply: 3000,
  name: 40,
  town: 50,
  bio: 300,
  photos: 4,
  photoBytes: 2_500_000,
  reason: 300,
};

/** A new member's first posts wait for a moderator; after this many are approved they post straight away. */
export const APPROVALS_TO_TRUST = 2;
/** This many reports from different members hides a post until a moderator looks. */
export const REPORTS_TO_HIDE = 3;

/** Posts allowed per hour: new members, then everyone else. */
export const POSTS_PER_HOUR = { new: 4, trusted: 25 };

/**
 * Words and phrases that hold a post for a moderator instead of posting it.
 * Nothing is thrown away: a moderator reads it and decides.
 */
const HOLD: RegExp[] = [
  /\bf+u+c+k/i,
  /\bsh[i1]t+\b/i,
  /\bb[i1]tch/i,
  /\bc+u+n+t/i,
  /\bd[i1]ck(head)?\b/i,
  /\bpuss(y|ies)\b/i,
  /\ba(ss|rse)hole/i,
  /\bwhore\b/i,
  /\bslut/i,
  /\bretard/i,
  /\bn[i1!]gg/i,
  /\bf[a@]gg?(ot)?s?\b/i,
  /\bk[i1]ke\b/i,
  /\bsp[i1]c\b/i,
  /\bch[i1]nk\b/i,
  /\btr[a@]nny/i,
  /\bkys\b/i,
  /kill\s+(your|ur)\s*self/i,
  /\bnobody\s+(likes|cares\s+about)\s+you/i,
  /\b(you'?re|ur|you\s+are)\s+(an?\s+)?(idiot|moron|loser|stupid|ugly|fat|pathetic|worthless|trash)/i,
  /\bshut\s+up\b/i,
  /\bgo\s+die\b/i,
];

const LINK = /(https?:\/\/|www\.)\S+|\b[a-z0-9-]+\.(com|net|org|io|co|ly|xyz|info|biz|shop|store)\b/i;

/** Why a post should wait for a moderator, or null if it can go up. */
export function holdReason(text: string, trusted: boolean): string | null {
  if (HOLD.some((r) => r.test(text))) return "Words to check";
  if (!trusted && LINK.test(text)) return "Link from a new member";
  if (!trusted) return "New member";
  return null;
}

/** "3h", "2d", "Dec 4" */
export function ago(d: Date | string, now = Date.now()) {
  const t = new Date(d).getTime();
  const s = Math.max(0, (now - t) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  if (s < 7 * 86400) return `${Math.floor(s / 86400)}d`;
  return new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/New_York" });
}
