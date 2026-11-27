import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '../index.js';
import type {
  CrCodeBlock,
  CrCommand,
  CrDrawer,
  CrInput,
  CrSegmentedControl,
  CrSelect,
  CrTextarea,
  CrToast,
} from '../index.js';

const meta: Meta = {
  title: 'Demos/Chatbot',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;
type Story = StoryObj;

function renderChatbotApp(): HTMLElement {
  const root = document.createElement('div');
  root.className = 'demo-chat';

  root.innerHTML = `
    <style>
      .demo-chat {
        display: grid;
        grid-template-columns: 280px 1fr;
        height: 100vh;
        min-height: 640px;
        background: var(--cr-bg);
        color: var(--cr-text);
        font-family: var(--cr-font-sans);
        overflow: hidden;
      }

      .demo-chat * {
        box-sizing: border-box;
      }

      .chat-sidebar {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-3);
        padding: var(--cr-space-4);
        background: var(--cr-surface);
        border-right: 1px solid var(--cr-border);
        min-height: 0;
      }

      .chat-sidebar__brand {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-2);
      }

      .chat-threads {
        flex: 1;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-1);
      }

      .chat-thread {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-2);
        width: 100%;
        padding: var(--cr-space-2) var(--cr-space-3);
        border: 1px solid transparent;
        border-radius: var(--cr-radius-sm);
        background: transparent;
        color: var(--cr-text-secondary);
        font-family: var(--cr-font-sans);
        font-size: var(--cr-text-sm);
        text-align: left;
        cursor: pointer;
      }

      .chat-thread:hover {
        background: var(--cr-surface-elevated);
      }

      .chat-thread--active {
        background: var(--cr-surface-elevated);
        border-color: var(--cr-border-strong);
        color: var(--cr-text);
      }

      .chat-thread__title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .chat-sidebar__footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-2);
        padding-top: var(--cr-space-3);
        border-top: 1px solid var(--cr-border);
      }

      .chat-main {
        display: flex;
        flex-direction: column;
        min-width: 0;
        min-height: 0;
      }

      .chat-topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-3);
        padding: var(--cr-space-3) var(--cr-space-6);
        border-bottom: 1px solid var(--cr-border);
        background: var(--cr-bg);
      }

      .chat-topbar__left,
      .chat-topbar__right {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2);
      }

      .chat-messages {
        flex: 1;
        overflow-y: auto;
        padding: var(--cr-space-6);
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-5);
        max-width: 880px;
        width: 100%;
        margin: 0 auto;
      }

      .chat-msg {
        display: grid;
        grid-template-columns: 32px minmax(0, 1fr);
        gap: var(--cr-space-3);
        align-items: start;
      }

      .chat-msg__body {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-2);
        min-width: 0;
      }

      .chat-msg__meta {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2);
      }

      .chat-msg__actions {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2);
        margin-top: var(--cr-space-1);
      }

      .chat-thinking {
        display: inline-flex;
        align-items: center;
        gap: var(--cr-space-2);
        padding: var(--cr-space-2) var(--cr-space-3);
        border-radius: var(--cr-radius-sm);
        background: var(--cr-surface);
        border: 1px solid var(--cr-border);
      }

      .chat-composer {
        padding: var(--cr-space-4) var(--cr-space-6) var(--cr-space-5);
        border-top: 1px solid var(--cr-border);
        background: var(--cr-surface);
      }

      .chat-composer__inner {
        max-width: 880px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-3);
      }

      .chat-chips {
        display: flex;
        flex-wrap: wrap;
        gap: var(--cr-space-2);
        align-items: center;
      }

      .chat-composer__bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-3);
      }

      .chat-composer__tools {
        display: flex;
        align-items: center;
        gap: var(--cr-space-2);
      }

      .chat-drawer-stack {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4);
      }

      .chat-toast-anchor {
        position: fixed;
        right: var(--cr-space-5);
        bottom: var(--cr-space-5);
        z-index: 60;
      }

      @media (max-width: 840px) {
        .demo-chat {
          grid-template-columns: 1fr;
        }
        .chat-sidebar {
          display: none;
        }
      }
    </style>

    <aside class="chat-sidebar">
      <div class="chat-sidebar__brand">
        <cr-logo variant="horizontal" size="sm"></cr-logo>
        <cr-tooltip content="New chat (⌘N)" placement="right">
          <cr-icon-button id="new-chat-btn" label="New conversation" size="sm" variant="outline">+</cr-icon-button>
        </cr-tooltip>
      </div>

      <cr-input id="thread-search" size="sm" placeholder="Filter threads..." clearable></cr-input>

      <div id="thread-list" class="chat-threads"></div>
      <cr-empty-state
        id="thread-empty"
        compact
        heading="No threads"
        description="No conversations match that filter."
        style="display: none;"
      ></cr-empty-state>

      <div class="chat-sidebar__footer">
        <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
          <cr-avatar name="Carlos Reyes" size="sm" status="online"></cr-avatar>
          <div style="min-width: 0;">
            <cr-text size="xs" weight="medium" truncate>Carlos Reyes</cr-text>
            <cr-text size="xs" tone="muted" mono>PRO · 128k ctx</cr-text>
          </div>
        </div>
        <cr-badge variant="outline" size="sm">Online</cr-badge>
      </div>
    </aside>

    <main class="chat-main">
      <header class="chat-topbar">
        <div class="chat-topbar__left">
          <cr-select id="model-select" size="sm" style="width: 185px;"></cr-select>
          <cr-segmented-control id="mode-switch" size="sm" label="Assistant mode"></cr-segmented-control>
        </div>

        <div class="chat-topbar__right">
          <cr-button id="cmd-trigger" size="sm" variant="outline">
            Commands <cr-kbd>⌘K</cr-kbd>
          </cr-button>
          <cr-tooltip content="Model parameters" placement="bottom">
            <cr-icon-button id="open-params-btn" label="Open model parameters" size="sm" variant="outline">⚙</cr-icon-button>
          </cr-tooltip>
          <cr-dropdown align="end">
            <cr-icon-button slot="trigger" label="Workspace actions" size="sm" variant="ghost">⋯</cr-icon-button>
            <cr-menu-item value="export">Export transcript</cr-menu-item>
            <cr-menu-item value="settings">Model parameters</cr-menu-item>
            <cr-menu-item value="clear" variant="danger">Clear conversation</cr-menu-item>
          </cr-dropdown>
        </div>
      </header>

      <section id="chat-messages" class="chat-messages" aria-live="polite">
        <div class="chat-msg">
          <cr-avatar initials="AI" size="sm" status="online"></cr-avatar>
          <div class="chat-msg__body">
            <div class="chat-msg__meta">
              <cr-text as="span" size="xs" weight="bold" mono>CR-Assistant</cr-text>
              <cr-badge variant="mint" size="sm">v4.2</cr-badge>
              <cr-text as="span" size="xs" tone="muted">09:41</cr-text>
            </div>
            <cr-card variant="outlined" padding="md">
              <cr-text size="sm">
                Ready to inspect your Lit 3 Web Components library. Drop a file, pick a context tag,
                or ask me to scaffold a new <cr-code variant="accent">&lt;cr-*&gt;</cr-code> custom element.
              </cr-text>
            </cr-card>
          </div>
        </div>

        <div class="chat-msg">
          <cr-avatar name="Carlos Reyes" size="sm"></cr-avatar>
          <div class="chat-msg__body">
            <div class="chat-msg__meta">
              <cr-text as="span" size="xs" weight="bold" mono>You</cr-text>
              <cr-text as="span" size="xs" tone="muted">09:42</cr-text>
            </div>
            <cr-card variant="elevated" padding="md">
              <cr-text size="sm">
                Show me how to consume <cr-code>cr-button</cr-code> and <cr-code>cr-toast</cr-code> in Vanilla HTML with dark/light tokens.
              </cr-text>
            </cr-card>
          </div>
        </div>

        <div class="chat-msg">
          <cr-avatar initials="AI" size="sm" status="online"></cr-avatar>
          <div class="chat-msg__body">
            <div class="chat-msg__meta">
              <cr-text as="span" size="xs" weight="bold" mono>CR-Assistant</cr-text>
              <cr-badge variant="violet" size="sm">Code Mode</cr-badge>
              <cr-text as="span" size="xs" tone="muted">09:42</cr-text>
            </div>
            <cr-text size="sm" tone="secondary">
              Import <cr-code variant="violet">tokens.css</cr-code> once, then register only the elements you need:
            </cr-text>
            <cr-code-block id="initial-snippet" language="html" filename="index.html"></cr-code-block>
            <div class="chat-msg__actions">
              <cr-copy-button
                size="sm"
                variant="ghost"
                value="import 'carlosreyesdev-ui/tokens.css'; import 'carlosreyesdev-ui/button';"
              ></cr-copy-button>
              <cr-badge variant="outline" size="sm" dot>42ms latency</cr-badge>
            </div>
          </div>
        </div>
      </section>

      <footer class="chat-composer">
        <div class="chat-composer__inner">
          <div id="context-tags" class="chat-chips">
            <cr-text as="span" size="xs" tone="muted" mono>Context:</cr-text>
            <cr-tag variant="outline" size="sm" removable>src/tokens/themes.css</cr-tag>
            <cr-tag variant="outline" size="sm" removable>custom-elements.json</cr-tag>
            <cr-divider orientation="vertical" style="height: 16px; align-self: center;"></cr-divider>
            <cr-tag class="prompt-chip" variant="default" size="sm" selectable>Generate Vitest spec</cr-tag>
            <cr-tag class="prompt-chip" variant="default" size="sm" selectable>Audit WCAG contrast</cr-tag>
            <cr-tag class="prompt-chip" variant="default" size="sm" selectable>Explain Shadow DOM parts</cr-tag>
          </div>

          <cr-textarea
            id="prompt-input"
            rows="2"
            placeholder="Ask anything about your codebase... (Ctrl+Enter to send)"
            resize="none"
          ></cr-textarea>

          <div class="chat-composer__bar">
            <div class="chat-composer__tools">
              <cr-popover placement="top" align="start" label="Attach context files">
                <cr-button slot="trigger" size="sm" variant="outline">Attach file</cr-button>
                <div style="width: 280px;">
                  <cr-heading level="6" size="xs" style="margin-bottom: 8px;">Attach context</cr-heading>
                  <cr-file-upload
                    id="chat-upload"
                    label="Drop code or JSON"
                    hint="Max 2 MB"
                    accept=".ts,.css,.json,.md"
                    multiple
                  ></cr-file-upload>
                </div>
              </cr-popover>
              <cr-text size="xs" tone="muted" mono>Press <cr-kbd>⌘K</cr-kbd> for commands</cr-text>
            </div>

            <cr-button id="send-btn" variant="primary" size="sm">Send message</cr-button>
          </div>
        </div>
      </footer>
    </main>

    <cr-drawer id="params-drawer" heading="Model Parameters" placement="right">
      <div class="chat-drawer-stack">
        <cr-slider id="temp-slider" label="Temperature" min="0" max="1" step="0.1" value="0.3"></cr-slider>
        <cr-slider id="tokens-slider" label="Max output tokens" min="256" max="8192" step="256" value="2048"></cr-slider>
        <cr-divider></cr-divider>
        <cr-radio-group label="Response style" value="concise">
          <cr-radio value="concise">Concise engineering</cr-radio>
          <cr-radio value="detailed">Detailed walkthrough</cr-radio>
          <cr-radio value="diff">Patch / diff only</cr-radio>
        </cr-radio-group>
        <cr-divider></cr-divider>
        <cr-switch checked>Stream tokens in real time</cr-switch>
        <cr-switch checked>Include file path citations</cr-switch>
      </div>
      <cr-button id="save-params-btn" slot="footer" variant="primary" size="sm">Apply settings</cr-button>
    </cr-drawer>

    <cr-command id="chat-command" placeholder="Run assistant command..."></cr-command>

    <div class="chat-toast-anchor">
      <cr-toast id="chat-toast" variant="success" duration="2500"></cr-toast>
    </div>
  `;

  // Initialize component JS properties (Vanilla JS consumer style)
  const initialSnippet = root.querySelector<CrCodeBlock>('#initial-snippet')!;
  initialSnippet.code = `<script type="module">
  import 'carlosreyesdev-ui/tokens.css';
  import 'carlosreyesdev-ui/button';
  import 'carlosreyesdev-ui/toast';
</script>

<cr-button variant="primary">Deploy</cr-button>
<cr-toast variant="success" open>Build deployed!</cr-toast>`;

  const modelSelect = root.querySelector<CrSelect>('#model-select')!;
  modelSelect.options = [
    { value: 'cr-4-pro', label: 'CR-4 Pro (128k)' },
    { value: 'cr-4-fast', label: 'CR-4 Fast' },
    { value: 'cr-coder', label: 'CR-Coder Ultra' },
  ];
  modelSelect.value = 'cr-4-pro';

  const modeSwitch = root.querySelector<CrSegmentedControl>('#mode-switch')!;
  modeSwitch.options = [
    { value: 'chat', label: 'Chat' },
    { value: 'code', label: 'Code' },
    { value: 'docs', label: 'Docs' },
  ];
  modeSwitch.value = 'code';

  const command = root.querySelector<CrCommand>('#chat-command')!;
  command.items = [
    { id: 'new', label: 'New conversation', group: 'Threads', shortcut: '⌘N' },
    { id: 'params', label: 'Open model parameters', group: 'Settings', shortcut: '⌘,' },
    { id: 'clear', label: 'Clear current chat', group: 'Threads' },
    { id: 'copy', label: 'Copy last code block', group: 'Actions', shortcut: '⌘⇧C' },
  ];

  const toast = root.querySelector<CrToast>('#chat-toast')!;
  const showToast = (message: string, variant: 'info' | 'success' | 'warning' | 'danger' = 'success') => {
    toast.variant = variant;
    toast.textContent = message;
    toast.show();
  };

  // Threads list with filter
  const threads = [
    { id: '1', title: 'Vanilla HTML integration', badge: 'Active' },
    { id: '2', title: 'WCAG AAA contrast audit', badge: '12m' },
    { id: '3', title: 'Lit 3 Shadow DOM parts', badge: '2h' },
    { id: '4', title: 'Vite 8 Rolldown chunks', badge: '1d' },
  ];
  let activeThread = '1';

  const threadListEl = root.querySelector<HTMLElement>('#thread-list')!;
  const threadEmptyEl = root.querySelector<HTMLElement>('#thread-empty')!;
  const renderThreads = (query = '') => {
    const filtered = threads.filter((t) => t.title.toLowerCase().includes(query.toLowerCase()));
    threadEmptyEl.style.display = filtered.length === 0 ? 'block' : 'none';
    threadListEl.innerHTML = filtered
      .map(
        (t) => `
          <button type="button" class="chat-thread ${t.id === activeThread ? 'chat-thread--active' : ''}" data-id="${t.id}">
            <span class="chat-thread__title">${t.title}</span>
            <cr-badge size="sm" variant="${t.id === activeThread ? 'mint' : 'default'}">${t.badge}</cr-badge>
          </button>
        `,
      )
      .join('');
    threadListEl.querySelectorAll<HTMLButtonElement>('.chat-thread').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeThread = btn.dataset.id!;
        renderThreads(root.querySelector<CrInput>('#thread-search')!.value);
      });
    });
  };
  renderThreads();

  root.querySelector('#thread-search')!.addEventListener('cr-input', (e: Event) => {
    renderThreads((e as CustomEvent<{ value: string }>).detail.value);
  });

  // Tag removal & prompt suggestion chips
  root.querySelector('#context-tags')!.addEventListener('cr-remove', (e: Event) => {
    (e.target as HTMLElement).remove();
    showToast('Context file removed', 'info');
  });

  const promptInput = root.querySelector<CrTextarea>('#prompt-input')!;
  root.querySelectorAll('.prompt-chip').forEach((chip) => {
    chip.addEventListener('cr-select', () => {
      promptInput.value = chip.textContent?.trim() ?? '';
    });
  });

  // Sending messages
  const messagesEl = root.querySelector<HTMLElement>('#chat-messages')!;
  const sendMessage = () => {
    const text = promptInput.value.trim();
    if (!text) return;
    promptInput.value = '';

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg';
    userMsg.innerHTML = `
      <cr-avatar name="Carlos Reyes" size="sm"></cr-avatar>
      <div class="chat-msg__body">
        <div class="chat-msg__meta">
          <cr-text as="span" size="xs" weight="bold" mono>You</cr-text>
          <cr-text as="span" size="xs" tone="muted">Just now</cr-text>
        </div>
        <cr-card variant="elevated" padding="md">
          <cr-text size="sm"></cr-text>
        </cr-card>
      </div>
    `;
    userMsg.querySelector('cr-text:last-of-type')!.textContent = text;
    messagesEl.appendChild(userMsg);

    const thinking = document.createElement('div');
    thinking.className = 'chat-msg';
    thinking.innerHTML = `
      <cr-avatar initials="AI" size="sm" status="busy"></cr-avatar>
      <div class="chat-msg__body">
        <div class="chat-thinking">
          <cr-spinner size="sm"></cr-spinner>
          <cr-text as="span" size="xs" mono tone="muted">Synthesizing response...</cr-text>
        </div>
      </div>
    `;
    messagesEl.appendChild(thinking);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    setTimeout(() => {
      thinking.remove();
      const reply = document.createElement('div');
      reply.className = 'chat-msg';
      reply.innerHTML = `
        <cr-avatar initials="AI" size="sm" status="online"></cr-avatar>
        <div class="chat-msg__body">
          <div class="chat-msg__meta">
            <cr-text as="span" size="xs" weight="bold" mono>CR-Assistant</cr-text>
            <cr-badge variant="mint" size="sm">${modeSwitch.value.toUpperCase()}</cr-badge>
            <cr-text as="span" size="xs" tone="muted">Just now</cr-text>
          </div>
          <cr-card variant="outlined" padding="md">
            <cr-text size="sm">
              Here is a verified pattern for <cr-code variant="accent">${text.slice(0, 48)}</cr-code> using the design tokens and Shadow DOM parts from <cr-code>carlosreyesdev-ui</cr-code>.
            </cr-text>
          </cr-card>
        </div>
      `;
      messagesEl.appendChild(reply);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }, 650);
  };

  root.querySelector('#send-btn')!.addEventListener('cr-click', sendMessage);
  promptInput.addEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      sendMessage();
    }
  });

  // Drawer, Dropdown, Command Palette
  const drawer = root.querySelector<CrDrawer>('#params-drawer')!;
  root.querySelector('#open-params-btn')!.addEventListener('cr-click', () => drawer.show());
  root.querySelector('#save-params-btn')!.addEventListener('cr-click', () => {
    drawer.hide();
    showToast('Model parameters updated');
  });

  root.querySelector('#cmd-trigger')!.addEventListener('cr-click', () => command.show());
  command.addEventListener('cr-select', (e: Event) => {
    const id = (e as CustomEvent<{ item: { id: string } }>).detail.item.id;
    if (id === 'params') drawer.show();
    if (id === 'clear') {
      messagesEl.innerHTML = '';
      showToast('Conversation cleared', 'warning');
    }
    if (id === 'new') showToast('Started a fresh thread');
    if (id === 'copy') showToast('Copied snippet to clipboard');
  });

  root.querySelector('cr-dropdown')!.addEventListener('cr-select', (e: Event) => {
    const value = (e as CustomEvent<{ value: string }>).detail.value;
    if (value === 'settings') drawer.show();
    if (value === 'export') showToast('Transcript exported as Markdown');
    if (value === 'clear') {
      messagesEl.innerHTML = '';
      showToast('Conversation cleared', 'warning');
    }
  });

  root.querySelector('#new-chat-btn')!.addEventListener('cr-click', () => {
    showToast('Created new conversation');
  });

  return root;
}

export const Fullscreen: Story = {
  render: () => renderChatbotApp(),
};
