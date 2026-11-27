import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '../index.js';
import type {
  CrButton,
  CrDialog,
  CrProgress,
  CrSegmentedControl,
  CrStat,
  CrToast,
} from '../index.js';

const meta: Meta = {
  title: 'Demos/Car Infotainment',
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
  },
};

export default meta;
type Story = StoryObj;

function renderCarInfotainment(): HTMLElement {
  const root = document.createElement('div');
  root.className = 'demo-car';

  root.innerHTML = `
    <style>
      .demo-car {
        display: grid;
        grid-template-rows: auto 1fr auto;
        height: 100vh;
        min-height: 620px;
        background: var(--cr-bg);
        color: var(--cr-text);
        font-family: var(--cr-font-sans);
        overflow: hidden;
      }

      .demo-car * {
        box-sizing: border-box;
      }

      .car-topbar {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: var(--cr-space-4);
        padding: var(--cr-space-3) var(--cr-space-6);
        background: var(--cr-surface);
        border-bottom: 1px solid var(--cr-border);
      }

      .car-topbar__cluster {
        display: flex;
        align-items: center;
        gap: var(--cr-space-3);
      }

      .car-topbar__cluster--center {
        justify-content: center;
      }

      .car-topbar__cluster--end {
        justify-content: flex-end;
      }

      .car-cockpit {
        display: grid;
        grid-template-columns: minmax(340px, 380px) minmax(0, 1fr);
        gap: var(--cr-space-5);
        padding: var(--cr-space-5) var(--cr-space-6);
        min-height: 0;
        overflow-y: auto;
      }

      .car-telemetry {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4);
      }

      .car-speedo {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        padding: var(--cr-space-5);
        border: 1px solid var(--cr-border-strong);
        border-radius: var(--cr-radius-md);
        background:
          linear-gradient(135deg, rgb(51 223 189 / 0.1), transparent 60%),
          var(--cr-surface);
      }

      .car-speedo__num {
        font-family: var(--cr-font-display);
        font-size: 3.5rem;
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.04em;
      }

      .car-stat-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--cr-space-3);
      }

      .car-main-panel {
        display: flex;
        flex-direction: column;
        gap: var(--cr-space-4);
        min-width: 0;
      }

      .car-map-mock {
        position: relative;
        min-height: 240px;
        border: 1px solid var(--cr-border-strong);
        border-radius: var(--cr-radius-md);
        background:
          linear-gradient(var(--cr-border) 1px, transparent 1px),
          linear-gradient(90deg, var(--cr-border) 1px, transparent 1px),
          var(--cr-surface);
        background-size: 32px 32px;
        padding: var(--cr-space-4);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: var(--cr-space-4);
        overflow: hidden;
      }

      .car-map-route {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        pointer-events: none;
      }

      .car-media-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--cr-space-4);
      }

      .car-climate-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--cr-space-4);
      }

      .car-dock {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: var(--cr-space-4);
        padding: var(--cr-space-3) var(--cr-space-6);
        background: var(--cr-surface);
        border-top: 1px solid var(--cr-border);
      }

      .car-dock__climate {
        display: flex;
        align-items: center;
        gap: var(--cr-space-3);
      }

      .car-dock__tires {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: var(--cr-space-2);
      }

      .car-toast-anchor {
        position: fixed;
        right: var(--cr-space-5);
        top: 64px;
        z-index: 60;
      }

      @media (max-width: 960px) {
        .car-topbar {
          grid-template-columns: 1fr;
          justify-items: start;
        }
        .car-topbar__cluster--center,
        .car-topbar__cluster--end {
          justify-content: flex-start;
        }
        .car-cockpit {
          grid-template-columns: 1fr;
        }
        .car-climate-grid {
          grid-template-columns: 1fr;
        }
        .car-dock {
          grid-template-columns: 1fr;
          justify-items: start;
        }
      }
    </style>

    <header class="car-topbar">
      <div class="car-topbar__cluster">
        <cr-logo variant="horizontal" size="sm"></cr-logo>
        <cr-badge variant="mint" size="sm" dot>CR-OS 4.0</cr-badge>
        <cr-badge variant="outline" size="sm">5G</cr-badge>
        <cr-badge variant="outline" size="sm">BT · Pixel 10</cr-badge>
      </div>

      <div class="car-topbar__cluster car-topbar__cluster--center">
        <cr-segmented-control id="drive-mode" size="sm" label="Drive mode"></cr-segmented-control>
      </div>

      <div class="car-topbar__cluster car-topbar__cluster--end">
        <cr-text as="span" size="sm" mono weight="bold">21.5°C</cr-text>
        <cr-divider orientation="vertical" style="height: 18px; align-self: center;"></cr-divider>
        <cr-text as="span" size="sm" mono>14:28</cr-text>
        <cr-avatar name="Carlos Reyes" size="sm" status="online"></cr-avatar>
      </div>
    </header>

    <main class="car-cockpit">
      <!-- LEFT TELEMETRY CLUSTER -->
      <section class="car-telemetry" aria-label="Vehicle telemetry">
        <div class="car-speedo">
          <div>
            <cr-text size="xs" tone="muted" mono>GEAR · DRIVE</cr-text>
            <div class="car-speedo__num">68</div>
            <cr-text size="xs" tone="accent" mono>KM/H · CRUISE SET</cr-text>
          </div>
          <div style="text-align: right; display: flex; flex-direction: column; gap: 6px; align-items: flex-end;">
            <cr-badge id="mode-badge" variant="mint">COMFORT</cr-badge>
            <cr-text size="xs" tone="muted" mono>P  R  N  <strong style="color: var(--cr-accent-text);">D</strong></cr-text>
          </div>
        </div>

        <cr-card variant="outlined" padding="md">
          <cr-progress id="battery-bar" label="HV Battery · 412 km est." value="82" show-value></cr-progress>
          <div style="display: flex; justify-content: space-between; margin-top: 10px;">
            <cr-text size="xs" tone="muted" mono>Regen: High</cr-text>
            <cr-text size="xs" tone="accent" mono>240 kW Peak</cr-text>
          </div>
        </cr-card>

        <div class="car-stat-grid">
          <cr-stat id="car-range" label="Range" value="412" delta="+18 km" trend="up" hint="km estimated"></cr-stat>
          <cr-stat id="car-eff" label="Efficiency" value="15.4" delta="Optimal" trend="neutral" hint="kWh / 100 km"></cr-stat>
        </div>

        <cr-alert variant="warning" heading="Supercharger ahead · 14 km" dismissible>
          6 of 8 stalls available. Preconditioning battery automatically.
        </cr-alert>
      </section>

      <!-- RIGHT INFOTAINMENT WORKSPACE -->
      <section class="car-main-panel">
        <cr-tabs active="navigation">
          <cr-tab slot="tab" panel="navigation">Navigation</cr-tab>
          <cr-tab slot="tab" panel="media">Media & Audio</cr-tab>
          <cr-tab slot="tab" panel="climate">Cabin Climate</cr-tab>
          <cr-tab slot="tab" panel="vehicle">Vehicle & ADAS</cr-tab>

          <cr-tab-panel name="navigation">
            <div style="display: flex; flex-direction: column; gap: 14px;">
              <div class="car-map-mock">
                <svg class="car-map-route" viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M 40 185 L 180 185 L 250 110 L 420 110 L 520 45"
                    fill="none"
                    stroke="var(--cr-accent, #33dfbd)"
                    stroke-width="4"
                    stroke-linecap="square"
                  />
                  <circle cx="40" cy="185" r="7" fill="var(--cr-accent, #33dfbd)" />
                  <circle cx="520" cy="45" r="7" fill="var(--cr-secondary, #7f65ef)" />
                </svg>

                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: start; gap: 12px; position: relative;">
                  <cr-card variant="elevated" padding="sm">
                    <cr-text size="xs" tone="accent" mono>NEXT TURN · 450 M</cr-text>
                    <cr-heading level="3" size="md">Av. Reforma Norte →</cr-heading>
                  </cr-card>
                  <cr-badge id="eta-badge" variant="mint">ETA 14:46 · 18 min</cr-badge>
                </div>

                <div style="display: flex; gap: 8px; flex-wrap: wrap; position: relative;">
                  <cr-tag class="route-preset" variant="mint" selectable selected>Office HQ (18m)</cr-tag>
                  <cr-tag class="route-preset" variant="outline" selectable>Home (26m)</cr-tag>
                  <cr-tag class="route-preset" variant="outline" selectable>Supercharger (11m)</cr-tag>
                </div>
              </div>
            </div>
          </cr-tab-panel>

          <cr-tab-panel name="media">
            <div style="display: flex; flex-direction: column; gap: 16px;">
              <cr-card variant="outlined" padding="md">
                <div class="car-media-row">
                  <div style="display: flex; align-items: center; gap: 14px;">
                    <cr-avatar initials="SYN" size="lg"></cr-avatar>
                    <div>
                      <cr-badge variant="violet" size="sm">Lossless 24-bit</cr-badge>
                      <cr-heading level="3" size="lg" style="margin-top: 4px;">Midnight Telemetry</cr-heading>
                      <cr-text size="xs" tone="muted">Neon Grid · CR Drive Session</cr-text>
                    </div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <cr-icon-button id="prev-track" label="Previous track" variant="outline">⏮</cr-icon-button>
                    <cr-button id="play-toggle" variant="primary" size="sm">Pause</cr-button>
                    <cr-icon-button id="next-track" label="Next track" variant="outline">⏭</cr-icon-button>
                  </div>
                </div>
                <div style="margin-top: 16px;">
                  <cr-progress id="track-progress" label="02:14 / 03:48" value="58"></cr-progress>
                </div>
              </cr-card>

              <div class="car-climate-grid">
                <cr-card variant="outlined" padding="md">
                  <cr-slider id="volume-slider" label="Cabin Audio Volume" min="0" max="100" step="5" value="65" unit="%"></cr-slider>
                </cr-card>
                <cr-card variant="outlined" padding="md">
                  <cr-radio-group label="Sound Stage Equalizer" orientation="horizontal" value="studio">
                    <cr-radio value="studio">Studio</cr-radio>
                    <cr-radio value="bass">Bass+</cr-radio>
                    <cr-radio value="vocal">Vocal</cr-radio>
                  </cr-radio-group>
                </cr-card>
              </div>
            </div>
          </cr-tab-panel>

          <cr-tab-panel name="climate">
            <div class="car-climate-grid">
              <cr-card variant="outlined" padding="md">
                <div style="display: flex; flex-direction: column; gap: 16px;">
                  <cr-slider id="temp-driver" label="Driver Zone" min="16" max="28" step="0.5" value="21" unit="°C"></cr-slider>
                  <cr-slider id="temp-pass" label="Passenger Zone" min="16" max="28" step="0.5" value="22" unit="°C"></cr-slider>
                  <cr-slider id="fan-speed" label="Fan Speed" min="1" max="7" step="1" value="3"></cr-slider>
                </div>
              </cr-card>
              <cr-card variant="outlined" padding="md">
                <div style="display: flex; flex-direction: column; gap: 14px;">
                  <cr-heading level="4" size="sm">Comfort Controls</cr-heading>
                  <cr-switch checked>Sync dual climate zones</cr-switch>
                  <cr-switch checked>Driver heated seat</cr-switch>
                  <cr-switch>Steering wheel warmer</cr-switch>
                  <cr-switch checked>HEPA cabin recirculation</cr-switch>
                </div>
              </cr-card>
            </div>
          </cr-tab-panel>

          <cr-tab-panel name="vehicle">
            <div class="car-climate-grid">
              <cr-card variant="outlined" padding="md">
                <div style="display: flex; flex-direction: column; gap: 14px;">
                  <cr-heading level="4" size="sm">Driver Assistance</cr-heading>
                  <cr-switch checked>Adaptive Cruise Control</cr-switch>
                  <cr-switch checked>Lane Centering Assist</cr-switch>
                  <cr-switch checked>One-Pedal Regen Braking</cr-switch>
                  <cr-switch>Sentry Perimeter Recording</cr-switch>
                </div>
              </cr-card>
              <cr-card variant="outlined" padding="md">
                <div style="display: flex; flex-direction: column; gap: 12px;">
                  <cr-heading level="4" size="sm">System & OTA</cr-heading>
                  <cr-text size="xs" tone="muted">Firmware: CR-OS 2026.11.4 · All sensors nominal.</cr-text>
                  <cr-slider label="Ambient Strip Brightness" min="0" max="100" step="10" value="70" unit="%"></cr-slider>
                  <cr-button id="diag-btn" variant="outline" size="sm">Run vehicle diagnostics</cr-button>
                </div>
              </cr-card>
            </div>
          </cr-tab-panel>
        </cr-tabs>
      </section>
    </main>

    <footer class="car-dock">
      <div class="car-dock__climate">
        <cr-popover placement="top" align="start" label="Quick climate presets">
          <cr-button slot="trigger" size="sm" variant="outline">Climate · 21°C</cr-button>
          <div style="display: flex; flex-direction: column; gap: 8px; width: 200px;">
            <cr-text size="xs" weight="bold" mono>Quick Presets</cr-text>
            <cr-button class="climate-preset" size="sm" variant="secondary">Defrost Max</cr-button>
            <cr-button class="climate-preset" size="sm" variant="secondary">Camp Mode</cr-button>
            <cr-button class="climate-preset" size="sm" variant="secondary">Pet Comfort</cr-button>
          </div>
        </cr-popover>
        <cr-tooltip content="Voice command shortcut" placement="top">
          <cr-kbd>MIC</cr-kbd>
        </cr-tooltip>
      </div>

      <div class="car-dock__tires">
        <cr-badge variant="outline" size="sm">FL 42 PSI</cr-badge>
        <cr-badge variant="outline" size="sm">FR 42 PSI</cr-badge>
        <cr-badge variant="outline" size="sm">RL 41 PSI</cr-badge>
        <cr-badge variant="outline" size="sm">RR 42 PSI</cr-badge>
      </div>

      <div style="display: flex; align-items: center; gap: 8px;">
        <cr-button id="dock-diag-btn" size="sm" variant="ghost">Diagnostics</cr-button>
      </div>
    </footer>

    <cr-dialog id="diag-dialog" heading="Vehicle Diagnostics">
      <div style="display: flex; flex-direction: column; gap: 14px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <cr-spinner size="sm"></cr-spinner>
          <cr-text size="sm">Verifying battery thermal loop and radar calibration...</cr-text>
        </div>
        <cr-progress label="Self-check status" indeterminate></cr-progress>
      </div>
      <cr-button id="diag-close" slot="footer" variant="primary" size="sm">Done</cr-button>
    </cr-dialog>

    <div class="car-toast-anchor">
      <cr-toast id="car-toast" variant="info" duration="2200"></cr-toast>
    </div>
  `;

  const toast = root.querySelector<CrToast>('#car-toast')!;
  const showToast = (msg: string, variant: 'info' | 'success' | 'warning' | 'danger' = 'info') => {
    toast.variant = variant;
    toast.textContent = msg;
    toast.show();
  };

  // Drive mode segmented control
  const modeTelemetry: Record<string, { badge: string; range: string; eff: string }> = {
    eco: { badge: 'ECO', range: '446', eff: '13.8' },
    comfort: { badge: 'COMFORT', range: '412', eff: '15.4' },
    sport: { badge: 'SPORT', range: '368', eff: '18.9' },
    track: { badge: 'TRACK', range: '310', eff: '23.2' },
  };

  const driveMode = root.querySelector<CrSegmentedControl>('#drive-mode')!;
  driveMode.options = [
    { value: 'eco', label: 'Eco' },
    { value: 'comfort', label: 'Comfort' },
    { value: 'sport', label: 'Sport' },
    { value: 'track', label: 'Track' },
  ];
  driveMode.value = 'comfort';
  driveMode.addEventListener('cr-change', (e: Event) => {
    const mode = (e as CustomEvent<{ value: string }>).detail.value;
    const data = modeTelemetry[mode];
    root.querySelector('#mode-badge')!.textContent = data.badge;
    root.querySelector<CrStat>('#car-range')!.value = data.range;
    root.querySelector<CrStat>('#car-eff')!.value = data.eff;
    showToast(`Drive mode switched to ${data.badge}`, 'success');
  });

  // Route presets
  const etaMap: Record<string, string> = {
    'Office HQ (18m)': 'ETA 14:46 · 18 min',
    'Home (26m)': 'ETA 14:54 · 26 min',
    'Supercharger (11m)': 'ETA 14:39 · 11 min',
  };
  root.querySelectorAll('.route-preset').forEach((tag) => {
    tag.addEventListener('cr-select', () => {
      const label = tag.textContent?.trim() ?? '';
      root.querySelector('#eta-badge')!.textContent = etaMap[label] ?? 'ETA updated';
      showToast(`Route updated: ${label}`);
    });
  });

  // Media play/pause
  let playing = true;
  const playBtn = root.querySelector<CrButton>('#play-toggle')!;
  const trackProgress = root.querySelector<CrProgress>('#track-progress')!;
  playBtn.addEventListener('cr-click', () => {
    playing = !playing;
    playBtn.textContent = playing ? 'Pause' : 'Play';
    if (playing) {
      trackProgress.value = Math.min(100, trackProgress.value + 5);
    }
    showToast(playing ? 'Playback resumed' : 'Playback paused');
  });

  root.querySelector('#prev-track')!.addEventListener('cr-click', () => {
    trackProgress.value = 0;
    showToast('Restarted track');
  });
  root.querySelector('#next-track')!.addEventListener('cr-click', () => {
    trackProgress.value = 12;
    showToast('Skipped to next track');
  });

  // Climate presets & diagnostics modal
  root.querySelectorAll('.climate-preset').forEach((btn) => {
    btn.addEventListener('cr-click', () => {
      showToast(`${btn.textContent?.trim()} activated`, 'success');
    });
  });

  const diagDialog = root.querySelector<CrDialog>('#diag-dialog')!;
  root.querySelector('#diag-btn')!.addEventListener('cr-click', () => diagDialog.show());
  root.querySelector('#dock-diag-btn')!.addEventListener('cr-click', () => diagDialog.show());
  root.querySelector('#diag-close')!.addEventListener('cr-click', () => {
    diagDialog.hide();
    showToast('Diagnostics complete: all systems nominal', 'success');
  });

  return root;
}

export const Fullscreen: Story = {
  render: () => renderCarInfotainment(),
};
