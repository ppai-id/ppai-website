import { describe, it, expect } from 'vitest';
import {
  readingTimeID,
  slugify,
  excerptFrom,
  relatedPosts,
  categorySlug,
} from '../src/lib/blog.js';

describe('readingTimeID', () => {
  it('200 words ≈ 1 menit (200 wpm)', () => {
    const text = 'kata '.repeat(200);
    expect(readingTimeID(text)).toBe(1);
  });
  it('600 words ≈ 3 menit', () => {
    const text = 'kata '.repeat(600);
    expect(readingTimeID(text)).toBe(3);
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
    { id: 'a', data: { category: 'ai-at-work', tags: ['umkm'], pubDate: new Date('2026-01-01') } },
    { id: 'b', data: { category: 'ai-at-work', tags: ['sistem'], pubDate: new Date('2026-02-01') } },
    { id: 'c', data: { category: 'the-system', tags: ['sistem'], pubDate: new Date('2026-03-01') } },
    { id: 'd', data: { category: 'tool-clarity', tags: ['tools'], pubDate: new Date('2026-04-01') } },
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
