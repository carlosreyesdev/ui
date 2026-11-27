import type { LitElement } from 'lit';

export async function mount<T extends LitElement>(markup: string): Promise<T> {
  const container = document.createElement('div');
  container.innerHTML = markup.trim();
  document.body.appendChild(container);
  const el = container.firstElementChild as T;
  await el.updateComplete;
  return el;
}

export function cleanup() {
  document.body.innerHTML = '';
}
