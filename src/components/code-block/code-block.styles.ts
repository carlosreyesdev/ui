import { css } from 'lit';

export const codeBlockStyles = css`
  :host {
    display: block;
    width: 100%;
  }

  .frame {
    border: var(--cr-border-width, 1px) solid var(--cr-border, #2b2b2b);
    border-radius: var(--cr-radius-control, 0px);
    background-color: var(--cr-brand-black, #0a0a0a);
    color: var(--cr-brand-ice, #dbe1e6);
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--cr-space-3, 0.75rem);
    padding: var(--cr-space-2, 0.5rem) var(--cr-space-4, 1rem);
    border-bottom: var(--cr-border-width, 1px) solid var(--cr-brand-charcoal, #2b2b2b);
    background-color: var(--cr-neutral-900, #121212);
  }

  .meta {
    display: inline-flex;
    align-items: center;
    gap: var(--cr-space-2, 0.5rem);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    color: var(--cr-neutral-400, #8c98a4);
  }

  .lang {
    color: var(--cr-brand-mint, #33dfbd);
  }

  .copy-btn {
    appearance: none;
    background: transparent;
    border: var(--cr-border-width, 1px) solid var(--cr-brand-charcoal, #2b2b2b);
    border-radius: var(--cr-radius-control, 0px);
    color: var(--cr-brand-ice, #dbe1e6);
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-xs, 0.75rem);
    padding: 0.2rem 0.55rem;
    cursor: pointer;
    transition:
      border-color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease),
      color var(--cr-duration-fast, 120ms) var(--cr-ease-default, ease);
  }

  .copy-btn:hover {
    border-color: var(--cr-brand-mint, #33dfbd);
    color: var(--cr-brand-mint, #33dfbd);
  }

  .body {
    overflow-x: auto;
    padding: var(--cr-space-4, 1rem) 0;
  }

  pre {
    margin: 0;
    font-family: var(--cr-font-mono, 'Roboto Mono', monospace);
    font-size: var(--cr-text-sm, 0.875rem);
    line-height: var(--cr-leading-relaxed, 1.65);
  }

  .line {
    display: flex;
    padding: 0 var(--cr-space-4, 1rem);
  }

  .line-num {
    width: 2.5rem;
    flex-shrink: 0;
    user-select: none;
    color: var(--cr-neutral-500, #636e79);
    text-align: right;
    padding-right: var(--cr-space-4, 1rem);
  }

  .line-code {
    white-space: pre;
    flex: 1;
  }
`;
