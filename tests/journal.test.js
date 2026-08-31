import { describe, it, expect } from 'vitest';
import { formatDateID, sortDesc, isLive } from '../src/lib/journal.js';

describe('formatDateID', () => {
  it('formats an ISO date to Indonesian long form', () => {
    expect(formatDateID('2026-08-31')).toBe('31 Agustus 2026');
  });
  it('formats a Date object', () => {
    expect(formatDateID(new Date('2026-01-05'))).toBe('5 Januari 2026');
  });
});

describe('sortDesc', () => {
  const a = { data: { pubDate: new Date('2026-01-01') } };
  const b = { data: { pubDate: new Date('2026-06-15') } };
  const c = { data: { pubDate: new Date('2026-03-10') } };
  it('sorts newest first', () => {
    expect(sortDesc([a, b, c]).map((x) => x.data.pubDate.getTime()))
      .toEqual([b, c, a].map((x) => x.data.pubDate.getTime()));
  });
});

describe('isLive', () => {
  it('filters drafts out in prod, keeps them in dev', () => {
    const posts = [
      { data: { draft: false } },
      { data: { draft: true } },
      { data: {} }, // draft unset = live
    ];
    expect(isLive(posts, true)).toHaveLength(3);
    expect(isLive(posts, false)).toHaveLength(2);
  });
});
