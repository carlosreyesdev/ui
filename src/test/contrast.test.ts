// @vitest-environment node
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const colorsCss = readFileSync(resolve(root, 'tokens/colors.css'), 'utf8');
const themesCss = readFileSync(resolve(root, 'tokens/themes.css'), 'utf8');

function parseVars(block: string): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const match of block.matchAll(/(--cr-[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

function resolveColor(token: string, map: Record<string, string>): string {
  let value = map[token];
  let guard = 0;
  while (value?.startsWith('var(') && guard < 10) {
    const ref = value.match(/var\((--cr-[a-z0-9-]+)/i)?.[1];
    if (!ref) break;
    value = map[ref];
    guard += 1;
  }
  return value;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = Math.max(relativeLuminance(hexA), relativeLuminance(hexB));
  const l2 = Math.min(relativeLuminance(hexA), relativeLuminance(hexB));
  return (l1 + 0.05) / (l2 + 0.05);
}

const primitiveVars = parseVars(colorsCss);
const [darkBlock, lightBlock] = themesCss.split("[data-theme='light']");
const darkVars = { ...primitiveVars, ...parseVars(darkBlock) };
const lightVars = { ...darkVars, ...parseVars(lightBlock) };

describe('WCAG 2.1 AA token contrast', () => {
  it('maintains >= 4.5:1 for danger and danger-hover buttons/badges in both themes', () => {
    expect(
      contrastRatio(
        resolveColor('--cr-on-danger', darkVars),
        resolveColor('--cr-danger', darkVars),
      ),
    ).toBeGreaterThanOrEqual(4.5);

    expect(
      contrastRatio(
        resolveColor('--cr-on-danger', darkVars),
        resolveColor('--cr-danger-hover', darkVars),
      ),
    ).toBeGreaterThanOrEqual(4.5);

    expect(
      contrastRatio(
        resolveColor('--cr-on-danger', lightVars),
        resolveColor('--cr-danger', lightVars),
      ),
    ).toBeGreaterThanOrEqual(4.5);

    expect(
      contrastRatio(
        resolveColor('--cr-on-danger', lightVars),
        resolveColor('--cr-danger-hover', lightVars),
      ),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it('maintains >= 4.5:1 for foreground tokens on --cr-surface-elevated in both themes', () => {
    const darkElevated = resolveColor('--cr-surface-elevated', darkVars);
    const lightElevated = resolveColor('--cr-surface-elevated', lightVars);

    for (const fg of ['--cr-text', '--cr-text-secondary', '--cr-text-muted', '--cr-accent-text', '--cr-danger']) {
      expect(
        contrastRatio(resolveColor(fg, darkVars), darkElevated),
        `dark ${fg} on --cr-surface-elevated`,
      ).toBeGreaterThanOrEqual(4.5);

      expect(
        contrastRatio(resolveColor(fg, lightVars), lightElevated),
        `light ${fg} on --cr-surface-elevated`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
