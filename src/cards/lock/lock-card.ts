import cardFocusStyles from "../../shared/card-focus.css";
import { captureHassContext, sameHassContext } from "../../shared/hass-context";
import type { HassContext } from "../../shared/hass-context";
import type { HomeAssistant } from "../../core/types/home-assistant";
import { CARD_TAG, EDITOR_TAG, normalizeConfig } from "./lock-config";
import type { LockConfig, NormalizedLockConfig } from "./lock-config";
import { lockText } from "./lock-strings";
import { reconcileViewChildren } from "../../shared/view-reconcile";
import { animateViewState, createViewAnimationWork, releaseViewAnimationWork, scheduleViewFallback } from "../../shared/view-animation-work";
import type { ViewAnimationWork } from "../../shared/view-animation-work";

export function loadNodaliaLockCard(): CustomElementConstructor {
  class NodaliaLockCard extends HTMLElement {
    private config!: NormalizedLockConfig | null;
    private stateHass!: HomeAssistant | null;
    private pending!: "lock" | "unlock" | null;
    private timer!: number;
    private generation!: number;
    private progress!: number;
    private gesture!: { pointer: number; x: number; y: number; travel: number; handle: HTMLElement } | null;
    private error!: string;
    private signature!: string;
    private context!: HassContext | null;
    private animationWork!: ViewAnimationWork;
    private visualState!: string;
    private entering!: boolean;
    private entranceTimer!: number;

    constructor() { super(); this._nodaliaConstruct(); }
    _nodaliaConstruct(): void {
      this.context = null;
      this.animationWork = createViewAnimationWork(); this.visualState = "";
      this.entering = true; this.entranceTimer = 0;
      this.config = null; this.stateHass = null; this.pending = null;
      this.timer = 0; this.generation = 0; this.progress = 0;
      this.gesture = null; this.error = ""; this.signature = "";
      this.attachShadow({ mode: "open" });
      this.shadowRoot!.addEventListener("pointerdown", event => this.startDrag(event as PointerEvent));
      this.shadowRoot!.addEventListener("pointermove", event => this.moveDrag(event as PointerEvent));
      this.shadowRoot!.addEventListener("pointerup", event => this.endDrag(event as PointerEvent));
      this.shadowRoot!.addEventListener("pointercancel", () => this.cancelGesture());
      this.shadowRoot!.addEventListener("lostpointercapture", () => this.cancelGesture());
      this.shadowRoot!.addEventListener("keydown", event => this.keyGesture(event as KeyboardEvent));
      this.shadowRoot!.addEventListener("focusout", () => this.cancelGesture());
      this.shadowRoot!.addEventListener("click", event => {
        if ((event.target as Element).closest("[data-lock]")) void this.command("lock");
      });
    }
    static getConfigElement(): HTMLElement { return document.createElement(EDITOR_TAG); }
    static getStubConfig(hass?: HomeAssistant): LockConfig {
      return { entity: Object.keys(hass?.states || {}).find(id => id.startsWith("lock.")) || "lock.front_door" };
    }
    static getEntitySuggestion(hass: HomeAssistant, entityId: string) {
      return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, { domains: ["lock"] });
    }
    // Each mount is a new appearance; HA updates while mounted never replay it.
    connectedCallback(): void { this.entering = true; this.render(); }
    disconnectedCallback(): void { this.cancelGesture(); this.clearPending(); this.releaseAnimations(); this.visualState = ""; }
    setConfig(config: LockConfig): void {
      const next = normalizeConfig(config);
      this.releaseAnimations(); this.visualState = ""; this.entering = true;
      this.cancelGesture(); this.clearPending(); this.error = "";
      this.config = next; this.render();
    }
    set hass(hass: HomeAssistant) {
      const context = captureHassContext(hass);
      if (this.context && !sameHassContext(this.context, context)) {
        this.releaseAnimations(); this.visualState = "";
        this.cancelGesture(); this.clearPending(); this.error = ""; this.signature = "";
      }
      this.context = context;
      this.stateHass = hass;
      const state = this.state;
      if (this.pending && (state === (this.pending === "lock" ? "locked" : "unlocked")
        || ["jammed", "unavailable", "unknown"].includes(state))) this.clearPending();
      const entity = this.entity;
      const signature = [
        entity ? "1" : "0",
        entity?.state ?? "",
        String(entity?.attributes?.friendly_name ?? ""),
        hass.callService ? "1" : "0",
        window.NodaliaI18n?.resolveLanguage?.(hass) || "",
        hass.language || "",
        hass.locale?.language || "",
      ].join("\u001f");
      if (signature !== this.signature) {
        this.signature = signature; this.cancelGesture(); this.render();
      }
    }
    getCardSize(): number { return this.config?.layout === "compact" ? 2 : 3; }
    getGridOptions(): object { return { columns: 6, rows: this.config?.layout === "compact" ? 2 : 3, min_columns: 4 }; }
    private get entity() { return this.stateHass?.states[this.config?.entity || ""]; }
    private get state(): string { return this.entity?.state || "unavailable"; }
    private get canUnlock(): boolean { return this.state === "locked" && !this.pending && Boolean(this.stateHass?.callService); }
    private cancelGesture(): void {
      const gesture = this.gesture;
      this.gesture = null;
      if (gesture?.handle.hasPointerCapture(gesture.pointer)) gesture.handle.releasePointerCapture(gesture.pointer);
      this.setProgress(0);
    }
    private setProgress(value: number): void {
      this.progress = Math.max(0, Math.min(1, value));
      const slider = this.shadowRoot?.querySelector<HTMLElement>("[role=slider]");
      slider?.style.setProperty("--progress", String(this.progress));
      slider?.setAttribute("aria-valuenow", String(Math.round(this.progress * 100)));
    }
    private startDrag(event: PointerEvent): void {
      const handle = (event.target as Element).closest<HTMLElement>("[data-handle]");
      if (!handle || !this.canUnlock || this.gesture || !event.isPrimary || event.button !== 0) return;
      const slider = handle.parentElement!;
      const travel = slider.clientWidth - handle.offsetWidth - 8;
      if (travel <= 0) return;
      event.preventDefault();
      this.setProgress(0);
      handle.setPointerCapture(event.pointerId);
      this.gesture = { pointer: event.pointerId, x: event.clientX, y: event.clientY, travel, handle };
    }
    private moveDrag(event: PointerEvent): void {
      const gesture = this.gesture;
      if (!gesture || event.pointerId !== gesture.pointer) return;
      if (!this.canUnlock || Math.abs(event.clientY - gesture.y) > 64) { this.cancelGesture(); return; }
      event.preventDefault();
      this.setProgress((event.clientX - gesture.x) / gesture.travel);
    }
    private endDrag(event: PointerEvent): void {
      if (!this.gesture || event.pointerId !== this.gesture.pointer) return;
      this.moveDrag(event);
      const complete = Boolean(this.gesture) && this.progress >= 0.98 && this.canUnlock;
      this.cancelGesture();
      if (complete) void this.command("unlock");
    }
    private keyGesture(event: KeyboardEvent): void {
      if (!(event.target as Element).matches("[role=slider]") || !this.canUnlock) return;
      if (["ArrowRight", "ArrowLeft", "Home", "End", "Enter", " ", "Escape"].includes(event.key)) event.preventDefault();
      if (event.repeat || this.gesture) return;
      if (event.key === "ArrowRight") this.setProgress(this.progress + 0.1);
      if (event.key === "ArrowLeft") this.setProgress(this.progress - 0.1);
      if (event.key === "Escape" || event.key === "Home") this.cancelGesture();
      if (event.key === "Enter" && this.progress >= 0.98) { this.cancelGesture(); void this.command("unlock"); }
    }
    private releaseAnimations(): void {
      releaseViewAnimationWork(this.animationWork);
      // A released entrance deadline must not leave the entrance class owned forever.
      this.entranceTimer = 0; this.entering = false;
    }
    private finishEntrance(): void {
      this.entranceTimer = 0; this.entering = false;
      this.shadowRoot?.querySelector("ha-card")?.classList.remove("is-entering");
    }
    private clearPending(): void {
      window.clearTimeout(this.timer); this.timer = 0; this.pending = null; this.generation += 1;
    }
    private async command(action: "lock" | "unlock"): Promise<void> {
      if (!this.isConnected || this.pending || !this.stateHass?.callService || !this.config) return;
      if (action === "unlock" ? !this.canUnlock : this.state !== "unlocked") return;
      const token = ++this.generation;
      this.pending = action; this.error = ""; this.cancelGesture(); this.render();
      navigator.vibrate?.([10, 40, 10]);
      this.timer = window.setTimeout(() => {
        if (token !== this.generation) return;
        this.clearPending(); this.error = "timeout"; this.render();
      }, 15000);
      try {
        await this.stateHass.callService("lock", action, { entity_id: this.config.entity });
        // Keep disabled until Home Assistant confirms the actual physical state.
      } catch (_error) {
        if (token !== this.generation) return;
        this.clearPending(); this.error = "failed"; this.render();
      }
    }
    private render(): void {
      if (!this.shadowRoot || !this.config) return;
      const text = (key: string) => window.NodaliaUtils.escapeHtml(lockText(this.stateHass, key));
      const styles = this.config.styles;
      const status = this.pending ? (this.pending === "lock" ? "locking" : "unlocking") : this.state;
      const name = window.NodaliaUtils.escapeHtml(this.config.name || this.entity?.attributes.friendly_name || this.config.entity);
      const unlocked = this.state === "unlocked";
      const icon = ["jammed", "unknown", "unavailable"].includes(this.state) ? "mdi:lock-alert" : ["unlocked", "unlocking", "open", "opening"].includes(status) ? "mdi:lock-open-variant" : "mdi:lock";
      const previousStatus = this.visualState;
      const animations = this.config.animations;
      const entering = animations.enabled && this.entering && this.isConnected;
      const template = document.createElement("template");
      template.innerHTML = `
        <style>
          :host { display:block; container-type:inline-size; }
          * { box-sizing:border-box; }
          ha-card {
            --lock-content-duration: ${animations.content_duration}ms;
            --lock-accent: ${styles.icon.on_color};
            --lock-surface: ${styles.card.background};
            --lock-handle-size: ${styles.control.size};
            display:grid; gap:${styles.card.gap}; padding:${styles.card.padding};
            border-radius:${styles.card.border_radius};
            background:var(--lock-surface); color:var(--primary-text-color, #f4f4f4);
            box-shadow:${styles.card.box_shadow};
            border:${styles.card.border};
            position:relative; overflow:hidden;
            transition:border-color 220ms ease;
          }
          ha-card::before {
            content:""; position:absolute; inset:0; pointer-events:none;
            background:linear-gradient(180deg, color-mix(in srgb, #ffffff 9%, transparent) 0px, color-mix(in srgb, #ffffff 2.8%, transparent) 1.5px, transparent 22%);
          }
          ha-card > * { position:relative; z-index:1; }
          ha-card::after {
            content:""; position:absolute; inset:0; pointer-events:none; opacity:0;
            background:
              radial-gradient(circle at 16% 20%, color-mix(in srgb, var(--lock-accent) 34%, transparent) 0%, color-mix(in srgb, var(--lock-accent) 14%, transparent) 36%, transparent 66%),
              radial-gradient(ellipse 85% 70% at 86% 108%, color-mix(in srgb, var(--lock-accent) 14%, transparent) 0%, transparent 66%),
              linear-gradient(135deg, color-mix(in srgb, var(--lock-accent) 20%, transparent), color-mix(in srgb, var(--lock-accent) 8%, transparent) 54%, transparent);
            transition:opacity 220ms ease;
          }
          ha-card.is-locked::after { opacity:1; }
          .header { display:flex; align-items:center; gap:12px; min-width:0; }
          .icon {
            display:inline-flex; align-items:center; justify-content:center;
            flex:0 0 ${styles.icon.size}; width:${styles.icon.size}; height:${styles.icon.size}; border-radius:${styles.chip_border_radius};
            background:${styles.icon.background};
            border:1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
            box-shadow:inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
            color:${styles.icon.off_color};
            transition:background 220ms ease, color 220ms ease; position:relative;
          }
          .is-locked .icon {
            background:color-mix(in srgb, var(--lock-accent) 24%, ${styles.icon.background});
            color:var(--lock-accent);
          }
          .is-unavailable .icon { color:var(--warning-color, #ff9b4a); }
          .icon ha-icon, .handle ha-icon {
            display:inline-flex; align-items:center; justify-content:center;
            line-height:0; vertical-align:middle;
          }
          .icon ha-icon { --mdc-icon-size:calc(${styles.icon.size} * .46); width:var(--mdc-icon-size); height:var(--mdc-icon-size); }
          .name { font-size:${styles.title_size}; font-weight:600; line-height:1.3; overflow-wrap:anywhere; }
          .state {
            display:inline-flex; align-items:center; min-height:22px; padding:0 9px; margin-top:6px;
            border-radius:${styles.chip_border_radius}; font-size:${styles.chip_font_size}; font-weight:600; line-height:1;
            background:color-mix(in srgb, var(--primary-text-color) 7%, transparent);
            border:0;
            color:var(--secondary-text-color, #aeb6c5);
          }
          .slider {
            --progress:0; height:calc(var(--lock-handle-size) + 10px); position:relative;
            border-radius:999px; background:color-mix(in srgb, var(--primary-text-color) 6.5%, transparent);
            border:0;
            box-shadow:inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
            user-select:none;
          }
          .track-label { position:absolute; inset:0; display:grid; place-items:center; padding-left:calc(var(--lock-handle-size) + 6px); font-size:12px; font-weight:600; pointer-events:none; }
          .handle {
            -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px);
            position:absolute; left:calc(4px + (100% - var(--lock-handle-size) - 8px) * var(--progress)); top:4px;
            width:var(--lock-handle-size); height:var(--lock-handle-size); border-radius:999px;
            display:grid; place-items:center;
            background:
              radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 8%, transparent), transparent 60%),
              ${styles.control.background};
            color:var(--primary-text-color);
            border:0;
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 12%, transparent),
              inset 0 -1px 0 rgba(0, 0, 0, 0.08),
              0 8px 18px rgba(0, 0, 0, 0.16);
            touch-action:none; cursor:grab; transition:left 160ms ease;
          }
          .handle ha-icon { --mdc-icon-size:20px; width:20px; height:20px; }
          .slider:has(.handle:active) .handle { transition:none; }
          [aria-disabled=true] { opacity:.5; }
          [aria-disabled=true] .handle { cursor:default; }
          button {
            -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px);
            min-height:44px; border:0;
            border-radius:999px;
            background:
              radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
              color-mix(in srgb, var(--primary-text-color) 5%, transparent);
            color:var(--primary-text-color); font:inherit; font-size:12px; font-weight:700; cursor:pointer;
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
              inset 0 -1px 0 rgba(0, 0, 0, 0.08),
              0 8px 18px rgba(0, 0, 0, 0.14);
          }
          button:disabled { opacity:.5; cursor:default; }
          .help { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
          .slider:focus-visible + .help { position:static; width:auto; height:auto; margin:8px 4px 0; clip-path:none; white-space:normal; font-size:11px; color:var(--secondary-text-color, #aeb6c5); }
          .error { color:var(--error-color, #ff7777); font-size:12px; }
          .is-entering .icon { animation:lock-bloom calc(var(--lock-content-duration) * .92) cubic-bezier(.2,.9,.24,1) 40ms both; }
          .is-entering .header > div { animation:lock-fade-up calc(var(--lock-content-duration) * .92) cubic-bezier(.22,.84,.26,1) 75ms both; }
          /* Translation only: the unlock gesture measures the track and must not be scaled. */
          .is-entering [data-view-key=command] { animation:lock-rise calc(var(--lock-content-duration) * .94) cubic-bezier(.22,.84,.26,1) 110ms both; }
          @keyframes lock-bloom { 0% { opacity:0; transform:scale(.92); } 58% { opacity:1; transform:scale(1.04); } 100% { opacity:1; transform:scale(1); } }
          @keyframes lock-fade-up { 0% { opacity:0; transform:translateY(12px) scale(.97); } 100% { opacity:1; transform:none; } }
          @keyframes lock-rise { 0% { opacity:0; transform:translateY(10px); } 100% { opacity:1; transform:none; } }
          ${animations.enabled ? "" : "ha-card, ha-card *, ha-card::before, ha-card::after { animation:none !important; transition:none !important; }"}
          /* Compact controls are one horizontal row, including when embedded below a camera.
             Keep the slider for deliberate unlocking; never replace it with a toggle. */
          .compact {
            --lock-handle-default:38px;
            --lock-icon-size:38px;
            --lock-card-padding:10px 12px;
            --lock-card-gap:10px;
            grid-template-columns:minmax(0, 1fr) minmax(168px, .85fr);
            align-items:center;
          }
          .compact .header { gap:10px; min-width:0; }
          .compact .header > div { display:flex; align-items:center; gap:7px; min-width:0; }
          .compact .name { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
          .compact .state { margin-top:0; flex:0 0 auto; }
          .compact [data-view-key="command"] { min-width:0; width:100%; max-width:260px; justify-self:end; }
          .compact button { min-height:38px; width:100%; }
          @container (max-width: 315px) {
            .compact { grid-template-columns:minmax(0, 1fr); }
            .compact [data-view-key="command"] { max-width:none; }
          }
          @media (max-width:600px) {
            :host { --lock-icon-size:50px; }
          }
          ${window.NodaliaUtils.renderReducedMotionStyles?.() || "@media (prefers-reduced-motion:reduce) { *, *::before, *::after { transition:none!important; animation:none!important; } }"}
        ${cardFocusStyles}
      </style>
        <ha-card data-view-key="lock" data-lock-state="${window.NodaliaUtils.escapeHtml(status)}" class="${this.config.layout}${entering ? " is-entering" : ""} ${["locked", "locking"].includes(status) ? "is-locked" : ""} ${["jammed", "unknown", "unavailable"].includes(this.state) ? "is-unavailable" : ""}" aria-busy="${Boolean(this.pending) || ["locking", "unlocking", "opening"].includes(this.state)}">
          <div class="header" data-view-key="header"><span class="icon"><ha-icon icon="${icon}"></ha-icon></span><div>
            ${this.config.show_name ? `<div class="name">${name}</div>` : ""}
            ${this.config.show_state ? `<div class="state" role="status">${text(status)}</div>` : ""}
          </div></div>
          ${unlocked ? `<button data-view-key="command" data-lock ${this.pending || !this.stateHass?.callService ? "disabled" : ""}>${text("lock")}</button>` : `
            <div data-view-key="command"><div class="slider" role="slider" tabindex="${this.canUnlock ? "0" : "-1"}" aria-label="${text("slide")}" aria-describedby="unlock-help" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-disabled="${!this.canUnlock}">
              <span class="track-label">${text(this.pending ? status : "slide")}</span><span class="handle" data-handle><ha-icon icon="mdi:chevron-right"></ha-icon></span>
            </div><p class="help" id="unlock-help">${text("help")}</p></div>`}
          ${this.error ? `<div class="error" role="alert">${text(this.error)}</div>` : ""}
        </ha-card>`;
      reconcileViewChildren(this.shadowRoot, template.content);
      this.visualState = status;
      if (entering && !this.entranceTimer) {
        this.entranceTimer = scheduleViewFallback(this.animationWork, () => this.finishEntrance(), animations.content_duration + 160);
      }
      if (animations.enabled && this.isConnected && previousStatus && previousStatus !== status) {
        animateViewState(this.animationWork, Array.from(this.shadowRoot.querySelectorAll(".icon ha-icon, .state, .track-label")));
      }
    }
  }
  return NodaliaLockCard;
}
