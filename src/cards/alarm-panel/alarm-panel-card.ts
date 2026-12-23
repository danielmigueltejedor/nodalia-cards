import cardFocusStyles from "../../shared/card-focus.css";
import { captureHassContext, sameHassContext } from "../../shared/hass-context";
import type { HassContext } from "../../shared/hass-context";
import { createCardLayoutNotifier } from "../../shared/card-layout-notifier";
import type { HomeAssistant, HassEntity } from "../../core/types/home-assistant";
import { parseFiniteNumericValue } from "../../shared/numeric-values";
import { requestHassService } from "../../shared/home-assistant-services";
import {
  ALARM_STATE_TINT_FALLBACKS,
  CARD_TAG,
  EDITOR_TAG,
  FEATURE_ARM_AWAY,
  FEATURE_ARM_CUSTOM_BYPASS,
  FEATURE_ARM_HOME,
  FEATURE_ARM_NIGHT,
  FEATURE_ARM_VACATION,
  HAPTIC_PATTERNS,
} from "./alarm-panel-constants";
import {
  clamp,
  escapeHtml,
  fireEvent,
  isObject,
  normalizeTextKey,
} from "./alarm-panel-runtime";
import { DEFAULT_CONFIG, STUB_CONFIG, normalizeConfig } from "./alarm-panel-config";
import {
  applyStubEntity,
  isUnavailableState,
  parseSizeToPixels,
} from "./alarm-panel-helpers";

