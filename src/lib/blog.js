/**
 * Blog helpers — pure functions, unit-tested.
 */

const DATE_FMT = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const WPM_ID = 200; // Indonesian reading pace, conservative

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

/** body text → estimated minutes ("3 menit baca" label upstream) */
export function readingTimeID(body) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WPM_ID));
}

/** human label → URL-safe slug */
export function slugify(s) {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** category label → slug (alias of slugify, intent-named) */
export function categorySlug(label) {
  return slugify(label);
}

/** long body → truncated excerpt at word boundary */
export function excerptFrom(body, max = 160) {
  const flat = body.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…';
}

/**
 * Related posts: same category first, then shared-tag overlap,
 * then newest — max 3, self excluded.
 */
export function relatedPosts(current, all) {
  const score = (p) => {
    let s = 0;
    if (p.data.category === current.data.category) s += 10;
    const shared = p.data.tags.filter((t) => current.data.tags.includes(t)).length;
    return s + shared;
  };
  return all
    .filter((p) => p.id !== current.id)
    .map((p) => ({ p, s: score(p) }))
    .sort(
      (a, b) =>
        b.s - a.s ||
        b.p.data.pubDate.getTime() - a.p.data.pubDate.getTime()
    )
    .slice(0, 3)
    .map(({ p }) => p);
}

/**
 * Series navigation: order posts sharing `series` by seriesPart,
 * return { prev, next, index, total } for the current slug.
 * Post not in the series → null.
 */
export function seriesNav(all, currentSlug) {
  const current = all.find((x) => x.id === currentSlug);
  if (!current || typeof current.data.series !== 'string') return null;
  const inSeries = all
    .filter((p) => p.data.series === current.data.series)
    .sort((a, b) => (a.data.seriesPart ?? 0) - (b.data.seriesPart ?? 0));
  const index = inSeries.findIndex((p) => p.id === currentSlug);
  if (index === -1) return null;
  return {
    prev: index > 0 ? inSeries[index - 1] : undefined,
    next: index < inSeries.length - 1 ? inSeries[index + 1] : undefined,
    index,
    total: inSeries.length,
  };
}
