// Which semester sessions the portal answered for, per batch year.
//
// GENERATED FILE: written by `bun scripts/census-sessions.mjs`, which the daily
// refresh workflow runs. Do not edit by hand; edit the script.
//
// One registration number per batch year is asked for each of the eight sessions
// the app derives from that batch, and the semester numbers the portal served are
// listed below. The number itself is never stored, here or in the evidence file.
//
// This exists because a crawl that reads each serial once cannot see a semester
// declared after it was read. A semester missing from a year's list is one the
// portal did not serve on the date below, which for the early batches is the
// portal's retention window rather than a missing result.
export const SESSION_WATCH_CHECKED_AT = "2026-12-23";

export const SESSION_WATCH: Record<number, readonly number[]> = {
  2020: [],
  2023: [7],
  2024: [5],
};
