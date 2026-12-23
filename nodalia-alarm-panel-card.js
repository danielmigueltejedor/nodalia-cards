/* Generated from src/cards/alarm-panel. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

  // src/cards/alarm-panel/alarm-panel-constants.ts
  var CARD_TAG = "nodalia-alarm-panel-card";
  var EDITOR_TAG = "nodalia-alarm-panel-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var FEATURE_ARM_HOME = 1;
  var FEATURE_ARM_AWAY = 2;
  var FEATURE_ARM_NIGHT = 4;
  var FEATURE_ARM_CUSTOM_BYPASS = 16;
  var FEATURE_ARM_VACATION = 32;
  var ALARM_STATE_TINT_FALLBACKS = Object.freeze({
    disarmed: "#82d18a",
    armed_home: "#74c0ff",
    armed_away: "#8aa7ff",
    armed_night: "#9488ff",
    armed_vacation: "#5fd7cf",
    armed_custom_bypass: "#64d4a6",
    armed: "#8aa7ff",
    arming: "#71c0ff",
    disarming: "#8de4ff",
    pending: "#f2c46d",
    triggered: "#ff7474"
  });

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/alarm-panel/alarm-panel-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var compactConfig = utils.compactConfig.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var setByPath = utils.setByPath.bind(utils);
  var deleteByPath = utils.deleteByPath.bind(utils);
  var getByPath = utils.getByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var escapeSelectorValue = utils.escapeSelectorValue.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);
  var normalizeTextKey = utils.normalizeTextKey.bind(utils);

  // src/shared/control-config.ts
  function normalizeControlStyles(candidate, defaults, sanitize = window.NodaliaUtils.sanitizeCssValue) {
    const utils2 = window.NodaliaUtils;
    const source = utils2.isObject(candidate) ? candidate : {};
    const result = {};
    for (const [key, fallback] of Object.entries(defaults)) {
      if (utils2.isUnsafeConfigPathKey(key)) continue;
      result[key] = typeof fallback === "string" ? sanitize(source[key], fallback) : normalizeControlStyles(source[key], fallback, sanitize);
    }
    return result;
  }
  var actionFields = (prefix, fallback, navigationKey = `${prefix}_navigation_path`) => ({
    actionKey: `${prefix}_action`,
    serviceKey: `${prefix}_service`,
    serviceDataKey: `${prefix}_service_data`,
    serviceTargetKey: `${prefix}_service_target`,
    urlKey: `${prefix}_url`,
    navigationKey,
    newTabKey: `${prefix}_new_tab`,
    fallback
  });
  var FIELDS = [
    actionFields("tap", "toggle", "navigation_path"),
    actionFields("icon_tap", "", "icon_navigation_path"),
    actionFields("hold", "more-info", "hold_navigation_path"),
    actionFields("icon_hold", ""),
    actionFields("double_tap", "none"),
    actionFields("icon_double_tap", "")
  ];

  // src/cards/alarm-panel/alarm-panel-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    icon: "",
    entity_picture: "",
    show_entity_picture: false,
    code: "",
    code_entity: "",
    show_state: true,
    show_code_input: "auto",
    /** After arming/disarming with a manual code, wait this long (ms) before showing “wrong code” if state is unchanged. */
    wrong_code_feedback_ms: 5e3,
    show_disarm: true,
    show_arm_home: true,
    show_arm_away: true,
    show_arm_night: true,
    show_arm_vacation: false,
    show_custom_bypass: false,
    compact_layout_mode: "auto",
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      content_duration: 420,
      button_bounce_duration: 320
    },
    styles: {
      state_tints: { ...ALARM_STATE_TINT_FALLBACKS },
      card: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "14px",
        gap: "12px"
      },
      icon: {
        size: "58px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)",
        on_color: "var(--primary-text-color)",
        off_color: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))"
      },
      control: {
        size: "40px",
        accent_color: "var(--primary-text-color)",
        accent_background: "rgba(113, 192, 255, 0.18)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      title_size: "14px",
      input_height: "42px"
    }
  };
  var STUB_CONFIG = {
    entity: "alarm_control_panel.casa",
    name: "Alarm"
  };
  function normalizeConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, raw);
    config.entity_picture = String(config.entity_picture ?? "").trim();
    config.show_entity_picture = config.show_entity_picture === true;
    const rawShowCodeInput = Object.prototype.hasOwnProperty.call(raw, "show_code_input") ? raw.show_code_input : config.show_code_input;
    if (rawShowCodeInput === true || normalizeTextKey(rawShowCodeInput) === "true" || normalizeTextKey(rawShowCodeInput) === "always") {
      config.show_code_input = true;
    } else if (rawShowCodeInput === false || normalizeTextKey(rawShowCodeInput) === "false" || normalizeTextKey(rawShowCodeInput) === "never") {
      config.show_code_input = false;
    } else {
      config.show_code_input = "auto";
    }
    const wcfb = parseFiniteNumericValue(config.wrong_code_feedback_ms);
    config.wrong_code_feedback_ms = wcfb !== null ? clamp(Math.round(wcfb), 2e3, 3e4) : DEFAULT_CONFIG.wrong_code_feedback_ms;
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      entity_picture: String(config.entity_picture),
      show_entity_picture: config.show_entity_picture === true,
      show_code_input: config.show_code_input === "auto" ? "auto" : config.show_code_input === true,
      wrong_code_feedback_ms: Number(config.wrong_code_feedback_ms),
      styles: normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles)
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/shared/hass-context.ts
  var captureHassContext = (hass) => ({
    present: Boolean(hass),
    connection: hass?.connection,
    auth: hass?.auth,
    user: hass?.user?.id || "",
    admin: hass?.user?.is_admin === true
  });
  var sameHassContext = (a, b) => a.present === b.present && a.connection === b.connection && a.auth === b.auth && a.user === b.user && a.admin === b.admin;

  // src/shared/card-layout-notifier.ts
  var SECTIONS_CARD_OWNERS = /* @__PURE__ */ new Set(["hui-section", "hui-grid-section"]);
  function isHostedBySections(host) {
    let node = host.parentNode;
    while (node) {
      if (node instanceof ShadowRoot) {
        node = node.host;
        continue;
      }
      if (node instanceof Element && SECTIONS_CARD_OWNERS.has(node.localName)) return true;
      node = node.parentNode;
    }
    return false;
  }
  function notifyCardLayoutChange(host) {
    host.dispatchEvent(new CustomEvent("iron-resize", { bubbles: true, composed: true }));
    if (isHostedBySections(host)) {
      host.dispatchEvent(new CustomEvent("card-updated", { bubbles: true, composed: true }));
    }
  }
  function createCardLayoutNotifier(host) {
    let timer = 0;
    let frame = 0;
    let width = 0;
    let height = 0;
    let reportedWidth = 0;
    let reportedHeight = 0;
    let generation = 0;
    const cancel = () => {
      ++generation;
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      timer = frame = 0;
      width = height = reportedWidth = reportedHeight = 0;
    };
    return {
      observe(entry) {
        if (!entry || !host.isConnected) return;
        const nextWidth = Math.round(entry.contentRect.width);
        const nextHeight = Math.round(entry.contentRect.height);
        if (nextWidth < 48 || nextHeight < 1) return;
        if (nextWidth === width && nextHeight === height) return;
        width = nextWidth;
        height = nextHeight;
        window.clearTimeout(timer);
        window.cancelAnimationFrame(frame);
        frame = 0;
        const current = ++generation;
        timer = window.setTimeout(() => {
          timer = 0;
          frame = window.requestAnimationFrame(() => {
            frame = 0;
            if (!host.isConnected || current !== generation) return;
            if (width === reportedWidth && height === reportedHeight) return;
            reportedWidth = width;
            reportedHeight = height;
            notifyCardLayoutChange(host);
          });
        }, 80);
      },
      cancel
    };
  }

  // src/shared/home-assistant-services.ts
  async function requestHassService(host, hass, domain, service, data = {}, target = null) {
    if (hass?.callService) return target !== null ? hass.callService(domain, service, data, target) : hass.callService(domain, service, data);
    const utils2 = window.NodaliaUtils;
    return utils2?.invokeHomeAssistantService?.call(utils2, host, hass, domain, service, data, target);
  }

  // src/shared/editor-entity-helpers.ts
  function getStubEntityId(hass, domains = [], entities = [], entitiesFallback = []) {
    return window.NodaliaUtils.findStubEntityIds(hass, entities, entitiesFallback, domains, 1)[0] || "";
  }
  function applyStubEntity(config, hass, domains, entities = [], entitiesFallback = []) {
    const entityId = getStubEntityId(hass, domains, entities, entitiesFallback);
    if (!entityId) return config;
    config.entity = entityId;
    config.name = hass?.states?.[entityId]?.attributes?.friendly_name || entityId;
    return config;
  }
  function parseSizeToPixels(value, fallback = 0) {
    const numeric = Number.parseFloat(String(value ?? ""));
    return Number.isFinite(numeric) ? numeric : fallback;
  }

  // src/shared/editor-color.ts
  var clamp2 = (value, max) => Math.max(0, Math.min(max, value));
  function cssFunctionBody(raw, name) {
    const head = `${name}(`;
    if (!raw.toLowerCase().startsWith(head) || !raw.endsWith(")")) return null;
    return raw.slice(head.length, -1);
  }
  function srgbFunctionBody(raw) {
    const body = cssFunctionBody(raw, "color");
    if (body === null) return null;
    const inner = body.trim();
    if (!inner.toLowerCase().startsWith("srgb")) return null;
    const rest = inner.slice(4);
    if (rest.length === 0 || !/\s/.test(rest.charAt(0))) return null;
    return rest.trim();
  }
  function splitCssAlpha(body) {
    const slash = body.indexOf("/");
    if (slash < 0) return [body.trim()];
    if (body.indexOf("/", slash + 1) >= 0) return [body, "", ""];
    return [body.slice(0, slash).trim(), body.slice(slash + 1).trim()];
  }
  var component = (value, scale) => {
    if (!value || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?%?$/i.test(value)) return null;
    const numeric = Number(value.replace(/%$/, ""));
    return Number.isFinite(numeric) ? clamp2(value.endsWith("%") ? numeric * scale / 100 : numeric, scale) : null;
  };
  function parseEditorColorChannels(value) {
    const raw = String(value ?? "").trim();
    const hexMatch = raw.match(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
    if (hexMatch?.[1]) {
      const hex = hexMatch[1].length < 5 ? hexMatch[1].split("").map((channel) => channel + channel).join("") : hexMatch[1];
      return { red: Number.parseInt(hex.slice(0, 2), 16), green: Number.parseInt(hex.slice(2, 4), 16), blue: Number.parseInt(hex.slice(4, 6), 16), alpha: hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1 };
    }
    const rgb = cssFunctionBody(raw, "rgb") ?? cssFunctionBody(raw, "rgba");
    const srgb = srgbFunctionBody(raw);
    const body = rgb ?? srgb;
    if (!body) return null;
    const sections = splitCssAlpha(body);
    if (sections.length > 2) return null;
    const parts = sections[0]?.split(/[\s,]+/) ?? [];
    if (sections.length === 2 && parts.length !== 3 || parts.length < 3 || parts.length > 4) return null;
    const scale = srgb ? 1 : 255;
    const red = component(parts[0], scale), green = component(parts[1], scale), blue = component(parts[2], scale);
    const alphaPart = sections[1] ?? parts[3];
    const alpha = alphaPart === void 0 ? 1 : component(alphaPart, 1);
    if (red === null || green === null || blue === null || alpha === null) return null;
    return { red: red * 255 / scale, green: green * 255 / scale, blue: blue * 255 / scale, alpha };
  }
  function formatEditorHexChannel(value) {
    const numeric = Number(value);
    return clamp2(Math.round(Number.isFinite(numeric) ? numeric : 0), 255).toString(16).padStart(2, "0");
  }
  function formatEditorColorFromHex(hex, alpha = 1) {
    const normalized = String(hex ?? "").trim().replace(/^#/, "").toLowerCase();
    if (!/^[0-9a-f]{6}$/.test(normalized)) return String(hex ?? "");
    const numeric = Number(alpha);
    const safeAlpha = clamp2(Number.isFinite(numeric) ? numeric : 1, 1);
    if (safeAlpha >= 0.999) return `#${normalized}`;
    const red = Number.parseInt(normalized.slice(0, 2), 16), green = Number.parseInt(normalized.slice(2, 4), 16), blue = Number.parseInt(normalized.slice(4, 6), 16);
    return `rgba(${red}, ${green}, ${blue}, ${Number(safeAlpha.toFixed(2))})`;
  }
  function resolveEditorColorValue(value) {
    const resolve = typeof window !== "undefined" ? window.NodaliaBubbleContrast?.resolveEditorColorValue : void 0;
    return resolve?.(value) || String(value ?? "").trim();
  }
  function browserColorChannels(value) {
    if (typeof document === "undefined" || !/^(?:color|oklab|oklch|lab|lch)\(/i.test(value)) return null;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return null;
    context.fillStyle = "#000001";
    context.fillStyle = value;
    if (context.fillStyle === "#000001") {
      context.fillStyle = "#000002";
      context.fillStyle = value;
      if (context.fillStyle === "#000002") return null;
    }
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
    if (red === void 0 || green === void 0 || blue === void 0 || alpha === void 0) return null;
    return { red, green, blue, alpha: alpha / 255 };
  }
  function getEditorColorModel(value, fallbackValue = "#71c0ff") {
    const source = String(value ?? "").trim() || String(fallbackValue ?? "").trim() || "#71c0ff";
    const resolved = resolveEditorColorValue(source);
    const channels = parseEditorColorChannels(resolved) || parseEditorColorChannels(source) || browserColorChannels(resolved) || parseEditorColorChannels(resolveEditorColorValue(fallbackValue)) || parseEditorColorChannels(fallbackValue) || { red: 113, green: 192, blue: 255, alpha: 1 };
    const hex = `#${formatEditorHexChannel(channels.red)}${formatEditorHexChannel(channels.green)}${formatEditorHexChannel(channels.blue)}`;
    return { alpha: channels.alpha, hex, label: source, resolved, source, value: formatEditorColorFromHex(hex, channels.alpha) };
  }

  // src/cards/alarm-panel/alarm-panel-helpers.ts
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("off_color")) {
      return "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))";
    }
    if (normalizedField.endsWith("on_color") || normalizedField.endsWith("accent_color") || normalizedField.endsWith("icon.color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("accent_background")) {
      return "rgba(113, 192, 255, 0.18)";
    }
    if (normalizedField.endsWith("icon.background")) {
      return "color-mix(in srgb, var(--primary-text-color) 6%, transparent)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }

  // src/cards/alarm-panel/alarm-panel-card.ts
  var _lazyNodaliaAlarmPanelCard;
  function loadNodaliaAlarmPanelCard() {
    if (_lazyNodaliaAlarmPanelCard) {
      return _lazyNodaliaAlarmPanelCard;
    }
    class NodaliaAlarmPanelCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["alarm_control_panel"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, { domains: ["alarm_control_panel"] });
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._hassContext = null;
        this._focusDeferTimer = 0;
        this._fallbackAnimationTimers = /* @__PURE__ */ new Set();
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
        const supportsSelection = typeof activeElement.selectionStart === "number" && typeof activeElement.selectionEnd === "number";
        return {
          selectionEnd: supportsSelection ? activeElement.selectionEnd : null,
          selectionStart: supportsSelection ? activeElement.selectionStart : null,
          value: activeElement.value
        };
      }
      _restoreCodeFocusState(focusState) {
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
        if (typeof focusState.selectionStart === "number" && typeof focusState.selectionEnd === "number" && typeof target.setSelectionRange === "function") {
          try {
            target.setSelectionRange(focusState.selectionStart, focusState.selectionEnd);
          } catch (_error) {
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
          this._resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            (this._cardLayoutNotifier ?? (this._cardLayoutNotifier = createCardLayoutNotifier(this))).observe(entry);
            if (!entry) {
              return;
            }
            const nextWidth = Math.round(entry.contentRect?.width || this.clientWidth || 0);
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
      setConfig(config) {
        const previousEntity = this._config.entity;
        this._releaseActionWork();
        this._config = normalizeConfig(config || {});
        if (previousEntity !== this._config.entity) this._codeInput = "";
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._isCompactLayout = this._shouldUseCompactLayout(
          Math.round(this._cardWidth || this.clientWidth || 0)
        );
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
        this._syncCountdownTimer();
        if (previousEntity !== this._config.entity) this._render();
        else this._requestRender();
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        if (this._hassContext && !sameHassContext(this._hassContext, context)) {
          this._releaseActionWork();
          this._codeInput = "";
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
          min_columns: 4
        };
      }
      _shouldUseCompactLayout(width) {
        return window.NodaliaUtils.shouldUseCompactCardLayout({
          mode: this._config?.compact_layout_mode,
          width,
          gridColumns: parseFiniteNumericValue(isObject(this._config.grid_options) ? this._config.grid_options.columns : void 0),
          parentWidth: () => window.NodaliaUtils.resolveCompactLayoutParentWidth?.(this) || 0
        });
      }
      _shouldShowCompactTitle(width = 0) {
        return window.NodaliaUtils.shouldShowCompactCardTitle({
          width: Math.round(width || this._cardWidth || this.clientWidth || 0)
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
          Number(this._config?.wrong_code_feedback_ms) || 5e3,
          this._config?.show_state !== false ? 1 : 0,
          this._pinErrorVisible === true ? 1 : 0,
          String(this._config?.name || ""),
          String(window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") || "en")
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "alarm:", values }]);
        }
        return values.join("::");
      }
      _getTitle(state) {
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
        return (isObject(pack) ? pack.defaultTitle : void 0) || "Alarm";
      }
      _getIcon() {
        return this._config?.icon || "mdi:shield-home";
      }
      _getEntityPicture(state) {
        if (this._config?.show_entity_picture !== true) {
          return "";
        }
        return String(
          this._config?.entity_picture || state?.attributes?.entity_picture_local || state?.attributes?.entity_picture || ""
        ).trim();
      }
      _translateState(state) {
        const key = normalizeTextKey(state?.state);
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const langCfg = this._config?.language ?? "auto";
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, langCfg) ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
        const enPack = window.NodaliaI18n?.strings?.("en")?.alarmPanel;
        const alarmStrings = isObject(pack) ? pack : {};
        const enAlarm = isObject(enPack) ? enPack : {};
        const translated = (isObject(alarmStrings.states) ? alarmStrings.states[key] : void 0) || (isObject(enAlarm.states) ? enAlarm.states[key] : void 0);
        if (translated) {
          return translated;
        }
        return state?.state ? String(state.state) : alarmStrings?.noState || enAlarm?.noState || "No state";
      }
      _getCountdownSecondsRemaining(state) {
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
        const elapsedSeconds = Math.max(0, (Date.now() - changedAt) / 1e3);
        return Math.max(0, Math.ceil(delay - elapsedSeconds));
      }
      _formatCountdownLabel(seconds) {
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
        if (!this.isConnected) {
          this._clearCountdownTimer();
          return;
        }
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
        }, 1e3);
      }
      _getAccentColor(state) {
        const key = normalizeTextKey(state?.state);
        const tints = this._config.styles.state_tints;
        const configuredTint = tints[key];
        if (typeof configuredTint === "string" && configuredTint.trim()) {
          return configuredTint.trim();
        }
        const fallbacks = ALARM_STATE_TINT_FALLBACKS;
        return fallbacks[key] || "var(--info-color, #71c0ff)";
      }
      _isActiveState(state) {
        const key = normalizeTextKey(state?.state);
        return !["", "disarmed", "unknown", "unavailable"].includes(key);
      }
      _getSupportedFeatures(state) {
        const attrs = state?.attributes;
        if (!attrs || !Object.prototype.hasOwnProperty.call(attrs, "supported_features")) {
          return null;
        }
        const value = Number(attrs.supported_features);
        return Number.isFinite(value) ? value : 0;
      }
      _supportsMode(state, mode) {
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
      _getAlarmStateCandidates(state) {
        return [
          state?.state,
          state?.attributes?.next_state,
          state?.attributes?.post_pending_state,
          state?.attributes?.post_delay_state,
          state?.attributes?.arm_mode,
          state?.attributes?.arming_mode
        ].map((value) => normalizeTextKey(value)).filter(Boolean);
      }
      _matchesAlarmMode(state, ...keys) {
        const candidates = this._getAlarmStateCandidates(state);
        return keys.some((key) => candidates.includes(normalizeTextKey(key)));
      }
      _getModeDefinitions(state) {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
        const labels = isObject(pack) ? pack.actions : void 0;
        const actionLabels = isObject(labels) ? labels : {};
        const modes = [
          {
            key: "disarm",
            label: actionLabels.disarm || this._translateState({ state: "disarmed" }),
            icon: "mdi:shield-off-outline",
            service: "alarm_disarm",
            enabled: this._config?.show_disarm !== false && !this._matchesAlarmMode(state, "disarmed"),
            active: this._matchesAlarmMode(state, "disarmed")
          },
          {
            key: "home",
            label: actionLabels.arm_home || this._translateState({ state: "armed_home" }),
            icon: "mdi:home-lock",
            service: "alarm_arm_home",
            enabled: this._config?.show_arm_home !== false && this._supportsMode(state, "home") && !this._matchesAlarmMode(state, "armed_home"),
            active: this._matchesAlarmMode(state, "armed_home")
          },
          {
            key: "away",
            label: actionLabels.arm_away || this._translateState({ state: "armed_away" }),
            icon: "mdi:shield-lock",
            service: "alarm_arm_away",
            enabled: this._config?.show_arm_away !== false && this._supportsMode(state, "away") && !this._matchesAlarmMode(state, "armed_away"),
            active: this._matchesAlarmMode(state, "armed_away")
          },
          {
            key: "night",
            label: actionLabels.arm_night || this._translateState({ state: "armed_night" }),
            icon: "mdi:weather-night",
            service: "alarm_arm_night",
            enabled: this._config?.show_arm_night !== false && this._supportsMode(state, "night") && !this._matchesAlarmMode(state, "armed_night"),
            active: this._matchesAlarmMode(state, "armed_night")
          },
          {
            key: "vacation",
            label: actionLabels.arm_vacation || this._translateState({ state: "armed_vacation" }),
            icon: "mdi:palm-tree",
            service: "alarm_arm_vacation",
            enabled: this._config?.show_arm_vacation === true && this._supportsMode(state, "vacation") && !this._matchesAlarmMode(state, "armed_vacation"),
            active: this._matchesAlarmMode(state, "armed_vacation")
          },
          {
            key: "custom_bypass",
            label: actionLabels.arm_custom_bypass || this._translateState({ state: "armed_custom_bypass" }),
            icon: "mdi:tune-variant",
            service: "alarm_arm_custom_bypass",
            enabled: this._config?.show_custom_bypass === true && this._supportsMode(state, "custom_bypass") && !this._matchesAlarmMode(state, "armed_custom_bypass"),
            active: this._matchesAlarmMode(state, "armed_custom_bypass")
          }
        ];
        return modes.filter((mode) => mode.enabled);
      }
      _getCodeValue(_state) {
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
      _shouldShowCodeInput(state) {
        if (this._config?.show_code_input === false) {
          return false;
        }
        if (this._config?.show_code_input === true) {
          return true;
        }
        const codeFormat = String(state?.attributes?.code_format || "").trim();
        return Boolean(codeFormat);
      }
      _triggerHaptic(styleOverride = null) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        if (haptics.enabled !== true) {
          return;
        }
        const style = String(styleOverride || haptics.style || "medium");
        fireEvent(this, "haptic", style, {
          bubbles: true,
          cancelable: false,
          composed: true
        });
        if (haptics.fallback_vibrate && typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          const patterns = HAPTIC_PATTERNS;
          try {
            navigator.vibrate(patterns[style] ?? HAPTIC_PATTERNS.selection);
          } catch {
          }
        }
      }
      _getAnimationSettings() {
        const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          buttonBounceDuration: clamp(
            Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration,
            120,
            1200
          ),
          contentDuration: clamp(
            Number(configuredAnimations.content_duration) || DEFAULT_CONFIG.animations.content_duration,
            140,
            1800
          )
        };
      }
      _triggerPressAnimation(element, className = "is-pressing") {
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
          const timer = window.setTimeout(() => {
            this._fallbackAnimationTimers.delete(timer);
            done();
          }, animations.buttonBounceDuration + 40);
          this._fallbackAnimationTimers.add(timer);
        }
      }
      _scheduleEntranceAnimationReset(delay) {
        if (this._entranceAnimationResetTimer) return;
        const safeDelay = clamp(Math.round(Number(delay) || 0), 0, 3e3);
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
      _alarmPanelUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
        const enPack = window.NodaliaI18n?.strings?.("en")?.alarmPanel;
        const raw = (isObject(pack) ? pack[key] : void 0) ?? (isObject(enPack) ? enPack[key] : void 0);
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _nativePinErrorLabel() {
        return this._alarmPanelUi("wrongCode", "Wrong code");
      }
      _runAlarmAction(service) {
        const state = this._getState();
        if (!this._hass || !this._config?.entity || !service || !state) {
          return;
        }
        const payload = {
          entity_id: this._config.entity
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
          return this.isConnected && generation === this._actionGeneration && current?.state === actionState && current.last_changed === actionChangedAt;
        };
        const invoke = () => requestHassService(this, this._hass, "alarm_control_panel", service, payload);
        this._triggerHaptic();
        if (usedManualCode && code) {
          this._clearPinVerifyWatch();
          const snapState = state.state;
          const snapLc = state.last_changed;
          const pinVerifyMs = clamp(
            Number(this._config?.wrong_code_feedback_ms) || DEFAULT_CONFIG.wrong_code_feedback_ms,
            2e3,
            3e4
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
            }, pinVerifyMs)
          };
          invoke().catch(() => {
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
          entityId: this._config.entity
        });
      }
      _onActionPointerDown(event) {
        if (!(event instanceof PointerEvent) || !event.isPrimary || event.button !== 0) return;
        const button = event.composedPath().find((node) => node instanceof HTMLButtonElement && Boolean(node.dataset.alarmAction));
        if (!button || button.disabled) return;
        this._actionPointer = event.pointerId;
        this._actionPointerButton = button;
      }
      _onActionPointerEnd(event) {
        if (!(event instanceof PointerEvent) || event.pointerId !== this._actionPointer) return;
        if (this._actionPointerButton && event.composedPath().includes(this._actionPointerButton)) return;
        this._onActionPointerCancel(event);
      }
      _onActionPointerCancel(event) {
        if (event instanceof PointerEvent && event.pointerId !== this._actionPointer) return;
        this._actionPointer = null;
        this._actionPointerButton = null;
        if (this._pendingRenderWhileCodeFocused && this.isConnected) this._requestRender();
      }
      _flushPendingActionRender() {
        if (this._pendingRenderWhileCodeFocused) this._requestRender();
      }
      _onShadowClick(event) {
        const button = event.composedPath().find((node) => node instanceof HTMLButtonElement && Boolean(node.dataset.alarmAction));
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
      _onShadowInput(event) {
        const input = event.composedPath().find((node) => node instanceof HTMLInputElement && node.dataset.alarmField === "code");
        if (!input) {
          return;
        }
        this._codeInput = input.value;
      }
      _onShadowFocusIn(event) {
        const input = event.composedPath().find((node) => node instanceof HTMLInputElement && node.dataset.alarmField === "code");
        if (!input) {
          return;
        }
        this._isCodeInputFocused = true;
      }
      _onShadowFocusOut(event) {
        const input = event.composedPath().find((node) => node instanceof HTMLInputElement && node.dataset.alarmField === "code");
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
      _renderChip(label, tone = "default", accentColor = "var(--accent-color)") {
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
          { cardClass: "alarm-card" }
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
            { card: (config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const title = this._getTitle(state);
        const icon = this._getIcon();
        const entityPicture = this._getEntityPicture(state);
        const accentColor = this._getAccentColor(state);
        const darkenAccentForeground = Boolean(
          window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor)
        );
        const accentForegroundColor = window.NodaliaBubbleContrast?.resolveBubbleIconGlyphColor?.(state, accentColor) || `color-mix(in srgb, ${accentColor} ${darkenAccentForeground ? 42 : 72}%, var(--primary-text-color))`;
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const showUnavailableBadge = isUnavailableState(state);
        const isCompactLayout = this._isCompactLayout;
        const isActive = this._isActiveState(state);
        const configuredOnIconColor = String(styles?.icon?.on_color ?? "").trim();
        const defaultOnIconColor = String(DEFAULT_CONFIG.styles.icon.on_color).trim();
        const iconColor = isActive ? configuredOnIconColor && configuredOnIconColor !== defaultOnIconColor ? configuredOnIconColor : accentForegroundColor : styles.icon.off_color;
        const stateLabel = config.show_state !== false ? this._translateState(state) : null;
        const countdownLabel = this._formatCountdownLabel(this._getCountdownSecondsRemaining(state));
        const pinErrorLabel = this._pinErrorVisible ? this._nativePinErrorLabel() : null;
        const chips = [
          this._renderChip(stateLabel, "state", accentColor),
          this._renderChip(pinErrorLabel, "pin-error"),
          this._renderChip(countdownLabel, "countdown", accentColor)
        ].filter(Boolean);
        const actions = this._getModeDefinitions(state);
        const showCodeInput = this._shouldShowCodeInput(state);
        const cardBackground = isActive ? `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, color-mix(in srgb, ${accentColor} 7%, transparent) 56%, transparent 100%), ${styles.card.background}` : styles.card.background;
        const cardBorder = styles.card.border;
        const cardShadow = isActive ? `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)` : styles.card.box_shadow;
        const titleSize = isCompactLayout ? `${Math.max(12, Math.min(parseSizeToPixels(styles.title_size, 14), 13))}px` : styles.title_size;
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
          background: ${isActive ? "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)" : "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)"};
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
          z-index: 1;
        }

        .alarm-card__content--entering {
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.88) cubic-bezier(0.22, 1, 0.36, 1) both;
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
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .alarm-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${styles.icon.background};
          border: 0 solid transparent;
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
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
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
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.92) cubic-bezier(0.22, 1, 0.36, 1) both;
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
          border: 0;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          min-width: 0;
          padding: 0 14px;
        }

        .alarm-card__code--entering {
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.94) cubic-bezier(0.22, 1, 0.36, 1) both;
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
          animation: alarm-card-fade-up calc(var(--alarm-card-content-duration) * 0.96) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 115ms;
        }

        .alarm-card__action {
          -webkit-backdrop-filter: blur(18px);
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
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
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .alarm-card__action:hover {
          transform: translateY(-1px);
        }

        .alarm-card__action--active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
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
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes alarm-card-bubble-bloom {
          0% {
            opacity: 0;
            transform: scale(0.92);
          }
          64% {
            opacity: 1;
            transform: scale(1.015);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes alarm-card-content-bounce {
          0% {
            transform: scale(1);
          }
          38% {
            transform: scale(0.988);
          }
          72% {
            transform: scale(1.004);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes alarm-card-bubble-bounce {
          0% {
            transform: scale(1);
          }
          36% {
            transform: scale(0.935);
          }
          72% {
            transform: scale(1.022);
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
      ${card_focus_default}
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
              ${entityPicture ? `<img class="alarm-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="alarm-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            <div class="alarm-card__copy ${shouldAnimateEntrance ? "alarm-card__copy--entering" : ""}">
              ${!isCompactLayout || this._shouldShowCompactTitle() ? `<div class="alarm-card__title">${escapeHtml(title)}</div>` : ""}
              ${chips.length ? `<div class="alarm-card__chips">${chips.join("")}</div>` : ""}
            </div>
          </div>

          ${showCodeInput ? `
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
              ` : ""}

          ${actions.length ? `
                <div class="alarm-card__actions ${shouldAnimateEntrance ? "alarm-card__actions--entering" : ""}">
                  ${actions.map((action) => `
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
              ` : ""}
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

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

  // src/shared/editor-radius.css
  var editor_radius_default = ".editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option{align-items:center;border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:12px;cursor:pointer;display:inline-flex;gap:8px;padding:8px 12px}.editor-chip-radius__option:has(input:checked){background:color-mix(in srgb,var(--primary-color) 10%,transparent);border-color:var(--primary-color)}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);appearance:auto;margin:0;min-height:auto;padding:0;width:auto}";

  // src/shared/editor-section-action.css
  var editor_section_action_default = ".editor-section__actions{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.editor-section__toggle-button{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 8%,transparent);border-radius:999px;color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:600;gap:8px;min-height:34px;padding:0 12px}.editor-section__toggle-button ha-icon{--mdc-icon-size: 16px}";

  // src/shared/editor-toggle-styles.ts
  var EDITOR_TOGGLE_STYLES = `${editor_toggle_default}
${editor_surface_default}`;

  // src/shared/editor-controls.ts
  function isNativeEditorInput(node) {
    return node instanceof HTMLInputElement || node instanceof HTMLSelectElement || node instanceof HTMLTextAreaElement;
  }
  function editorControlValue(event, control) {
    const detail = event instanceof CustomEvent ? event.detail : void 0;
    if (detail && typeof detail === "object" && "value" in detail && typeof detail.value === "string") return detail.value;
    return "value" in control ? control.value : void 0;
  }

  // src/cards/alarm-panel/alarm-panel-editor.ts
  var _lazyNodaliaAlarmPanelCardEditor;
  function loadNodaliaAlarmPanelCardEditor() {
    if (_lazyNodaliaAlarmPanelCardEditor) {
      return _lazyNodaliaAlarmPanelCardEditor;
    }
    class NodaliaAlarmPanelCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._entityOptionsSignature = "";
        this._showAnimationSection = false;
        this._showStyleSection = false;
        this._pendingEditorControlTags = /* @__PURE__ */ new Set();
        this._emitConfigTimer = 0;
        this._suppressEditorToggleClickFor = null;
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowValueChanged = this._onShadowValueChanged.bind(this);
        this._onShadowPointerDown = this._onShadowPointerDown.bind(this);
        this._onShadowClick = this._onShadowClick.bind(this);
      }
      _attachEditorShadowListeners() {
        window.NodaliaUtils.bindShadowListeners(this, [
          ["input", this._onShadowInput],
          ["change", this._onShadowInput],
          ["value-changed", this._onShadowValueChanged],
          ["pointerdown", this._onShadowPointerDown],
          ["click", this._onShadowClick]
        ], "editor");
      }
      _detachEditorShadowListeners() {
        window.NodaliaUtils.releaseShadowListeners(this, "editor");
      }
      connectedCallback() {
        this._attachEditorShadowListeners();
        window.NodaliaUtils?.bindEditorDialogLayoutFix?.(this);
      }
      disconnectedCallback() {
        this._detachEditorShadowListeners();
        window.NodaliaUtils?.releaseEditorDialogLayoutFix?.(this);
        this._cancelEmitConfig();
        this._suppressEditorToggleClickFor = null;
      }
      set hass(hass) {
        const nextSignature = this._getEntityOptionsSignature(hass);
        const shouldRender = !this._hass || nextSignature !== this._entityOptionsSignature || !this.shadowRoot?.firstChild;
        this._hass = hass;
        this._entityOptionsSignature = nextSignature;
        if (!shouldRender) {
          return;
        }
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
      }
      setConfig(config) {
        this._cancelEmitConfig();
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._render();
        this._restoreFocusState(focusState);
      }
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorFilteredStatesSignature?.(
          hass,
          this._config?.language,
          (id) => id.startsWith("alarm_control_panel.") || id.startsWith("input_text.")
        ) ?? "";
      }
      _watchEditorControlTag(tagName) {
        if (!tagName || this._pendingEditorControlTags.has(tagName)) {
          return;
        }
        if (typeof customElements?.whenDefined !== "function" || customElements.get(tagName)) {
          return;
        }
        this._pendingEditorControlTags.add(tagName);
        customElements.whenDefined(tagName).then(() => {
          this._pendingEditorControlTags.delete(tagName);
          if (!this.isConnected || !this._hass || !this.shadowRoot) {
            return;
          }
          const focusState = this._captureFocusState();
          this._render();
          this._restoreFocusState(focusState);
        }).catch(() => {
          this._pendingEditorControlTags.delete(tagName);
        });
      }
      _ensureEditorControlsReady() {
        this._watchEditorControlTag("ha-entity-picker");
        this._watchEditorControlTag("ha-selector");
        this._watchEditorControlTag("ha-icon-picker");
      }
      _getDomainEntityOptions(domains = [], path = "entity") {
        const normalizedDomains = Array.isArray(domains) ? domains.filter(Boolean) : String(domains || "").split(",").map((domain) => domain.trim()).filter(Boolean);
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => normalizedDomains.some((domain) => entityId.startsWith(`${domain}.`))).map(([entityId, state]) => {
          const friendlyName = String(state?.attributes?.friendly_name || "").trim();
          return {
            value: entityId,
            label: friendlyName || entityId,
            displayLabel: friendlyName && friendlyName !== entityId ? `${friendlyName} (${entityId})` : entityId
          };
        }).sort((left, right) => left.label.localeCompare(right.label, sortLoc, { sensitivity: "base" }) || left.value.localeCompare(right.value, sortLoc, { sensitivity: "base" }));
        const currentValue = String(getByPath(this._config, path) || "").trim();
        if (currentValue && !options.some((option) => option.value === currentValue)) {
          options.unshift({
            value: currentValue,
            label: currentValue,
            displayLabel: currentValue
          });
        }
        return options;
      }
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
      }
      _cancelEmitConfig() {
        if (this._emitConfigTimer) window.clearTimeout(this._emitConfigTimer);
        this._emitConfigTimer = 0;
      }
      _emitConfig() {
        this._cancelEmitConfig();
        const focusState = this._captureFocusState();
        const nextConfig = cloneConfigValue(this._config);
        this._config = normalizeConfig(compactConfig(nextConfig));
        this._render();
        this._restoreFocusState(focusState);
        fireEvent(this, "config-changed", {
          config: compactConfig(window.NodaliaUtils.stripEqualToDefaults?.(nextConfig, DEFAULT_CONFIG) ?? {})
        });
      }
      _scheduleEmitConfig() {
        if (this._emitConfigTimer) {
          window.clearTimeout(this._emitConfigTimer);
        }
        this._emitConfigTimer = window.setTimeout(() => {
          this._emitConfigTimer = 0;
          this._emitConfig();
        }, 0);
      }
      _setEditorConfig() {
        this._config = normalizeConfig(compactConfig(this._config));
      }
      _setFieldValue(path, value) {
        if (value === void 0 || value === null || value === "") {
          deleteByPath(this._config, path);
          return;
        }
        setByPath(this._config, path, value);
      }
      _readFieldValue(input) {
        const valueType = input.dataset.valueType || "string";
        switch (valueType) {
          case "boolean":
            return input instanceof HTMLInputElement && input.checked;
          case "color":
            return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
          case "number":
            return parseFiniteNumericValue(input.value) ?? void 0;
          default:
            return input.value;
        }
      }
      _onShadowInput(event) {
        const input = event.composedPath().find(isNativeEditorInput);
        if (!input?.dataset?.field) {
          return;
        }
        event.stopPropagation();
        const nextValue = this._readFieldValue(input);
        this._setFieldValue(input.dataset.field, nextValue);
        this._setEditorConfig();
        if (event.type === "change") {
          this._scheduleEmitConfig();
        }
      }
      _onShadowValueChanged(event) {
        const control = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.field));
        if (!control?.dataset?.field) {
          return;
        }
        event.stopPropagation();
        const nextValue = editorControlValue(event, control);
        if (typeof control.dataset?.value === "string") {
          control.dataset.value = String(nextValue || "");
        }
        const field = control.dataset.field;
        const previousEntity = field === "entity" ? String(this._config?.entity || "").trim() : "";
        this._setFieldValue(field, nextValue);
        if (field === "entity") {
          window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass, { previousEntity });
        }
        this._setEditorConfig();
        this._emitConfig();
      }
      _onShadowClick(event) {
        const toggleButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorToggle));
        if (!toggleButton) {
          return;
        }
        const toggleId = toggleButton.dataset.editorToggle;
        if (toggleId !== "styles" && toggleId !== "animations") {
          return;
        }
        if (event instanceof MouseEvent && event.detail === 0) this._suppressEditorToggleClickFor = null;
        if (this._suppressEditorToggleClickFor) {
          if (toggleId === this._suppressEditorToggleClickFor) {
            this._suppressEditorToggleClickFor = null;
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          this._suppressEditorToggleClickFor = null;
        }
        event.preventDefault();
        event.stopPropagation();
        const focusState = this._captureFocusState();
        if (toggleId === "styles") {
          this._showStyleSection = !this._showStyleSection;
        } else {
          this._showAnimationSection = !this._showAnimationSection;
        }
        this._render();
        this._restoreFocusState(focusState);
      }
      _onShadowPointerDown(event) {
        const toggleButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorToggle));
        if (!toggleButton) {
          return;
        }
        const toggleId = toggleButton.dataset.editorToggle;
        if (toggleId !== "styles" && toggleId !== "animations") {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        this._suppressEditorToggleClickFor = toggleId;
        const focusState = this._captureFocusState();
        if (toggleId === "styles") {
          this._showStyleSection = !this._showStyleSection;
        } else {
          this._showAnimationSection = !this._showAnimationSection;
        }
        this._render();
        this._restoreFocusState(focusState);
      }
      _editorLabel(s) {
        if (typeof s !== "string" || !window.NodaliaI18n?.editorStr) {
          return s;
        }
        const hass = this._hass ?? this.hass;
        return window.NodaliaI18n.editorStr(hass, this._config?.language ?? "auto", s);
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const valueType = options.valueType || "string";
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <input
          type="${escapeHtml(options.type || "text")}"
          data-field="${escapeHtml(field)}"
          data-value-type="${escapeHtml(valueType)}"
          value="${escapeHtml(inputValue)}"
          ${placeholder}
        />
      </label>
    `;
      }
      _renderColorField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tColorCustom = this._editorLabel("ed.entity.custom_color");
        const fallbackValue = options.fallbackValue || getEditorColorFallbackValue(field);
        const currentValue = value === void 0 || value === null || value === "" ? fallbackValue : String(value);
        const colorModel = getEditorColorModel(currentValue, fallbackValue);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div class="editor-color-field">
          <label class="editor-color-picker" title="${escapeHtml(tColorCustom)}">
            <input
              type="color"
              data-field="${escapeHtml(field)}"
              data-value-type="color"
              data-alpha="${escapeHtml(String(colorModel.alpha))}"
              value="${escapeHtml(colorModel.hex)}"
              aria-label="${escapeHtml(tLabel)}"
            />
            <span class="editor-color-swatch" style="--editor-swatch: ${escapeHtml(currentValue)};"></span>
          </label>
        </div>
      </div>
    `;
      }
      _renderCheckboxField(label, field, checked) {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-toggle">
        <input
          type="checkbox"
          data-field="${escapeHtml(field)}"
          data-value-type="boolean"
          ${checked ? "checked" : ""}
        />
        <span class="editor-toggle__switch" aria-hidden="true"></span>
        <span class="editor-toggle__label">${escapeHtml(tLabel)}</span>
      </label>
    `;
      }
      _renderSelectField(label, field, value, options, renderOptions = {}) {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-field ${renderOptions.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <select data-field="${escapeHtml(field)}">
          ${options.map((option) => `
            <option value="${escapeHtml(option.value)}" ${String(value) === String(option.value) ? "selected" : ""}>
              ${escapeHtml(this._editorLabel(option.label))}
            </option>
          `).join("")}
        </select>
      </label>
    `;
      }
      _renderEntityPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const placeholder = options.placeholder || "";
        const domains = Array.isArray(options.domains) ? options.domains.join(",") : String(options.domains || "");
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity"
          data-domains="${escapeHtml(domains)}"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-placeholder="${escapeHtml(placeholder)}"
        ></div>
      </div>
    `;
      }
      _renderIconPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const placeholder = options.placeholder || "";
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="icon-picker"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-placeholder="${escapeHtml(placeholder)}"
        ></div>
      </div>
    `;
      }
      _getCodeInputEditorMode(value = this._config?.show_code_input) {
        if (value === true) {
          return "always";
        }
        if (value === false) {
          return "never";
        }
        return "auto";
      }
      _mountEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || "";
        const domains = String(host.dataset.domains || "").split(",").map((domain) => domain.trim()).filter(Boolean);
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, {
            includeDomains: domains,
            allowCustomEntity: true,
            entityFilter: (stateObj) => domains.some((domain) => String(stateObj?.entity_id || "").startsWith(`${domain}.`))
          });
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { entity: domains.length === 1 ? { domain: domains[0] } : {} } });
        } else {
          control = document.createElement("select");
          const emptyOption = document.createElement("option");
          emptyOption.value = "";
          emptyOption.textContent = placeholder || this._editorLabel("ed.person.select_entity");
          control.appendChild(emptyOption);
          this._getDomainEntityOptions(domains, field).forEach((option) => {
            const optionElement = document.createElement("option");
            optionElement.value = option.value;
            optionElement.textContent = option.displayLabel;
            control.appendChild(optionElement);
          });
        }
        control.dataset.field = field;
        control.dataset.value = nextValue;
        if ("hass" in control) {
          control.hass = this._hass;
        }
        if ("value" in control) {
          control.value = nextValue;
        }
        host.replaceChildren(control);
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const haptics = isObject(config.haptics) ? config.haptics : DEFAULT_CONFIG.haptics;
        const hapticStyle = haptics.style || "medium";
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_radius_default}
        ${editor_section_action_default}
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.entity.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.alarm_panel.general_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderEntityPickerField("ed.entity.entity_main", "entity", config.entity, {
          domains: ["alarm_control_panel"],
          placeholder: "alarm_control_panel.casa",
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:shield-home",
          fullWidth: true
        })}
            ${this._renderCheckboxField("ed.entity.show_entity_picture", "show_entity_picture", config.show_entity_picture === true)}
            ${this._renderTextField("ed.entity.entity_picture", "entity_picture", config.entity_picture, {
          placeholder: "/local/alarm.png",
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: "Alarm",
          fullWidth: true
        })}
            ${this._renderTextField("ed.fav.alarm_pin", "code", config.code, {
          placeholder: "1234"
        })}
            ${this._renderEntityPickerField("ed.fav.alarm_code_helper", "code_entity", config.code_entity, {
          domains: ["input_text"],
          placeholder: "input_text.codigo_alarma",
          fullWidth: true
        })}
            ${this._renderSelectField(
          "ed.entity.compact_mode",
          "compact_layout_mode",
          config.compact_layout_mode || "auto",
          [
            { value: "auto", label: "ed.entity.compact_auto" },
            { value: "always", label: "ed.entity.compact_always" },
            { value: "never", label: "ed.entity.compact_never" }
          ],
          { fullWidth: true }
        )}
            ${this._renderCheckboxField("ed.alarm_panel.show_state_bubble", "show_state", config.show_state !== false)}
            ${this._renderSelectField(
          "ed.fav.alarm_show_pin",
          "show_code_input",
          this._getCodeInputEditorMode(config.show_code_input),
          [
            { value: "auto", label: "ed.media_player.tristate_auto" },
            { value: "always", label: "ed.media_player.tristate_always" },
            { value: "never", label: "ed.media_player.tristate_never" }
          ],
          { fullWidth: true }
        )}
            ${this._renderTextField("ed.alarm_panel.wrong_code_feedback_ms", "wrong_code_feedback_ms", config.wrong_code_feedback_ms, {
          fullWidth: true,
          type: "number",
          valueType: "number",
          placeholder: "5000"
        })}
            <div class="editor-section__hint" style="grid-column: 1 / -1; margin-top: -4px;">
              ${escapeHtml(this._editorLabel("ed.alarm_panel.wrong_code_feedback_hint"))}
            </div>
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.alarm_panel.modes_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.alarm_panel.modes_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.fav.alarm_show_disarm", "show_disarm", config.show_disarm !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_home", "show_arm_home", config.show_arm_home !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_away", "show_arm_away", config.show_arm_away !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_night", "show_arm_night", config.show_arm_night !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_vacation", "show_arm_vacation", config.show_arm_vacation === true)}
            ${this._renderCheckboxField("ed.fav.alarm_show_custom_bypass", "show_custom_bypass", config.show_custom_bypass === true)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.climate.animations_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.alarm_panel.animations_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="animations"
                aria-expanded="${this._showAnimationSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showAnimationSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showAnimationSection ? this._editorLabel("ed.weather.hide_animation_settings") : this._editorLabel("ed.weather.show_animation_settings"))}</span>
              </button>
            </div>
          </div>
          ${this._showAnimationSection ? `
                <div class="editor-grid">
                  ${this._renderCheckboxField("ed.vacuum.enable_animations", "animations.enabled", animations.enabled !== false)}
                  ${this._renderTextField("ed.power_flow.content_duration_ms", "animations.content_duration", animations.content_duration, {
          type: "number"
        })}
                  ${this._renderTextField("ed.power_flow.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, {
          type: "number"
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.person.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.alarm_panel.haptics_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.entity.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.entity.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderSelectField(
          "ed.entity.haptic_style",
          "haptics.style",
          hapticStyle,
          [
            { value: "selection", label: "ed.person.haptic_selection" },
            { value: "light", label: "ed.person.haptic_light" },
            { value: "medium", label: "ed.person.haptic_medium" },
            { value: "heavy", label: "ed.person.haptic_heavy" },
            { value: "success", label: "ed.person.haptic_success" },
            { value: "warning", label: "ed.person.haptic_warning" },
            { value: "failure", label: "ed.person.haptic_failure" }
          ]
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.climate.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.alarm_panel.styles_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="styles"
                aria-expanded="${this._showStyleSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showStyleSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showStyleSection ? this._editorLabel("ed.weather.hide_style_settings") : this._editorLabel("ed.weather.show_style_settings"))}</span>
              </button>
            </div>
          </div>
          ${this._showStyleSection ? `
                <div class="editor-grid">
                  ${this._renderColorField("ed.person.style_card_bg", "styles.card.background", config.styles.card.background)}
                  ${this._renderTextField("ed.person.style_card_border", "styles.card.border", config.styles.card.border)}
                  ${window.NodaliaUtils.renderEditorCardBorderRadiusHtml({
          escapeHtml,
          field: "styles.card.border_radius",
          value: config.styles?.card?.border_radius,
          tHeading: this._editorLabel("ed.entity.style_card_radius_presets"),
          labels: {
            pill: this._editorLabel("ed.entity.chip_radius_pill"),
            soft: this._editorLabel("ed.entity.chip_radius_soft"),
            round: this._editorLabel("ed.entity.chip_radius_round"),
            square: this._editorLabel("ed.entity.chip_radius_square")
          }
        })}
                  <div class="editor-section__hint editor-field--full" style="margin-top: -6px;">${escapeHtml(this._editorLabel("ed.entity.style_card_radius_yaml_hint"))}</div>
                  ${this._renderTextField("ed.person.style_card_shadow", "styles.card.box_shadow", config.styles.card.box_shadow)}
                  ${this._renderTextField("ed.person.style_card_padding", "styles.card.padding", config.styles.card.padding)}
                  ${this._renderTextField("ed.person.style_card_gap", "styles.card.gap", config.styles.card.gap)}
                  ${this._renderTextField("ed.entity.style_main_button_size", "styles.icon.size", config.styles.icon.size)}
                  ${this._renderColorField("ed.entity.style_main_bubble_bg", "styles.icon.background", config.styles.icon.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"
        })}
                  ${this._renderColorField("ed.entity.style_icon_on", "styles.icon.on_color", config.styles.icon.on_color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderColorField("ed.entity.style_icon_off", "styles.icon.off_color", config.styles.icon.off_color, {
          fallbackValue: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))"
        })}
                  ${this._renderTextField("ed.entity.style_aux_button_size", "styles.control.size", config.styles.control.size)}
                  ${this._renderColorField("ed.entity.style_accent_bg", "styles.control.accent_background", config.styles.control.accent_background, {
          fallbackValue: "rgba(113, 192, 255, 0.18)"
        })}
                  ${this._renderColorField("ed.entity.style_accent_color", "styles.control.accent_color", config.styles.control.accent_color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_disarmed", "styles.state_tints.disarmed", config.styles.state_tints?.disarmed, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.disarmed
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_armed_home", "styles.state_tints.armed_home", config.styles.state_tints?.armed_home, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.armed_home
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_armed_away", "styles.state_tints.armed_away", config.styles.state_tints?.armed_away, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.armed_away
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_armed_night", "styles.state_tints.armed_night", config.styles.state_tints?.armed_night, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.armed_night
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_armed_vacation", "styles.state_tints.armed_vacation", config.styles.state_tints?.armed_vacation, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.armed_vacation
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_armed_custom", "styles.state_tints.armed_custom_bypass", config.styles.state_tints?.armed_custom_bypass, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.armed_custom_bypass
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_arming", "styles.state_tints.arming", config.styles.state_tints?.arming, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.arming
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_pending", "styles.state_tints.pending", config.styles.state_tints?.pending, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.pending
        })}
                  ${this._renderColorField("ed.alarm_panel.tint_triggered", "styles.state_tints.triggered", config.styles.state_tints?.triggered, {
          fallbackValue: ALARM_STATE_TINT_FALLBACKS.triggered
        })}
                  ${this._renderTextField("ed.entity.style_chip_height", "styles.chip_height", config.styles.chip_height)}
                  ${this._renderTextField("ed.entity.style_chip_font", "styles.chip_font_size", config.styles.chip_font_size)}
                  ${this._renderTextField("ed.entity.style_chip_padding", "styles.chip_padding", config.styles.chip_padding)}
                  ${window.NodaliaUtils.renderEditorChipBorderRadiusHtml({
          escapeHtml,
          field: "styles.chip_border_radius",
          value: config.styles?.chip_border_radius,
          tHeading: this._editorLabel("ed.entity.style_chip_radius"),
          labels: {
            pill: this._editorLabel("ed.entity.chip_radius_pill"),
            soft: this._editorLabel("ed.entity.chip_radius_soft"),
            round: this._editorLabel("ed.entity.chip_radius_round"),
            square: this._editorLabel("ed.entity.chip_radius_square")
          }
        })}
                  ${this._renderTextField("ed.entity.style_title_size", "styles.title_size", config.styles.title_size)}
                  ${this._renderTextField("ed.alarm_panel.input_height", "styles.input_height", config.styles.input_height)}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('.editor-control-host[data-mounted-control="entity"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll('.editor-control-host[data-mounted-control="icon-picker"]').forEach((host) => window.NodaliaUtils.mountIconPickerHost?.(host, {
          hass: this._hass,
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowValueChanged
        }));
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaAlarmPanelCardEditor = NodaliaAlarmPanelCardEditor;
    return NodaliaAlarmPanelCardEditor;
  }

  // src/cards/alarm-panel/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaAlarmPanelCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaAlarmPanelCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Alarm Panel Card",
    description: "Tarjeta elegante para paneles de alarma",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_ALARM_PANEL__ = publicApi;
})();
