import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const skillsRoot = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(skillsRoot, '..');
const skillDir = resolve(skillsRoot, 'carlosreyesdev-ui');
const skillPath = resolve(skillDir, 'SKILL.md');
const skillContent = readFileSync(skillPath, 'utf8');
const pkg = JSON.parse(readFileSync(resolve(repoRoot, 'package.json'), 'utf8'));

function getExportedComponentModules() {
  return Object.keys(pkg.exports)
    .filter((key) => key.startsWith('./') && !key.endsWith('.css'))
    .map((key) => key.slice(2))
    .sort();
}

function getDeclaredCustomElements() {
  const componentsDir = resolve(repoRoot, 'src/components');
  const tags = new Set();

  for (const entry of readdirSync(componentsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const componentFile = resolve(componentsDir, entry.name, `${entry.name}.ts`);
    if (!existsSync(componentFile)) continue;

    const source = readFileSync(componentFile, 'utf8');
    for (const match of source.matchAll(/@customElement\(['"](cr-[a-z0-9-]+)['"]\)/g)) {
      tags.add(match[1]);
    }
  }

  return [...tags].sort();
}

describe('@carlosreyesdev/ui skill sync', () => {
  it('documents every exported component entry point from package.json', () => {
    const exportedModules = getExportedComponentModules();
    const missing = exportedModules.filter(
      (name) => !skillContent.includes(`\`${pkg.name}/${name}\``),
    );

    expect(missing).toEqual([]);
  });

  it('does not list stale component entry points missing from package.json', () => {
    const validExports = new Set(Object.keys(pkg.exports).map((key) => key.replace(/^\.\//, '')));
    const escapedPkgName = pkg.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const documented = [
      ...skillContent.matchAll(new RegExp(`\`${escapedPkgName}/([a-z0-9.-]+)\``, 'g')),
    ].map((match) => match[1]);
    const unknown = [...new Set(documented)].filter((entry) => !validExports.has(entry));

    expect(unknown).toEqual([]);
  });

  it('documents every @customElement tag declared in src/components', () => {
    const declaredTags = getDeclaredCustomElements();
    const missing = declaredTags.filter(
      (tag) => !new RegExp(`<${tag}(?:\\s|>)`).test(skillContent),
    );

    expect(missing).toEqual([]);
  });

  it('links only to reference files that exist on disk', () => {
    const references = [...skillContent.matchAll(/`(references\/[^`]+)`/g)].map(
      (match) => match[1],
    );

    expect(references.length).toBeGreaterThan(0);

    for (const relPath of references) {
      expect(existsSync(resolve(skillDir, relPath)), `Missing ${relPath}`).toBe(true);
    }
  });
});
