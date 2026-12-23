import cardFocusStyles from "../../shared/card-focus.css";
import { encodeCssUrl } from "../../shared/css-url";
import roomMetricStyles from "./room-summary-metrics.css";
import {
  EDITOR_TAG,
  HUB_PANELS
} from "./room-summary-constants";
import {
  deepClone,
  escapeHtml,
  finiteNumber,
  formatMetric,
  getState,
  isObject,
  isUnavailable,
  stateIsOn,
  stateIsOpen,
} from "./room-summary-runtime";
import {
  DEFAULT_CONFIG,
  buildRoomSummary,
  hasRoomContent,
  hubMediaPlayerIds,
  normalizeConfig,
  STUB_CONFIG,
} from "./room-summary-config";
import {
  entityDomain,
  fireEvent,
  hubAlarmEntityIds,
  hubSecurityEntityIds,
  normalizeTextKey,
} from "./room-summary-helpers";

import type {
  HomeAssistant
} from "../../core/types/home-assistant";
import { isLovelaceEditorElement } from "../../shared/card-elements";
import type { LovelaceEditorElement } from "../../shared/card-elements";
import { invokeHassService } from "../../shared/home-assistant-services";
type RoomConfig = ReturnType<typeof normalizeConfig>;
type RoomSummary = ReturnType<typeof buildRoomSummary>;
type RoomStyles = RoomConfig["styles"];
type HubAction = { id: string; icon: string; label: string; badge?: string; active?: boolean | null; warn?: boolean };
const roomActionElement = (node: EventTarget): node is HTMLElement => node instanceof HTMLElement && Boolean(node.dataset.roomAction);
let _lazyNodaliaRoomSummaryCard: CustomElementConstructor | undefined;
export function loadNodaliaRoomSummaryCard() {
  if (_lazyNodaliaRoomSummaryCard) {
    return _lazyNodaliaRoomSummaryCard;
  }
class NodaliaRoomSummaryCard extends HTMLElement {
  declare private _config: RoomConfig;
  declare private _configSignature: string;
  declare private _hass: HomeAssistant | null;
  declare private _lastRenderSignature: string;
  declare private _animateContentOnNextRender: boolean;
  declare private _activePanel: string;
  declare private _hubExpanded: boolean;
  declare private _hubEmbedCache: Map<string,LovelaceEditorElement>;
  declare private _hubEmbedConfigSignatures: WeakMap<LovelaceEditorElement,string>;
  declare private _hubEmbedStash: DocumentFragment | null;
  declare private _hubShellConfigSignature: string;
  declare private _suppressNextPrimaryClick: boolean;
  declare private _detachPrimaryHold: ()=>void;
  declare private _hassContextOwner: unknown;
  declare private _hassContextAuth: HomeAssistant["auth"];
  declare private _hassUserKey: string;

  static async getConfigElement() { return document.createElement(EDITOR_TAG); }
  static getStubConfig() { return deepClone(STUB_CONFIG); }

  constructor() {
    super();
    this._nodaliaConstruct();
  }

  _nodaliaConstruct() {this.attachShadow({ mode: "open" });
    this._config = normalizeConfig(STUB_CONFIG);
    this._configSignature = JSON.stringify(this._config);
    this._hass = null;
    this._hassContextOwner = null; this._hassUserKey = "";
    this._hassContextAuth = undefined;
    this._lastRenderSignature = "";
    this._animateContentOnNextRender = true;
    this._activePanel = "home";
    this._hubExpanded = false;
    this._hubEmbedCache = new Map();
    this._hubEmbedConfigSignatures = new WeakMap();
    this._hubEmbedStash = null;
    this._hubShellConfigSignature = "";
    this._suppressNextPrimaryClick = false;
    this._detachPrimaryHold = () => {};
    this._onShadowClick = this._onShadowClick.bind(this);
    this._onEmbeddedOverlayChange = this._onEmbeddedOverlayChange.bind(this);
    this._onHubBodyAnimationEnd = this._onHubBodyAnimationEnd.bind(this);
    }

  connectedCallback() {
    this.shadowRoot?.addEventListener("click", this._onShadowClick);
    this.shadowRoot?.addEventListener("animationend", this._onHubBodyAnimationEnd);
    this.addEventListener("nodalia-overlay-change", this._onEmbeddedOverlayChange);
    this._bindPrimaryHold();
    this._animateContentOnNextRender = true;
    if (this._hass) { this._lastRenderSignature = ""; this._render(); }
  }

  _bindPrimaryHold() {
    this._detachPrimaryHold();
    this._detachPrimaryHold = () => {};
    if (!this.isConnected) return;
    this._detachPrimaryHold =
      typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function"
        ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
            resolveZone: event => {
              const actionTarget = event.composedPath().find(roomActionElement);
              return actionTarget?.dataset.roomAction === "primary" ? "primary" : null;
            },
            shouldBeginHold: () => String(this._config?.hold_action || "none") !== "none",
            onHold: () => this._performCardAction("hold"),
            markHoldConsumedClick: () => {
              this._suppressNextPrimaryClick = true;
              window.NodaliaUtils?.cancelCardZoneTap?.(this);
            },
            releaseHoldConsumedClick: () => {
              this._suppressNextPrimaryClick = false;
            },
          })
        : () => {};
  }

  _clearHubEmbeds() {
    this._hubEmbedCache.forEach(card => card.remove());
    this._hubEmbedCache.clear();
    this._hubEmbedConfigSignatures = new WeakMap();
    this._hubEmbedStash = null;
    this.shadowRoot?.querySelector(".room-hub")?.classList.remove("room-hub--camera-expanded");
  }

  _captureHubFocus() {
    const active = this.shadowRoot?.activeElement;
    const action = active instanceof HTMLElement ? active.dataset.roomAction : "";
    return () => {
      if (!action || active?.isConnected) return;
      const candidates = Array.from(this.shadowRoot?.querySelectorAll("[data-room-action]") || []);
      const target = candidates.find(node => node instanceof HTMLElement && node.dataset.roomAction === action)
        || candidates.find(node => node instanceof HTMLElement && node.dataset.roomAction === (action.startsWith("nav:") ? "nav:home" : "primary"))
        || candidates.find(node => node instanceof HTMLElement && node.dataset.roomAction === "primary");
      if (target instanceof HTMLElement) target.focus({ preventScroll: true });
    };
  }

  disconnectedCallback() {
    this.shadowRoot?.removeEventListener("click", this._onShadowClick);
    this.shadowRoot?.removeEventListener("animationend", this._onHubBodyAnimationEnd);
    this.removeEventListener("nodalia-overlay-change", this._onEmbeddedOverlayChange);
    this._detachPrimaryHold?.();
    this._detachPrimaryHold = () => {};
    this._suppressNextPrimaryClick = false;
    this._clearHubEmbeds();
    this._lastRenderSignature = "";
    this._hubShellConfigSignature = "";
    window.NodaliaUtils?.clearDeferTimers?.(this);
  }

  _onHubBodyAnimationEnd(event: Event) {
    const body = event.target;
    if (!(body instanceof HTMLElement) || !body.classList.contains("room-hub__body--enter")) return;
    if (event instanceof AnimationEvent && event.animationName && event.animationName !== "room-hub-slide") return;
    body.classList.remove("room-hub__body--enter");
    body.style.removeProperty("transform");
  }

  _onEmbeddedOverlayChange(event: Event) {
    const hub = this.shadowRoot?.querySelector(".room-hub");
    if (!(hub instanceof HTMLElement)) return;
    const detail: unknown = event instanceof CustomEvent ? event.detail : null;
    const open = isObject(detail) && detail.open === true;
    hub.classList.toggle("room-hub--camera-expanded", open);
  }

  setConfig(config: unknown) {
    this._detachPrimaryHold(); this._suppressNextPrimaryClick = false;
    this._clearHubEmbeds();
    this._config = normalizeConfig(config || {});
    const navItems = this._getHubNavItems(this._config, buildRoomSummary(this._hass, this._config));
    if (this._activePanel !== "home" && !navItems.some(item => item.id === this._activePanel)) this._activePanel = "home";
    this._bindPrimaryHold();
    this._configSignature = JSON.stringify(this._config);
    if (this._config.collapsible !== true) this._hubExpanded = false;
    this._lastRenderSignature = "";
    this._hubShellConfigSignature = "";
    this._animateContentOnNextRender = true;
    if (this.isConnected) this._render();
  }

  set hass(hass: HomeAssistant | null) {
    const prev = this._hass;
    const owner = hass?.connection || hass?.auth || null;
    const userKey = `${Boolean(hass)}:${hass?.user?.id || ""}:${hass?.user?.is_admin === true}`;
    const changedContext = owner !== this._hassContextOwner || hass?.auth !== this._hassContextAuth || userKey !== this._hassUserKey;
    if (changedContext) {
      this._detachPrimaryHold(); this._suppressNextPrimaryClick = false;
      this._clearHubEmbeds(); window.NodaliaUtils.cancelCardZoneTap?.(this);
      this._lastRenderSignature = "";
    }
    this._hassContextOwner = owner; this._hassContextAuth = hass?.auth; this._hassUserKey = userKey;
    this._hass = hass;
    if (changedContext) this._bindPrimaryHold();
    if (!this.isConnected) return;
    const sig = this._getRenderSignature(hass);
    if (prev && sig === this._lastRenderSignature && this.shadowRoot?.firstChild) { this._mountHubEmbeddedCards(); return; }
    this._lastRenderSignature = sig;
    if (prev && this._patchHubState()) return;
    this._render();
  }

  getCardSize() {
    return this._config?.collapsible === true && this._hubExpanded !== true ? 2 : 4;
  }
  getGridOptions() { return { rows: "auto", columns: "full", min_rows: this.getCardSize() }; }

  _t(key: string, fallback: string, values: Record<string, unknown> = {}) {
    const lang = window.NodaliaI18n?.resolveLanguage?.(this._hass, this._config?.language) ?? "en";
    const pack = window.NodaliaI18n?.strings?.(lang)?.roomSummaryCard || window.NodaliaI18n?.strings?.("en")?.roomSummaryCard || {};
    const raw = key.split(".").reduce<unknown>((cur, part) => isObject(cur) && Object.prototype.hasOwnProperty.call(cur, part) ? cur[part] : undefined, pack);
    const text = raw ?? fallback;
    return String(text).replace(/\{(\w+)\}/g, (_, t) => String(values[t] ?? ""));
  }

  _trackedEntityIds(config: RoomConfig) {
    return [...new Set([
      config.temperature, config.humidity, config.presence, config.climate,
      config.camera, config.power, config.air_quality,
      ...hubMediaPlayerIds(config), ...(config.lights || []), ...(config.covers || []),
      ...(config.vacuums || []), ...(config.fans || []),
      ...(config.humidifiers || []), ...(config.others || []),
      ...(config.locks || []), ...(config.doors || []),
      ...(config.windows || []), ...(config.alerts || []), ...(config.alarms || []),
    ].filter(Boolean))];
  }

  _getRenderSignature(hass = this._hass) {
    const config = this._config || normalizeConfig({});
    const ids = this._trackedEntityIds(config);
    const states = ids.map(id => {
      const state = hass?.states?.[id];
      return state ? JSON.stringify([id, state.state, state.last_updated || state.last_changed, state.attributes]) : `${id}:missing`;
    }).join("|");
    return `${this._activePanel}|${this._hubExpanded ? 1 : 0}|${states}|${hass?.locale?.language || hass?.language || ""}|${this._configSignature}`;
  }

  _entityLabel(entityId: string) {
    const state = getState(this._hass, entityId);
    return String(state?.attributes?.friendly_name || entityId || "").trim() || entityId;
  }

  _entityIcon(entityId: string, fallback = "mdi:help-circle-outline") {
    const state = getState(this._hass, entityId);
    return String(state?.attributes?.icon || fallback).trim() || fallback;
  }



  _getHubNavItems(config: RoomConfig, summary: RoomSummary) {
    const items: HubAction[] = [];
    if (config.show_lights !== false && config.lights?.length) {
      items.push({
        id: "lights",
        icon: "mdi:lightbulb",
        label: this._t("lights", "Lights"),
        active: summary?.lights_on === true,
      });
    }
    if (config.show_covers !== false && config.covers?.length) {
      items.push({
        id: "covers",
        icon: "mdi:window-shutter",
        label: this._t("covers", "Covers"),
        active: summary?.cover_open === true,
      });
    }
    if (config.show_climate !== false && config.climate) {
      const climateKey = normalizeTextKey(getState(this._hass, config.climate)?.state);
      items.push({
        id: "climate",
        icon: "mdi:home-thermometer-outline",
        label: this._t("climateLabel", "Climate"),
        active: Boolean(climateKey && !["off", "unavailable", "unknown"].includes(climateKey)),
      });
    }
    if (config.vacuums?.length) {
      const anyVacuumActive = config.vacuums.some(id => {
        const key = normalizeTextKey(getState(this._hass, id)?.state);
        return Boolean(key && !["off", "idle", "docked", "paused", "unavailable", "unknown", "error"].includes(key));
      });
      items.push({ id: "vacuum", icon: "mdi:robot-vacuum", label: this._t("vacuum", "Vacuum"), active: anyVacuumActive });
    }
    if (config.fans?.length) {
      const anyFanOn = config.fans.some(id => {
        const state = getState(this._hass, id);
        return state && stateIsOn(state);
      });
      items.push({
        id: "fans",
        icon: "mdi:fan",
        label: this._t("fans", "Fans"),
        active: anyFanOn,
      });
    }
    if (config.humidifiers?.length) {
      const anyHumidifierOn = config.humidifiers.some(id => {
        const state = getState(this._hass, id);
        return state && stateIsOn(state);
      });
      items.push({
        id: "humidifiers",
        icon: "mdi:air-humidifier",
        label: this._t("humidifiers", "Humidifiers"),
        active: anyHumidifierOn,
      });
    }
    if (config.show_camera !== false && config.camera) {
      items.push({
        id: "camera",
        icon: "mdi:cctv",
        label: this._t("camera", "Camera"),
        active: summary?.camera_available === true,
      });
    }
    if (config.show_security !== false && (hubSecurityEntityIds(config).length || hubAlarmEntityIds(config).length)) {
      items.push({
        id: "security",
        icon: "mdi:shield-home",
        label: this._t("security", "Security"),
        active: summary?.security_issue === true,
      });
    }
    if (config.others?.length) {
      items.push({
        id: "others",
        icon: "mdi:shape-outline",
        label: this._t("others", "Others"),
        active: config.others.some(id => stateIsOn(getState(this._hass, id))),
      });
    }
    return items;
  }

  _getContextualActions(summary: RoomSummary, config: RoomConfig, collapsed = false) {
    if (config.show_quick_actions === false) return [];
    const actions: HubAction[] = [];
    if (config.lights?.length) {
      const lightsBadge = summary.lightsTotal > 1
        ? `${summary.lightsOn}/${summary.lightsTotal}`
        : summary.lights_on ? "On" : "Off";
      actions.push({
        id: summary.lights_on ? "lights_off" : "lights_on",
        icon: "mdi:lightbulb",
        label: summary.lights_on ? this._t("turnOffLights", "Turn off lights") : this._t("turnOnLights", "Turn on lights"),
        badge: lightsBadge,
        active: summary.lights_on === true,
      });
    }
    if (config.covers?.length) {
      const positions = config.covers
        .map(id => finiteNumber(getState(this._hass, id)?.attributes?.current_position))
        .filter((value): value is number => value !== null);
      const avgPosition = positions.length
        ? Math.round(positions.reduce((acc, value) => acc + value, 0) / positions.length)
        : null;
      const coversBadge = avgPosition !== null
        ? `${avgPosition}%`
        : config.covers.length > 1
          ? `${summary.coversOpen}/${config.covers.length}`
          : summary.cover_open ? "Open" : "Closed";
      actions.push({
        id: summary.cover_open ? "covers_close" : "covers_open",
        icon: "mdi:window-shutter",
        label: summary.cover_open ? this._t("closeCovers", "Close covers") : this._t("openCovers", "Open covers"),
        badge: coversBadge,
        active: summary.cover_open === true,
      });
    }
    if (config.fans?.length) {
      const fansOn = config.fans.filter(id => {
        const state = getState(this._hass, id);
        return state && stateIsOn(state);
      }).length;
      const anyFanOn = fansOn > 0;
      actions.push({
        id: anyFanOn ? "fans_off" : "fans_on",
        icon: "mdi:fan",
        label: anyFanOn ? this._t("turnOffFans", "Turn off fans") : this._t("turnOnFans", "Turn on fans"),
        badge: config.fans.length > 1 ? `${fansOn}/${config.fans.length}` : anyFanOn ? "On" : "Off",
        active: anyFanOn,
      });
    }
    if (config.climate) {
      const climateState = getState(this._hass, config.climate);
      const targetTemp = finiteNumber(climateState?.attributes?.temperature);
      const unit = String(climateState?.attributes?.unit_of_measurement || "°").trim();
      const targetBadge = targetTemp !== null ? `${targetTemp}${unit.startsWith("°") ? "°" : unit}` : "";
      const climateKey = normalizeTextKey(climateState?.state);
      const climateActive = Boolean(climateKey && !["off", "unavailable", "unknown"].includes(climateKey));
      actions.push({
        id: "climate_down",
        icon: "mdi:minus",
        label: this._t("lowerTemperature", "Lower temperature"),
        badge: targetBadge,
        active: climateActive,
      });
      actions.push({
        id: "climate_up",
        icon: "mdi:plus",
        label: this._t("raiseTemperature", "Raise temperature"),
        active: climateActive,
      });
    }
    const showEmbeddedMedia = !collapsed && config.show_media !== false && hubMediaPlayerIds(config).length > 0;
    if (config.media_player && !showEmbeddedMedia) {
      const mediaState = getState(this._hass, config.media_player);
      const mediaKey = normalizeTextKey(mediaState?.state);
      if (mediaKey === "playing") {
        actions.push({
          id: "media_play_pause",
          icon: "mdi:play-pause",
          label: this._t("mediaPause", "Pause"),
          active: true,
        });
      } else if (mediaKey === "paused") {
        actions.push({
          id: "media_play_pause",
          icon: "mdi:play-pause",
          label: this._t("mediaPlay", "Play"),
        });
      }
      if (mediaState && stateIsOn(mediaState)) {
        actions.push({
          id: "media_off",
          icon: "mdi:power",
          label: this._t("turnOffMedia", "Turn off media"),
          active: true,
        });
      } else if (mediaState && !isUnavailable(mediaState)) {
        actions.push({
          id: "media_on",
          icon: "mdi:power",
          label: this._t("turnOnMedia", "Turn on media"),
        });
      }
    }
    if (summary.security_issue) {
      actions.push({ id: "security", icon: "mdi:shield-alert", label: this._t("securityIssue", "Security issue"), warn: true });
    }
    return actions;
  }

  _setHubPanel(panel: string) {
    const next = HUB_PANELS.has(panel) ? panel : "home";
    if (next === this._activePanel) return;
    this._activePanel = next;
    this._triggerHaptic();
    if (!this._activateHubPanel(next)) this._render();
  }

  _ensureHubEmbedStash() {
    // DocumentFragment keeps parked embeds disconnected so their
    // disconnectedCallback can release streams, timers and listeners.
    if (!(this._hubEmbedStash instanceof DocumentFragment)) {
      this._hubEmbedStash = document.createDocumentFragment();
    }
    return this._hubEmbedStash;
  }

  _parkHubEmbeddedCards() {
    if (!this._hubEmbedCache?.size) return;
    const stash = this._ensureHubEmbedStash();
    for (const card of this._hubEmbedCache.values()) {
      if (card instanceof HTMLElement && card.parentNode !== stash) {
        if ("_closeExpanded" in card && typeof card._closeExpanded === "function") {
          try { card._closeExpanded(); } catch (_error) { /* ignore */ }
        }
        stash.appendChild(card);
      }
    }
  }

  _hubViewMarkup(panel: string, config: RoomConfig, summary: RoomSummary, styles: RoomStyles, accentColor: string, collapsed: boolean) {
    return `<section class="room-hub__view" data-hub-panel="${escapeHtml(panel)}" aria-hidden="false">
      ${panel === "home"
    ? this._renderHubHome(config, summary, styles, accentColor, collapsed)
    : this._renderHubPanelContent(panel, config, summary, styles, accentColor)}
    </section>`;
  }

  _syncHubChrome(config: RoomConfig, summary: RoomSummary, styles: RoomStyles, collapsed: boolean, activePanel: string) {
    const restoreFocus = this._captureHubFocus();
    if (!this.shadowRoot) return false;
    const header = this.shadowRoot.querySelector(".room-hub__header");
    if (!header) return false;
    header.outerHTML = this._renderHubHeader(config, summary, styles, collapsed);
    const contextActions = this.shadowRoot.querySelector("[data-hub-context-actions]");
    if (contextActions instanceof HTMLElement) {
      const contextual = this._getContextualActions(summary, config, collapsed);
      contextActions.innerHTML = this._renderHubContextActions(contextual);
      contextActions.hidden = contextual.length === 0;
    }
    const navItems = this._getHubNavItems(config, summary);
    const rail = this.shadowRoot.querySelector(".room-hub__rail");
    const hub = this.shadowRoot.querySelector(".room-hub");
    if (!collapsed && navItems.length) {
      const markup = this._renderHubRail(navItems, activePanel);
      if (rail) rail.outerHTML = markup;
      else hub?.insertAdjacentHTML("beforeend", markup);
    } else {
      rail?.remove();
    }
    restoreFocus();
    return true;
  }

  _activateHubPanel(panel: string) {
    const restoreFocus = this._captureHubFocus();
    const body = this.shadowRoot?.querySelector(".room-hub__body");
    if (!body) return false;
    const config = normalizeConfig(this._config || {});
    const summary = buildRoomSummary(this._hass, config);
    const styles = config.styles || DEFAULT_CONFIG.styles;
    const accentColor = styles.accent || "var(--primary-color)";
    const collapsible = config.collapsible === true;
    const collapsed = collapsible && this._hubExpanded !== true;
    this._parkHubEmbeddedCards();
    body.classList.remove("room-hub__body--enter");
    body.innerHTML = this._hubViewMarkup(panel, config, summary, styles, accentColor, collapsed);
    this._syncHubChrome(config, summary, styles, collapsed, panel);
    this._mountHubEmbeddedCards();
    this._lastRenderSignature = this._getRenderSignature(this._hass);
    restoreFocus();
    return true;
  }

  _patchHubState() {
    const restoreFocus = this._captureHubFocus();
    if (!this.shadowRoot?.querySelector("ha-card.room-summary-card--hub")) return false;
    const config = normalizeConfig(this._config || {});
    const summary = buildRoomSummary(this._hass, config);
    const styles = config.styles || DEFAULT_CONFIG.styles;
    const collapsible = config.collapsible === true;
    const collapsed = collapsible && this._hubExpanded !== true;
    const activePanel = collapsed ? "home" : HUB_PANELS.has(this._activePanel) ? this._activePanel : "home";
    if (!this._syncHubChrome(config, summary, styles, collapsed, activePanel)) return false;

    const patchPanel = (panel: string, markup: string) => {
      const view = this.shadowRoot?.querySelector(`[data-hub-panel="${panel}"]`);
      if (view) view.innerHTML = markup;
    };
    if (activePanel === "covers" && config.covers?.length) {
      patchPanel("covers", this._renderHubCoverPanel(config));
    }
    this._mountHubEmbeddedCards();
    restoreFocus();
    return true;
  }

  _toggleEntity(entityId: string) {
    const state = getState(this._hass, entityId);
    const domain = entityDomain(entityId);
    if (!state || !domain) return;
    this._triggerHaptic();
    if (domain === "light") {
      void this._invoke("light", stateIsOn(state) ? "turn_off" : "turn_on", { entity_id: entityId });
      return;
    }
    if (domain === "fan") {
      void this._invoke("fan", stateIsOn(state) ? "turn_off" : "turn_on", { entity_id: entityId });
      return;
    }
    if (domain === "cover") {
      void this._invoke("cover", stateIsOpen(state) ? "close_cover" : "open_cover", { entity_id: entityId });
      return;
    }
    if (domain === "switch") {
      void this._invoke("switch", stateIsOn(state) ? "turn_off" : "turn_on", { entity_id: entityId });
    }
  }


  _runClimateDelta(entityId: string, delta: number) {
    const state = getState(this._hass, entityId);
    if (!state) return;
    const current = finiteNumber(state.attributes?.temperature);
    if (current === null) return;
    this._triggerHaptic();
    void this._invoke("climate", "set_temperature", { entity_id: entityId, temperature: current + delta });
  }

  _runMediaControl(control: string) {
    const entityId = this._config?.media_player;
    if (!entityId) return;
    this._triggerHaptic();
    if (control === "play_pause") {
      const state = getState(this._hass, entityId);
      const playing = normalizeTextKey(state?.state) === "playing";
      void this._invoke("media_player", playing ? "media_pause" : "media_play", { entity_id: entityId });
      return;
    }
    if (control === "next") void this._invoke("media_player", "media_next_track", { entity_id: entityId });
    if (control === "prev") void this._invoke("media_player", "media_previous_track", { entity_id: entityId });
  }


  _triggerHaptic() {
    if (this._config?.haptics?.enabled !== true) return;
    fireEvent(this, "haptic", this._config.haptics.style || "medium", { bubbles: true, composed: true });
  }

  _invoke(domain: string, service: string, data: Record<string, unknown> = {}, target: Record<string, unknown> | null = null) {
    return invokeHassService(this, this._hass, domain, service, data, target);
  }

  _parseActionObject(value: unknown) {
    if (isObject(value)) return deepClone(value);
    const source = String(value || "").trim();
    if (!source) return {};
    try {
      const parsed = JSON.parse(source);
      return isObject(parsed) ? parsed : {};
    } catch (_error) {
      return {};
    }
  }

  _isConfiguredServiceAllowed(serviceValue: unknown) {
    const security = isObject(this._config.security) ? this._config.security : DEFAULT_CONFIG.security;
    if (security.strict_service_actions === false) return true;
    const normalizedService = String(serviceValue || "").trim().toLowerCase();
    const separator = normalizedService.indexOf(".");
    if (separator <= 0 || separator >= normalizedService.length - 1) return false;
    const domain = normalizedService.slice(0, separator);
    const allowedServices = Array.isArray(security.allowed_services)
      ? security.allowed_services.map(item => String(item || "").trim().toLowerCase()).filter(Boolean)
      : [];
    const allowedDomains = Array.isArray(security.allowed_service_domains)
      ? security.allowed_service_domains.map(item => String(item || "").trim().toLowerCase()).filter(Boolean)
      : [];
    return allowedServices.includes(normalizedService) || allowedDomains.includes(domain);
  }

  _runConfiguredService(prefix: string) {
    const serviceValue = String(this._config?.[`${prefix}_service`] || "").trim();
    const separator = serviceValue.indexOf(".");
    if (separator <= 0 || separator >= serviceValue.length - 1) return;
    if (!this._isConfiguredServiceAllowed(serviceValue)) {
      window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Room Summary Card", serviceValue);
      return;
    }
    const domain = serviceValue.slice(0, separator);
    const service = serviceValue.slice(separator + 1);
    const data = this._parseActionObject(this._config?.[`${prefix}_service_data`]);
    const target = this._parseActionObject(this._config?.[`${prefix}_service_target`]);
    void this._invoke(domain, service, data, Object.keys(target).length ? target : null);
  }

  _primaryActionEntity() {
    const cfg = this._config || {};
    return cfg.climate || cfg.temperature || cfg.camera || cfg.media_player || cfg.lights?.[0] || "";
  }

  _performCardAction(prefix: string) {
    const cfg = this._config || {};
    const action = String(cfg[`${prefix}_action`] || "none");
    if (action === "none") return;
    this._triggerHaptic();
    if (action === "more-info") {
      const entity = this._primaryActionEntity();
      if (entity) fireEvent(this, "hass-more-info", { entityId: entity });
      return;
    }
    if (action === "toggle") {
      this._toggleEntity(this._primaryActionEntity());
      return;
    }
    if (action === "service") {
      this._runConfiguredService(prefix);
      return;
    }
    if (action === "navigate") {
      const pathValue = prefix === "tap" ? cfg.navigation_path : cfg[`${prefix}_navigation_path`];
      const path = window.NodaliaUtils?.sanitizeActionUrl?.(pathValue, { allowRelative: true, allowHash: true }) || "";
      if (path && !path.includes("://") && !/^(?:https?:)?\/\//i.test(path)) {
        fireEvent(this, "hass-navigate", { path });
      }
      return;
    }
    if (action === "url") {
      const url = window.NodaliaUtils?.sanitizeActionUrl?.(cfg[`${prefix}_url`], { allowRelative: true });
      if (url) window.open(url, cfg[`${prefix}_new_tab`] ? "_blank" : "_self", "noopener,noreferrer");
    }
  }

  _runQuickAction(action: string) {
    const cfg = this._config || {};
    this._triggerHaptic();
    if (action === "lights_on" && cfg.lights?.length) {
      void this._invoke("light", "turn_on", { entity_id: cfg.lights });
      return;
    }
    if (action === "lights_off" && cfg.lights?.length) {
      void this._invoke("light", "turn_off", { entity_id: cfg.lights });
      return;
    }
    if (action === "covers_close" && cfg.covers?.length) {
      void this._invoke("cover", "close_cover", { entity_id: cfg.covers });
      return;
    }
    if (action === "covers_open" && cfg.covers?.length) {
      void this._invoke("cover", "open_cover", { entity_id: cfg.covers });
      return;
    }
    if (action === "camera" && cfg.camera) {
      fireEvent(this, "hass-more-info", { entityId: cfg.camera });
      return;
    }
    if (action === "climate" && cfg.climate) {
      fireEvent(this, "hass-more-info", { entityId: cfg.climate });
      return;
    }
    if (action === "media" && cfg.media_player) {
      fireEvent(this, "hass-more-info", { entityId: cfg.media_player });
      return;
    }
    if (action === "fans_on" && cfg.fans?.length) {
      void this._invoke("fan", "turn_on", { entity_id: cfg.fans });
      return;
    }
    if (action === "fans_off" && cfg.fans?.length) {
      void this._invoke("fan", "turn_off", { entity_id: cfg.fans });
      return;
    }
    if (action === "climate_up" && cfg.climate) {
      this._runClimateDelta(cfg.climate, 1);
      return;
    }
    if (action === "climate_down" && cfg.climate) {
      this._runClimateDelta(cfg.climate, -1);
      return;
    }
    if (action === "media_play_pause" && cfg.media_player) {
      this._runMediaControl("play_pause");
      return;
    }
    if (action === "media_on" && cfg.media_player) {
      void this._invoke("media_player", "turn_on", { entity_id: cfg.media_player });
      return;
    }
    if (action === "media_off" && cfg.media_player) {
      void this._invoke("media_player", "turn_off", { entity_id: cfg.media_player });
      return;
    }
    if (action === "security") {
      this._setHubPanel("security");
    }
  }

  _onShadowClick(event: Event) {
    const el = event.composedPath().find(roomActionElement);
    if (!el) return;
    event.preventDefault();
    event.stopPropagation();
    const action = el.dataset.roomAction;
    if (action === "primary") {
      if (this._suppressNextPrimaryClick) {
        this._suppressNextPrimaryClick = false;
        return;
      }
      this._performCardAction("tap");
      return;
    }
    if (action?.startsWith("nav:")) {
      this._setHubPanel(action.slice(4));
      return;
    }
    if (action === "toggle-hub-expand") {
      this._hubExpanded = !this._hubExpanded;
      this._activePanel = "home";
      this._lastRenderSignature = "";
      this._triggerHaptic();
      this._render();
      return;
    }
    if (action?.startsWith("toggle:")) {
      this._toggleEntity(action.slice(7));
      return;
    }
    if (action?.startsWith("cover:")) {
      const [, service = "", entityId = ""] = action.split(":");
      if (!entityId) return;
      this._triggerHaptic();
      void this._invoke("cover", service, { entity_id: entityId });
      return;
    }
    if (action?.startsWith("more-info:")) {
      const entityId = action.slice(10);
      if (entityId) {
        this._triggerHaptic();
        fireEvent(this, "hass-more-info", { entityId });
      }
      return;
    }
    if (action?.startsWith("quick:")) this._runQuickAction(action.slice(6));
  }

  _renderHubBubble(icon: string, action: string, { active = false, large = false, label = "" }: {active?: boolean | null; large?: boolean; label?: string} = {}) {
    const classes = [
      "room-hub__bubble",
      active ? "room-hub__bubble--active" : "",
      large ? "room-hub__bubble--large" : "",
    ].filter(Boolean).join(" ");
    return `<button type="button" class="${classes}" data-room-action="${escapeHtml(action)}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label || icon)}">
      <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
    </button>`;
  }

  _renderHubRail(navItems: HubAction[], activePanel: string) {
    const bubbles = [];
    if (activePanel !== "home") {
      bubbles.push(this._renderHubBubble("mdi:home", "nav:home", {
        active: false,
        label: this._t("hubHome", "Home"),
      }));
    }
    navItems
      .filter(item => activePanel === "home" || item.id !== activePanel)
      .forEach(item => {
        bubbles.push(this._renderHubBubble(item.icon, `nav:${item.id}`, {
          active: activePanel === item.id || item.active === true,
          label: item.label,
        }));
      });
    return `<aside class="room-hub__rail" aria-label="${escapeHtml(this._t("hubNavigation", "Room navigation"))}">
      ${bubbles.join("")}
    </aside>`;
  }

  _renderHubHomeMedia(config: RoomConfig) {
    if (config.show_media === false) return "";
    const ids = hubMediaPlayerIds(config);
    if (!ids.length) return "";
    return `<div class="room-hub__embed-host room-hub__embed-host--media" data-hub-embed="media" data-hub-slot="group" data-hub-media="group" data-entity="${escapeHtml(ids[0])}"></div>`;
  }

  _renderHubHomeCamera(config: RoomConfig) {
    if (config.show_camera === false || !config.camera) return "";
    return `<div class="room-hub__embed-host room-hub__embed-host--camera" data-hub-embed="camera" data-hub-slot="live" data-entity="${escapeHtml(config.camera)}"></div>`;
  }

  _hubEmbedStylePack(config: RoomConfig) {
    const base = normalizeConfig(config);
    return {
      language: base.language,
      animations: { ...deepClone(base.animations), content_duration: 0 },
      haptics: deepClone(base.haptics),
    };
  }

  _hubEmbeddedAccentPack(config: RoomConfig) {
    const normalizedStyles=normalizeConfig(config).styles;
    const parent = {...deepClone(normalizedStyles),card:{...normalizedStyles.card},hub:{...normalizedStyles.hub},control:{...normalizedStyles.control}};
    const hub = parent.hub || {};
    const hubDefaults = DEFAULT_CONFIG.styles.hub;
    const accent = normalizedStyles.accent || "var(--primary-color)";
    return {
      ...parent,
      title_size: hub.embed_title_size || hubDefaults.embed_title_size,
      chip_font_size: hub.embed_chip_font_size || hubDefaults.embed_chip_font_size,
      chip_height: hub.embed_chip_height || hubDefaults.embed_chip_height,
      chip_padding: hub.embed_chip_padding || hubDefaults.embed_chip_padding,
      accent,
      control: {
        ...parent.control,
        accent_background: parent.control?.accent_background || `color-mix(in srgb, ${accent} 14%, transparent)`,
      },
    };
  }

  _hubEmbedCustomization(config: RoomConfig, host: HTMLElement) {
    const listKeyByType: Record<string, string> = {
      light: "lights",
      vacuum: "vacuums",
      fan: "fans",
      humidifier: "humidifiers",
      entity: "others",
      lock: "others",
    };
    const listKey = listKeyByType[String(host?.dataset?.hubEmbed || "")];
    if (!listKey) return {};
    const entityId = String(host?.dataset?.entity || "").trim();
    if (host?.dataset?.hubEmbed === "lock" && !config.others?.includes(entityId)) return {};
    const index = Number(host?.dataset?.hubIndex);
    const options = config.embed_options?.[listKey] || [];
    const option: Record<string, unknown> = options.find(item => String(item?.entity || "").trim() === entityId)
      || (Number.isInteger(index) ? options[index] : null)
      || {};
    return {
      ...(option.name ? { name: option.name } : {}),
      ...(option.icon ? { icon: option.icon } : {}),
    };
  }

  _hubMediaEmbedConfig(config: RoomConfig, host: HTMLElement) {
    const native: Record<string, unknown> = isObject(config.media_config) ? deepClone(config.media_config) : {};
    const entityId = String(host?.dataset?.entity || "").trim();
    const scope = String(host?.dataset?.hubMedia || "single");
    const ids = hubMediaPlayerIds(config);
    const nativePlayers = Array.isArray(native.players) ? native.players.filter((item): item is Record<string, unknown> => isObject(item)).filter(player => player.entity) : [];
    const matchingPlayer = nativePlayers.find(player => String(player.entity || "").trim() === entityId);
    const groupedPlayers = nativePlayers.length
      ? nativePlayers
      : ids.map(entity => ({ entity }));
    const selectedPlayers: Record<string, unknown>[] = scope === "group" ? groupedPlayers : [matchingPlayer || { entity: entityId }];
    const players = selectedPlayers.filter(player => player.entity)
      .map(player => ({ ...player, show: player.show !== false }));
    const nativeAnimations = isObject(native.animations) ? native.animations : config.animations;
    const nativeLayout = isObject(native.layout) ? native.layout : {};
    const requestedMode = String(nativeLayout.mode || "auto").trim().toLowerCase();
    const explicitModes = new Set(["standard", "square", "chip", "compact", "artwork"]);
    // Hub media lives in a wide panel. Auto still picked square for mid widths and
    // hid the entity icon — default embeds to standard unless the user picked a mode.
    const layoutMode = explicitModes.has(requestedMode) ? requestedMode : "standard";
    const nativeGrid = isObject(native.grid_options) ? native.grid_options : {};
    const configuredColumns = Number(nativeGrid.columns);
    const nativeStyles = isObject(native.styles) ? deepClone(native.styles) : {};
    const nativeMediaStyles = isObject(nativeStyles.media_player) ? nativeStyles.media_player : {};
    return {
      ...native,
      show: true,
      show_state: native.show_state ?? false,
      show_device_chip: native.show_device_chip ?? true,
      album_cover_background: native.album_cover_background !== false,
      players,
      animations: { ...deepClone(nativeAnimations), content_duration: 0, panel_duration: 0 },
      layout: {
        ...nativeLayout,
        max_width: nativeLayout.max_width || "100%",
        mode: layoutMode,
        fixed: false,
        reserve_space: false,
      },
      grid_options: {
        ...nativeGrid,
        columns: Number.isFinite(configuredColumns) && configuredColumns > 0 ? configuredColumns : 12,
      },
      styles: {
        ...nativeStyles,
        media_player: {
          max_width: "none",
          ...nativeMediaStyles,
        },
      },
    };
  }

  _hubCameraEmbedConfig(config: RoomConfig, host: HTMLElement) {
    const entityId = String(host?.dataset?.entity || "").trim();
    const native: Record<string, unknown> = isObject(config.camera_config) ? deepClone(config.camera_config) : {};
    const embeddedStyles = this._hubEmbeddedAccentPack(config);
    const cameras = Array.isArray(native.cameras)
      ? native.cameras.map(id => String(id || "").trim()).filter(Boolean)
      : [];
    if (entityId && !cameras.includes(entityId)) {
      cameras.unshift(entityId);
    }
    const nativeStyles: Record<string, unknown> = isObject(native.styles) ? native.styles : {};
    const nativeCardStyles = isObject(nativeStyles.card) ? nativeStyles.card : {};
    return {
      ...native,
      entity: entityId || native.entity || cameras[0] || "",
      cameras: cameras.length ? cameras : (entityId ? [entityId] : []),
      show_name: native.show_name === true,
      show_state: native.show_state === true,
      show_status_chips: native.show_status_chips === true,
      styles: {
        ...embeddedStyles,
        ...nativeStyles,
        card: {
          ...(embeddedStyles.card || {}),
          ...nativeCardStyles,
          padding: nativeCardStyles.padding || "8px",
        },
        preview: {
          aspect_ratio: "16 / 9",
          min_height: "140px",
          border_radius: "18px",
          ...(isObject(nativeStyles.preview) ? nativeStyles.preview : {}),
        },
      },
    };
  }

  _hubConfiguredEmbedKeys(config: RoomConfig) {
    const keys = new Set();
    const add = (type: string, id: string, slot: string) => {
      const entityId = String(id || "").trim();
      if (entityId) keys.add(`${type === "entity" && entityId.startsWith("lock.") ? "lock" : type}:${entityId}:${slot}`);
    };
    (config.lights || []).forEach(id => add("light", id, "panel"));
    (config.vacuums || []).forEach(id => add("vacuum", id, "panel"));
    (config.fans || []).forEach(id => add("fan", id, "panel"));
    (config.humidifiers || []).forEach(id => add("humidifier", id, "panel"));
    (config.others || []).forEach(id => add("entity", id, "panel"));
    hubSecurityEntityIds(config).forEach(id => add("entity", id, "panel"));
    hubAlarmEntityIds(config).forEach(id => add("alarm", id, "panel"));
    if (config.climate) add("climate", config.climate, "panel");
    const mediaIds = hubMediaPlayerIds(config);
    if (mediaIds[0]) add("media", mediaIds[0], "group");
    if (config.camera) add("camera", config.camera, "live");
    return keys;
  }

  _mountHubEmbeddedCards() {
    if (!this.shadowRoot) return;
    const config = normalizeConfig(this._config || {});
    const pack = this._hubEmbedStylePack(config);
    const embeddedStyles = this._hubEmbeddedAccentPack(config);
    const cacheKeyForHost = (host: HTMLElement) => {
      const entityId = String(host?.dataset?.entity || "").trim();
      const embedType = String(host?.dataset?.hubEmbed || "").trim();
      const slot = String(host?.dataset?.hubSlot || "panel").trim();
      return entityId && embedType ? `${embedType}:${entityId}:${slot}` : "";
    };

    const mount = (host: Element, tagName: string, extra: Record<string, unknown> = {}) => {
      if (!(host instanceof HTMLElement)) return;
      const entityId = String(host.dataset.entity || "").trim();
      if (!entityId) return;
      if (!customElements.get(tagName)) return;
      const cacheKey = cacheKeyForHost(host);
      let card = this._hubEmbedCache?.get(cacheKey);
      if (!card) {
        const node = document.createElement(tagName);
        if (!isLovelaceEditorElement(node)) return;
        card = node;
        this._hubEmbedCache?.set(cacheKey, card);
      }
      if (card.parentElement !== host) {
        host.replaceChildren(card);
      }
      const cardConfig = { entity: entityId, ...pack, ...extra, ...this._hubEmbedCustomization(config, host) };
      const configSignature = JSON.stringify(cardConfig);
      const configChanged = this._hubEmbedConfigSignatures.get(card) !== configSignature;
      if (this._hass) Object.assign(card, { _hass: this._hass });
      if (configChanged) {
        try {
          card.setConfig(cardConfig);
          this._hubEmbedConfigSignatures.set(card, configSignature);
        } catch (error) {
          console.warn(`[nodalia-room-summary-card] ${tagName} setConfig failed`, error);
        }
      }
      if (this._hass) {
        card.hass = this._hass;
      }
    };

    this.shadowRoot.querySelectorAll('[data-hub-embed="light"]').forEach(host => {
      mount(host, "nodalia-light-card", {
        auto_expand: true,
        compact_layout_mode: "never",
        show_brightness: true,
        show_slider_mode_buttons: true,
        show_color_controls: true,
        show_temperature_controls: true,
        show_quick_brightness: false,
        show_quick_color_presets: false,
        show_quick_temperature_presets: false,
        tap_action: "toggle",
        icon_tap_action: "toggle",
        styles: embeddedStyles,
      });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="vacuum"]').forEach(host => {
      mount(host, "nodalia-vacuum-card", {
        show_mode_controls: true,
        show_fan_presets: true,
        show_return_to_base: true,
        show_stop: true,
        show_locate: true,
        show_state_chip: true,
        show_battery_chip: true,
        styles: embeddedStyles,
      });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="fan"]').forEach(host => {
      mount(host, "nodalia-fan-card", {
        show_slider: true,
        show_preset_modes: true,
        show_oscillation: true,
        compact_layout_mode: "never",
        tap_action: "toggle",
        icon_tap_action: "toggle",
        styles: embeddedStyles,
      });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="humidifier"]').forEach(host => {
      mount(host, "nodalia-humidifier-card", {
        show_slider: true,
        show_mode_button: true,
        show_fan_mode_button: true,
        compact_layout_mode: "never",
        tap_action: "toggle",
        icon_tap_action: "toggle",
        styles: embeddedStyles,
      });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="climate"]').forEach(host => {
      mount(host, "nodalia-climate-card", {
        layout: "compact",
        show_schedule_button: false,
        styles: embeddedStyles,
      });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="alarm"]').forEach(host => {
      mount(host, "nodalia-alarm-panel-card", {
        compact_layout_mode: "never",
        styles: embeddedStyles,
      });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="lock"]').forEach(host => {
      mount(host, "nodalia-lock-card", { styles: embeddedStyles });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="entity"]').forEach(host => {
      mount(host, "nodalia-entity-card", {
        compact_layout_mode: "never",
        styles: embeddedStyles,
      });
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="media"]').forEach(host => {
      if (host instanceof HTMLElement) mount(host, "nodalia-media-player", this._hubMediaEmbedConfig(config, host));
    });
    this.shadowRoot.querySelectorAll('[data-hub-embed="camera"]').forEach(host => {
      if (host instanceof HTMLElement) mount(host, "nodalia-camera-card", this._hubCameraEmbedConfig(config, host));
    });
    const configuredKeys = this._hubConfiguredEmbedKeys(config);
    for (const [key, card] of this._hubEmbedCache || []) {
      if (!configuredKeys.has(key)) {
        card.remove();
        this._hubEmbedCache.delete(key);
      }
    }
  }

  _renderHubEmbedHosts(entityIds: string[], embedType: string, slot = "panel") {
    return `<div class="room-hub__embed-list">${(entityIds || []).map((entityId, index) => `
      <div class="room-hub__embed-host" data-hub-embed="${escapeHtml(embedType === "entity" && entityId.startsWith("lock.") ? "lock" : embedType)}" data-hub-slot="${escapeHtml(slot)}" data-hub-index="${index}" data-entity="${escapeHtml(entityId)}"></div>
    `).join("")}</div>`;
  }

  _renderHubRoomIcon(icon: string, title: string, _styles: RoomStyles) {
    return `<button type="button" class="room-hub__room-icon" data-room-action="primary" data-nodalia-focus="card" aria-label="${escapeHtml(title)}" title="${escapeHtml(title)}">
      <ha-icon icon="${escapeHtml(icon || "mdi:floor-plan")}"></ha-icon>
    </button>`;
  }

  _renderHubHeader(config: RoomConfig, summary: RoomSummary, styles: RoomStyles, collapsed = false) {
    const title = config.name || this._t("defaultName", "Room");
    const statusChips = this._renderHubStatusChips(config, summary);
    const collapsible = config.collapsible === true;
    const climateKey = config.climate ? normalizeTextKey(getState(this._hass, config.climate)?.state) : "";
    const roomActive = summary.lights_on === true
      || Boolean(climateKey && !["off", "unavailable", "unknown"].includes(climateKey))
      || summary.occupied === true;
    const headerClasses = [
      "room-hub__header",
      "room-hub__home-header",
      roomActive ? "room-hub__header--active" : "",
      collapsible ? "room-hub__header--with-toggle" : "",
      collapsed ? "room-hub__header--collapsed" : "",
    ].filter(Boolean).join(" ");
    const toggleLabel = collapsed
      ? this._t("expandDetails", "Expand room details")
      : this._t("collapseDetails", "Collapse room details");
    return `<header class="${headerClasses}">
      ${this._renderHubRoomIcon(config.icon, title, styles)}
      <div class="room-hub__room-copy">
        <div class="room-hub__room-title">${escapeHtml(title)}</div>
        ${statusChips ? `<div class="room-hub__status-chips">${statusChips}</div>` : ""}
      </div>
      ${collapsible ? `<button type="button" class="room-hub__expand-toggle" data-room-action="toggle-hub-expand" aria-expanded="${collapsed ? "false" : "true"}" aria-label="${escapeHtml(toggleLabel)}" title="${escapeHtml(toggleLabel)}">
        <ha-icon icon="${collapsed ? "mdi:chevron-down" : "mdi:chevron-up"}"></ha-icon>
      </button>` : ""}
    </header>`;
  }

  _renderHubStatusChips(config: RoomConfig, summary: RoomSummary) {
    const chips: string[] = [];
    const pushChip = (className: string, icon: string, label: string, entityId: string) => {
      if (!entityId) return;
      chips.push(`<button type="button" class="room-hub__metric-bubble ${className}" data-room-action="more-info:${escapeHtml(entityId)}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">
        <ha-icon icon="${escapeHtml(icon)}"></ha-icon><span>${escapeHtml(label)}</span>
      </button>`);
    };
    const pushIconChip = (className: string, icon: string, label: string, entityId: string) => {
      if (!entityId) return;
      chips.push(`<button type="button" class="room-hub__metric-bubble room-hub__metric-bubble--icon-only ${className}" data-room-action="more-info:${escapeHtml(entityId)}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">
        <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
      </button>`);
    };
    if (config.show_temperature && config.temperature && summary.temperature !== "—") {
      pushChip(
        "room-hub__metric-bubble--temperature",
        "mdi:thermometer",
        summary.temperature,
        config.temperature,
      );
    }
    if (config.show_humidity && config.humidity && summary.humidity !== "—") {
      pushChip(
        "room-hub__metric-bubble--humidity",
        "mdi:water-percent",
        summary.humidity,
        config.humidity,
      );
    }
    if (config.show_presence && (config.presence || config.occupancy)) {
      const presenceEntity = config.presence || config.occupancy;
      if (summary.occupied) {
        pushIconChip(
          "room-hub__metric-bubble--presence room-hub__metric-bubble--presence-occupied",
          "mdi:account-check",
          this._t("occupied", "Occupied"),
          presenceEntity,
        );
      } else if (summary.empty) {
        pushIconChip(
          "room-hub__metric-bubble--presence room-hub__metric-bubble--presence-vacant",
          "mdi:account-off-outline",
          this._t("vacant", "Vacant"),
          presenceEntity,
        );
      }
    }
    if (config.show_power && config.power) {
      const powerState = getState(this._hass, config.power);
      const powerLabel = formatMetric(powerState);
      if (powerLabel !== "—") {
        pushChip("room-hub__metric-bubble--power", "mdi:flash", powerLabel, config.power);
      }
    }
    if (config.air_quality) {
      const airState = getState(this._hass, config.air_quality);
      const airLabel = formatMetric(airState);
      if (airLabel !== "—") {
        pushChip("room-hub__metric-bubble--air", "mdi:air-filter", airLabel, config.air_quality);
      }
    }
    if (config.show_camera && config.camera) {
      pushIconChip(
        summary.camera_offline
          ? "room-hub__metric-bubble--camera room-hub__metric-bubble--camera-offline"
          : "room-hub__metric-bubble--camera",
        "mdi:cctv",
        summary.camera_offline ? this._t("cameraOffline", "Camera offline") : this._t("camera", "Camera"),
        config.camera,
      );
    }
    if (config.show_security) {
      if (summary.doorsOpen > 0 && config.doors?.[0]) {
        pushChip(
          "room-hub__metric-bubble--security",
          "mdi:door-open",
          this._t("doorOpen", "Door open"),
          config.doors[0],
        );
      }
      if (summary.windowsOpen > 0 && config.windows?.[0]) {
        pushChip(
          "room-hub__metric-bubble--security",
          "mdi:window-open",
          this._t("windowOpen", "Window open"),
          config.windows[0],
        );
      }
      if (summary.locksUnlocked > 0 && config.locks?.[0]) {
        pushChip(
          "room-hub__metric-bubble--security",
          "mdi:lock-open-variant",
          this._t("lockUnlocked", "Unlocked"),
          config.locks[0],
        );
      }
      if (summary.alertsActive > 0 && config.alerts?.[0]) {
        pushChip(
          "room-hub__metric-bubble--security",
          "mdi:alert",
          this._t("alert", "Alert"),
          config.alerts[0],
        );
      }
      if (summary.alarmsTriggered > 0 && config.alarms?.[0]) {
        pushChip(
          "room-hub__metric-bubble--security",
          "mdi:shield-alert",
          this._t("alarm", "Alarm"),
          config.alarms[0],
        );
      }
    }
    return chips.join("");
  }

  _renderHubHome(config: RoomConfig, summary: RoomSummary, styles: RoomStyles, accentColor: string, collapsed = false) {
    const image = collapsed ? "" : window.NodaliaUtils?.sanitizeActionUrl?.(config.image, { allowRelative: true }) || "";
    const contextual = this._getContextualActions(summary, config, collapsed);
    const homeClass = image ? "room-hub__home room-hub__home--image" : "room-hub__home";
    const homeStyle = image ? ` style="--room-hub-bg-image:url('${escapeHtml(encodeCssUrl(image))}')"` : "";
    return `<div class="${homeClass}"${homeStyle}>
      <div class="room-hub__context-actions" data-hub-context-actions${contextual.length ? "" : " hidden"}>
        ${this._renderHubContextActions(contextual)}
      </div>
      ${collapsed ? "" : this._renderHubHomeMedia(config)}
      ${collapsed ? "" : this._renderHubHomeCamera(config)}
    </div>`;
  }

  _renderHubContextActions(contextual: HubAction[]) {
    const parts: string[] = [];
    for (let index = 0; index < contextual.length; index += 1) {
      const action = contextual[index];
      if (!action) continue;
      const next = contextual[index + 1];
      if (action.id === "climate_down" && next?.id === "climate_up") {
        const activeClass = action.active ? " room-hub__climate-stepper--active" : "";
        parts.push(`
          <div class="room-hub__climate-stepper${activeClass}">
            <button type="button" class="room-hub__context-action room-hub__climate-step-btn"
              data-room-action="quick:${escapeHtml(action.id)}"
              aria-label="${escapeHtml(action.label)}" title="${escapeHtml(action.label)}">
              <ha-icon icon="${escapeHtml(action.icon)}"></ha-icon>
            </button>
            <button type="button" class="room-hub__climate-readout"
              data-room-action="nav:climate"
              aria-label="${escapeHtml(this._t("climateLabel", "Climate"))}" title="${escapeHtml(this._t("climateLabel", "Climate"))}">
              <ha-icon icon="mdi:thermometer"></ha-icon>
              <span>${escapeHtml(action.badge || "—")}</span>
            </button>
            <button type="button" class="room-hub__context-action room-hub__climate-step-btn"
              data-room-action="quick:${escapeHtml(next.id)}"
              aria-label="${escapeHtml(next.label)}" title="${escapeHtml(next.label)}">
              <ha-icon icon="${escapeHtml(next.icon)}"></ha-icon>
            </button>
          </div>`);
        index += 1;
        continue;
      }
      const hasBadge = Boolean(action.badge);
      parts.push(`
        <button type="button" class="room-hub__context-action${hasBadge ? " room-hub__context-action--pill" : ""} ${action.active ? "room-hub__context-action--active" : ""} ${action.warn ? "room-hub__context-action--warn" : ""}"
          data-room-action="quick:${escapeHtml(action.id)}"
          aria-label="${escapeHtml(action.label)}" title="${escapeHtml(action.label)}">
          <ha-icon icon="${escapeHtml(action.icon)}"></ha-icon>
          ${hasBadge ? `<span class="room-hub__context-badge">${escapeHtml(action.badge || "")}</span>` : ""}
        </button>`);
    }
    return parts.join("");
  }

  _renderHubLightPanel(config: RoomConfig) {
    return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.lights, "light")}</div>`;
  }

  _renderHubFanPanel(config: RoomConfig) {
    return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.fans, "fan")}</div>`;
  }

  _renderHubHumidifierPanel(config: RoomConfig) {
    return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.humidifiers, "humidifier")}</div>`;
  }

  _renderHubOthersPanel(config: RoomConfig) {
    return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.others, "entity")}</div>`;
  }

  _renderHubCoverPanel(config: RoomConfig) {
    return `<div class="room-hub__panel room-hub__panel--covers">
      <div class="room-hub__device-list">${(config.covers || []).map(entityId => {
    const state = getState(this._hass, entityId);
    const position = finiteNumber(state?.attributes?.current_position);
    const open = state && stateIsOpen(state);
    const label = this._entityLabel(entityId);
    return `<article class="room-hub__device-row ${open ? "is-on" : ""}">
      <button type="button" class="room-hub__device-icon" data-room-action="toggle:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${open ? this._t("closeCovers", "Close covers") : this._t("openCovers", "Open covers")}: ${label}`)}">
        <ha-icon icon="${escapeHtml(this._entityIcon(entityId, "mdi:window-shutter"))}"></ha-icon>
      </button>
      <div class="room-hub__device-body">
        <div class="room-hub__device-name">${escapeHtml(label)}</div>
        <div class="room-hub__device-state">${escapeHtml(position !== null ? `${position}%` : String(state?.state || "—"))}</div>
        <div class="room-hub__device-controls">
          <button type="button" class="room-hub__mini-control" data-room-action="cover:open_cover:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${this._t("openCovers", "Open covers")}: ${label}`)}"><ha-icon icon="mdi:arrow-up"></ha-icon></button>
          <button type="button" class="room-hub__mini-control" data-room-action="cover:stop_cover:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${this._t("stopCovers", "Stop covers")}: ${label}`)}"><ha-icon icon="mdi:stop"></ha-icon></button>
          <button type="button" class="room-hub__mini-control" data-room-action="cover:close_cover:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${this._t("closeCovers", "Close covers")}: ${label}`)}"><ha-icon icon="mdi:arrow-down"></ha-icon></button>
        </div>
      </div>
    </article>`;
  }).join("")}</div>
    </div>`;
  }

  _renderHubClimatePanel(config: RoomConfig) {
    if (!config.climate) return "";
    return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts([config.climate], "climate")}</div>`;
  }

  _renderHubVacuumPanel(config: RoomConfig) {
    return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.vacuums, "vacuum")}</div>`;
  }

  _renderHubCameraPanel(config: RoomConfig) {
    if (!config.camera) return "";
    return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts([config.camera], "camera", "live")}</div>`;
  }

  _renderHubSecurityPanel(config: RoomConfig) {
    const alarmIds = hubAlarmEntityIds(config);
    const sensorIds = hubSecurityEntityIds(config);
    return `<div class="room-hub__panel room-hub__panel--embed">
      ${alarmIds.length ? this._renderHubEmbedHosts(alarmIds, "alarm") : ""}
      ${sensorIds.length ? this._renderHubEmbedHosts(sensorIds, "entity") : ""}
    </div>`;
  }

  _renderHubPanelContent(panel: string, config: RoomConfig, summary: RoomSummary, styles: RoomStyles, accentColor: string) {
    if (panel === "lights") return this._renderHubLightPanel(config);
    if (panel === "covers") return this._renderHubCoverPanel(config);
    if (panel === "climate") return this._renderHubClimatePanel(config);
    if (panel === "vacuum") return this._renderHubVacuumPanel(config);
    if (panel === "fans") return this._renderHubFanPanel(config);
    if (panel === "humidifiers") return this._renderHubHumidifierPanel(config);
    if (panel === "camera") return this._renderHubCameraPanel(config);
    if (panel === "security") return this._renderHubSecurityPanel(config);
    if (panel === "others") return this._renderHubOthersPanel(config);
    return this._renderHubHome(config, summary, styles, accentColor);
  }

  _renderHub() {
    const restoreFocus = this._captureHubFocus();
    if (!this.shadowRoot) return ;
    const config = normalizeConfig(this._config || {});
    const summary = buildRoomSummary(this._hass, config);
    const styles = config.styles || DEFAULT_CONFIG.styles;
    const hubStyles = styles.hub || DEFAULT_CONFIG.styles.hub;
    const accentColor = escapeHtml(styles.accent || "var(--primary-color)");
    const hubMetricFont = escapeHtml(hubStyles.metric_chip_font_size || DEFAULT_CONFIG.styles.hub.metric_chip_font_size);
    const hubMetricHeight = escapeHtml(hubStyles.metric_chip_height || DEFAULT_CONFIG.styles.hub.metric_chip_height);
    const hubMetricPadding = escapeHtml(hubStyles.metric_chip_padding || DEFAULT_CONFIG.styles.hub.metric_chip_padding);
    const hubMetricIcon = escapeHtml(hubStyles.metric_chip_icon_size || DEFAULT_CONFIG.styles.hub.metric_chip_icon_size);
    const hubActionSize = escapeHtml(hubStyles.context_action_size || DEFAULT_CONFIG.styles.hub.context_action_size);
    const hubActionIcon = escapeHtml(hubStyles.context_action_icon_size || DEFAULT_CONFIG.styles.hub.context_action_icon_size);
    const hubDeviceName = escapeHtml(hubStyles.device_name_size || DEFAULT_CONFIG.styles.hub.device_name_size);
    const hubDeviceState = escapeHtml(hubStyles.device_state_size || DEFAULT_CONFIG.styles.hub.device_state_size);
    const collapsible = config.collapsible === true;
    const collapsed = collapsible && this._hubExpanded !== true;
    const activePanel = collapsed ? "home" : HUB_PANELS.has(this._activePanel) ? this._activePanel : "home";
    const navItems = this._getHubNavItems(config, summary);
    // Only the visible panel belongs in the DOM. Embedded cards are relatively
    // expensive and must not receive hass updates while their panel is hidden.
    const renderedPanels = [activePanel];
    const animate = config.animations?.enabled !== false && this._animateContentOnNextRender;
    const cardBackground = styles.card.background;
    const cardBorder = styles.card.border;
    const cardShadow = styles.card.box_shadow;
    const climateStateKey = config.climate ? normalizeTextKey(getState(this._hass, config.climate)?.state) : "";
    const isRoomActive = summary.lights_on === true
      || Boolean(climateStateKey && !["off", "unavailable", "unknown"].includes(climateStateKey))
      || summary.occupied === true;
    const embedOffTint = escapeHtml(styles.embed_off_tint || DEFAULT_CONFIG.styles.embed_off_tint);
    const existingShell = this.shadowRoot.querySelector("ha-card.room-summary-card--hub");
    if (existingShell && this._hubShellConfigSignature === this._configSignature) {
      existingShell.classList.toggle("room-summary-card--active", isRoomActive);
      this._parkHubEmbeddedCards();
      const body = this.shadowRoot.querySelector(".room-hub__body");
      if (body) {
        body.classList.toggle("room-hub__body--enter", Boolean(animate));
        body.innerHTML = renderedPanels.map(panel => this._hubViewMarkup(panel, config, summary, styles, styles.accent || "var(--primary-color)", collapsed)).join("");
      }
      this._syncHubChrome(config, summary, styles, collapsed, activePanel);
      this._animateContentOnNextRender = false;
      this._mountHubEmbeddedCards();
      restoreFocus();
      return;
    }
    this._parkHubEmbeddedCards();
    this._hubShellConfigSignature = this._configSignature;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; --room-hub-duration:${config.animations?.enabled ? config.animations.content_duration : 0}ms; }
        * { box-sizing:border-box; }
        ha-card.room-summary-card--hub {
          isolation: auto;
          overflow: visible;
        }
        ha-card {
          background:${cardBackground};
          border:${cardBorder};
          border-radius:${styles.card.border_radius};
          box-shadow:${cardShadow};
          color:var(--primary-text-color);
          display:block;
          isolation:isolate;
          overflow:hidden;
          position:relative;
          transition:background 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
        }
        ha-card::before {
          background:linear-gradient(180deg, color-mix(in srgb, #ffffff 10%, transparent) 0%, color-mix(in srgb, #ffffff 2%, transparent) 24%, transparent 56%);
          border-radius:inherit; content:""; inset:0; pointer-events:none; position:absolute; z-index:0;
        }
        ha-card::after {
          background:
            radial-gradient(circle at 12% 14%, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 14%, transparent) 34%, transparent 64%),
            radial-gradient(ellipse 80% 65% at 88% 106%, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, transparent 64%),
            linear-gradient(145deg, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, transparent 66%);
          border-radius:inherit; content:""; inset:0; opacity:0; pointer-events:none; position:absolute; transition:opacity 220ms ease; z-index:0;
        }
        ha-card.room-summary-card--active::after { opacity:1; }
        .room-hub { align-items:start; display:grid; gap:14px; grid-template-columns:minmax(0,1fr) auto; min-height:${collapsed ? "0" : "210px"}; overflow:visible; padding:${styles.card.padding}; position:relative; z-index:1; }
        .room-hub__stage { align-content:start; display:grid; gap:14px; grid-template-rows:auto auto; min-width:0; overflow:visible; }
        .room-hub__body { align-self:start; min-width:0; overflow:visible; }
        /* No animation-fill-mode / lingering transform: transform creates a
           containing block that traps position:fixed overlays (camera expand). */
        .room-hub__body--enter { animation:room-hub-slide calc(var(--room-hub-duration) * 0.9) cubic-bezier(.22,.84,.26,1); }
        .room-hub__view { align-content:start; display:grid; min-width:0; overflow:visible; }
        .room-hub__view[hidden] { display:none !important; }
        .room-hub__rail {
          align-items:center; background:color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
          border-radius:999px; display:flex; flex-direction:column; gap:6px; justify-content:flex-start; padding:6px;
        }
        .room-hub--camera-expanded .room-hub__header,
        .room-hub--camera-expanded .room-hub__rail,
        .room-hub--camera-expanded .room-hub__context-actions { visibility: hidden; pointer-events: none; }
        .room-hub__bubble {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border:0; border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 8px 18px rgba(0, 0, 0, 0.14);
          color:var(--primary-text-color); cursor:pointer; display:inline-flex; height:40px; justify-content:center; padding:0; width:40px;
          transition:transform 150ms ease, background 180ms ease, box-shadow 180ms ease;
        }
        .room-hub__bubble:hover { transform:translateY(-1px); }
        .room-hub__bubble--large { height:72px; width:72px; }
        .room-hub__bubble--active, .room-hub__device-row.is-on .room-hub__device-icon {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.12)),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor};
        }
        .room-hub__bubble ha-icon, .room-hub__device-icon ha-icon { --mdc-icon-size:20px; }
        .room-hub__bubble--large ha-icon { --mdc-icon-size:34px; }
        .room-hub__bubble:active, .room-hub__mini-control:active, .room-hub__room-icon:active, .room-hub__device-icon:active { transform:scale(0.96); }
        .room-hub__home { display:grid; gap:12px; }
        .room-hub__home--image {
          background:center/cover no-repeat var(--room-hub-bg-image); border-radius:22px; isolation:isolate; overflow:hidden;
          padding:12px; position:relative;
        }
        .room-hub__home--image::before {
          background:linear-gradient(135deg, color-mix(in srgb, var(--ha-card-background) 72%, transparent), color-mix(in srgb, var(--ha-card-background) 90%, transparent));
          border-radius:inherit; content:""; inset:0; pointer-events:none; position:absolute; z-index:0;
        }
        .room-hub__header, .room-hub__context-actions, .room-hub__device-list, .room-hub__embed-list { position:relative; z-index:1; }
        .room-hub__header { align-items:center; display:grid; gap:12px; grid-template-columns:auto minmax(0,1fr); }
        .room-hub__header--with-toggle { grid-template-columns:auto minmax(0,1fr) auto; }
        .room-hub__header--collapsed { grid-template-columns:auto minmax(0,1fr) auto; }
        .room-hub__room-icon {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:50px; justify-content:center; width:50px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 8px 18px rgba(0, 0, 0, 0.14);
          transition:background 180ms ease, color 180ms ease, transform 150ms ease;
        }
        .room-hub__header--active .room-hub__room-icon {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.12)),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor};
        }
        .room-hub__room-icon ha-icon { --mdc-icon-size:26px; }
        .room-hub__header--collapsed .room-hub__room-icon { height:42px; width:42px; }
        .room-hub__header--collapsed .room-hub__room-icon ha-icon { --mdc-icon-size:22px; }
        .room-hub__expand-toggle {
          align-items:center; appearance:none; background:color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:36px; justify-content:center; padding:0; width:36px;
          transition:transform 150ms ease, background 180ms ease;
        }
        .room-hub__expand-toggle ha-icon { --mdc-icon-size:20px; }
        .room-hub__expand-toggle:active { transform:scale(0.96); }
        .room-hub__room-copy { align-content:center; display:grid; gap:6px; min-width:0; width:100%; }
        .room-hub__room-title { font-size:${styles.title_size}; font-weight:700; letter-spacing:-0.015em; line-height:1.2; min-width:0; overflow-wrap:anywhere; width:100%; }
        .room-hub__status-chips { align-items:center; display:flex; flex-wrap:wrap; gap:6px; justify-content:flex-start; min-width:0; width:100%; }
        .room-hub__metric-bubble {
          align-items:center; appearance:none; border:0; border-radius:999px;
          box-shadow:inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent), 0 8px 18px rgba(0,0,0,0.08); cursor:pointer;
          display:inline-flex; font:inherit; font-size:${hubMetricFont}; font-variant-numeric:tabular-nums; font-weight:700; gap:4px; line-height:1; min-height:${hubMetricHeight}; padding:${hubMetricPadding};
          transition:transform 150ms ease, background 180ms ease;
        }
        .room-hub__metric-bubble ha-icon { --mdc-icon-size:${hubMetricIcon}; flex:0 0 auto; }
        .room-hub__metric-bubble--icon-only { justify-content:center; min-width:${hubMetricHeight}; padding:0; width:${hubMetricHeight}; }
        ${roomMetricStyles}
        .room-hub__context-action {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          box-shadow:inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent), inset 0 -1px 0 rgba(0, 0, 0, 0.08), 0 10px 24px rgba(0, 0, 0, 0.14);
          cursor:pointer; display:inline-flex; font:inherit; gap:6px; height:${hubActionSize}; justify-content:center; padding:0; width:${hubActionSize};
          transition:transform 150ms ease, background 180ms ease, box-shadow 180ms ease;
        }
        .room-hub__context-action:hover { transform:translateY(-1px); }
        .room-hub__context-action--pill { min-width:${hubActionSize}; padding:0 13px; width:auto; }
        .room-hub__context-badge { font-size:12px; font-variant-numeric:tabular-nums; font-weight:700; letter-spacing:-0.01em; line-height:1; white-space:nowrap; }
        .room-hub__climate-stepper {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 8px 18px rgba(0, 0, 0, 0.14);
          display:inline-flex; gap:2px; height:${hubActionSize}; padding:3px;
        }
        .room-hub__climate-stepper--active {
          background:
            radial-gradient(circle at 22% 18%, rgba(255, 255, 255, 0.22), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 28%, transparent) 0%, color-mix(in srgb, ${accentColor} 15%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.24),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 20%, rgba(0, 0, 0, 0.10)),
            0 8px 18px color-mix(in srgb, ${accentColor} 18%, rgba(0, 0, 0, 0.14));
        }
        .room-hub__climate-step-btn {
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 9%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            0 4px 10px rgba(0, 0, 0, 0.10);
          height:calc(${hubActionSize} - 6px); width:calc(${hubActionSize} - 6px);
        }
        .room-hub__climate-step-btn ha-icon { --mdc-icon-size:18px; }
        .room-hub__climate-readout {
          align-items:center; appearance:none; background:transparent; border:0; border-radius:999px;
          color:var(--primary-text-color); cursor:pointer; display:inline-flex; font:inherit;
          font-size:12px; font-variant-numeric:tabular-nums; font-weight:700; gap:3px; height:100%;
          justify-content:center; padding:0 7px; white-space:nowrap;
        }
        .room-hub__climate-stepper--active .room-hub__climate-readout { color:${accentColor}; }
        .room-hub__climate-readout ha-icon { --mdc-icon-size:14px; opacity:0.8; }
        .room-hub__context-action ha-icon { --mdc-icon-size:${hubActionIcon}; }
        .room-hub__context-action:active { transform:scale(0.96); }
        .room-hub__context-action--active {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.12)),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor};
        }
        .room-hub__context-action--warn { background:color-mix(in srgb, var(--warning-color,#f59e0b) 18%, transparent); color:var(--warning-color,#f59e0b); }
        .room-hub__device-list { display:grid; gap:10px; }
        .room-hub__device-row {
          align-items:center; background:color-mix(in srgb, var(--primary-text-color) 4.5%, var(--ha-card-background)); border:0;
          border-radius:24px; box-shadow:0 6px 16px rgba(0,0,0,0.08); display:grid; gap:12px; grid-template-columns:auto minmax(0,1fr);
          min-height:72px; padding:12px 14px;
        }
        .room-hub__device-row.is-on {
          background:radial-gradient(circle at 14% 16%, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, transparent 64%), var(--ha-card-background);
        }
        .room-hub__device-icon {
          align-items:center; appearance:none; background:color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:44px; justify-content:center; width:44px;
        }
        .room-hub__device-body { display:grid; gap:8px; min-width:0; }
        .room-hub__embed-list { align-content:start; display:grid; gap:10px; overflow:visible; }
        .room-hub__panel { align-content:start; display:grid; }
        .room-hub__panel--embed { overflow:visible; }
        .room-hub__embed-host { display:block; min-width:0; overflow:visible; width:100%; }
        .room-hub__embed-host--media { margin-top:2px; }
        .room-hub__embed-host--camera { margin-top:4px; }
        .room-hub__embed-host > nodalia-light-card,
        .room-hub__embed-host > nodalia-vacuum-card,
        .room-hub__embed-host > nodalia-fan-card,
        .room-hub__embed-host > nodalia-humidifier-card,
        .room-hub__embed-host > nodalia-entity-card,
        .room-hub__embed-host > nodalia-lock-card,
        .room-hub__embed-host > nodalia-climate-card,
        .room-hub__embed-host > nodalia-alarm-panel-card,
        .room-hub__embed-host > nodalia-camera-card,
        .room-hub__embed-host > nodalia-media-player { display:block; max-width:100%; overflow:visible; width:100%; }
        .room-hub__embed-host > nodalia-light-card .light-card.is-off,
        .room-hub__embed-host > nodalia-fan-card .fan-card.is-off,
        .room-hub__embed-host > nodalia-humidifier-card .humidifier-card.is-off,
        .room-hub__embed-host > nodalia-entity-card .entity-card.is-off {
          background: ${embedOffTint};
          border-color: color-mix(in srgb, ${embedOffTint} 55%, var(--divider-color));
          box-shadow: none;
        }
        .room-hub__device-name { font-size:${hubDeviceName}; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .room-hub__device-state { color:var(--secondary-text-color); font-size:${hubDeviceState}; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .room-hub__device-controls { align-items:center; display:flex; flex-wrap:wrap; gap:6px; }
        .room-hub__mini-control {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border:0; border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 6px 14px rgba(0, 0, 0, 0.12);
          color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:34px; justify-content:center; width:34px;
        }
        .room-hub__mini-control--primary {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            0 8px 18px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor}; height:40px; width:40px;
        }
        @keyframes room-hub-slide { from { opacity:0.94; transform:translateX(-4px); } to { opacity:1; transform:none; } }
        @media (max-width:420px) { .room-hub { grid-template-columns:minmax(0,1fr) auto; } .room-hub__bubble { height:38px; width:38px; } }
        @media (prefers-reduced-motion:reduce) { .room-hub__body--enter { animation:none; } }
      ${cardFocusStyles}
      </style>
      <ha-card class="room-summary-card room-summary-card--hub${isRoomActive ? " room-summary-card--active" : ""}">
        <div class="room-hub">
          <div class="room-hub__stage">
            ${this._renderHubHeader(config, summary, styles, collapsed)}
            <div class="room-hub__body ${animate ? "room-hub__body--enter" : ""}">
              ${renderedPanels.map(panel => `
                <section class="room-hub__view" data-hub-panel="${escapeHtml(panel)}" aria-hidden="${panel !== activePanel}"${panel === activePanel ? "" : " hidden"}>
                  ${panel === "home"
    ? this._renderHubHome(config, summary, styles, accentColor, collapsed)
    : this._renderHubPanelContent(panel, config, summary, styles, accentColor)}
                </section>`).join("")}
            </div>
          </div>
          ${!collapsed && navItems.length ? this._renderHubRail(navItems, activePanel) : ""}
        </div>
      </ha-card>`;
    this._animateContentOnNextRender = false;
    this._mountHubEmbeddedCards();
    restoreFocus();
  }

  _renderEmpty() {
    return `<ha-card class="room-summary-card room-summary-card--empty">
      <div class="room-summary-card__empty-title">${escapeHtml(this._t("emptyTitle", "Nodalia Room Summary Card"))}</div>
      <div class="room-summary-card__empty-text">${escapeHtml(this._t("emptyBody", "Set a room name and connect room entities."))}</div>
    </ha-card>`;
  }

  _render() {
    if (!this.shadowRoot) return;
    const config = normalizeConfig(this._config || {});
    if (!hasRoomContent(config)) {
      this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(this._renderEmpty(), { card: config.styles?.card }) ?? this._renderEmpty();
      this._lastRenderSignature = this._getRenderSignature(this._hass);
      return;
    }
    this._renderHub();
    this._lastRenderSignature = this._getRenderSignature(this._hass);
    return;
  }
}
  _lazyNodaliaRoomSummaryCard = NodaliaRoomSummaryCard;
  return NodaliaRoomSummaryCard;
}
