import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

describe('tokens.css — Hallmark Aurora system', () => {
  const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

  it('defines the core color tokens', () => {
    for (const t of ['--color-paper', '--color-paper-2', '--color-paper-3', '--color-accent', '--color-accent-2', '--color-ink', '--color-ink-2', '--color-muted', '--color-rule', '--color-focus']) {
      expect(css.includes(t), `missing ${t}`).toBe(true);
    }
  });

  it('Aurora paper is dark (oklch 11%) and accent cyan (oklch 72% 0.170 200)', () => {
    const flat = css.replace(/\s+/g, ' ');
    expect(flat.includes('oklch(11% 0.025 200)')).toBe(true);
    expect(flat.includes('oklch(72% 0.170 200)')).toBe(true);
  });

  it('defines font tokens (Geist / Sentient / Geist Mono)', () => {
    for (const t of ['--font-display', '--font-body', '--font-mono']) {
      expect(css.includes(t), `missing ${t}`).toBe(true);
    }
  });

  it('defines the 4pt spacing scale and easings', () => {
    for (const t of ['--space-xs', '--space-md', '--space-2xl', '--ease-out', '--dur-short']) {
      expect(css.includes(t), `missing ${t}`).toBe(true);
    }
  });
});
