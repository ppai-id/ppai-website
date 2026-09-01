import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

describe('tokens.css — PPAI brand system (Ember/Sand)', () => {
  const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

  it('defines the core color tokens', () => {
    for (const t of ['--color-paper', '--color-paper-2', '--color-paper-3', '--color-accent', '--color-accent-strong', '--color-ink', '--color-ink-2', '--color-muted', '--color-rule', '--color-focus']) {
      expect(css.includes(t), `missing ${t}`).toBe(true);
    }
  });

  it('PPAI paper is warm sand-50 (#FAF8F3) and accent ember-500 (#D2603C)', () => {
    const flat = css.replace(/\s+/g, ' ');
    expect(flat.includes('#FAF8F3')).toBe(true);
    expect(flat.includes('#D2603C')).toBe(true);
  });

  it('defines font tokens (Cormorant / Plus Jakarta Sans / mono)', () => {
    for (const t of ['--font-display', '--font-body', '--font-mono']) {
      expect(css.includes(t), `missing ${t}`).toBe(true);
    }
    expect(css.includes('Cormorant')).toBe(true);
    expect(css.includes('Plus Jakarta Sans')).toBe(true);
  });

  it('defines the 4pt spacing scale and brand easings', () => {
    for (const t of ['--space-xs', '--space-md', '--space-2xl', '--ease-out', '--dur-short']) {
      expect(css.includes(t), `missing ${t}`).toBe(true);
    }
  });
});
