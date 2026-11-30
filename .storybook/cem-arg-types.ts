import type { ArgTypes } from '@storybook/web-components-vite';
import customElements from '../custom-elements.json';

interface CemMember {
  kind: 'field' | 'method';
  name: string;
  description?: string;
  deprecated?: string | boolean;
  default?: string;
  attribute?: string;
  privacy?: string;
  static?: boolean;
  type?: { text?: string };
}

interface CemNamedItem {
  name: string;
  description?: string;
  default?: string;
  type?: { text?: string };
}

interface CemDeclaration {
  tagName?: string;
  description?: string;
  members?: CemMember[];
  slots?: CemNamedItem[];
  events?: CemNamedItem[];
  cssProperties?: CemNamedItem[];
  cssParts?: CemNamedItem[];
}

interface CemManifest {
  modules?: Array<{ declarations?: CemDeclaration[] }>;
}

const manifest = customElements as CemManifest;

function findDeclaration(tagName?: string): CemDeclaration | undefined {
  if (!tagName) return undefined;
  for (const mod of manifest.modules ?? []) {
    for (const decl of mod.declarations ?? []) {
      if (decl.tagName === tagName) return decl;
    }
  }
  return undefined;
}

function inferControl(typeText?: string): {
  control: Record<string, unknown> | false;
  options?: string[];
} {
  if (!typeText) return { control: false };

  const parts = typeText.split('|').map((p) => p.trim());
  const isOptional = parts.includes('undefined');
  const nonNullParts = parts.filter((p) => p !== 'undefined' && p !== 'null');

  // String-literal union: e.g. "'sm' | 'md' | 'lg'"
  const stringLiterals = nonNullParts
    .map((p) => p.match(/^['"](.*)['"]$/)?.[1])
    .filter((v): v is string => v !== undefined);

  if (stringLiterals.length > 0 && stringLiterals.length === nonNullParts.length) {
    const options = isOptional ? ['', ...stringLiterals] : stringLiterals;
    return {
      control: { type: !isOptional && options.length <= 3 ? 'inline-radio' : 'select' },
      options,
    };
  }

  if (nonNullParts.length === 1) {
    const base = nonNullParts[0];
    if (base === 'boolean') return { control: { type: 'boolean' } };
    if (base === 'number') return { control: { type: 'number' } };
    if (base === 'string') return { control: { type: 'text' } };
    if (base.endsWith('[]') || base.startsWith('Record<')) {
      return { control: { type: 'object' } };
    }
  }

  return { control: { type: 'text' } };
}

export function extractCemComponentDescription(tagName?: string): string {
  return findDeclaration(tagName)?.description ?? '';
}

export function extractCemArgTypes(tagName?: string): ArgTypes | null {
  const decl = findDeclaration(tagName);
  if (!decl) return null;

  const argTypes: ArgTypes = {};

  // 1. Public properties (deduplicated — HTML attribute name noted when it differs)
  for (const member of decl.members ?? []) {
    if (member.kind !== 'field' || member.static || member.privacy === 'private' || member.privacy === 'protected') {
      continue;
    }
    const typeText = member.type?.text;
    const { control, options } = inferControl(typeText);
    const attrNote =
      member.attribute && member.attribute !== member.name
        ? ` (attr: \`${member.attribute}\`)`
        : '';
    const deprecatedNote = member.deprecated
      ? typeof member.deprecated === 'string'
        ? `\n\n**Deprecated:** ${member.deprecated}`
        : '\n\n**Deprecated.**'
      : '';

    argTypes[member.name] = {
      name: member.name,
      description: `${member.description ?? ''}${attrNote}${deprecatedNote}`.trim(),
      control,
      ...(options ? { options } : {}),
      table: {
        category: 'properties',
        type: { summary: typeText ?? '' },
        defaultValue: member.default !== undefined ? { summary: member.default } : undefined,
      },
    };
  }

  // 2. Public methods (read-only docs)
  for (const member of decl.members ?? []) {
    if (member.kind !== 'method' || member.static || member.privacy === 'private' || member.privacy === 'protected') {
      continue;
    }
    const deprecatedNote = member.deprecated
      ? typeof member.deprecated === 'string'
        ? `\n\n**Deprecated:** ${member.deprecated}`
        : '\n\n**Deprecated.**'
      : '';
    argTypes[`method:${member.name}`] = {
      name: `${member.name}()`,
      description: `${member.description ?? ''}${deprecatedNote}`.trim(),
      control: false,
      table: {
        category: 'methods',
      },
    };
  }

  // 3. Slots (read-only docs)
  for (const slot of decl.slots ?? []) {
    const slotName = slot.name || '(default)';
    argTypes[`slot:${slotName}`] = {
      name: slotName,
      description: slot.description ?? '',
      control: false,
      table: {
        category: 'slots',
      },
    };
  }

  // 4. Custom events (read-only docs)
  for (const event of decl.events ?? []) {
    argTypes[`event:${event.name}`] = {
      name: event.name,
      description: event.description ?? '',
      control: false,
      table: {
        category: 'events',
      },
    };
  }

  // 5. CSS Shadow Parts (read-only docs)
  for (const part of decl.cssParts ?? []) {
    argTypes[`part:${part.name}`] = {
      name: part.name,
      description: part.description ?? '',
      control: false,
      table: {
        category: 'css shadow parts',
      },
    };
  }

  // 6. CSS Custom Properties (read-only docs)
  for (const prop of decl.cssProperties ?? []) {
    argTypes[`cssprop:${prop.name}`] = {
      name: prop.name,
      description: prop.description ?? '',
      control: false,
      table: {
        category: 'css custom properties',
        defaultValue: prop.default !== undefined ? { summary: prop.default } : undefined,
      },
    };
  }

  return argTypes;
}
