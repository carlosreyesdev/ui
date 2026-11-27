/**
 * Custom Elements Manifest configuration.
 *
 * Plugins:
 * - `resolve-union-types`: expands local TypeScript string-literal union aliases
 *   (e.g. `ButtonVariant` -> `'primary' | 'secondary' | ...`) so both IDE tooling
 *   and Storybook autodocs can infer exact enum options automatically.
 * - `strip-private-members`: omits `private` / `protected` fields and methods from
 *   the public manifest so internal state never leaks into generated API tables.
 */
function resolveUnionTypesPlugin() {
  const aliases = new Map();

  return {
    name: 'resolve-union-types',
    analyzePhase({ ts, node }) {
      if (ts.isTypeAliasDeclaration(node) && ts.isUnionTypeNode(node.type)) {
        aliases.set(node.name.text, node.type.getText());
      }
    },
    packageLinkPhase({ customElementsManifest }) {
      const expand = (typeText) => {
        if (!typeText) return typeText;
        let resolved = typeText;
        for (const [name, definition] of aliases) {
          resolved = resolved.replace(new RegExp(`\\b${name}\\b`, 'g'), definition);
        }
        return resolved;
      };

      for (const mod of customElementsManifest.modules ?? []) {
        for (const decl of mod.declarations ?? []) {
          for (const member of decl.members ?? []) {
            if (member.type?.text) {
              member.type.text = expand(member.type.text);
            }
          }
          for (const attr of decl.attributes ?? []) {
            if (attr.type?.text) {
              attr.type.text = expand(attr.type.text);
            }
          }
        }
      }
    },
  };
}

function stripPrivateMembersPlugin() {
  return {
    name: 'strip-private-members',
    packageLinkPhase({ customElementsManifest }) {
      for (const mod of customElementsManifest.modules ?? []) {
        for (const decl of mod.declarations ?? []) {
          if (Array.isArray(decl.members)) {
            decl.members = decl.members.filter(
              (m) => m.privacy !== 'private' && m.privacy !== 'protected' && !m.static,
            );
          }
        }
      }
    },
  };
}

export default {
  globs: ['src/components/**/*.ts'],
  exclude: ['src/**/*.test.ts', 'src/**/*.stories.ts', 'src/**/*.styles.ts'],
  outdir: '.',
  litelement: true,
  plugins: [resolveUnionTypesPlugin(), stripPrivateMembersPlugin()],
};
