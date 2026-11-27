import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '../index.js';
import type {
  CrCheckbox,
  CrCodeBlock,
  CrDialog,
  CrDrawer,
  CrProgress,
  CrSegmentedControl,
  CrToast,
} from '../index.js';

const meta: Meta = {
  title: 'Demos/Mobile Courses App',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;
type Story = StoryObj;

function renderMobileCoursesApp(): HTMLElement {
  const root = document.createElement('div');
  root.className = 'demo-mobile-stage';

  root.innerHTML = `
    <style>
      .demo-mobile-stage {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--cr-space-4);
        background:
          radial-gradient(circle at top right, rgb(51 223 189 / 0.12), transparent 45%),
          radial-gradient(circle at bottom left, rgb(127 101 239 / 0.12), transparent 45%),
          var(--cr-bg);
        color: var(--cr-text);
        font-family: var(--cr-font-sans);
      }

      .demo-mobile-stage * {
        box-sizing: border-box;
      }

      .phone-frame {
        position: relative;
        height: min(760px, calc(100vh - 32px));
        aspect-ratio: 9 / 16;
        max-width: calc(100vw - 32px);
        display: flex;
        flex-direction: column;
        background: var(--cr-bg);
        border: 2px solid var(--cr-border-strong);
        border-radius: 20px;
        box-shadow: var(--cr-shadow-md);
        overflow: hidden;
      }

      .phone-statusbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 18px 6px;
        background: var(--cr-surface);
        font-family: var(--cr-font-mono);
        font-size: 0.6875rem;
        color: var(--cr-text-muted);
      }

      .phone-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 16px 12px;
        background: var(--cr-surface);
        border-bottom: 1px solid var(--cr-border);
      }

      .phone-scroll {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .phone-screen {
        display: none;
        flex-direction: column;
        gap: 14px;
      }

      .phone-screen--active {
        display: flex;
      }

      .topic-row {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 4px;
      }

      .lesson-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .phone-tabbar {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        border-top: 1px solid var(--cr-border);
        background: var(--cr-surface);
        padding: 6px 8px 10px;
      }

      .phone-tab {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        padding: 6px 4px;
        border: none;
        border-radius: var(--cr-radius-sm);
        background: transparent;
        color: var(--cr-text-muted);
        font-family: var(--cr-font-display);
        font-size: 0.6875rem;
        cursor: pointer;
      }

      .phone-tab--active {
        color: var(--cr-accent-text);
        background: var(--cr-surface-elevated);
      }

      .phone-toast {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 60;
      }
    </style>

    <div class="phone-frame" role="region" aria-label="CR Learn 9:16 Mobile App">
      <div class="phone-statusbar">
        <span>09:41</span>
        <span>CR LEARN · 9:16</span>
        <span>5G 94%</span>
      </div>

      <header class="phone-header">
        <div style="display: flex; align-items: center; gap: 10px;">
          <cr-logo variant="mark" size="sm"></cr-logo>
          <div>
            <cr-heading level="1" size="sm">CR Learn</cr-heading>
            <cr-text size="xs" tone="muted" mono>14-day streak</cr-text>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <cr-icon-button id="notes-sheet-btn" label="Open lesson notes" size="sm" variant="ghost">✎</cr-icon-button>
          <cr-avatar name="Carlos Reyes" size="sm" shape="circle" status="online"></cr-avatar>
        </div>
      </header>

      <div class="phone-scroll">
        <!-- HOME SCREEN -->
        <section class="phone-screen phone-screen--active" data-screen="home">
          <cr-card variant="elevated" padding="md">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <cr-badge variant="mint" size="sm" dot>In Progress</cr-badge>
              <cr-text as="span" size="xs" tone="muted" mono>Module 02 / 04</cr-text>
            </div>
            <cr-heading level="2" size="md">Lit 3 & Design Systems</cr-heading>
            <cr-text size="xs" tone="secondary" style="margin: 6px 0 12px;">
              Build framework-agnostic UI primitives with Shadow DOM and CSS tokens.
            </cr-text>
            <cr-progress id="course-progress" label="Course completion" value="50" show-value></cr-progress>
            <div style="display: flex; gap: 8px; margin-top: 12px;">
              <cr-button id="resume-btn" variant="primary" size="sm" full-width style="flex: 1;">Resume lesson</cr-button>
              <cr-button id="quiz-btn" variant="outline" size="sm">Quiz</cr-button>
            </div>
          </cr-card>

          <cr-segmented-control id="course-filter" size="sm" full-width label="Filter courses"></cr-segmented-control>

          <div class="topic-row">
            <cr-tag size="sm" variant="outline" selectable selected>Web Components</cr-tag>
            <cr-tag size="sm" variant="outline" selectable>TypeScript</cr-tag>
            <cr-tag size="sm" variant="outline" selectable>WCAG</cr-tag>
            <cr-tag size="sm" variant="outline" selectable>Vite 8</cr-tag>
          </div>

          <cr-card variant="outlined" padding="sm" interactive>
            <div style="display: flex; justify-content: space-between; align-items: start; gap: 8px;">
              <div>
                <cr-heading level="3" size="sm">Accessible ARIA Patterns</cr-heading>
                <cr-text size="xs" tone="muted">8 lessons · 1h 45m</cr-text>
              </div>
              <cr-badge variant="violet" size="sm">New</cr-badge>
            </div>
          </cr-card>

          <cr-card variant="outlined" padding="sm" interactive>
            <div style="display: flex; justify-content: space-between; align-items: start; gap: 8px;">
              <div>
                <cr-heading level="3" size="sm">CSS Custom Properties at Scale</cr-heading>
                <cr-text size="xs" tone="muted">6 lessons · 1h 10m</cr-text>
              </div>
              <cr-badge variant="outline" size="sm">Saved</cr-badge>
            </div>
          </cr-card>
        </section>

        <!-- SYLLABUS SCREEN -->
        <section class="phone-screen" data-screen="syllabus">
          <div>
            <cr-heading level="2" size="lg">Course Syllabus</cr-heading>
            <cr-text size="xs" tone="muted">Check off completed lessons to update your progress.</cr-text>
          </div>

          <cr-accordion multiple>
            <cr-accordion-item heading="01 · Tokens & Theme Architecture" open>
              <div class="lesson-list">
                <cr-checkbox class="lesson-check" checked>Defining semantic dark/light tokens</cr-checkbox>
                <cr-checkbox class="lesson-check" checked>WCAG AA/AAA contrast pairs</cr-checkbox>
              </div>
            </cr-accordion-item>
            <cr-accordion-item heading="02 · Lit 3 Custom Elements" open>
              <div class="lesson-list">
                <cr-checkbox class="lesson-check">Reactive properties & reflection</cr-checkbox>
                <cr-checkbox class="lesson-check">Composed custom events & slots</cr-checkbox>
              </div>
            </cr-accordion-item>
            <cr-accordion-item heading="03 · Packaging & CEM">
              <div class="lesson-list">
                <cr-checkbox class="lesson-check">Vite library mode per-component entries</cr-checkbox>
                <cr-checkbox class="lesson-check">Generating custom-elements.json</cr-checkbox>
              </div>
            </cr-accordion-item>
          </cr-accordion>
        </section>

        <!-- PRACTICE SCREEN -->
        <section class="phone-screen" data-screen="practice">
          <cr-alert variant="success" heading="Interactive Lab">
            Inspect how <cr-code variant="accent">::part()</cr-code> exposes styling hooks safely.
          </cr-alert>
          <cr-code-block id="mobile-code" language="css" filename="theme.css"></cr-code-block>
          <cr-button id="practice-quiz-btn" variant="primary" size="sm">Take 1-question check</cr-button>
        </section>

        <!-- PROFILE SCREEN -->
        <section class="phone-screen" data-screen="profile">
          <div style="display: flex; align-items: center; gap: 12px;">
            <cr-avatar name="Carlos Reyes" size="lg" shape="circle" status="online"></cr-avatar>
            <div>
              <cr-heading level="2" size="md">Carlos Reyes</cr-heading>
              <cr-text size="xs" tone="accent" mono>DESIGN ENGINEER</cr-text>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;">
            <cr-stat label="Streak" value="14d" delta="+3d" trend="up" hint="Personal best"></cr-stat>
            <cr-stat label="Lessons" value="18" delta="+4" trend="up" hint="Top 5% learners"></cr-stat>
          </div>

          <cr-divider></cr-divider>
          <cr-switch checked>Download lessons over Wi-Fi</cr-switch>
          <cr-switch checked>Daily study reminder (20:00)</cr-switch>
          <cr-link href="#certificates" external>View verified certificates</cr-link>
        </section>
      </div>

      <nav class="phone-tabbar" aria-label="App navigation">
        <button type="button" class="phone-tab phone-tab--active" data-target="home">
          <span>⌂</span><span>Home</span>
        </button>
        <button type="button" class="phone-tab" data-target="syllabus">
          <span>☰</span><span>Syllabus</span>
        </button>
        <button type="button" class="phone-tab" data-target="practice">
          <span>&lt;/&gt;</span><span>Practice</span>
        </button>
        <button type="button" class="phone-tab" data-target="profile">
          <span>◉</span><span>Profile</span>
        </button>
      </nav>
    </div>

    <cr-drawer id="notes-drawer" heading="Lesson Notes" placement="bottom">
      <div style="display: flex; flex-direction: column; gap: 12px; max-width: 440px; margin: 0 auto; width: 100%;">
        <cr-textarea label="Personal notes" rows="3" placeholder="Write key takeaways from this lesson..."></cr-textarea>
        <cr-switch checked>Sync notes offline</cr-switch>
      </div>
      <cr-button id="save-notes-btn" slot="footer" variant="primary" size="sm">Save note</cr-button>
    </cr-drawer>

    <cr-dialog id="quiz-dialog" heading="Quick Knowledge Check">
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <cr-text size="sm">
          Which option allows a custom event inside Shadow DOM to be heard by host frameworks?
        </cr-text>
        <cr-radio-group id="quiz-radio" value="composed">
          <cr-radio value="composed">bubbles: true, composed: true</cr-radio>
          <cr-radio value="capture">capture: true only</cr-radio>
          <cr-radio value="passive">passive: true</cr-radio>
        </cr-radio-group>
      </div>
      <div slot="footer" style="display: flex; gap: 8px;">
        <cr-button id="quiz-cancel" variant="ghost" size="sm">Close</cr-button>
        <cr-button id="quiz-submit" variant="primary" size="sm">Submit answer</cr-button>
      </div>
    </cr-dialog>

    <div class="phone-toast">
      <cr-toast id="mobile-toast" variant="success" duration="2500"></cr-toast>
    </div>
  `;

  const toast = root.querySelector<CrToast>('#mobile-toast')!;
  const showToast = (msg: string, variant: 'info' | 'success' | 'warning' | 'danger' = 'success') => {
    toast.variant = variant;
    toast.textContent = msg;
    toast.show();
  };

  // Segmented control
  const courseFilter = root.querySelector<CrSegmentedControl>('#course-filter')!;
  courseFilter.options = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'saved', label: 'Saved' },
  ];
  courseFilter.value = 'all';

  // Code snippet
  root.querySelector<CrCodeBlock>('#mobile-code')!.code = `:root {
  --cr-accent: #33dfbd;
}

cr-button::part(base) {
  letter-spacing: 0.06em;
}`;

  // Bottom tab navigation
  const switchScreen = (target: string) => {
    root.querySelectorAll<HTMLElement>('.phone-screen').forEach((s) => {
      s.classList.toggle('phone-screen--active', s.dataset.screen === target);
    });
    root.querySelectorAll<HTMLButtonElement>('.phone-tab').forEach((b) => {
      b.classList.toggle('phone-tab--active', b.dataset.target === target);
    });
  };

  root.querySelectorAll<HTMLButtonElement>('.phone-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchScreen(btn.dataset.target!));
  });

  root.querySelector('#resume-btn')!.addEventListener('cr-click', () => switchScreen('syllabus'));

  // Dynamic course progress from checkboxes
  const progress = root.querySelector<CrProgress>('#course-progress')!;
  const syncProgress = () => {
    const checks = Array.from(root.querySelectorAll<CrCheckbox>('.lesson-check'));
    const done = checks.filter((c) => c.checked).length;
    progress.value = Math.round((done / checks.length) * 100);
  };
  syncProgress();
  root.querySelectorAll('.lesson-check').forEach((cb) => {
    cb.addEventListener('cr-change', () => {
      syncProgress();
      showToast(`Progress updated: ${progress.value}%`, 'info');
    });
  });

  // Bottom drawer & quiz dialog
  const drawer = root.querySelector<CrDrawer>('#notes-drawer')!;
  root.querySelector('#notes-sheet-btn')!.addEventListener('cr-click', () => drawer.show());
  root.querySelector('#save-notes-btn')!.addEventListener('cr-click', () => {
    drawer.hide();
    showToast('Lesson note saved');
  });

  const quizDialog = root.querySelector<CrDialog>('#quiz-dialog')!;
  root.querySelector('#quiz-btn')!.addEventListener('cr-click', () => quizDialog.show());
  root.querySelector('#practice-quiz-btn')!.addEventListener('cr-click', () => quizDialog.show());
  root.querySelector('#quiz-cancel')!.addEventListener('cr-click', () => quizDialog.hide());
  root.querySelector('#quiz-submit')!.addEventListener('cr-click', () => {
    const selected = (root.querySelector('#quiz-radio') as HTMLElement & { value: string }).value;
    quizDialog.hide();
    if (selected === 'composed') {
      showToast('Correct! Composed events cross Shadow DOM.');
    } else {
      showToast('Not quite — try bubbles + composed.', 'warning');
    }
  });

  return root;
}

export const Fullscreen: Story = {
  render: () => renderMobileCoursesApp(),
};
