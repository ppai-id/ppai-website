/**
 * Jurnal helpers — pure functions, unit-tested.
 */

const DATE_FMT = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** ISO date or Date → "31 Agustus 2026" */
export function formatDateID(date) {
  const d = date instanceof Date ? date : new Date(date);
  return DATE_FMT.format(d);
}

/** Sort entries newest-first by pubDate. */
export function sortDesc(entries) {
  return [...entries].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );
}

/** Keep non-draft entries in prod; dev sees everything. */
export function isLive(entries, isDev) {
  if (isDev) return entries;
  return entries.filter((e) => e.data.draft !== true);
}
