/**
 * The Front Porch: one question a week on the Dispatch, answered in a line or two.
 *
 * No logins and no open comments. An answer is emailed to the team, and it shows
 * on the site only once a person has read it and added it to `answers` below.
 */

/**
 * One a week, in this order, then around again. Each one asks for a short
 * story: a place, the people, what happened. The first runs Christmas week.
 */
export const QUESTIONS = [
  "What holiday tradition does your family still refuse to skip?",
  "What's your Full 'Tucky, in a line or two?",
  "Where did you first learn to fish, and who taught you?",
  "Best place you ever camped with your family, and what do you remember most?",
  "What's a fishing spot you don't mind sharing, and what's biting there?",
  "What did your grandparents teach you outside that stuck with you?",
  "Where do you go when you need to clear your head?",
  "What's the best story you've heard around a fire?",
  "Which creek, lake, or river did you grow up on?",
  "Tell us about the one that got away. Where was it?",
  "Where do you take somebody who's never been to Kentucky?",
  "Who made your Kentucky what it is?",
] as const;

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
/** A Monday, early morning in Kentucky. The first question's week starts here. */
const FIRST_MONDAY = Date.UTC(2026, 11, 21, 5);

/** Which week this is, counting from the first question (0, 1, 2...). */
export function weekNumber(now = Date.now()): number {
  return Math.max(0, Math.floor((now - FIRST_MONDAY) / WEEK_MS));
}

export function questionOfTheWeek(now = Date.now()): string {
  return QUESTIONS[weekNumber(now) % QUESTIONS.length];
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
