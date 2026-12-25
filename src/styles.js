export const STYLES = `
.flower-layout-root {
  --fl-bg: var(--dsw-alias-bg-base, #f6f7f9);
  --fl-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --fl-surface-2: var(--dsw-alias-bg-layer-2, #f1f3f6);
  --fl-border: var(--dsw-alias-border-l1, rgba(20, 32, 48, 0.1));
  --fl-border-strong: var(--dsw-alias-border-l2, rgba(20, 32, 48, 0.2));
  --fl-text: var(--dsw-alias-label-primary, #172130);
  --fl-muted: var(--dsw-alias-label-secondary, #657084);
  --fl-brand: var(--dsw-alias-brand-primary, #2b6be6);
  --fl-success: var(--dsw-alias-state-success-primary, #168a5b);
  --fl-warn: var(--dsw-alias-state-warn-primary, #c9770a);
  --fl-error: var(--dsw-alias-state-error-primary, #cf3f3f);
  --fl-idle: var(--dsw-alias-state-idle-primary, #8b97a8);
  --fl-shadow: 0 12px 34px color-mix(in srgb, var(--fl-text) 7%, transparent);
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  background: var(--fl-bg);
  color: var(--fl-text);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
.flower-layout-root * {
  box-sizing: border-box;
}
.flower-layout-root button,
.flower-layout-root input,
.flower-layout-root select {
  font-family: inherit;
}
.flower-layout-root .fl-shell {
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px 28px 48px;
}
.flower-layout-root .fl-hero {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding: 26px 28px;
  border: 1px solid var(--fl-border);
  border-radius: 22px;
  background:
    radial-gradient(circle at 88% 10%, color-mix(in srgb, var(--fl-success) 15%, transparent), transparent 42%),
    linear-gradient(132deg, color-mix(in srgb, var(--fl-brand) 11%, var(--fl-surface)) 0%, var(--fl-surface) 54%, color-mix(in srgb, var(--fl-success) 9%, var(--fl-surface)) 100%);
  box-shadow: var(--fl-shadow);
}
.flower-layout-root .fl-hero::after {
  content: "";
  position: absolute;
  right: -54px;
  bottom: -92px;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  border: 26px solid color-mix(in srgb, var(--fl-brand) 7%, transparent);
  pointer-events: none;
}
.flower-layout-root .fl-hero-main {
  position: relative;
  z-index: 1;
  min-width: 0;
}
.flower-layout-root .fl-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--fl-brand);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
}
.flower-layout-root .fl-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 14%, transparent);
}
.flower-layout-root .fl-hero h1 {
  margin: 9px 0 6px;
  color: var(--fl-text);
  font-size: clamp(24px, 2.8vw, 32px);
  line-height: 1.24;
  font-weight: 760;
  letter-spacing: -0.02em;
}
.flower-layout-root .fl-hero p {
  margin: 0;
  max-width: 680px;
  color: var(--fl-muted);
  font-size: 13.5px;
  line-height: 1.7;
}
.flower-layout-root .fl-hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.flower-layout-root .fl-hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border: 1px solid var(--fl-border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--fl-surface) 76%, transparent);
  color: var(--fl-muted);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.6;
}
.flower-layout-root .fl-hero-badge.fl-badge-warn {
  border-color: color-mix(in srgb, var(--fl-warn) 34%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 9%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-hero-badge.fl-badge-good {
  border-color: color-mix(in srgb, var(--fl-success) 30%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-success) 8%, var(--fl-surface));
  color: var(--fl-success);
}
.flower-layout-root .fl-btn {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: var(--fl-text);
  font-size: 13.5px;
  font-weight: 650;
  line-height: 1.4;
  cursor: pointer;
  transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease, opacity 0.16s ease, filter 0.16s ease;
}
.flower-layout-root .fl-btn:focus-visible,
.flower-layout-root .fl-select:focus-visible,
.flower-layout-root .fl-input:focus-visible,
.flower-layout-root .fl-details summary:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: 2px;
}
.flower-layout-root .fl-btn-ghost {
  flex: 0 0 auto;
  background: color-mix(in srgb, var(--fl-surface) 82%, transparent);
  border-color: var(--fl-border-strong);
  white-space: nowrap;
}
.flower-layout-root .fl-btn-ghost:hover {
  background: var(--fl-surface);
  border-color: color-mix(in srgb, var(--fl-brand) 42%, var(--fl-border-strong));
}
.flower-layout-root .fl-btn-primary {
  width: 100%;
  margin-top: 18px;
  padding: 12px 18px;
  background: var(--fl-brand);
  color: var(--fl-surface);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--fl-brand) 24%, transparent);
}
.flower-layout-root .fl-btn-primary:hover:not(:disabled) {
  filter: brightness(1.06);
  transform: translateY(-1px);
}
.flower-layout-root .fl-btn-primary:active:not(:disabled) {
  transform: translateY(0);
}
.flower-layout-root .fl-btn:disabled {
  cursor: wait;
  opacity: 0.7;
  box-shadow: none;
}
.flower-layout-root .fl-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: fl-spin 0.8s linear infinite;
}
@keyframes fl-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .flower-layout-root .fl-spinner { animation-duration: 2s; }
  .flower-layout-root .fl-btn { transition: none; }
}
.flower-layout-root .fl-layout {
  display: grid;
  grid-template-columns: minmax(300px, 370px) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
  margin-top: 20px;
}
.flower-layout-root .fl-panel,
.flower-layout-root .fl-card {
  border: 1px solid var(--fl-border);
  border-radius: 18px;
  background: var(--fl-surface);
  box-shadow: 0 5px 18px color-mix(in srgb, var(--fl-text) 4%, transparent);
}
.flower-layout-root .fl-panel {
  padding: 20px;
}
.flower-layout-root .fl-form-section + .fl-form-section {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--fl-border);
}
.flower-layout-root .fl-step-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 13px;
}
.flower-layout-root .fl-step-no {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 27px;
  height: 27px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 30%, transparent);
  border-radius: 9px;
  background: color-mix(in srgb, var(--fl-brand) 10%, var(--fl-surface));
  color: var(--fl-brand);
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-step-title {
  margin: 0;
  color: var(--fl-text);
  font-size: 15.5px;
  font-weight: 720;
  line-height: 1.4;
}
.flower-layout-root .fl-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.flower-layout-root .fl-field {
  display: block;
  min-width: 0;
}
.flower-layout-root .fl-field + .fl-field {
  margin-top: 11px;
}
.flower-layout-root .fl-grid-2 .fl-field + .fl-field {
  margin-top: 0;
}
.flower-layout-root .fl-field-label {
  display: block;
  margin-bottom: 6px;
  color: var(--fl-muted);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
}
.flower-layout-root .fl-select,
.flower-layout-root .fl-input {
  display: block;
  width: 100%;
  height: 38px;
  padding: 7px 10px;
  border: 1px solid var(--fl-border-strong);
  border-radius: 10px;
  background: var(--fl-bg);
  color: var(--fl-text);
  font-size: 13px;
  line-height: 1.4;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-select {
  padding-right: 28px;
  cursor: pointer;
}
.flower-layout-root .fl-input {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.flower-layout-root .fl-select:hover,
.flower-layout-root .fl-input:hover {
  border-color: color-mix(in srgb, var(--fl-brand) 38%, var(--fl-border-strong));
}
.flower-layout-root .fl-select:focus,
.flower-layout-root .fl-input:focus {
  outline: none;
  border-color: var(--fl-brand);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--fl-brand) 14%, transparent);
}
.flower-layout-root .fl-select:disabled,
.flower-layout-root .fl-input:disabled {
  cursor: wait;
  opacity: 0.62;
}
.flower-layout-root .fl-stock-control {
  position: relative;
  min-width: 0;
}
.flower-layout-root .fl-stock-control .fl-field-label {
  padding-right: 62px;
}
.flower-layout-root .fl-unlimited-toggle {
  position: absolute;
  top: -4px;
  right: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  height: 24px;
  padding: 0 9px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 28%, var(--fl-border-strong));
  border-radius: 999px;
  background: var(--fl-surface);
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-unlimited-toggle:hover:not(:disabled) {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 10%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-unlimited-toggle[aria-pressed="true"] {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 14%, var(--fl-surface));
  color: var(--fl-brand);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-brand) 10%, transparent);
}
.flower-layout-root .fl-unlimited-toggle:focus-visible {
  outline: none;
  border-color: var(--fl-brand);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--fl-brand) 18%, transparent);
}
.flower-layout-root .fl-unlimited-toggle:disabled {
  cursor: wait;
  opacity: 0.62;
}
.flower-layout-root .fl-unlimited-value {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 7px 10px;
  border: 1px dashed var(--fl-brand);
  border-radius: 10px;
  background: color-mix(in srgb, var(--fl-brand) 7%, var(--fl-bg));
  color: var(--fl-brand);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
}
.flower-layout-root .fl-unlimited-value small {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
}
.flower-layout-root .fl-recipe-preview {
  margin-top: 12px;
  padding: 13px 14px;
  border: 1px solid var(--fl-border);
  border-radius: 14px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-recipe-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
}
.flower-layout-root .fl-recipe-flower {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--fl-text);
  font-size: 13px;
  font-weight: 720;
}
.flower-layout-root .fl-recipe-flower small {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 500;
}
.flower-layout-root .fl-quality-badge {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  padding: 2px 8px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 28%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--fl-brand) 9%, var(--fl-surface));
  color: var(--fl-brand);
  font-size: 11px;
  font-weight: 700;
  line-height: 1.6;
}
.flower-layout-root .fl-formula {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 7px;
}
.flower-layout-root .fl-token {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.6;
  white-space: nowrap;
}
.flower-layout-root .fl-token-a {
  border-color: color-mix(in srgb, var(--fl-brand) 34%, transparent);
  background: color-mix(in srgb, var(--fl-brand) 13%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-token-b {
  border-color: color-mix(in srgb, var(--fl-warn) 36%, transparent);
  background: color-mix(in srgb, var(--fl-warn) 12%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-token-target {
  border-color: color-mix(in srgb, var(--fl-success) 36%, transparent);
  background: color-mix(in srgb, var(--fl-success) 12%, var(--fl-surface));
  color: var(--fl-success);
}
.flower-layout-root .fl-formula-arrow {
  color: var(--fl-muted);
  font-size: 12px;
  font-weight: 600;
}
.flower-layout-root .fl-formula-note {
  margin: 7px 0 0;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.6;
}
.flower-layout-root .fl-availability {
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--fl-brand) 20%, var(--fl-border));
  border-radius: 12px;
  background: color-mix(in srgb, var(--fl-brand) 6%, var(--fl-surface));
  color: var(--fl-muted);
  font-size: 12px;
  line-height: 1.65;
}
.flower-layout-root .fl-availability strong {
  color: var(--fl-brand);
  font-weight: 720;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-availability.fl-insufficient {
  border-color: color-mix(in srgb, var(--fl-warn) 34%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 8%, var(--fl-surface));
}
.flower-layout-root .fl-availability.fl-insufficient strong {
  color: var(--fl-warn);
}
.flower-layout-root .fl-save-note {
  margin: 10px 0 0;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.6;
  text-align: center;
}
.flower-layout-root .fl-aside-note {
  margin-top: 14px;
  padding: 12px 14px;
  border: 1px solid var(--fl-border);
  border-radius: 14px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-aside-note strong {
  display: block;
  margin-bottom: 3px;
  color: var(--fl-text);
  font-size: 12.5px;
  font-weight: 720;
}
.flower-layout-root .fl-aside-note p {
  margin: 0;
  color: var(--fl-muted);
  font-size: 12px;
  line-height: 1.65;
}
.flower-layout-root .fl-results {
  min-width: 0;
}
.flower-layout-root .fl-alert {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 12px;
  padding: 10px 13px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  font-size: 12.5px;
  line-height: 1.6;
}
.flower-layout-root .fl-alert-warn {
  border-color: color-mix(in srgb, var(--fl-warn) 36%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 8%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-alert-error {
  border-color: color-mix(in srgb, var(--fl-error) 36%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-error) 8%, var(--fl-surface));
  color: var(--fl-error);
}
.flower-layout-root .fl-result-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-section-kicker {
  margin-bottom: 3px;
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
}
.flower-layout-root .fl-result-head h2 {
  margin: 0;
  color: var(--fl-text);
  font-size: 20px;
  font-weight: 760;
  line-height: 1.35;
  letter-spacing: -0.015em;
}
.flower-layout-root .fl-result-recipe {
  margin: 4px 0 0;
  color: var(--fl-muted);
  font-size: 12.5px;
  line-height: 1.55;
}
.flower-layout-root .fl-plan-pill {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  margin-top: 2px;
  padding: 3px 9px;
  border: 1px solid var(--fl-border);
  border-radius: 999px;
  background: var(--fl-surface-2);
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
}
/* 手动页的两种状态文案叠在同一格取最大宽度，重算前后标题栏高度和宽度都不变。 */
.flower-layout-root .fl-manual-status-pill {
  display: inline-grid;
  align-items: center;
}
.flower-layout-root .fl-manual-status-copy {
  grid-area: 1 / 1;
  display: inline-flex;
  align-items: center;
  justify-self: end;
  gap: 6px;
}
.flower-layout-root .fl-manual-status-copy.is-hidden {
  visibility: hidden;
}
.flower-layout-root .fl-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-stat {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 122px;
  padding: 15px 16px 13px;
  overflow: hidden;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background: var(--fl-surface);
  box-shadow: 0 5px 16px color-mix(in srgb, var(--fl-text) 4%, transparent);
}
.flower-layout-root .fl-stat-target {
  border-color: color-mix(in srgb, var(--fl-success) 34%, var(--fl-border));
  background: linear-gradient(145deg, color-mix(in srgb, var(--fl-success) 12%, var(--fl-surface)) 0%, var(--fl-surface) 78%);
}
.flower-layout-root .fl-stat-target::after {
  content: "";
  position: absolute;
  right: -22px;
  bottom: -26px;
  width: 94px;
  height: 94px;
  border-radius: 50%;
  border: 15px solid color-mix(in srgb, var(--fl-success) 10%, transparent);
  pointer-events: none;
}
.flower-layout-root .fl-stat-label {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--fl-muted);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.45;
}
.flower-layout-root .fl-stat-label-mark {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--fl-brand);
  flex: 0 0 auto;
}
.flower-layout-root .fl-stat-target .fl-stat-label-mark {
  background: var(--fl-success);
}
.flower-layout-root .fl-stat-value {
  position: relative;
  z-index: 1;
  margin-top: 7px;
  color: var(--fl-text);
  font-size: clamp(26px, 2.3vw, 33px);
  font-weight: 760;
  line-height: 1.15;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-stat-target .fl-stat-value {
  color: var(--fl-success);
}
.flower-layout-root .fl-stat-unit {
  margin-left: 4px;
  color: var(--fl-muted);
  font-size: 12.5px;
  font-weight: 550;
  letter-spacing: 0;
}
.flower-layout-root .fl-stat-sub {
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: 8px;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-substats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-mini {
  min-width: 0;
  padding: 9px 11px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-mini-label {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.flower-layout-root .fl-mini-value {
  margin-top: 2px;
  color: var(--fl-text);
  font-size: 15px;
  font-weight: 720;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-mini-value small {
  margin-left: 2px;
  color: var(--fl-muted);
  font-size: 10.5px;
  font-weight: 500;
}
.flower-layout-root .fl-board-card,
.flower-layout-root .fl-hints-card {
  margin-bottom: 12px;
  padding: 17px 18px 16px;
}
.flower-layout-root .fl-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 12px;
}
.flower-layout-root .fl-card-title {
  margin: 0;
  color: var(--fl-text);
  font-size: 15px;
  font-weight: 730;
  line-height: 1.45;
}
.flower-layout-root .fl-card-note {
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.5;
}
.flower-layout-root .fl-board-shell {
  width: 100%;
  margin: 0 auto;
  overflow-x: auto;
  padding: 2px 0 4px;
}
.flower-layout-root .fl-grid {
  display: grid;
  grid-template-columns: repeat(var(--fl-cols), minmax(28px, 1fr));
  gap: 4px;
  width: 100%;
  padding: 10px;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-cell {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1 / 1;
  min-width: 0;
  border-radius: 9px;
  font-size: 12.5px;
  font-weight: 720;
  line-height: 1;
  text-align: center;
  user-select: none;
}
.flower-layout-root .fl-cell-empty {
  border: 1px dashed var(--fl-border-strong);
  background: var(--fl-surface);
  color: var(--fl-idle);
  font-size: 15px;
  font-weight: 400;
  opacity: 0.78;
}
.flower-layout-root .fl-cell-ring {
  border: 1px dashed var(--fl-border);
  background: color-mix(in srgb, var(--fl-bg) 48%, transparent);
  color: var(--fl-idle);
  font-size: 14px;
  font-weight: 400;
  opacity: 0.62;
}
.flower-layout-root .fl-cell-a,
.flower-layout-root .fl-cell-b {
  border: 1px solid transparent;
  padding: 2px;
}
.flower-layout-root .fl-cell-a {
  border-color: color-mix(in srgb, var(--fl-brand) 50%, transparent);
  background: color-mix(in srgb, var(--fl-brand) 16%, var(--fl-surface));
  color: var(--fl-brand);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--fl-brand) 8%, transparent);
}
.flower-layout-root .fl-cell-b {
  border-color: color-mix(in srgb, var(--fl-warn) 52%, transparent);
  background: color-mix(in srgb, var(--fl-warn) 15%, var(--fl-surface));
  color: var(--fl-warn);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--fl-warn) 8%, transparent);
}
.flower-layout-root .fl-cell-a::after,
.flower-layout-root .fl-cell-b::after {
  content: "";
  position: absolute;
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.6;
}
.flower-layout-root .fl-plant-label {
  position: relative;
  z-index: 1;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.flower-layout-root .fl-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 16px;
  margin-top: 11px;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.5;
}
.flower-layout-root .fl-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.flower-layout-root .fl-legend-swatch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1px solid var(--fl-border-strong);
  background: var(--fl-surface);
  color: var(--fl-idle);
  font-size: 11px;
  line-height: 1;
}
.flower-layout-root .fl-legend-swatch.fl-legend-a {
  border-color: color-mix(in srgb, var(--fl-brand) 50%, transparent);
  background: color-mix(in srgb, var(--fl-brand) 22%, var(--fl-surface));
}
.flower-layout-root .fl-legend-swatch.fl-legend-b {
  border-color: color-mix(in srgb, var(--fl-warn) 52%, transparent);
  background: color-mix(in srgb, var(--fl-warn) 22%, var(--fl-surface));
}
.flower-layout-root .fl-legend-swatch.fl-legend-ring {
  border-style: dashed;
  border-color: var(--fl-border);
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-hints {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.flower-layout-root .fl-hint {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
  color: var(--fl-text);
  font-size: 12.5px;
  line-height: 1.7;
}
.flower-layout-root .fl-hint-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 20px;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--fl-brand) 13%, var(--fl-surface));
  color: var(--fl-brand);
  font-size: 11px;
  font-weight: 760;
  line-height: 1;
}
.flower-layout-root .fl-hint-warn {
  border-color: color-mix(in srgb, var(--fl-warn) 28%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-warn) 6%, var(--fl-surface));
}
.flower-layout-root .fl-hint-warn .fl-hint-icon {
  background: color-mix(in srgb, var(--fl-warn) 15%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-hint-good {
  border-color: color-mix(in srgb, var(--fl-success) 28%, var(--fl-border));
  background: color-mix(in srgb, var(--fl-success) 6%, var(--fl-surface));
}
.flower-layout-root .fl-hint-good .fl-hint-icon {
  background: color-mix(in srgb, var(--fl-success) 14%, var(--fl-surface));
  color: var(--fl-success);
}
.flower-layout-root .fl-details {
  margin-bottom: 12px;
  overflow: hidden;
}
.flower-layout-root .fl-details summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  color: var(--fl-text);
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.5;
  cursor: pointer;
  list-style: none;
}
.flower-layout-root .fl-details summary::-webkit-details-marker {
  display: none;
}
.flower-layout-root .fl-details summary:hover {
  background: color-mix(in srgb, var(--fl-surface-2) 64%, transparent);
}
.flower-layout-root .fl-details-chevron {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  margin-right: 3px;
  border-right: 1.7px solid var(--fl-muted);
  border-bottom: 1.7px solid var(--fl-muted);
  transform: rotate(45deg);
  transition: transform 0.16s ease;
}
.flower-layout-root .fl-details[open] .fl-details-chevron {
  transform: rotate(225deg);
}
.flower-layout-root .fl-details-body {
  padding: 0 18px 17px;
  border-top: 1px solid var(--fl-border);
}
.flower-layout-root .fl-method-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding-top: 14px;
}
.flower-layout-root .fl-method-block {
  padding: 11px 13px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-method-block h4 {
  margin: 0 0 4px;
  color: var(--fl-text);
  font-size: 12.3px;
  font-weight: 720;
  line-height: 1.5;
}
.flower-layout-root .fl-method-block p {
  margin: 0;
  color: var(--fl-muted);
  font-size: 11.8px;
  line-height: 1.7;
}
.flower-layout-root .fl-method-block strong {
  color: var(--fl-text);
  font-weight: 680;
}
.flower-layout-root .fl-source {
  margin: 4px 2px 0;
  padding-top: 13px;
  border-top: 1px solid var(--fl-border);
  color: var(--fl-muted);
  font-size: 11.3px;
  line-height: 1.7;
}
.flower-layout-root .fl-source strong {
  color: var(--fl-text);
  font-weight: 650;
}
.flower-layout-root .fl-source a {
  color: var(--fl-brand);
  text-decoration: none;
}
.flower-layout-root .fl-source a:hover {
  text-decoration: underline;
}
.flower-layout-root .fl-loading-note {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  color: var(--fl-brand);
  font-size: 12px;
  line-height: 1.5;
}

/* ── 功能页签：自动排阵 / 手动摆放 ───────────────────────────── */
.flower-layout-root .fl-view-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
  max-width: 100%;
  margin-top: 16px;
  padding: 5px;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background: color-mix(in srgb, var(--fl-surface-2) 72%, var(--fl-surface));
}
.flower-layout-root .fl-view-tab {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 13px;
  border: 1px solid transparent;
  border-radius: 11px;
  background: transparent;
  color: var(--fl-muted);
  text-align: left;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}
.flower-layout-root .fl-view-tab:hover {
  background: color-mix(in srgb, var(--fl-surface) 68%, transparent);
  color: var(--fl-text);
}
.flower-layout-root .fl-view-tab:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: 2px;
}
.flower-layout-root .fl-view-tab.fl-view-tab-active {
  border-color: color-mix(in srgb, var(--fl-brand) 28%, var(--fl-border));
  background: var(--fl-surface);
  color: var(--fl-brand);
  box-shadow: 0 3px 10px color-mix(in srgb, var(--fl-text) 7%, transparent);
}
.flower-layout-root .fl-view-tab-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 29px;
  height: 29px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--fl-brand) 9%, var(--fl-surface));
  font-size: 16px;
  line-height: 1;
}
.flower-layout-root .fl-view-tab-active .fl-view-tab-icon {
  background: color-mix(in srgb, var(--fl-brand) 13%, var(--fl-surface));
}
.flower-layout-root .fl-view-tab-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.flower-layout-root .fl-view-tab-text strong {
  color: inherit;
  font-size: 13px;
  font-weight: 720;
  line-height: 1.4;
  white-space: nowrap;
}
.flower-layout-root .fl-view-tab-text small {
  color: var(--fl-muted);
  font-size: 10.8px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
}

/* ── 手动摆放页 ─────────────────────────────────────────────── */
.flower-layout-root .fl-manual-workspace {
  min-width: 0;
  margin-top: 16px;
}
.flower-layout-root .fl-manual-workspace > .fl-layout {
  margin-top: 12px;
}
.flower-layout-root .fl-scheme-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 9px 16px;
  padding: 10px 12px;
  border: 1px solid var(--fl-border);
  border-radius: 16px;
  background:
    linear-gradient(115deg, color-mix(in srgb, var(--fl-brand) 5%, var(--fl-surface)), var(--fl-surface) 48%),
    var(--fl-surface);
  box-shadow: 0 3px 12px color-mix(in srgb, var(--fl-text) 4%, transparent);
}
.flower-layout-root .fl-scheme-tabs {
  display: flex;
  flex: 1 1 100%;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 8px;
  min-width: 0;
}
.flower-layout-root .fl-scheme-tab-shell {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: stretch;
  min-height: 76px;
  overflow: hidden;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: color-mix(in srgb, var(--fl-surface-2) 62%, var(--fl-surface));
  transition: border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
}
.flower-layout-root .fl-scheme-tab-shell:hover {
  border-color: color-mix(in srgb, var(--fl-brand) 28%, var(--fl-border-strong));
  background: var(--fl-surface);
}
.flower-layout-root .fl-scheme-tab-shell.fl-scheme-tab-active {
  border-color: color-mix(in srgb, var(--fl-brand) 40%, var(--fl-border));
  background: linear-gradient(135deg, color-mix(in srgb, var(--fl-brand) 9%, var(--fl-surface)), var(--fl-surface) 72%);
  box-shadow: 0 3px 10px color-mix(in srgb, var(--fl-brand) 14%, transparent);
}
.flower-layout-root .fl-scheme-tab {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  width: min(304px, calc(100vw - 72px));
  padding: 9px 12px 10px 14px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--fl-muted);
  text-align: left;
  cursor: pointer;
}
.flower-layout-root .fl-scheme-tab:hover {
  color: var(--fl-text);
}
.flower-layout-root .fl-scheme-tab-shell.fl-scheme-tab-active .fl-scheme-tab {
  color: var(--fl-brand);
}
.flower-layout-root .fl-scheme-tab:focus-visible,
.flower-layout-root .fl-scheme-close:focus-visible,
.flower-layout-root .fl-scheme-add:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: -2px;
}
.flower-layout-root .fl-scheme-tab-name {
  color: var(--fl-muted);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.flower-layout-root .fl-scheme-tab-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  width: 100%;
}
.flower-layout-root .fl-scheme-metric {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
  padding-left: 8px;
  border-left: 1px solid color-mix(in srgb, var(--fl-border-strong) 72%, transparent);
}
.flower-layout-root .fl-scheme-metric:first-child {
  padding-left: 0;
  border-left: 0;
}
.flower-layout-root .fl-scheme-metric-label {
  color: var(--fl-muted);
  font-size: 10.5px;
  font-weight: 630;
  line-height: 14px;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.flower-layout-root .fl-scheme-metric-value {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  color: inherit;
  font-size: 15px;
  font-weight: 780;
  line-height: 20px;
  letter-spacing: -0.01em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-scheme-metric-value small {
  color: var(--fl-muted);
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
}
.flower-layout-root .fl-scheme-tab-loading {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  color: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.35;
  white-space: nowrap;
}
.flower-layout-root .fl-scheme-close {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 29px;
  padding: 0;
  border: 0;
  border-left: 1px solid var(--fl-border);
  border-radius: 0;
  background: transparent;
  color: var(--fl-muted);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.flower-layout-root .fl-scheme-close:hover {
  background: color-mix(in srgb, var(--fl-error) 9%, var(--fl-surface));
  color: var(--fl-error);
}
.flower-layout-root .fl-scheme-add {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 54px;
  padding: 0 15px;
  border: 1px dashed color-mix(in srgb, var(--fl-brand) 45%, var(--fl-border-strong));
  border-radius: 12px;
  background: color-mix(in srgb, var(--fl-brand) 5%, transparent);
  color: var(--fl-brand);
  font-size: 12.5px;
  font-weight: 720;
  line-height: 1.4;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-scheme-add > span:first-child {
  font-size: 17px;
  font-weight: 500;
  line-height: 1;
}
.flower-layout-root .fl-scheme-add:hover:not(:disabled) {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 10%, var(--fl-surface));
  box-shadow: 0 2px 8px color-mix(in srgb, var(--fl-brand) 13%, transparent);
}
.flower-layout-root .fl-scheme-add:disabled {
  border-color: var(--fl-border);
  background: var(--fl-surface-2);
  color: var(--fl-muted);
  cursor: not-allowed;
  opacity: 0.72;
}
.flower-layout-root .fl-scheme-hint {
  flex: 1 1 100%;
  color: var(--fl-muted);
  font-size: 11px;
  line-height: 1.6;
  text-align: left;
}
.flower-layout-root .fl-btn-soft {
  padding: 8px 11px;
  border-color: var(--fl-border-strong);
  border-radius: 10px;
  background: var(--fl-surface);
  color: var(--fl-text);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
}
.flower-layout-root .fl-btn-soft:hover {
  border-color: color-mix(in srgb, var(--fl-brand) 42%, var(--fl-border-strong));
  background: color-mix(in srgb, var(--fl-brand) 5%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-brush-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.flower-layout-root .fl-brush {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border: 1px solid var(--fl-border-strong);
  border-radius: 10px;
  background: var(--fl-surface);
  color: var(--fl-text);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.flower-layout-root .fl-brush:hover {
  background: var(--fl-surface-2);
}
.flower-layout-root .fl-brush:focus-visible,
.flower-layout-root .fl-manual-cell:focus-visible {
  outline: 2px solid var(--fl-brand);
  outline-offset: 2px;
}
.flower-layout-root .fl-brush.fl-brush-active {
  border-color: var(--fl-brand);
  background: color-mix(in srgb, var(--fl-brand) 8%, var(--fl-surface));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-brand) 14%, transparent);
}
.flower-layout-root .fl-brush-b.fl-brush-active {
  border-color: var(--fl-warn);
  background: color-mix(in srgb, var(--fl-warn) 8%, var(--fl-surface));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-warn) 15%, transparent);
}
.flower-layout-root .fl-brush-eraser.fl-brush-active {
  border-color: var(--fl-idle);
  background: var(--fl-surface-2);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fl-idle) 16%, transparent);
}
.flower-layout-root .fl-brush-swatch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 15px;
  height: 15px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}
.flower-layout-root .fl-brush-swatch-a {
  background: color-mix(in srgb, var(--fl-brand) 34%, var(--fl-surface));
  color: var(--fl-brand);
}
.flower-layout-root .fl-brush-swatch-b {
  background: color-mix(in srgb, var(--fl-warn) 32%, var(--fl-surface));
  color: var(--fl-warn);
}
.flower-layout-root .fl-brush-swatch-eraser {
  border: 1px dashed var(--fl-idle);
  color: var(--fl-muted);
}
.flower-layout-root .fl-manual-usage {
  margin: 10px 0 0;
  color: var(--fl-muted);
  font-size: 11.8px;
  line-height: 1.65;
}
.flower-layout-root .fl-manual-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 11px;
}
.flower-layout-root .fl-manual-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 12px;
  margin-top: 12px;
  padding: 9px 11px;
  border: 1px solid var(--fl-border);
  border-radius: 12px;
  background: var(--fl-surface-2);
  color: var(--fl-muted);
  font-size: 11.8px;
  line-height: 1.6;
}
.flower-layout-root .fl-manual-counts > span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.flower-layout-root .fl-manual-counts strong {
  color: var(--fl-text);
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}
.flower-layout-root .fl-count-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 1px;
  border-radius: 50%;
}
.flower-layout-root .fl-count-a { background: var(--fl-brand); }
.flower-layout-root .fl-count-b { background: var(--fl-warn); }
/* 给每张指标卡的说明预留两行高度，数字变化时不会让下方田块上下跳动。 */
.flower-layout-root .fl-manual-results .fl-stat-sub {
  min-height: 3em;
}
.flower-layout-root .fl-manual-results .fl-mini-value {
  white-space: nowrap;
}
.flower-layout-root .fl-manual-grid {
  gap: 5px;
  padding: 12px;
  border-color: color-mix(in srgb, var(--fl-brand) 24%, var(--fl-border));
  background:
    linear-gradient(color-mix(in srgb, var(--fl-brand) 4%, transparent), transparent),
    var(--fl-surface-2);
}
.flower-layout-root .fl-manual-cell {
  padding: 2px;
  appearance: none;
  font-family: inherit;
  cursor: pointer;
  touch-action: none;
  transition: transform 0.1s ease, filter 0.1s ease, box-shadow 0.1s ease;
}
.flower-layout-root .fl-manual-cell:hover {
  filter: brightness(0.97);
  box-shadow: 0 2px 7px color-mix(in srgb, var(--fl-text) 10%, transparent);
}
.flower-layout-root .fl-manual-cell:active {
  transform: scale(0.94);
}
.flower-layout-root .fl-manual-board-card .fl-board-shell {
  max-width: 760px;
}
.flower-layout-root .fl-manual-board-note {
  margin: 9px 0 0;
  color: var(--fl-muted);
  font-size: 11.5px;
  line-height: 1.65;
}
.flower-layout-root .fl-manual-results .fl-hints-card {
  margin-top: 0;
}
.flower-layout-root .fl-manual-usage strong {
  color: var(--fl-text);
  font-weight: 680;
}
@media (max-width: 980px) {
  .flower-layout-root .fl-shell {
    padding: 18px 16px 40px;
  }
  .flower-layout-root .fl-hero {
    flex-direction: column;
    gap: 14px;
    padding: 21px 20px;
  }
  .flower-layout-root .fl-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 700px) {
  .flower-layout-root .fl-view-tabs {
    display: flex;
    width: 100%;
  }
  .flower-layout-root .fl-view-tab {
    flex: 1 1 230px;
  }
  .flower-layout-root .fl-view-tab-text strong,
  .flower-layout-root .fl-view-tab-text small {
    white-space: normal;
  }
}
@media (max-width: 700px) {
  .flower-layout-root .fl-method-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .flower-layout-root .fl-scheme-tabs {
    flex-basis: 100%;
  }
  .flower-layout-root .fl-scheme-hint {
    flex-basis: 100%;
    max-width: none;
    text-align: left;
  }
}
@media (max-width: 480px) {
  .flower-layout-root .fl-shell {
    padding: 12px 11px 32px;
  }
  .flower-layout-root .fl-hero {
    padding: 18px 16px;
    border-radius: 18px;
  }
  .flower-layout-root .fl-panel {
    padding: 16px;
  }
  .flower-layout-root .fl-stats {
    grid-template-columns: minmax(0, 1fr);
  }
  .flower-layout-root .fl-stat {
    min-height: 108px;
  }
  .flower-layout-root .fl-result-head {
    flex-direction: column;
    gap: 7px;
  }
  .flower-layout-root .fl-plan-pill {
    margin-top: 0;
  }
  .flower-layout-root .fl-board-card,
  .flower-layout-root .fl-hints-card {
    padding: 14px 13px 13px;
  }
  .flower-layout-root .fl-details summary {
    padding: 13px 14px;
  }
  .flower-layout-root .fl-details-body {
    padding: 0 14px 14px;
  }
  .flower-layout-root .fl-scheme-bar {
    padding: 9px;
  }
  .flower-layout-root .fl-scheme-add {
    flex: 1 1 145px;
  }
  .flower-layout-root .fl-scheme-tab {
    padding: 9px 8px 10px 10px;
  }
  .flower-layout-root .fl-scheme-metric {
    padding-left: 5px;
  }
  .flower-layout-root .fl-scheme-metric-label {
    font-size: 10px;
  }
  .flower-layout-root .fl-scheme-metric-value {
    font-size: 14px;
  }
  .flower-layout-root .fl-scheme-metric-value small {
    font-size: 9px;
  }
}
`
