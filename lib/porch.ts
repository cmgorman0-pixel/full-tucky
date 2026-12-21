/**
 * The Front Porch: one question a week on the Dispatch, answered in a line or two.
 *
 * No logins and no open comments. An answer is emailed to the team, and it shows
 * on the site only once a person has read it and added it to `answers` below.
 */

/** One a week, in this order, then around again. Keep them light. */
export const QUESTIONS = [
  "What's the best backroad in your county?",
  "Whose porch do you miss the most?",
  "Best tailgate food, and who makes it?",
  "Cats or Cards, and who's to blame?",
  "What does your grandmother cook that nobody else gets right?",
  "Where do you take somebody who's never been to Kentucky?",
  "What's the best fishing hole you're willing to admit to?",
  "What small-town restaurant is worth the drive?",
  "What song goes on first at the bonfire?",
  "What's something only people from your county say?",
  "Who's the neighbor who always shows up?",
  "Where were you the last time you saw a perfect sunset?",
] as const;

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
/** A Monday, early morning in Kentucky. The first question's week starts here. */
const FIRST_MONDAY = Date.UTC(2026, 11, 21, 5);

export function questionOfTheWeek(now = Date.now()): string {
  const week = Math.max(0, Math.floor((now - FIRST_MONDAY) / WEEK_MS));
  return QUESTIONS[week % QUESTIONS.length];
}

export type PorchAnswer = {
  question: (typeof QUESTIONS)[number];
  /** First name only. */
  name: string;
  /** Town or county. */
  town: string;
  text: string;
};

/** Newest first. Real answers people sent and OK'd, never made up. */
export const answers: PorchAnswer[] = [];
