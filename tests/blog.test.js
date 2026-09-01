import { describe, it, expect } from 'vitest';
import {
  formatDateID,
  sortDesc,
  isLive,
  readingTimeID,
  slugify,
  excerptFrom,
  relatedPosts,
  categorySlug,
} from '../src/lib/blog.js';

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
      { data: {} },
    ];
    expect(isLive(posts, true)).toHaveLength(3);
    expect(isLive(posts, false)).toHaveLength(2);
  });
});

describe('readingTimeID', () => {
  it('200 words ≈ 1 menit (200 wpm)', () => {
    expect(readingTimeID('kata '.repeat(200))).toBe(1);
  });
  it('600 words ≈ 3 menit', () => {
    expect(readingTimeID('kata '.repeat(600))).toBe(3);
  });
  it('empty → 1 menit minimum', () => {
    expect(readingTimeID('')).toBe(1);
  });
});

describe('slugify', () => {
  it('lowercase + hyphen, strip punctuation', () => {
    expect(slugify('AI AT WORK: Operasional!')).toBe('ai-at-work-operasional');
  });
  it('collapse whitespace', () => {
    expect(slugify('  tiga   sistem  ')).toBe('tiga-sistem');
  });
});

describe('excerptFrom', () => {
  it('returns body when shorter than max', () => {
    expect(excerptFrom('pendek')).toBe('pendek');
  });
  it('truncates at word boundary + ellipsis', () => {
    const out = excerptFrom('a '.repeat(50), 20);
    expect(out.length).toBeLessThanOrEqual(22);
    expect(out.endsWith('…')).toBe(true);
  });
});

describe('relatedPosts', () => {
  const posts = [
    { id: 'a', data: { category: 'AI AT WORK', tags: ['umkm'], pubDate: new Date('2026-01-01') } },
    { id: 'b', data: { category: 'AI AT WORK', tags: ['sistem'], pubDate: new Date('2026-02-01') } },
    { id: 'c', data: { category: 'THE SYSTEM', tags: ['sistem'], pubDate: new Date('2026-03-01') } },
    { id: 'd', data: { category: 'TOOL CLARITY', tags: ['tools'], pubDate: new Date('2026-04-01') } },
  ];
  it('prefers same category, then newest first, max 3', () => {
    const rel = relatedPosts(posts[0], posts);
    expect(rel.map((p) => p.id)).toEqual(['b', 'd', 'c']);
  });
  it('excludes self', () => {
    const rel = relatedPosts(posts[1], posts);
    expect(rel.some((p) => p.id === 'b')).toBe(false);
  });
});

describe('categorySlug', () => {
  it('maps category label to slug', () => {
    expect(categorySlug('AI AT WORK')).toBe('ai-at-work');
    expect(categorySlug('THE SYSTEM')).toBe('the-system');
  });
});
