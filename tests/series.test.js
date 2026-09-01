import { describe, it, expect } from 'vitest';
import { seriesNav } from '../src/lib/blog.js';

const posts = (defs) => defs.map(([slug, part]) => ({
  id: slug,
  data: { series: 'Sistem AI', seriesPart: part, pubDate: new Date('2026-01-0' + part) },
}));

describe('seriesNav', () => {
  it('orders by part and returns neighbors', () => {
    const all = posts([['c', 3], ['a', 1], ['b', 2]]);
    const nav = seriesNav(all, 'b');
    expect(nav.prev.id).toBe('a');
    expect(nav.next.id).toBe('c');
    expect(nav.index).toBe(1);
    expect(nav.total).toBe(3);
  });
  it('first post has no prev, last has no next', () => {
    const all = posts([['a', 1], ['b', 2]]);
    expect(seriesNav(all, 'a').prev).toBeUndefined();
    expect(seriesNav(all, 'b').next).toBeUndefined();
  });
  it('post not in series returns null', () => {
    const all = posts([['a', 1]]);
    expect(seriesNav(all, 'zzz')).toBeNull();
  });
  it('ignores posts from other series', () => {
    const all = [...posts([['a', 1], ['b', 2]]), { id: 'x', data: { series: 'Lain', seriesPart: 5, pubDate: new Date() } }];
    const nav = seriesNav(all, 'a');
    expect(nav.total).toBe(2);
  });
});
