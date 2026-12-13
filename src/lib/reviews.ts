/**
 * Genuine customer reviews only.
 *
 * Copy reviews word-for-word from the company's Google Business Profile
 * (or another public source) and include a link to where each one appears.
 * Never write, edit or paraphrase a testimonial. While this list is empty the
 * site shows the overall rating and sends visitors to Google to read reviews.
 *
 * Example entry:
 * {
 *   author: "First L.",
 *   rating: 5,
 *   text: "Exact review text as posted.",
 *   date: "2025-11",
 *   source: "Google",
 *   url: "https://www.google.com/maps/...",
 * }
 */

export type Review = {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO year-month (YYYY-MM) or full date as shown on the source. */
  date?: string;
  source: "Google" | "Facebook";
  url: string;
};

export const reviews: Review[] = [];
