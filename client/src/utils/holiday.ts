import { salonToday } from './dates';

/** First and last day of the Christmas look, in the salon's timezone. */
const FROM = '2026-12-18';
const UNTIL = '2026-12-31';

/** Turns itself off after the last day, so no cleanup deploy is needed. */
export function isChristmasSeason(today: string = salonToday()): boolean {
  return FROM <= today && today <= UNTIL;
}