type AlarmState = Pick<HassEntity, "state"> & Partial<Omit<HassEntity, "state">>;
interface CodeFocusState { value: string; selectionStart: number | null; selectionEnd: number | null; }
interface PinBaseline { state: string; lc: string | undefined; }
interface PinVerifyWatch { snapState: string; snapLc: string | undefined; timer: number; }
let _lazyNodaliaAlarmPanelCard: CustomElementConstructor | undefined;
export function loadNodaliaAlarmPanelCard(): CustomElementConstructor {
  if (_lazyNodaliaAlarmPanelCard) {
    return _lazyNodaliaAlarmPanelCard;
  }
class NodaliaAlarmPanelCard extends HTMLElement {
  declare private _hassContext: HassContext | null;
  private _cardLayoutNotifier?: ReturnType<typeof createCardLayoutNotifier>;
  private _config!: ReturnType<typeof normalizeConfig>;
  private _hass!: HomeAssistant | null;
  private _animateContentOnNextRender!: boolean;
  private _entranceAnimationResetTimer!: number;
  private _cardWidth!: number;
  private _resizeRenderFrame!: number;
  private _isCompactLayout!: boolean;
  private _codeInput!: string;
  private _isCodeInputFocused!: boolean;
  private _pendingRenderWhileCodeFocused!: boolean;
  private _countdownInterval!: number | null;
  private _resizeObserver!: ResizeObserver | null;
  private _lastRenderSignature!: string;
  private _pinVerifyWatch!: PinVerifyWatch | null;
  private _pinErrorVisible!: boolean;
  private _pinErrorClearTimer!: number;
  private _pinErrorBaseline!: PinBaseline | null;
  private _focusDeferTimer!: number;
  private _fallbackAnimationTimers!: Set<number>;
  private _actionGeneration!: number;
  private _actionPointer!: number | null;
  private _actionPointerButton!: HTMLButtonElement | null;

  static async getConfigElement() {
    return document.createElement(EDITOR_TAG);
  }

  static getStubConfig(hass: HomeAssistant | null | undefined, entities: unknown = [], entitiesFallback: unknown = []) {
    return applyStubEntity({ ...STUB_CONFIG }, hass, ["alarm_control_panel"], entities, entitiesFallback);
  }

  static getEntitySuggestion(hass: HomeAssistant, entityId: string) {
    return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, { domains: ["alarm_control_panel"] });
  }

  constructor() {
    super();
    this._nodaliaConstruct();
  }

  _nodaliaConstruct() {this.attachShadow({ mode: "open" });
    this._config = normalizeConfig(STUB_CONFIG);
    this._hass = null;
    this._hassContext = null;
    this._focusDeferTimer = 0;
    this._fallbackAnimationTimers = new Set();
    this._actionGeneration = 0;
    this._actionPointer = null;
    this._actionPointerButton = null;
    this._onActionPointerDown = this._onActionPointerDown.bind(this);
    this._onActionPointerEnd = this._onActionPointerEnd.bind(this);
    this._onActionPointerCancel = this._onActionPointerCancel.bind(this);
    this._animateContentOnNextRender = true;
    this._entranceAnimationResetTimer = 0;
    this._cardWidth = 0;
    this._resizeRenderFrame = 0;
    this._isCompactLayout = false;
    this._codeInput = "";
    this._isCodeInputFocused = false;
    this._pendingRenderWhileCodeFocused = false;
    this._countdownInterval = null;
    this._resizeObserver = null;
    this._lastRenderSignature = "";
    this._pinVerifyWatch = null;
    this._pinErrorVisible = false;
    this._pinErrorClearTimer = 0;
    this._pinErrorBaseline = null;
    this._onShadowClick = this._onShadowClick.bind(this);
    this._onShadowInput = this._onShadowInput.bind(this);
    this._onShadowFocusIn = this._onShadowFocusIn.bind(this);
    this._onShadowFocusOut = this._onShadowFocusOut.bind(this);
    }

  _captureCodeFocusState() {
    const activeElement = this.shadowRoot?.activeElement;
    if (!(activeElement instanceof HTMLInputElement) || activeElement.dataset?.alarmField !== "code") {
      return null;
    }

    const supportsSelection =
      typeof activeElement.selectionStart === "number" &&
      typeof activeElement.selectionEnd === "number";

    return {
      selectionEnd: supportsSelection ? activeElement.selectionEnd : null,
      selectionStart: supportsSelection ? activeElement.selectionStart : null,
      value: activeElement.value,
    };
  }

  _restoreCodeFocusState(focusState: CodeFocusState | null) {
    if (!focusState || !(this.shadowRoot instanceof ShadowRoot)) {
      return;
    }

    const target = this.shadowRoot?.querySelector('input[data-alarm-field="code"]');
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    if (typeof focusState.value === "string" && target.value !== focusState.value) {
      target.value = focusState.value;
    }

    try {
      target.focus({ preventScroll: true });
    } catch (_error) {
      target.focus();
    }

    if (
      typeof focusState.selectionStart === "number" &&
      typeof focusState.selectionEnd === "number" &&
      typeof target.setSelectionRange === "function"
    ) {
      try {
        target.setSelectionRange(focusState.selectionStart, focusState.selectionEnd);
      } catch (_error) {
        // Ignore unsupported input selection issues.
      }
    }
  }

  _renderWithFocusPreserved() {
    const focusState = this._captureCodeFocusState();
    this._render();
    this._restoreCodeFocusState(focusState);
  }

  _shouldDeferRenderForCodeInput() {
    if (this._actionPointer !== null) return true;
    if (!this._isCodeInputFocused) {
      return false;
    }

    const activeElement = this.shadowRoot?.activeElement;
    return activeElement instanceof HTMLInputElement && activeElement.dataset?.alarmField === "code";
  }

  _requestRender() {
    this._syncCountdownTimer();

    if (this._shouldDeferRenderForCodeInput()) {
      this._pendingRenderWhileCodeFocused = true;
      return;
    }

    this._pendingRenderWhileCodeFocused = false;
    this._renderWithFocusPreserved();
  }

  connectedCallback() {
    this.shadowRoot?.addEventListener("pointerdown", this._onActionPointerDown);
    window.addEventListener("pointerup", this._onActionPointerEnd);
    window.addEventListener("pointercancel", this._onActionPointerCancel);
    window.addEventListener("blur", this._onActionPointerCancel);
    this.shadowRoot?.addEventListener("click", this._onShadowClick);
    this.shadowRoot?.addEventListener("input", this._onShadowInput);
    this.shadowRoot?.addEventListener("focusin", this._onShadowFocusIn);
    this.shadowRoot?.addEventListener("focusout", this._onShadowFocusOut);

    if (!this._resizeObserver) {
      this._resizeObserver = new ResizeObserver(entries => {
        const entry = entries[0];
      (this._cardLayoutNotifier ??= createCardLayoutNotifier(this)).observe(entry);
        if (!entry) {
          return;
        }

        const nextWidth = Math.round(entry.contentRect?.width || this.clientWidth || 0);
        // Ignore collapse glitches (display:none, mid-reflow 0-width).
        if (nextWidth < 48) {
          return;
        }
        const nextCompact = this._shouldUseCompactLayout(nextWidth);
        if (nextWidth === this._cardWidth && nextCompact === this._isCompactLayout) {
          return;
        }

        this._cardWidth = nextWidth;
        this._isCompactLayout = nextCompact;
        const signature = this._getRenderSignature();
        if (signature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = signature;
        if (!this._resizeRenderFrame) {
          this._resizeRenderFrame = window.requestAnimationFrame(() => {
            this._resizeRenderFrame = 0;
            if (this.isConnected) this._requestRender();
          });
        }
      });
    }

    this._resizeObserver.observe(this);
    this._syncCountdownTimer();
    this._animateContentOnNextRender = true;
    this._lastRenderSignature = "";
    this._requestRender();
  }

  _releaseActionWork() {
    this._actionGeneration += 1;
    this._actionPointer = null;
    this._actionPointerButton = null;
    if (this._resizeRenderFrame) window.cancelAnimationFrame(this._resizeRenderFrame);
    this._resizeRenderFrame = 0;
    this._clearPinVerifyWatch();
    for (const timer of this._fallbackAnimationTimers) window.clearTimeout(timer);
    this._fallbackAnimationTimers.clear();
    if (this._focusDeferTimer) window.clearTimeout(this._focusDeferTimer);
    this._focusDeferTimer = 0;
    if (this._pinErrorClearTimer) window.clearTimeout(this._pinErrorClearTimer);
    this._pinErrorClearTimer = 0;
    if (this._entranceAnimationResetTimer) window.clearTimeout(this._entranceAnimationResetTimer);
    this._entranceAnimationResetTimer = 0;
    this._pinErrorVisible = false;
    this._pinErrorBaseline = null;
    this._isCodeInputFocused = false;
    this._pendingRenderWhileCodeFocused = false;
    window.NodaliaUtils?.clearDeferTimers?.(this);
  }

  disconnectedCallback() {
    this.shadowRoot?.removeEventListener("pointerdown", this._onActionPointerDown);
    window.removeEventListener("pointerup", this._onActionPointerEnd);
    window.removeEventListener("pointercancel", this._onActionPointerCancel);
    window.removeEventListener("blur", this._onActionPointerCancel);
    this.shadowRoot?.removeEventListener("click", this._onShadowClick);
    this.shadowRoot?.removeEventListener("input", this._onShadowInput);
    this.shadowRoot?.removeEventListener("focusin", this._onShadowFocusIn);
    this.shadowRoot?.removeEventListener("focusout", this._onShadowFocusOut);
    this._cardLayoutNotifier?.cancel();
    this._resizeObserver?.disconnect();
    this._releaseActionWork();
    this._codeInput = "";
    this._clearCountdownTimer();
    this._animateContentOnNextRender = true;
    this._lastRenderSignature = "";
  }

  setConfig(config: unknown) {
    const previousEntity = this._config.entity;
    this._releaseActionWork();
    this._config = normalizeConfig(config || {});
    if (previousEntity !== this._config.entity) this._codeInput = "";
    window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
    this._isCompactLayout = this._shouldUseCompactLayout(
      Math.round(this._cardWidth || this.clientWidth || 0),
    );
    this._animateContentOnNextRender = true;
    this._lastRenderSignature = "";
    this._syncCountdownTimer();
    if (previousEntity !== this._config.entity) this._render();
    else this._requestRender();
  }

  set hass(hass: HomeAssistant) {
    const context = captureHassContext(hass);
    if (this._hassContext && !sameHassContext(this._hassContext, context)) {
      this._releaseActionWork(); this._codeInput = "";
      window.NodaliaUtils?.clearDeferTimers?.(this);
      window.NodaliaUtils?.cancelCardZoneTap?.(this);
      this._lastRenderSignature = "";
    }
    this._hassContext = context;
    const entityId = this._config?.entity || "";
    let bustSignatureCache = false;

    if (this._pinVerifyWatch && entityId) {
      const st = hass?.states?.[entityId];
      const w = this._pinVerifyWatch;
      if (st && (st.state !== w.snapState || st.last_changed !== w.snapLc)) {
        this._clearPinVerifyWatch();
      }
    }

    if (this._pinErrorVisible && this._pinErrorBaseline && entityId) {
      const st = hass?.states?.[entityId];
      if (st && (st.state !== this._pinErrorBaseline.state || st.last_changed !== this._pinErrorBaseline.lc)) {
        if (this._pinErrorClearTimer) {
          window.clearTimeout(this._pinErrorClearTimer);
          this._pinErrorClearTimer = 0;
        }
        this._pinErrorVisible = false;
        this._pinErrorBaseline = null;
        bustSignatureCache = true;
      }
    }
    const nextSignature = this._getRenderSignature(hass);
    this._hass = hass;
    if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature && !bustSignatureCache) {
      this._syncCountdownTimer();
      return;
    }
    this._lastRenderSignature = nextSignature;
    this._syncCountdownTimer();
    this._requestRender();
  }

  getCardSize() {
    return 3;
  }

  getGridOptions() {
    return {
      rows: "auto",
      columns: "full",
      min_rows: 2,
      min_columns: 4,
    };
  }

  _shouldUseCompactLayout(width: number) {
    return window.NodaliaUtils.shouldUseCompactCardLayout({
      mode: this._config?.compact_layout_mode,
      width,
      gridColumns: parseFiniteNumericValue(isObject(this._config.grid_options) ? this._config.grid_options.columns : undefined),
      parentWidth: () => window.NodaliaUtils.resolveCompactLayoutParentWidth?.(this) || 0,
    });
  }

  _shouldShowCompactTitle(width = 0) {
    return window.NodaliaUtils.shouldShowCompactCardTitle({
      width: Math.round(width || this._cardWidth || this.clientWidth || 0),
    });
  }

  _getState() {
    return this._hass?.states?.[this._config?.entity] || null;
  }

  _getRenderSignature(hass = this._hass) {
    const entityId = this._config?.entity || "";
    const helperEntityId = String(this._config.code_entity || "");
    const state = entityId ? hass?.states?.[entityId] || null : null;
    const helperState = helperEntityId ? hass?.states?.[helperEntityId] || null : null;
    const attrs = state?.attributes || {};
    const joinParts = window.NodaliaRenderSignature?.joinParts;
    const values = [
      entityId,
      String(state?.state || ""),
      String(attrs.friendly_name || ""),
      Number(attrs.supported_features ?? 0),
      String(attrs.code_format || ""),
      this._config?.show_entity_picture === true,
      String(this._config?.entity_picture || attrs.entity_picture_local || attrs.entity_picture || ""),
      Number(attrs.delay ?? -1),
      String(attrs.next_state || ""),
      String(attrs.post_pending_state || ""),
      String(attrs.post_delay_state || ""),
      String(attrs.arm_mode || ""),
      String(attrs.arming_mode || ""),
      String(state?.last_changed || ""),
      helperEntityId,
      String(helperState?.state || ""),
      Boolean(this._isCompactLayout),
      Number(this._config?.wrong_code_feedback_ms) || 5000,
      this._config?.show_state !== false ? 1 : 0,
      this._pinErrorVisible === true ? 1 : 0,
      String(this._config?.name || ""),
      String(window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") || "en"),
    ];
    if (typeof joinParts === "function") {
      return joinParts([{ prefix: "alarm:", values }]);
    }
    return values.join("::");
  }

  _getTitle(state: HassEntity | null) {
    if (this._config?.name) {
      return this._config.name;
    }
    if (state?.attributes?.friendly_name) {
      return state.attributes.friendly_name;
    }
    if (this._config?.entity) {
      return this._config.entity;
    }
    const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
    const pack = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
    return (isObject(pack) ? pack.defaultTitle : undefined) || "Alarm";
  }

  _getIcon() {
    return this._config?.icon || "mdi:shield-home";
  }

  _getEntityPicture(state: HassEntity | null) {
    if (this._config?.show_entity_picture !== true) {
      return "";
    }
    return String(
      this._config?.entity_picture
      || state?.attributes?.entity_picture_local
      || state?.attributes?.entity_picture
      || "",
    ).trim();
  }

  _translateState(state: AlarmState | null) {
    const key = normalizeTextKey(state?.state);
    const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
    const langCfg = this._config?.language ?? "auto";
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, langCfg) ?? "en";
    const pack = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
    const enPack = window.NodaliaI18n?.strings?.("en")?.alarmPanel;
    const alarmStrings:Record<string,unknown> = isObject(pack) ? pack : {};
    const enAlarm:Record<string,unknown> = isObject(enPack) ? enPack : {};
    const translated = (isObject(alarmStrings.states) ? alarmStrings.states[key] : undefined)
      || (isObject(enAlarm.states) ? enAlarm.states[key] : undefined);
    if (translated) {
      return translated;
    }

    return state?.state ? String(state.state) : (alarmStrings?.noState || enAlarm?.noState || "No state");
  }

  _getCountdownSecondsRemaining(state: HassEntity | null) {
    const status = normalizeTextKey(state?.state);
    if (!["arming", "pending"].includes(status)) {
      return null;
    }

    const delay = Number(state?.attributes?.delay);
    if (!Number.isFinite(delay) || delay <= 0) {
      return null;
    }

    const changedAt = Date.parse(state?.last_changed || "");
    if (!Number.isFinite(changedAt)) {
      return Math.ceil(delay);
    }

    const elapsedSeconds = Math.max(0, (Date.now() - changedAt) / 1000);
    return Math.max(0, Math.ceil(delay - elapsedSeconds));
  }

  _formatCountdownLabel(seconds: number | null) {
    if (seconds === null || !Number.isFinite(seconds) || seconds < 0) {
      return null;
    }

    const total = Math.max(0, Math.ceil(seconds));
    const minutes = Math.floor(total / 60);
    const remainingSeconds = total % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  _clearCountdownTimer() {
    if (this._countdownInterval !== null) {
      window.clearInterval(this._countdownInterval);
      this._countdownInterval = null;
    }
  }

  _syncCountdownTimer() {
    if (!this.isConnected) { this._clearCountdownTimer(); return; }
    const state = this._getState();
    const remaining = this._getCountdownSecondsRemaining(state);

    if (!Number.isFinite(remaining)) {
      this._clearCountdownTimer();
      return;
    }

    if (this._countdownInterval !== null) {
      return;
    }

    this._countdownInterval = window.setInterval(() => {
      if (!this.isConnected) {
        this._clearCountdownTimer();
        return;
      }
      const nextState = this._getState();
      const nextRemaining = this._getCountdownSecondsRemaining(nextState);

      if (!Number.isFinite(nextRemaining)) {
        this._clearCountdownTimer();
      }

      this._requestRender();
    }, 1000);
  }

  _getAccentColor(state: HassEntity | null) {
    const key = normalizeTextKey(state?.state);
    const tints: Record<string, unknown> = this._config.styles.state_tints;
    const configuredTint = tints[key];
    if (typeof configuredTint === "string" && configuredTint.trim()) {
      return configuredTint.trim();
    }

    const fallbacks: Record<string, string> = ALARM_STATE_TINT_FALLBACKS;
    return fallbacks[key] || "var(--info-color, #71c0ff)";
  }

  _isActiveState(state: HassEntity | null) {
    const key = normalizeTextKey(state?.state);
    return !["", "disarmed", "unknown", "unavailable"].includes(key);
  }

  _getSupportedFeatures(state: HassEntity | null) {
    const attrs = state?.attributes;
    if (!attrs || !Object.prototype.hasOwnProperty.call(attrs, "supported_features")) {
      return null;
    }
    const value = Number(attrs.supported_features);
    return Number.isFinite(value) ? value : 0;
  }

  _supportsMode(state: HassEntity | null, mode: string) {
    const features = this._getSupportedFeatures(state);

    if (features === null) {
      return true;
    }

    switch (mode) {
      case "home":
        return Boolean(features & FEATURE_ARM_HOME);
      case "away":
        return Boolean(features & FEATURE_ARM_AWAY);
      case "night":
        return Boolean(features & FEATURE_ARM_NIGHT);
      case "vacation":
        return Boolean(features & FEATURE_ARM_VACATION);
      case "custom_bypass":
        return Boolean(features & FEATURE_ARM_CUSTOM_BYPASS);
      default:
        return true;
    }
  }

  _getAlarmStateCandidates(state: HassEntity | null) {
    return [
      state?.state,
      state?.attributes?.next_state,
      state?.attributes?.post_pending_state,
      state?.attributes?.post_delay_state,
      state?.attributes?.arm_mode,
      state?.attributes?.arming_mode,
    ]
      .map(value => normalizeTextKey(value))
      .filter(Boolean);
  }

  _matchesAlarmMode(state: HassEntity | null, ...keys: string[]) {
    const candidates = this._getAlarmStateCandidates(state);
    return keys.some(key => candidates.includes(normalizeTextKey(key)));
  }

  _getModeDefinitions(state: HassEntity | null) {
    const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
    const pack = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
    const labels = isObject(pack) ? pack.actions : undefined;
    const actionLabels:Record<string,unknown> = isObject(labels) ? labels : {};
    const modes = [
      {
        key: "disarm",
        label: actionLabels.disarm || this._translateState({ state: "disarmed" }),
        icon: "mdi:shield-off-outline",
        service: "alarm_disarm",
        enabled: this._config?.show_disarm !== false && !this._matchesAlarmMode(state, "disarmed"),
        active: this._matchesAlarmMode(state, "disarmed"),
      },
      {
        key: "home",
        label: actionLabels.arm_home || this._translateState({ state: "armed_home" }),
        icon: "mdi:home-lock",
        service: "alarm_arm_home",
        enabled: this._config?.show_arm_home !== false
          && this._supportsMode(state, "home")
          && !this._matchesAlarmMode(state, "armed_home"),
        active: this._matchesAlarmMode(state, "armed_home"),
      },
      {
        key: "away",
        label: actionLabels.arm_away || this._translateState({ state: "armed_away" }),
        icon: "mdi:shield-lock",
        service: "alarm_arm_away",
        enabled: this._config?.show_arm_away !== false
          && this._supportsMode(state, "away")
          && !this._matchesAlarmMode(state, "armed_away"),
        active: this._matchesAlarmMode(state, "armed_away"),
      },
      {
        key: "night",
        label: actionLabels.arm_night || this._translateState({ state: "armed_night" }),
        icon: "mdi:weather-night",
        service: "alarm_arm_night",
        enabled: this._config?.show_arm_night !== false
          && this._supportsMode(state, "night")
          && !this._matchesAlarmMode(state, "armed_night"),
        active: this._matchesAlarmMode(state, "armed_night"),
      },
      {
        key: "vacation",
        label: actionLabels.arm_vacation || this._translateState({ state: "armed_vacation" }),
        icon: "mdi:palm-tree",
        service: "alarm_arm_vacation",
        enabled: this._config?.show_arm_vacation === true
          && this._supportsMode(state, "vacation")
          && !this._matchesAlarmMode(state, "armed_vacation"),
        active: this._matchesAlarmMode(state, "armed_vacation"),
      },
      {
        key: "custom_bypass",
        label: actionLabels.arm_custom_bypass || this._translateState({ state: "armed_custom_bypass" }),
        icon: "mdi:tune-variant",
        service: "alarm_arm_custom_bypass",
        enabled: this._config?.show_custom_bypass === true
          && this._supportsMode(state, "custom_bypass")
          && !this._matchesAlarmMode(state, "armed_custom_bypass"),
        active: this._matchesAlarmMode(state, "armed_custom_bypass"),
      },
    ];

    return modes.filter(mode => mode.enabled);
  }

  _getCodeValue(_state: HassEntity | null) {
    const manualPin = String(this._codeInput || "").trim();
    if (manualPin) {
      return manualPin;
    }

    const helperEntityId = String(this._config?.code_entity || "").trim();

    if (helperEntityId) {
      const helperState = this._hass?.states?.[helperEntityId];
      const helperValue = String(helperState?.state || "").trim();
      if (helperValue && !["unknown", "unavailable"].includes(normalizeTextKey(helperValue))) {
        return helperValue;
      }
    }

    const configuredCode = String(this._config?.code || "").trim();
    if (configuredCode) {
      return configuredCode;
    }

    return "";
  }

  _shouldShowCodeInput(state: HassEntity | null) {
    if (this._config?.show_code_input === false) {
      return false;
    }

    if (this._config?.show_code_input === true) {
      return true;
    }

    const codeFormat = String(state?.attributes?.code_format || "").trim();
    return Boolean(codeFormat);
  }

  _triggerHaptic(styleOverride: string | null = null) {
    const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
    if (haptics.enabled !== true) {
      return;
    }

    const style = String(styleOverride || haptics.style || "medium");
    fireEvent(this, "haptic", style, {
      bubbles: true,
      cancelable: false,
      composed: true,
    });

    if (haptics.fallback_vibrate && typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      const patterns: Record<string, number | number[]> = HAPTIC_PATTERNS;
      try { navigator.vibrate(patterns[style] ?? HAPTIC_PATTERNS.selection); } catch { /* Vibration must not block alarm actions. */ }
    }
  }

  _getAnimationSettings() {
    const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;

    return {
      enabled: configuredAnimations.enabled !== false,
      buttonBounceDuration: clamp(
        Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration,
        120,
        1200,
      ),
      contentDuration: clamp(
        Number(configuredAnimations.content_duration) || DEFAULT_CONFIG.animations.content_duration,
        140,
        1800,
      ),
    };
  }

  _triggerPressAnimation(element: Element | null | undefined, className = "is-pressing") {
    if (!(element instanceof HTMLElement)) {
      return;
    }

    const animations = this._getAnimationSettings();
    if (!animations.enabled) {
      return;
    }

    element.classList.remove(className);
    element.getBoundingClientRect();
    element.classList.add(className);

    const schedule = window.NodaliaUtils?.scheduleDeferTimer;
    const done = () => {
      if (!element.isConnected) {
        return;
      }
      element.classList.remove(className);
    };
    if (typeof schedule === "function") {
      schedule(this, done, animations.buttonBounceDuration + 40);
    } else {
      const timer = window.setTimeout(() => { this._fallbackAnimationTimers.delete(timer); done(); }, animations.buttonBounceDuration + 40);
      this._fallbackAnimationTimers.add(timer);
    }
  }

  _scheduleEntranceAnimationReset(delay: number) {
    if (this._entranceAnimationResetTimer) return;

    const safeDelay = clamp(Math.round(Number(delay) || 0), 0, 3000);
    if (!safeDelay || typeof window === "undefined") {
      this._animateContentOnNextRender = false;
      return;
    }

    this._entranceAnimationResetTimer = window.setTimeout(() => {
      this._entranceAnimationResetTimer = 0;
      if (!this.isConnected) {
        return;
      }
      this._animateContentOnNextRender = false;
    }, safeDelay);
  }

  _clearPinVerifyWatch() {
    if (this._pinVerifyWatch?.timer) {
      window.clearTimeout(this._pinVerifyWatch.timer);
    }
    this._pinVerifyWatch = null;
  }

  _showNativePinErrorChip() {
    this._clearPinVerifyWatch();
    if (this._pinErrorClearTimer) {
      window.clearTimeout(this._pinErrorClearTimer);
      this._pinErrorClearTimer = 0;
    }

    const snap = this._getState();
    this._pinErrorBaseline = snap ? { state: snap.state, lc: snap.last_changed } : null;
    this._pinErrorVisible = true;
    this._lastRenderSignature = "";
    const schedule = window.NodaliaUtils?.scheduleDeferTimer;
    const done = () => {
      this._pinErrorClearTimer = 0;
      if (!this.isConnected) {
        return;
      }
      this._pinErrorVisible = false;
      this._pinErrorBaseline = null;
      this._lastRenderSignature = "";
      this._requestRender();
    };
    if (typeof schedule === "function") {
      this._pinErrorClearTimer = schedule(this, done, 4500);
    } else {
      this._pinErrorClearTimer = window.setTimeout(done, 4500);
    }
    this._requestRender();
  }

  _alarmPanelUi(key: string, fallback = "") {
    const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
    const pack = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
    const enPack = window.NodaliaI18n?.strings?.("en")?.alarmPanel;
    const raw = (isObject(pack) ? pack[key] : undefined) ?? (isObject(enPack) ? enPack[key] : undefined);
    return String(raw != null && raw !== "" ? raw : fallback);
  }

  _nativePinErrorLabel() {
    return this._alarmPanelUi("wrongCode", "Wrong code");
  }

  _runAlarmAction(service: string | undefined) {
    const state = this._getState();
    if (!this._hass || !this._config?.entity || !service || !state) {
      return;
    }

    const payload: Record<string, unknown> = {
      entity_id: this._config.entity,
    };

    const requiresManualPin = this._shouldShowCodeInput(state);
    const manualPin = String(this._codeInput || "").trim();
    if (requiresManualPin && !manualPin) {
      this._triggerHaptic("warning");
      const input = this.shadowRoot?.querySelector?.('input[data-alarm-field="code"]');
      if (input instanceof HTMLInputElement) {
        input.focus();
      }
      return;
    }

    const code = requiresManualPin ? manualPin : this._getCodeValue(state);
    if (code) {
      payload.code = code;
    }

    const usedManualCode = requiresManualPin && manualPin !== "";
    this._clearPinVerifyWatch();
    const generation = ++this._actionGeneration;
    const actionState = state.state;
    const actionChangedAt = state.last_changed;
    const isCurrentAction = () => {
      const current = this._getState();
      return this.isConnected && generation === this._actionGeneration
        && current?.state === actionState && current.last_changed === actionChangedAt;
    };
    const invoke = () => requestHassService(this, this._hass, "alarm_control_panel", service, payload);

    this._triggerHaptic();

    if (usedManualCode && code) {
      this._clearPinVerifyWatch();
      const snapState = state.state;
      const snapLc = state.last_changed;
      const pinVerifyMs = clamp(
        Number(this._config?.wrong_code_feedback_ms) || DEFAULT_CONFIG.wrong_code_feedback_ms,
        2000,
        30000,
      );
      this._pinVerifyWatch = {
        snapState,
        snapLc,
        timer: window.setTimeout(() => {
          if (!this._pinVerifyWatch || generation !== this._actionGeneration || !this.isConnected) return;
          this._pinVerifyWatch = null;
          const st = this._getState();
          if (!st || st.state !== snapState || st.last_changed !== snapLc) {
            return;
          }
          this._showNativePinErrorChip();
        }, pinVerifyMs),
      };

      invoke()
        .catch(() => {
          if (!isCurrentAction()) return;
          this._clearPinVerifyWatch();
          this._showNativePinErrorChip();
        });
    } else {
      invoke().catch(() => {
        if (!isCurrentAction()) return;
        this._showNativePinErrorChip();
      });
    }
  }

  _openMoreInfo() {
    if (!this._config?.entity) {
      return;
    }

    fireEvent(this, "hass-more-info", {
      entityId: this._config.entity,
    });
  }

  _onActionPointerDown(event: Event) {
    if (!(event instanceof PointerEvent) || !event.isPrimary || event.button !== 0) return;
    const button = event.composedPath().find((node): node is HTMLButtonElement =>
      node instanceof HTMLButtonElement && Boolean(node.dataset.alarmAction));
    if (!button || button.disabled) return;
    this._actionPointer = event.pointerId;
    this._actionPointerButton = button;
  }

  _onActionPointerEnd(event: Event) {
    if (!(event instanceof PointerEvent) || event.pointerId !== this._actionPointer) return;
    // Keep a valid button in place until its native click follows pointerup.
    if (this._actionPointerButton && event.composedPath().includes(this._actionPointerButton)) return;
    this._onActionPointerCancel(event);
  }

  _onActionPointerCancel(event: Event) {
    if (event instanceof PointerEvent && event.pointerId !== this._actionPointer) return;
    this._actionPointer = null;
    this._actionPointerButton = null;
    if (this._pendingRenderWhileCodeFocused && this.isConnected) this._requestRender();
  }

  _flushPendingActionRender() {
    if (this._pendingRenderWhileCodeFocused) this._requestRender();
  }

  _onShadowClick(event: Event) {
    const button = event
      .composedPath()
      .find((node): node is HTMLButtonElement => node instanceof HTMLButtonElement && Boolean(node.dataset.alarmAction));

    if (!button) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    this._actionPointer = null;
    this._actionPointerButton = null;
    const action = button.dataset.alarmAction;

    if (action === "more-info") {
      this._triggerHaptic();
      this._triggerPressAnimation(this.shadowRoot?.querySelector(".alarm-card__content"));
      this._triggerPressAnimation(this.shadowRoot?.querySelector(".alarm-card__icon"));
      this._openMoreInfo();
      this._flushPendingActionRender();
      return;
    }

    this._triggerPressAnimation(this.shadowRoot?.querySelector(".alarm-card__content"));
    this._triggerPressAnimation(button);
    this._runAlarmAction(action);
    this._flushPendingActionRender();
  }

  _onShadowInput(event: Event) {
    const input = event.composedPath().find((node): node is HTMLInputElement => node instanceof HTMLInputElement && node.dataset.alarmField === "code");
    if (!input) {
      return;
    }

    this._codeInput = input.value;
  }

  _onShadowFocusIn(event: Event) {
    const input = event.composedPath().find((node): node is HTMLInputElement => node instanceof HTMLInputElement && node.dataset.alarmField === "code");
    if (!input) {
      return;
    }

    this._isCodeInputFocused = true;
  }

  _onShadowFocusOut(event: Event) {
    const input = event.composedPath().find((node): node is HTMLInputElement => node instanceof HTMLInputElement && node.dataset.alarmField === "code");
    if (!input) {
      return;
    }

    if (this._focusDeferTimer) {
      window.clearTimeout(this._focusDeferTimer);
      this._focusDeferTimer = 0;
    }
    const schedule = window.NodaliaUtils?.scheduleDeferTimer;
    const done = () => {
      this._focusDeferTimer = 0;
      if (!this.isConnected) {
        return;
      }
      const activeElement = this.shadowRoot?.activeElement;
      const stillFocused = activeElement instanceof HTMLInputElement && activeElement.dataset?.alarmField === "code";

      this._isCodeInputFocused = stillFocused;

      if (!stillFocused && this._actionPointer === null && this._pendingRenderWhileCodeFocused) {
        this._pendingRenderWhileCodeFocused = false;
        this._renderWithFocusPreserved();
      }
    };
    if (typeof schedule === "function") {
      this._focusDeferTimer = schedule(this, done, 0);
    } else {
      this._focusDeferTimer = window.setTimeout(done, 0);
    }
  }

  _renderChip(label: unknown, tone = "default", accentColor = "var(--accent-color)") {
    if (!label) {
      return "";
    }

    return `
      <div class="alarm-card__chip alarm-card__chip--${tone}" ${tone === "state" ? `style="--chip-accent:${escapeHtml(accentColor)};"` : ""}>
        ${escapeHtml(label)}
      </div>
    `;
  }

  _renderEmptyState() {
    const title = escapeHtml(this._alarmPanelUi("emptyTitle", "Nodalia Alarm Panel Card"));
    const body = escapeHtml(this._alarmPanelUi("emptyBody", "Set `entity` to show this card."));
    return `
      <ha-card class="alarm-card alarm-card--empty">
        <div class="alarm-card__empty-title">${title}</div>
        <div class="alarm-card__empty-text">${body}</div>
      </ha-card>
    `;
  }

  _render() {
    if (!this.shadowRoot) {
      return;
    }

    const config = this._config || {};
    const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
      this._hass,
      config.entity,
      { cardClass: "alarm-card" },
    );
    if (entityGuard) {
      this._releaseActionWork();
      this._codeInput = "";
      this.shadowRoot.innerHTML = entityGuard;
      return;
    }

    const state = this._getState();
    if (!state) {
      this._releaseActionWork();
      this._codeInput = "";
      this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
        this._renderEmptyState(),
        { card: (config || DEFAULT_CONFIG).styles?.card },
      ) ?? this._renderEmptyState();
      return;
    }

    const styles = config.styles || DEFAULT_CONFIG.styles;
    const title = this._getTitle(state);
    const icon = this._getIcon();
    const entityPicture = this._getEntityPicture(state);
    const accentColor = this._getAccentColor(state);
    const darkenAccentForeground = Boolean(
      window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor),
    );
    const accentForegroundColor =
      window.NodaliaBubbleContrast?.resolveBubbleIconGlyphColor?.(state, accentColor)
      || `color-mix(in srgb, ${accentColor} ${darkenAccentForeground ? 42 : 72}%, var(--primary-text-color))`;
    const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
    const showUnavailableBadge = isUnavailableState(state);
    const isCompactLayout = this._isCompactLayout;
    const isActive = this._isActiveState(state);
    const configuredOnIconColor = String(styles?.icon?.on_color ?? "").trim();
    const defaultOnIconColor = String(DEFAULT_CONFIG.styles.icon.on_color).trim();
    const iconColor = isActive
      ? (configuredOnIconColor && configuredOnIconColor !== defaultOnIconColor
          ? configuredOnIconColor
          : accentForegroundColor)
      : styles.icon.off_color;
    const stateLabel = config.show_state !== false ? this._translateState(state) : null;
    const countdownLabel = this._formatCountdownLabel(this._getCountdownSecondsRemaining(state));
    const pinErrorLabel = this._pinErrorVisible ? this._nativePinErrorLabel() : null;
    const chips = [
      this._renderChip(stateLabel, "state", accentColor),
      this._renderChip(pinErrorLabel, "pin-error"),
      this._renderChip(countdownLabel, "countdown", accentColor),
    ].filter(Boolean);
    const actions = this._getModeDefinitions(state);
    const showCodeInput = this._shouldShowCodeInput(state);
    // Tint layered over the configured background: color-mix() would reject a gradient.
    const cardBackground = isActive
      ? `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, color-mix(in srgb, ${accentColor} 7%, transparent) 56%, transparent 100%), ${styles.card.background}`
      : styles.card.background;
    const cardBorder = styles.card.border;
    const cardShadow = isActive
      ? `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)`
      : styles.card.box_shadow;
    const titleSize = isCompactLayout
      ? `${Math.max(12, Math.min(parseSizeToPixels(styles.title_size, 14), 13))}px`
      : styles.title_size;
    const animations = this._getAnimationSettings();
    const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --alarm-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --alarm-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          display: block;
        }

        * {
          box-sizing: border-box;
        }

        ha-card {
          background: ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          overflow: hidden;
          position: relative;
        }

        ha-card::before {
          background: ${isActive
            ? "linear-gradient(180deg, color-mix(in srgb, #ffffff 9%, transparent) 0px, color-mix(in srgb, #ffffff 2.8%, transparent) 1.5px, transparent 22%)"
            : "linear-gradient(180deg, color-mix(in srgb, #ffffff 6%, transparent) 0%, transparent 48%)"};
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        ha-card::after {
          background:
            radial-gradient(circle at 18% 20%, color-mix(in srgb, ${accentColor} 10%, transparent) 0%, color-mix(in srgb, ${accentColor} 4%, transparent) 48%, transparent 86%),
            radial-gradient(ellipse 85% 70% at 86% 108%, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, transparent 66%),
            linear-gradient(145deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 6%, transparent) 48%, transparent 82%);
          border-radius: inherit;
          content: "";
          inset: 0;
          opacity: ${isActive ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          transition: opacity 180ms ease;
          z-index: 0;
        }

        .alarm-card__content {
          display: grid;
          gap: ${styles.card.gap};
          min-width: 0;
          padding: ${styles.card.padding};
          position: relative;
          transform-origin: center;
          transition: transform 160ms ease;
          will-change: transform;
          z-index: 1;
        }

        .alarm-card__content--entering {
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.88) cubic-bezier(0.22, 0.84, 0.26, 1) both;
        }

        .alarm-card__content.is-pressing {
          animation: alarm-card-content-bounce var(--alarm-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .alarm-card__hero {
          align-items: center;
          display: grid;
          gap: 12px;
          grid-template-columns: ${styles.icon.size} minmax(0, 1fr);
          min-width: 0;
        }

        .alarm-card__hero--entering {
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.9) cubic-bezier(0.22, 0.84, 0.26, 1) both;
        }

        .alarm-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${styles.icon.background};
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border-radius: 24px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent),
            0 12px 30px rgba(0, 0, 0, 0.18);
          color: ${iconColor};
          cursor: pointer;
          display: inline-flex;
          height: ${styles.icon.size};
          justify-content: center;
          line-height: 0;
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          transform-origin: center;
          transition: transform 160ms ease, box-shadow 180ms ease, background 180ms ease, border-color 180ms ease, color 180ms ease;
          will-change: transform;
          width: ${styles.icon.size};
        }

        .alarm-card__icon--entering {
          animation: alarm-card-bubble-bloom calc(var(--alarm-card-content-duration) * 0.92) cubic-bezier(0.2, 0.9, 0.24, 1) both;
          animation-delay: 40ms;
        }

        .alarm-card__icon.is-pressing,
        .alarm-card__action.is-pressing {
          animation: alarm-card-bubble-bounce var(--alarm-card-button-bounce-duration) cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
        }

        .alarm-card__icon > ha-icon {
          --mdc-icon-size: calc(${styles.icon.size} * 0.44);
          display: inline-flex;
          height: calc(${styles.icon.size} * 0.44);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${styles.icon.size} * 0.44);
        }

        .alarm-card__picture {
          border-radius: inherit;
          height: 100%;
          inset: 0;
          object-fit: cover;
          position: absolute;
          width: 100%;
        }

        .alarm-card__unavailable-badge {
          overflow: hidden;
          align-items: center;
          background: #ff9b4a;
          border: 2px solid ${styles.card.background};
          border-radius: 999px;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
          display: inline-flex;
          height: 18px;
          justify-content: center;
          position: absolute;
          right: -2px;
          top: -2px;
          width: 18px;
          z-index: 2;
        }

        .alarm-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .alarm-card__copy {
          display: grid;
          gap: 8px;
          min-width: 0;
        }

        .alarm-card__copy--entering {
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.92) cubic-bezier(0.22, 0.84, 0.26, 1) both;
          animation-delay: 70ms;
        }

        .alarm-card__title {
          font-size: ${titleSize};
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.15;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .alarm-card__chips {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          min-width: 0;
        }

        .alarm-card__chip {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          color: var(--secondary-text-color);
          display: inline-flex;
          flex: 0 0 auto;
          font-size: ${styles.chip_font_size};
          font-weight: 700;
          height: max(24px, ${styles.chip_height});
          line-height: 1;
          max-width: 100%;
          min-width: 0;
          padding: ${styles.chip_padding};
          white-space: nowrap;
        }

        .alarm-card__chip--state {
          background: color-mix(in srgb, var(--chip-accent) 16%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, var(--chip-accent) 40%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          color: ${accentForegroundColor};
        }

        .alarm-card__chip--pin-error {
          background: color-mix(in srgb, var(--error-color, #ff6b6b) 22%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, var(--error-color, #ff6b6b) 48%, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
          color: color-mix(in srgb, var(--error-color, #ff6b6b) 72%, var(--primary-text-color));
        }

        .alarm-card__code {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          min-width: 0;
          padding: 0 14px;
        }

        .alarm-card__code--entering {
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.94) cubic-bezier(0.22, 0.84, 0.26, 1) both;
          animation-delay: 95ms;
        }

        .alarm-card__code-input {
          appearance: none;
          background: transparent;
          border: 0;
          color: var(--primary-text-color);
          -webkit-text-fill-color: var(--primary-text-color);
          caret-color: var(--primary-text-color);
          font: inherit;
          font-variant-numeric: tabular-nums;
          height: ${styles.input_height};
          letter-spacing: 0.18em;
          line-height: ${styles.input_height};
          outline: none;
          opacity: 1;
          position: relative;
          z-index: 1;
          width: 100%;
        }

        .alarm-card__code-input::placeholder {
          color: var(--secondary-text-color);
          -webkit-text-fill-color: var(--secondary-text-color);
          letter-spacing: normal;
          opacity: 1;
        }

        .alarm-card__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .alarm-card__actions--entering {
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.96) cubic-bezier(0.22, 0.84, 0.26, 1) both;
          animation-delay: 115ms;
        }

        .alarm-card__action {
          -webkit-backdrop-filter: blur(18px);
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          backdrop-filter: blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 8px 18px rgba(0, 0, 0, 0.14);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          gap: 8px;
          min-height: max(${styles.control.size}, 40px);
          justify-content: center;
          line-height: 1;
          margin: 0;
          max-width: 100%;
          min-width: max(${styles.control.size}, 40px);
          outline: none;
          padding: 8px 15px;
          position: relative;
          transition: transform 160ms ease, background 160ms ease, box-shadow 160ms ease;
        }

        .alarm-card__action:hover {
          transform: translateY(-1px);
        }

        .alarm-card__action--active {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.12)),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color: ${styles.control.accent_color};
        }

        .alarm-card__action ha-icon {
          --mdc-icon-size: calc(${styles.control.size} * 0.46);
          display: inline-flex;
          flex-shrink: 0;
          height: calc(${styles.control.size} * 0.46);
          width: calc(${styles.control.size} * 0.46);
        }

        .alarm-card__action-label {
          font-size: 13px;
          font-weight: 700;
          line-height: 1.25;
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .alarm-card__empty-title {
          font-size: 15px;
          font-weight: 700;
        }

        .alarm-card__empty-text {
          color: var(--secondary-text-color);
          font-size: 13px;
          line-height: 1.5;
        }

        .alarm-card--empty {
          display: grid;
          gap: 8px;
          padding: 16px;
        }

        @keyframes alarm-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 18px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes alarm-card-bubble-bloom {
          0% {
            opacity: 0;
            transform: scale(0.78);
            filter: blur(8px);
          }
          60% {
            opacity: 1;
            transform: scale(1.04);
            filter: blur(0);
          }
          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
          }
        }

        @keyframes alarm-card-content-bounce {
          0% {
            transform: scale(1);
          }
          45% {
            transform: scale(0.985);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes alarm-card-bubble-bounce {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(0.92);
          }
          100% {
            transform: scale(1);
          }
        }

        ${animations.enabled ? "" : `
          .alarm-card__content,
          .alarm-card__icon,
          .alarm-card__action {
            transition: none !important;
          }

          .alarm-card__content--entering,
          .alarm-card__hero--entering,
          .alarm-card__icon--entering,
          .alarm-card__copy--entering,
          .alarm-card__code--entering,
          .alarm-card__actions--entering,
          .alarm-card__content.is-pressing,
          .alarm-card__icon.is-pressing,
          .alarm-card__action.is-pressing {
            animation: none !important;
          }
        `}

        @media (max-width: 420px) {
          .alarm-card__hero {
            gap: 10px;
            grid-template-columns: min(${styles.icon.size}, 52px) minmax(0, 1fr);
          }

          .alarm-card__icon {
            height: min(${styles.icon.size}, 52px);
            width: min(${styles.icon.size}, 52px);
          }

          .alarm-card__actions {
            gap: 8px;
          }

          .alarm-card__action {
            padding: 8px 12px;
          }

          .alarm-card__action-label {
            font-size: 12px;
          }
        }
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${cardFocusStyles}
      </style>
      <ha-card class="alarm-card ${isActive ? "is-on" : "is-off"}">
        <div class="alarm-card__content ${shouldAnimateEntrance ? "alarm-card__content--entering" : ""}">
          <div class="alarm-card__hero ${shouldAnimateEntrance ? "alarm-card__hero--entering" : ""}">
            <button
              type="button"
              class="alarm-card__icon ${shouldAnimateEntrance ? "alarm-card__icon--entering" : ""}"
              data-alarm-action="more-info"
              aria-label="${escapeHtml(title)}"
            >
              ${entityPicture
                ? `<img class="alarm-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />`
                : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="alarm-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            <div class="alarm-card__copy ${shouldAnimateEntrance ? "alarm-card__copy--entering" : ""}">
              ${!isCompactLayout || this._shouldShowCompactTitle() ? `<div class="alarm-card__title">${escapeHtml(title)}</div>` : ""}
              ${chips.length ? `<div class="alarm-card__chips">${chips.join("")}</div>` : ""}
            </div>
          </div>

          ${
            showCodeInput
              ? `
                <label class="alarm-card__code ${shouldAnimateEntrance ? "alarm-card__code--entering" : ""}">
                  <input
                    class="alarm-card__code-input"
                    type="password"
                    inputmode="numeric"
                    autocomplete="one-time-code"
                    placeholder="${escapeHtml(this._alarmPanelUi("codePlaceholder", "Code"))}"
                    data-alarm-field="code"
                    value="${escapeHtml(this._codeInput)}"
                  />
                </label>
              `
              : ""
          }

          ${
            actions.length
              ? `
                <div class="alarm-card__actions ${shouldAnimateEntrance ? "alarm-card__actions--entering" : ""}">
                  ${actions.map(action => `
                    <button
                      type="button"
                      class="alarm-card__action ${action.active ? "alarm-card__action--active" : ""}"
                      data-alarm-action="${escapeHtml(action.service)}"
                      aria-label="${escapeHtml(action.label)}"
                    >
                      <ha-icon icon="${escapeHtml(action.icon)}"></ha-icon>
                      <span class="alarm-card__action-label">${escapeHtml(action.label)}</span>
                    </button>
                  `).join("")}
                </div>
              `
              : ""
          }
        </div>
      </ha-card>
    `;

    if (shouldAnimateEntrance) {
      this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
    }
  }
}
  _lazyNodaliaAlarmPanelCard = NodaliaAlarmPanelCard;
  return NodaliaAlarmPanelCard;
}
