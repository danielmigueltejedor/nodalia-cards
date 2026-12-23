/* Generated from src/cards/insignia. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/insignia/insignia-constants.ts
  var CARD_TAG = "nodalia-insignia-card";
  var EDITOR_TAG = "nodalia-insignia-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  var unsafeKeys = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
  function compactConfig(value, preserveEmptyKeys = []) {
    if (Array.isArray(value)) return value.map((item) => compactConfig(item, preserveEmptyKeys)).filter((item) => item !== void 0);
    if (isRecord(value)) {
      const result = {};
      for (const [key, item] of Object.entries(value)) {
        if (unsafeKeys.has(key)) continue;
        if (item === "" && preserveEmptyKeys.includes(key)) {
          result[key] = "";
          continue;
        }
        const cleaned = compactConfig(item, preserveEmptyKeys);
        if (cleaned !== void 0 && !(isRecord(cleaned) && Object.keys(cleaned).length === 0)) result[key] = cleaned;
      }
      return result;
    }
    return value === "" || value === null || value === void 0 ? void 0 : value;
  }
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/insignia/insignia-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var normalizeTextKey = utils.normalizeTextKey.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var escapeSelectorValue = utils.escapeSelectorValue.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);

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
  var clamp = (value, max) => Math.max(0, Math.min(max, value));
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
    return Number.isFinite(numeric) ? clamp(value.endsWith("%") ? numeric * scale / 100 : numeric, scale) : null;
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
    return clamp(Math.round(Number.isFinite(numeric) ? numeric : 0), 255).toString(16).padStart(2, "0");
  }
  function formatEditorColorFromHex(hex, alpha = 1) {
    const normalized = String(hex ?? "").trim().replace(/^#/, "").toLowerCase();
    if (!/^[0-9a-f]{6}$/.test(normalized)) return String(hex ?? "");
    const numeric = Number(alpha);
    const safeAlpha = clamp(Number.isFinite(numeric) ? numeric : 1, 1);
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

  // src/cards/insignia/insignia-defaults.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    icon: "",
    icon_active: "",
    icon_inactive: "",
    use_entity_icon: false,
    use_entity_picture: false,
    state_attribute: "",
    tap_action: "auto",
    tap_service: "",
    tap_service_data: "",
    tap_url: "",
    tap_new_tab: false,
    hold_action: "more-info",
    hold_service: "",
    hold_service_data: "",
    hold_url: "",
    hold_new_tab: false,
    show_name: true,
    show_value: true,
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: []
    },
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    styles: {
      card: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "999px",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "4px 8px",
        gap: "8px"
      },
      icon: {
        size: "26px",
        background: "color-mix(in srgb, var(--primary-text-color) 5%, transparent)",
        on_color: "var(--info-color, #71c0ff)",
        off_color: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))",
        icon_only_offset_y: "0"
      },
      tint: {
        color: "var(--info-color, #71c0ff)"
      },
      title_size: "12px",
      value_size: "12px"
    },
    tint_auto: true
  };

  // src/shared/editor-object-paths.ts
  var isObject2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  var isUnsafeConfigPathKey2 = (key) => key === "__proto__" || key === "constructor" || key === "prototype";
  function setByPath(target, path, value) {
    if (!isObject2(target) || typeof path !== "string") return;
    const parts = path.split(".");
    if (parts.some((part) => isUnsafeConfigPathKey2(part))) {
      return;
    }
    let cursor = target;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const key = parts[index];
      if (key === void 0) return;
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        return;
      }
      const current = Object.prototype.hasOwnProperty.call(cursor, key) ? cursor[key] : void 0;
      if (!isObject2(current)) {
        Object.defineProperty(cursor, key, {
          configurable: true,
          enumerable: true,
          value: {},
          writable: true
        });
      }
      const child = cursor[key];
      if (!isObject2(child)) return;
      cursor = child;
    }
    const finalKey = parts[parts.length - 1];
    if (finalKey === void 0) return;
    if (finalKey === "__proto__" || finalKey === "constructor" || finalKey === "prototype") {
      return;
    }
    Object.defineProperty(cursor, finalKey, {
      configurable: true,
      enumerable: true,
      value,
      writable: true
    });
  }
  function deleteByPath(target, path) {
    if (!isObject2(target) || typeof path !== "string") return;
    const parts = path.split(".");
    if (parts.some((part) => isUnsafeConfigPathKey2(part))) {
      return;
    }
    let cursor = target;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const key = parts[index];
      if (key === void 0) return;
      if (!Object.prototype.hasOwnProperty.call(cursor, key) || !isObject2(cursor[key])) {
        return;
      }
      const child = cursor[key];
      if (!isObject2(child)) return;
      cursor = child;
    }
    const finalKey = parts[parts.length - 1];
    if (finalKey !== void 0) delete cursor[finalKey];
  }

  // src/cards/insignia/insignia-helpers.ts
  function normalizeTintPreset(value) {
    const key = normalizeTextKey(value);
    if (!key) {
      return "";
    }
    const map = {
      grey: "gray",
      light_grey: "gray",
      light_gray: "gray",
      red: "red",
      orange: "orange",
      yellow: "yellow",
      green: "green",
      blue: "blue",
      purple: "purple",
      pink: "pink",
      teal: "teal",
      gray: "gray",
      auto: "auto"
    };
    return map[key] || key;
  }
  function getTintPresetColor(preset) {
    const presets = {
      red: "#ff6b6b",
      orange: "#f6b04d",
      yellow: "#f2c94c",
      green: "#83d39c",
      blue: "#4da3ff",
      purple: "#b59dff",
      pink: "#ff8fd1",
      teal: "#7fd0c8",
      gray: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))"
    };
    return presets[preset] || "#4da3ff";
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function getEntityDomain(state) {
    const entityId = String(state?.entity_id || "");
    return entityId.includes(".") ? entityId.split(".")[0] : "";
  }
  function getDynamicEntityIcon(state) {
    if (!state) {
      return "";
    }
    const domain = getEntityDomain(state);
    const stateKey = normalizeTextKey(state.state);
    const deviceClass = normalizeTextKey(state.attributes?.device_class);
    if (domain === "binary_sensor") {
      switch (deviceClass) {
        case "door":
        case "opening":
          return stateKey === "on" ? "mdi:door-open" : "mdi:door-closed";
        case "window":
          return stateKey === "on" ? "mdi:window-open-variant" : "mdi:window-closed-variant";
        case "motion":
          return stateKey === "on" ? "mdi:motion-sensor" : "mdi:motion-sensor-off";
        case "occupancy":
        case "presence":
        case "person":
          return stateKey === "on" ? "mdi:account" : "mdi:account-off-outline";
        case "smoke":
          return stateKey === "on" ? "mdi:smoke-detector-alert" : "mdi:smoke-detector-variant";
        default:
          break;
      }
    }
    if (domain === "light") {
      return stateKey === "on" ? "mdi:lightbulb" : "mdi:lightbulb-off";
    }
    if (domain === "switch") {
      return stateKey === "on" ? "mdi:toggle-switch-variant" : "mdi:toggle-switch-variant-off";
    }
    if (domain === "fan") {
      return stateKey === "on" ? "mdi:fan" : "mdi:fan-off";
    }
    if (domain === "humidifier") {
      return stateKey === "on" ? "mdi:air-humidifier" : "mdi:air-humidifier-off";
    }
    if (domain === "lock") {
      return stateKey === "unlocked" ? "mdi:lock-open-variant" : "mdi:lock";
    }
    if (domain === "person") {
      return "mdi:account";
    }
    return state.attributes?.icon || "";
  }
  function isNumericText(value) {
    const raw = String(value ?? "").trim();
    return raw !== "" && Number.isFinite(Number(raw.replace(",", ".")));
  }
  function formatNumericString(value) {
    const raw = String(value ?? "").trim();
    if (!raw) {
      return "";
    }
    const numeric = Number(raw.replace(",", "."));
    if (!Number.isFinite(numeric)) {
      return raw;
    }
    if (Number.isInteger(numeric)) {
      return String(numeric);
    }
    return raw.replace(/(\.\d*?[1-9])0+$/g, "$1").replace(/\.0+$/g, "");
  }
  function sanitizeCssValue(value, fallback) {
    return window.NodaliaUtils.sanitizeCssValue(value, fallback);
  }
  function getSafeStyles(styles = DEFAULT_CONFIG.styles) {
    return normalizeControlStyles(styles, DEFAULT_CONFIG.styles);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("tint.color")) {
      return "var(--info-color, #71c0ff)";
    }
    if (normalizedField.endsWith("off_color")) {
      return "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))";
    }
    if (normalizedField.endsWith("background")) {
      return "color-mix(in srgb, var(--primary-text-color) 6%, transparent)";
    }
    return "var(--info-color, #71c0ff)";
  }

  // src/cards/insignia/insignia-config.ts
  var STUB_CONFIG = {
    entity: "sensor.temperatura_salon",
    name: "Salon",
    show_name: true,
    show_value: true,
    tap_action: "more-info"
  };
  function normalizeConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const defaults = DEFAULT_CONFIG;
    const merged = mergeConfig(defaults, raw);
    const styles = isObject(merged.styles) ? merged.styles : cloneConfigValue(DEFAULT_CONFIG.styles);
    const tint = isObject(styles.tint) ? styles.tint : cloneConfigValue(DEFAULT_CONFIG.styles.tint);
    const rawStyles = isObject(raw.styles) ? raw.styles : {};
    const rawTint = isObject(rawStyles.tint) ? rawStyles.tint : {};
    const legacyPreset = normalizeTintPreset(raw.tint_preset || raw.color);
    if (legacyPreset === "auto") {
      merged.tint_auto = true;
    } else if (legacyPreset) {
      merged.tint_auto = false;
      if (!rawTint.color) {
        tint.color = getTintPresetColor(legacyPreset);
      }
    }
    const HOLD_ACTIONS = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);
    const h = String(merged.hold_action ?? "none").trim().toLowerCase();
    const fields = {
      entity: typeof merged.entity === "string" ? merged.entity : "",
      state_attribute: typeof merged.state_attribute === "string" ? merged.state_attribute : "",
      tap_service: typeof merged.tap_service === "string" ? merged.tap_service : "",
      tap_service_data: typeof merged.tap_service_data === "string" ? merged.tap_service_data : "",
      tap_url: typeof merged.tap_url === "string" ? merged.tap_url : "",
      styles: { ...styles, tint },
      hold_action: HOLD_ACTIONS.has(h) ? h : "none",
      hold_service: String(merged.hold_service ?? "").trim(),
      hold_service_data: String(merged.hold_service_data ?? "").trim(),
      hold_url: String(merged.hold_url ?? "").trim(),
      hold_new_tab: merged.hold_new_tab === true
    };
    const normalized = { ...merged, ...fields };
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

  // src/shared/home-assistant-services.ts
  function isServiceDataObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function parseServiceData(value) {
    if (typeof value !== "string" || !value) return {};
    try {
      const parsed = JSON.parse(value);
      return isServiceDataObject(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }
  function callHassService(hass, domain, service, data = {}, target = null) {
    if (!hass?.callService) return;
    const failure = (error) => console.warn("Nodalia Cards: service call failed", `${domain}.${service}`, error);
    try {
      void Promise.resolve(target !== null ? hass.callService(domain, service, data, target) : hass.callService(domain, service, data)).catch(failure);
    } catch (error) {
      failure(error);
    }
  }

  // src/cards/insignia/insignia-card.ts
  var _lazyNodaliaInsigniaCard;
  function loadNodaliaInsigniaCard() {
    if (_lazyNodaliaInsigniaCard) {
      return _lazyNodaliaInsigniaCard;
    }
    class NodaliaInsigniaCard extends HTMLElement {
      static getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity(
          { ...STUB_CONFIG },
          hass,
          ["sensor", "binary_sensor"],
          entities,
          entitiesFallback
        );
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
        this._lastRenderSignature = "";
        this._suppressNextInsigniaTap = false;
        this._onClick = this._onClick.bind(this);
        this._onKeyDown = this._onKeyDown.bind(this);
      }
      connectedCallback() {
        this.shadowRoot?.addEventListener("click", this._onClick);
        this.shadowRoot?.addEventListener("keydown", this._onKeyDown);
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const trigger = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.insigniaAction === "primary");
            return trigger ? "primary" : null;
          },
          shouldBeginHold: () => this._resolveInsigniaHoldAction() !== "none",
          onHold: () => {
            this._handlePrimaryHoldAction();
          },
          markHoldConsumedClick: () => {
            this._suppressNextInsigniaTap = true;
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextInsigniaTap = false;
          }
        }) : () => {
        };
      }
      disconnectedCallback() {
        this._detachHostHold?.();
        this._suppressNextInsigniaTap = false;
        this.shadowRoot?.removeEventListener("click", this._onClick);
        this.shadowRoot?.removeEventListener("keydown", this._onKeyDown);
      }
      setConfig(config) {
        this._detachHostHold?.();
        if (this.isConnected) this._detachHostHold?.reconnect?.();
        this._suppressNextInsigniaTap = false;
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._lastRenderSignature = "";
        this._render();
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        if (this._hassContext && !sameHassContext(this._hassContext, context)) {
          this._detachHostHold?.();
          if (this.isConnected) this._detachHostHold?.reconnect?.();
          this._suppressNextInsigniaTap = false;
          this._lastRenderSignature = "";
        }
        this._hassContext = context;
        const nextSignature = this._getRenderSignature(hass);
        this._hass = hass;
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: 1,
          min_columns: 1
        };
      }
      _getState() {
        return this._config?.entity ? this._hass?.states?.[this._config.entity] || null : null;
      }
      _getRenderSignature(hass = this._hass) {
        const entityId = this._config?.entity || "";
        const state = entityId ? hass?.states?.[entityId] || null : null;
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const visibilityCount = Array.isArray(this._config?.visibility) ? this._config.visibility.length : 0;
        const values = [
          entityId,
          String(state?.state || ""),
          String(attrs.friendly_name || ""),
          String(attrs.icon || ""),
          String(attrs.entity_picture || ""),
          String(attrs.unit_of_measurement || ""),
          String(attrs.device_class || ""),
          this._config?.state_attribute ? String(attrs[this._config.state_attribute] ?? "") : "",
          String(this._config?.name || ""),
          String(this._config?.icon || ""),
          String(this._config?.icon_active || ""),
          String(this._config?.icon_inactive || ""),
          this._config?.use_entity_icon !== false,
          this._config?.use_entity_picture !== false,
          this._config?.tint_auto !== false,
          visibilityCount,
          String(this._config.styles.tint.color || ""),
          `${this._config?.tap_action || ""}|${this._config?.hold_action || ""}`,
          this._resolveStateLanguage(hass)
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "insignia:", values }]);
        }
        return values.join("::");
      }
      _triggerHaptic(styleOverride = null) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        if (haptics.enabled !== true) {
          return;
        }
        const style = styleOverride || String(haptics.style || "medium");
        fireEvent(this, "haptic", style, {
          bubbles: true,
          cancelable: false,
          composed: true
        });
        if (haptics.fallback_vibrate === true && typeof navigator?.vibrate === "function") {
          try {
            navigator.vibrate(Object.entries(HAPTIC_PATTERNS).find(([key]) => key === style)?.[1] || HAPTIC_PATTERNS.selection);
          } catch {
          }
        }
      }
      _getResolvedName(state) {
        return this._config.name || state?.attributes?.friendly_name || this._config.entity || "Insignia";
      }
      _getResolvedValue(state) {
        if (this._config.state_attribute) {
          const attrValue = state?.attributes?.[this._config.state_attribute];
          return attrValue === void 0 || attrValue === null ? "" : formatNumericString(attrValue);
        }
        if (!state) {
          return "";
        }
        const unit = String(state.attributes?.unit_of_measurement || "").trim();
        const formatted = formatNumericString(state.state);
        if (!isNumericText(state.state)) {
          return this._translateStateText(state, formatted);
        }
        return unit ? `${formatted} ${unit}` : formatted;
      }
      _resolveStateLanguage(hass = this._hass) {
        return window.NodaliaI18n?.resolveLanguage?.(hass, "auto") ?? "en";
      }
      /** Words such as `not_home` are Home Assistant keys, not text: show the translated state. */
      _translateStateText(state, fallback) {
        const key = normalizeTextKey(state.state);
        if (!key) return fallback;
        const hass = this._hass;
        const language = this._resolveStateLanguage(hass);
        const translated = window.NodaliaI18n?.translateFavState?.(language, key) || window.NodaliaI18n?.translateEntityStateChip?.(hass, "auto", key);
        if (translated) return translated;
        if (!/^[a-z0-9]+(?:_[a-z0-9]+)+$/.test(fallback)) return fallback;
        const spaced = fallback.replaceAll("_", " ");
        return spaced.charAt(0).toUpperCase() + spaced.slice(1);
      }
      _isActiveState(state) {
        const stateKey = normalizeTextKey(state?.state);
        if (!stateKey || ["off", "closed", "locked", "unavailable", "unknown", "none", "idle", "standby"].includes(stateKey)) {
          return false;
        }
        return true;
      }
      _getResolvedIcon(state) {
        const trimIcon = (value) => typeof value === "string" ? value.trim() : "";
        const iconActive = trimIcon(this._config?.icon_active);
        const iconInactive = trimIcon(this._config?.icon_inactive);
        if (iconActive || iconInactive) {
          const chosen = this._isActiveState(state) ? iconActive : iconInactive;
          if (chosen) {
            return chosen;
          }
        }
        if (this._config.use_entity_icon) {
          return getDynamicEntityIcon(state) || trimIcon(this._config?.icon) || "mdi:star-four-points-circle";
        }
        return trimIcon(this._config?.icon) || state?.attributes?.icon || "mdi:star-four-points-circle";
      }
      _getResolvedPicture(state) {
        if (!this._config.use_entity_picture) {
          return "";
        }
        const picture = state?.attributes?.entity_picture;
        return picture ? String(picture) : "";
      }
      _evaluateVisibility() {
        const rules = Array.isArray(this._config?.visibility) ? this._config.visibility : [];
        if (!rules.length) {
          return true;
        }
        for (const rule of rules) {
          if (!isObject(rule) || rule.condition !== "template") {
            continue;
          }
          const rawValue = String(rule.value ?? "").trim();
          const hasDrawerLogic = rawValue.includes("drawer") || rawValue.includes("mdc-drawer") || rawValue.includes("hass-toggle-menu");
          if (hasDrawerLogic) {
            const main = document.querySelector("body > home-assistant")?.shadowRoot?.querySelector("home-assistant-main");
            const drawer = main?.shadowRoot?.querySelector("ha-drawer") || main?.shadowRoot?.querySelector("[drawer]") || main?.shadowRoot?.querySelector(".mdc-drawer");
            const isOpen = drawer && "opened" in drawer && drawer.opened === true || drawer && "open" in drawer && drawer.open === true || drawer?.hasAttribute?.("open") || drawer?.classList?.contains("mdc-drawer--open");
            if (isOpen) {
              return false;
            }
            continue;
          }
        }
        return true;
      }
      _isActive(state) {
        const stateKey = normalizeTextKey(state?.state);
        if (!state) {
          return false;
        }
        return ["on", "home", "playing", "heat", "cool", "dry", "fan_only", "open", "unlocked"].includes(stateKey);
      }
      /**
       * Match Entity card–level tint strength: numeric sensors (temperature, etc.) are never "active"
       * but should still read a clear semantic tint; manual tint mode always wins visibility.
       */
      _shouldApplyStrongCardTint(state) {
        if (!state) {
          return false;
        }
        if (this._config?.tint_auto === false) {
          return true;
        }
        if (this._isActive(state)) {
          return true;
        }
        const domain = getEntityDomain(state) || "";
        return domain === "sensor" || domain === "weather";
      }
      _shouldDimIcon(state) {
        if (!state) {
          return false;
        }
        const domain = getEntityDomain(state) || "";
        if (["sensor", "input_number", "input_datetime", "input_text", "number"].includes(domain)) {
          return false;
        }
        return [
          "light",
          "switch",
          "fan",
          "humidifier",
          "binary_sensor",
          "alarm_control_panel",
          "lock",
          "cover",
          "media_player",
          "vacuum",
          "input_boolean",
          "device_tracker",
          "person"
        ].includes(domain);
      }
      _getTintColor(state) {
        if (this._config?.tint_auto === false) {
          return sanitizeCssValue(this._config.styles.tint.color, DEFAULT_CONFIG.styles.tint.color);
        }
        const domain = getEntityDomain(state) || "";
        const stateKey = normalizeTextKey(state?.state);
        const deviceClass = normalizeTextKey(state?.attributes?.device_class);
        const rawUnit = String(state?.attributes?.unit_of_measurement || "").trim().toLowerCase();
        const unit = normalizeTextKey(rawUnit);
        if (domain === "light") {
          return stateKey === "on" ? "var(--warning-color, #f6b04d)" : "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))";
        }
        const inactiveColor = "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))";
        if (domain === "fan") {
          return stateKey === "off" ? inactiveColor : "var(--info-color, #71c0ff)";
        }
        if (domain === "humidifier") {
          return stateKey === "off" ? inactiveColor : "#7fd0c8";
        }
        if (domain === "person") {
          return ["not_home", "unavailable", "unknown", ""].includes(stateKey) ? inactiveColor : "#83d39c";
        }
        if (domain === "alarm_control_panel") {
          return "#b59dff";
        }
        if (domain === "weather") {
          return "#8fc9ff";
        }
        if (domain === "sensor") {
          if (deviceClass === "temperature" || unit === "c" || rawUnit.includes("°c") || rawUnit.includes("degc")) {
            return "#ff6b6b";
          }
          if (deviceClass === "humidity" || rawUnit.includes("%") || unit === "percent") {
            return "#4da3ff";
          }
        }
        return "var(--info-color, #71c0ff)";
      }
      _isServiceAllowed(serviceValue) {
        const security = isObject(this._config.security) ? this._config.security : {};
        if (security.strict_service_actions === false) {
          return true;
        }
        const normalizedService = String(serviceValue || "").trim().toLowerCase();
        if (!normalizedService || !normalizedService.includes(".")) {
          return false;
        }
        const [domain] = normalizedService.split(".");
        const domains = Array.isArray(security.allowed_service_domains) ? security.allowed_service_domains.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        const services = Array.isArray(security.allowed_services) ? security.allowed_services.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        if (!domains.length && !services.length) {
          return false;
        }
        return services.includes(normalizedService) || domains.includes(domain || "");
      }
      _onClick(event) {
        const trigger = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.insigniaAction === "primary");
        if (!trigger) {
          return;
        }
        if (this._suppressNextInsigniaTap) {
          this._suppressNextInsigniaTap = false;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        this._handlePrimaryAction();
      }
      _onKeyDown(event) {
        if (window.NodaliaUtils?.isKeyboardActivationEvent?.(event) !== true) {
          return;
        }
        this._onClick(event);
      }
      _resolveInsigniaHoldAction() {
        const state = this._getState();
        const action = String(this._config?.hold_action || "none").trim().toLowerCase();
        if (action === "none") {
          return "none";
        }
        if (action === "auto") {
          return state && this._config?.entity ? "more-info" : "none";
        }
        if (action === "more-info") {
          return this._config?.entity ? "more-info" : "none";
        }
        if (action === "toggle") {
          return this._config?.entity ? "toggle" : "none";
        }
        if (action === "service") {
          return String(this._config?.hold_service || "").trim() ? "service" : "none";
        }
        if (action === "navigate") {
          return String(this._config?.hold_url || "").trim() ? "navigate" : "none";
        }
        if (action === "url") {
          return String(this._config?.hold_url || "").trim() ? "url" : "none";
        }
        return "none";
      }
      _handlePrimaryHoldAction() {
        const state = this._getState();
        const action = String(this._config?.hold_action || "none").trim().toLowerCase();
        const navigationPath = this._config.hold_url;
        if (action === "none") {
          return;
        }
        this._triggerHaptic();
        if (action === "more-info" || action === "auto" && state) {
          fireEvent(this, "hass-more-info", { entityId: this._config.entity });
          return;
        }
        if (action === "toggle") {
          callHassService(this._hass, "homeassistant", "toggle", { entity_id: this._config.entity });
          return;
        }
        if (action === "service" && this._config.hold_service) {
          if (!this._isServiceAllowed(this._config.hold_service)) {
            window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Insignia Card", this._config.hold_service);
            return;
          }
          const [domain, service] = this._config.hold_service.split(".");
          if (domain && service) {
            callHassService(this._hass, domain, service, parseServiceData(this._config.hold_service_data));
          }
          return;
        }
        if (action === "navigate" && navigationPath) {
          const path = window.NodaliaUtils.sanitizeActionUrl(navigationPath, { allowRelative: true, allowHash: true });
          if (!path || path.includes("://") || /^(?:https?:)?\/\//i.test(path)) return;
          if (this._hass?.navigate) {
            this._hass.navigate(path);
            return;
          }
          if (window?.history?.pushState) {
            window.history.pushState(null, "", path);
            fireEvent(this, "location-changed", { replace: false });
            return;
          }
          fireEvent(this, "hass-navigate", { path });
          return;
        }
        if (action === "url" && this._config.hold_url) {
          const safeUrl = window.NodaliaUtils?.sanitizeActionUrl(this._config.hold_url, { allowRelative: true });
          if (!safeUrl) {
            return;
          }
          if (this._config.hold_new_tab) {
            window.open(safeUrl, "_blank", "noopener,noreferrer");
          } else {
            window.location.href = safeUrl;
          }
        }
      }
      _handlePrimaryAction() {
        const state = this._getState();
        const tapConfig = this._config.tap_action;
        const isObjectTap = isObject(tapConfig);
        const action = isObjectTap ? tapConfig.action || "auto" : tapConfig || "auto";
        const navigationPath = isObjectTap ? tapConfig.navigation_path : this._config.tap_url;
        if (action === "none") {
          return;
        }
        this._triggerHaptic();
        if (action === "more-info" || action === "auto" && state) {
          fireEvent(this, "hass-more-info", { entityId: this._config.entity });
          return;
        }
        if (action === "toggle") {
          callHassService(this._hass, "homeassistant", "toggle", { entity_id: this._config.entity });
          return;
        }
        if (action === "service" && this._config.tap_service) {
          if (!this._isServiceAllowed(this._config.tap_service)) {
            window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Insignia Card", this._config.tap_service);
            return;
          }
          const [domain, service] = this._config.tap_service.split(".");
          if (domain && service) {
            callHassService(this._hass, domain, service, parseServiceData(this._config.tap_service_data));
          }
          return;
        }
        if (action === "navigate" && navigationPath) {
          const path = window.NodaliaUtils.sanitizeActionUrl(navigationPath, { allowRelative: true, allowHash: true });
          if (!path || path.includes("://") || /^(?:https?:)?\/\//i.test(path)) return;
          if (this._hass?.navigate) {
            this._hass.navigate(path);
            return;
          }
          if (window?.history?.pushState) {
            window.history.pushState(null, "", path);
            fireEvent(this, "location-changed", { replace: false });
            return;
          }
          fireEvent(this, "hass-navigate", { path });
          return;
        }
        if (action === "url" && this._config.tap_url) {
          const safeUrl = window.NodaliaUtils?.sanitizeActionUrl(this._config.tap_url, { allowRelative: true });
          if (!safeUrl) {
            return;
          }
          if (this._config.tap_new_tab) {
            window.open(safeUrl, "_blank", "noopener,noreferrer");
          } else {
            window.location.href = safeUrl;
          }
        }
      }
      _insigniaCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, String(this._config?.language || "auto")) ?? "en";
        const rawPack = window.NodaliaI18n?.strings?.(lang)?.insigniaCard;
        const rawEnPack = window.NodaliaI18n?.strings?.("en")?.insigniaCard;
        const pack = isObject(rawPack) ? rawPack : {};
        const enPack = isObject(rawEnPack) ? rawEnPack : {};
        const raw = pack?.[key] ?? enPack?.[key];
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _renderEmptyState() {
        const title = escapeHtml(this._insigniaCardUi("emptyTitle", "Nodalia Insignia Card"));
        const body = escapeHtml(
          this._insigniaCardUi("emptyBody", "Configure `entity` or basic content to show the badge.")
        );
        return `
      <ha-card class="insignia-card insignia-card--empty">
        <div class="insignia-card__empty-title">${title}</div>
        <div class="insignia-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const styles = getSafeStyles(config.styles);
        const state = this._getState();
        if (!state && !config.name && !config.icon) {
          this.removeAttribute("data-icon-only");
          this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; }
          * { box-sizing: border-box; }
          .insignia-card--empty {
            background: ${styles.card.background};
            border: ${styles.card.border};
            border-radius: ${styles.card.border_radius};
            box-shadow: ${styles.card.box_shadow};
            display: grid;
            gap: 6px;
            padding: ${styles.card.padding};
          }
          .insignia-card__empty-title {
            color: var(--primary-text-color);
            font-size: 14px;
            font-weight: 700;
          }
          .insignia-card__empty-text {
            color: var(--secondary-text-color);
            font-size: 12px;
            line-height: 1.45;
          }
        ${card_focus_default}
      </style>
        ${this._renderEmptyState()}
      `;
          return;
        }
        const iconSizePx = Math.max(24, Math.min(parseSizeToPixels(styles.icon.size, 26), 40));
        const titleSize = `${Math.max(12, Math.min(parseSizeToPixels(styles.title_size, 12.5), 14))}px`;
        const valueSize = `${Math.max(12, Math.min(parseSizeToPixels(styles.value_size, 12.5), 14))}px`;
        const title = this._getResolvedName(state);
        const value = this._getResolvedValue(state);
        const icon = this._getResolvedIcon(state);
        const active = this._isActive(state);
        const dimIcon = this._shouldDimIcon(state);
        const tint = sanitizeCssValue(this._getTintColor(state), DEFAULT_CONFIG.styles.tint.color);
        const strongTint = this._shouldApplyStrongCardTint(state);
        const usesDefaultIconBackground = styles.icon.background === DEFAULT_CONFIG.styles.icon.background;
        const usesDefaultIconOnColor = styles.icon.on_color === DEFAULT_CONFIG.styles.icon.on_color;
        const cardBackground = strongTint ? `linear-gradient(135deg, color-mix(in srgb, ${tint} 18%, transparent) 0%, color-mix(in srgb, ${tint} 7%, transparent) 54%, transparent 100%), ${styles.card.background}` : styles.card.background;
        const cardBorder = styles.card.border;
        const cardShadow = strongTint ? `${styles.card.box_shadow}, inset 0 1px 0 color-mix(in srgb, ${tint} 22%, rgba(255, 255, 255, 0.22))` : `${styles.card.box_shadow}, inset 0 1px 0 rgba(255, 255, 255, 0.10)`;
        const unavailable = config.entity && isUnavailableState(state);
        const showName = config.show_name !== false;
        const showValue = config.show_value !== false && Boolean(value);
        const iconOnly = !showName && !showValue;
        const iconOnlyOffsetY = String(styles.icon?.icon_only_offset_y ?? DEFAULT_CONFIG.styles.icon.icon_only_offset_y);
        const pictureUrl = this._getResolvedPicture(state);
        const showPicture = Boolean(pictureUrl);
        const isVisible = this._evaluateVisibility();
        this.toggleAttribute("data-icon-only", iconOnly);
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          line-height: 0;
          vertical-align: middle;
          box-sizing: border-box;
          /* Horizontal scroll rows often omit custom props; a non-zero default keeps pill + shadow inside the strip. */
          align-self: center;
          min-height: min-content;
          /* Scroll strips (header horizontal overflow) need block padding on every pill, not only icon-only,
             or the strip clips shadows and the bottom of the pill. Parent can set --insignia-scroll-strip-padding-block. */
          padding-block: var(
            --insignia-scroll-strip-padding-block,
            var(--insignia-scroll-strip-margin-block, 4px 6px)
          );
        }

        :host([data-icon-only]) {
          /* Same cross-axis behavior as non–icon-only pills (align-items: center on row).
             stretch forced full line height and skewed vertical center vs text pills + menu. */
          align-self: var(--insignia-icon-only-align-self, center);
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          width: auto;
          min-height: min-content;
          transform: translateY(var(--insignia-icon-only-row-nudge, -2px));
          padding-block: var(
            --insignia-scroll-strip-padding-block,
            var(--insignia-scroll-strip-margin-block, 4px 8px)
          );
        }

        * {
          box-sizing: border-box;
        }

        .insignia-card {
          background: ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          display: inline-flex;
          height: auto;
          min-height: 0;
          isolation: isolate;
          position: relative;
          /* visible: overflow:hidden clipped card box-shadow and rounded bottom in horizontal scroll headers */
          overflow: visible;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .insignia-card--icon-only {
          border-radius: ${styles.card.border_radius};
          height: auto;
          width: fit-content;
          max-width: 100%;
        }

        .insignia-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 3.2%, transparent) 0%, transparent 28%);
          border-radius: inherit;
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .insignia-card::after {
          background:
            radial-gradient(circle at 14% 50%, color-mix(in srgb, ${tint} 22%, transparent) 0%, transparent 54%);
          border-radius: inherit;
          content: "";
          inset: 0;
          opacity: ${strongTint ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          transition: opacity 180ms ease;
          z-index: 0;
        }

        .insignia-card__content {
          align-items: center;
          border-radius: inherit;
          cursor: pointer;
          display: grid;
          gap: ${styles.card.gap};
          grid-template-columns: ${iconSizePx}px minmax(0, 1fr);
          padding: ${styles.card.padding};
          position: relative;
          z-index: 1;
        }

        /* Solo icono: misma fila / padding / gap que la píldora con texto; sin segunda columna (no forzar cuadrado). */
        .insignia-card--icon-only .insignia-card__content {
          grid-template-columns: min(${iconSizePx}px, 100%);
          padding: 5px;
          width: fit-content;
          max-width: 100%;
        }

        .insignia-card__icon {
          -webkit-backdrop-filter: blur(16px);
          align-items: center;
          backdrop-filter: blur(16px);
          background: ${strongTint && usesDefaultIconBackground ? `linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
              color-mix(in srgb, ${tint} 24%, color-mix(in srgb, var(--primary-text-color) 4%, transparent))` : `linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
              ${styles.icon.background}`};
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 6px 14px rgba(0, 0, 0, 0.14);
          color: ${strongTint && usesDefaultIconOnColor ? `color-mix(in srgb, ${tint} 36%, var(--primary-text-color))` : active ? styles.icon.on_color : dimIcon ? styles.icon.off_color : "var(--primary-text-color)"};
          display: inline-flex;
          height: ${iconSizePx}px;
          justify-content: center;
          position: relative;
          width: ${iconSizePx}px;
        }

        .insignia-card__icon img {
          border-radius: inherit;
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .insignia-card__icon > ha-icon {
          --mdc-icon-size: ${Math.round(iconSizePx * 0.56)}px;
          height: ${Math.round(iconSizePx * 0.56)}px;
          width: ${Math.round(iconSizePx * 0.56)}px;
        }

        .insignia-card--icon-only .insignia-card__icon > ha-icon {
          overflow: visible;
          position: relative;
          top: var(--icon-only-offset-y);
          transform: translateY(var(--insignia-icon-optical-y, -1px));
        }

        .insignia-card__copy {
          align-items: baseline;
          display: flex;
          flex-wrap: wrap;
          gap: 3px 7px;
          min-width: 0;
          padding-right: 4px;
        }

        .insignia-card__dot {
          background: color-mix(in srgb, ${tint} 82%, white 18%);
          height: 0;
          opacity: 0;
          overflow: hidden;
          pointer-events: none;
          position: absolute;
          width: 0;
        }

        .insignia-card__title,
        .insignia-card__value {
          line-height: 1.15;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .insignia-card__title {
          color: var(--primary-text-color);
          font-size: ${titleSize};
          font-weight: 700;
          letter-spacing: -0.01em;
        }

        .insignia-card__value {
          color: ${strongTint ? `color-mix(in srgb, ${tint} 74%, var(--primary-text-color))` : "var(--primary-text-color)"};
          font-size: ${valueSize};
          font-variant-numeric: tabular-nums;
          font-weight: 800;
          letter-spacing: -0.01em;
        }

        .insignia-card__unavailable-badge {
          overflow: hidden;
          align-items: center;
          background: #ff9b4a;
          border: 2px solid ${styles.card.background};
          border-radius: 999px;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
          display: inline-flex;
          height: 16px;
          justify-content: center;
          position: absolute;
          right: -2px;
          top: -2px;
          width: 16px;
        }

        .insignia-card__unavailable-badge ha-icon {
          --mdc-icon-size: 10px;
          color:#fff;
          height: 10px;
          width: 10px;
        }
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <div class="insignia-card ${iconOnly ? "insignia-card--icon-only" : ""}" style="--icon-only-offset-y: ${iconOnlyOffsetY}; ${isVisible ? "" : "display:none;"}">
        <div class="insignia-card__content" data-insignia-action="primary" data-nodalia-focus="card" role="button" tabindex="0" aria-label="${escapeHtml(title)}">
          <div class="insignia-card__icon">
            ${showPicture ? `<img src="${escapeHtml(pictureUrl)}" alt="${escapeHtml(title)}" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
            ${unavailable ? '<span class="insignia-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>' : ""}
          </div>
          ${iconOnly ? "" : `
          <div class="insignia-card__copy">
            ${showName ? `<div class="insignia-card__title">${escapeHtml(title)}</div>` : ""}
            ${showName && showValue ? '<span class="insignia-card__dot" aria-hidden="true"></span>' : ""}
            ${showValue ? `<div class="insignia-card__value">${escapeHtml(value)}</div>` : ""}
          </div>
          `}
        </div>
      </div>
    `;
      }
    }
    _lazyNodaliaInsigniaCard = NodaliaInsigniaCard;
    return NodaliaInsigniaCard;
  }

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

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

  // src/cards/insignia/insignia-editor.ts
  var _lazyNodaliaInsigniaCardEditor;
  function loadNodaliaInsigniaCardEditor() {
    if (_lazyNodaliaInsigniaCardEditor) {
      return _lazyNodaliaInsigniaCardEditor;
    }
    class NodaliaInsigniaCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig({});
        this._hass = null;
        this._entityOptionsSignature = "";
        this._showStyleSection = false;
        this._showTapActionsSection = false;
        this._pendingEditorControlTags = /* @__PURE__ */ new Set();
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowValueChanged = this._onShadowValueChanged.bind(this);
        this._onShadowClick = this._onShadowClick.bind(this);
      }
      _attachEditorShadowListeners() {
        window.NodaliaUtils.bindShadowListeners(this, [
          ["input", this._onShadowInput],
          ["change", this._onShadowInput],
          ["value-changed", this._onShadowValueChanged],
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
      }
      setConfig(config) {
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._render();
        this._restoreFocusState(focusState);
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
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorStatesSignature?.(hass, String(this._config?.language || "auto")) || "";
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
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
      }
      _emitConfig() {
        const focusState = this._captureFocusState();
        const nextConfig = cloneConfigValue(this._config);
        this._config = normalizeConfig(compactConfig(nextConfig));
        this._render();
        this._restoreFocusState(focusState);
        fireEvent(this, "config-changed", {
          config: compactConfig(window.NodaliaUtils.stripEqualToDefaults?.(nextConfig, DEFAULT_CONFIG) ?? {})
        });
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
          case "csv": {
            const values = String(input.value || "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
            return values.length ? values : "";
          }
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
        if (input.dataset.field === "styles.tint.color") this._setFieldValue("tint_auto", false);
        this._setEditorConfig();
        if (event.type === "change") {
          this._emitConfig();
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
        event.preventDefault();
        event.stopPropagation();
        if (toggleButton.dataset.editorToggle === "tap_actions") {
          this._showTapActionsSection = !this._showTapActionsSection;
          this._render();
          return;
        }
        if (toggleButton.dataset.editorToggle === "styles") {
          this._showStyleSection = !this._showStyleSection;
          this._render();
        }
      }
      _editorLabel(s) {
        if (typeof s !== "string" || !window.NodaliaI18n?.editorStr) {
          return s;
        }
        const hass = this._hass ?? this.hass;
        return window.NodaliaI18n.editorStr(hass, String(this._config?.language || "auto"), s);
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputType = options.type || "text";
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const valueType = options.valueType || "string";
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <input
          type="${escapeHtml(inputType)}"
          data-field="${escapeHtml(field)}"
          data-value-type="${escapeHtml(valueType)}"
          value="${escapeHtml(inputValue)}"
          ${placeholder}
        />
      </label>
    `;
      }
      _renderTextareaField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <label class="editor-field editor-field--full">
        <span>${escapeHtml(tLabel)}</span>
        <textarea data-field="${escapeHtml(field)}" ${placeholder}>${escapeHtml(inputValue)}</textarea>
      </label>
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
        const strValue = String(value ?? "");
        return `
      <label class="editor-field ${renderOptions.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <select data-field="${escapeHtml(field)}">
          ${options.map(
          (option) => `
            <option value="${escapeHtml(option.value)}" ${String(option.value) === strValue ? "selected" : ""}>
              ${escapeHtml(this._editorLabel(option.label))}
            </option>
          `
        ).join("")}
        </select>
      </label>
    `;
      }
      _renderEntityPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
        ></div>
      </div>
    `;
      }
      _renderIconPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const placeholderAttr = options.placeholder ? `data-placeholder="${escapeHtml(options.placeholder)}"` : "";
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="icon-picker"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          ${placeholderAttr}
        ></div>
      </div>
    `;
      }
      _renderColorField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tColorCustom = this._editorLabel("ed.weather.custom_color");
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
      _mountEntityPicker(host) {
        window.NodaliaUtils.mountEntityPickerHost?.(host, {
          hass: this._hass,
          field: host.dataset.field || "entity",
          value: host.dataset.value || "",
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowValueChanged,
          copyDatasetFromHost: true
        });
      }
      _mountIconPicker(host) {
        window.NodaliaUtils.mountIconPickerHost?.(host, {
          hass: this._hass,
          value: host.dataset.value || "",
          placeholder: host.dataset.placeholder || "",
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowValueChanged,
          copyDatasetFromHost: true
        });
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config;
        const styles = getSafeStyles(config.styles);
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const security = isObject(config.security) ? config.security : {};
        const rawTap = config.tap_action;
        const tapAction = typeof rawTap === "string" ? rawTap : isObject(rawTap) ? String(rawTap.action || "auto") : "auto";
        const holdActionStr = typeof config.hold_action === "string" ? config.hold_action : "none";
        const hapticStyle = haptics.style || "medium";
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_section_action_default}
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.insignia.section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.insignia.section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderEntityPickerField("ed.entity.entity_main", "entity", config.entity, {
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:star-four-points-circle",
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon_active", "icon_active", config.icon_active, {
          placeholder: "mdi:door-open",
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon_inactive", "icon_inactive", config.icon_inactive, {
          placeholder: "mdi:door-closed",
          fullWidth: true
        })}
            <div class="editor-section__hint editor-field--full" style="grid-column: 1 / -1; margin-top: -4px;">
              ${escapeHtml(this._editorLabel("ed.entity.icons_state_hint"))}
            </div>
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: this._editorLabel("ed.insignia.name_placeholder"),
          fullWidth: true
        })}
            ${this._renderTextField("ed.fav.state_attribute_label", "state_attribute", config.state_attribute, {
          placeholder: "battery_level",
          fullWidth: true
        })}
            <div class="editor-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
              ${this._renderCheckboxField("ed.entity.use_entity_icon", "use_entity_icon", config.use_entity_icon === true)}
              ${this._renderCheckboxField("ed.person.use_entity_picture", "use_entity_picture", config.use_entity_picture === true)}
              ${this._renderCheckboxField("ed.person.show_name", "show_name", config.show_name !== false)}
              ${this._renderCheckboxField("ed.insignia.show_value", "show_value", config.show_value !== false)}
            </div>
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.person.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.insignia.haptics_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderCheckboxField("ed.person.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.entity.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderSelectField(
          "ed.vacuum.haptic_style",
          "haptics.style",
          hapticStyle,
          [
            { value: "selection", label: "ed.weather.haptic_selection" },
            { value: "light", label: "ed.weather.haptic_light" },
            { value: "medium", label: "ed.weather.haptic_medium" },
            { value: "heavy", label: "ed.weather.haptic_heavy" },
            { value: "success", label: "ed.weather.haptic_success" },
            { value: "warning", label: "ed.weather.haptic_warning" },
            { value: "failure", label: "ed.weather.haptic_failure" }
          ],
          { fullWidth: true }
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.light.tap_actions_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.insignia.tap_actions_section_hint"))}</div>
            <div class="editor-section__actions">
              ${window.NodaliaUtils.renderEditorCollapsibleToggleHtml({
          toggleId: "tap_actions",
          expanded: this._showTapActionsSection === true,
          showLabel: this._editorLabel("ed.shared.show_tap_action_settings"),
          hideLabel: this._editorLabel("ed.shared.hide_tap_action_settings"),
          escapeHtml
        })}
            </div>
          </div>
          ${this._showTapActionsSection ? `
          <div class="editor-grid editor-grid--stacked">
            ${this._renderSelectField(
          "ed.entity.action_type",
          "tap_action",
          tapAction,
          [
            { value: "auto", label: "ed.entity.tap_auto" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "navigate", label: "ed.vacuum.tap_navigate" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "none", label: "ed.entity.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${tapAction === "service" ? `
                  ${this._renderTextField("ed.entity.tap_service_field", "tap_service", config.tap_service, {
          placeholder: "light.turn_on",
          fullWidth: true
        })}
                  ${this._renderTextareaField("ed.entity.tap_service_data_json", "tap_service_data", config.tap_service_data, {
          placeholder: '{"brightness_pct": 50}'
        })}
                ` : ""}
            ${tapAction === "navigate" ? this._renderTextField("ed.insignia.panel_path", "tap_url", config.tap_url, {
          placeholder: "/lovelace/0",
          fullWidth: true
        }) : ""}
            ${tapAction === "url" ? `
                  ${this._renderTextField("ed.entity.tap_url_field", "tap_url", config.tap_url, {
          placeholder: "https://example.com",
          fullWidth: true
        })}
                  ${this._renderCheckboxField("ed.entity.tap_new_tab", "tap_new_tab", config.tap_new_tab === true)}
                ` : ""}
            ${tapAction === "service" || holdActionStr === "service" ? `
                  ${this._renderCheckboxField(
          "ed.entity.security_strict",
          "security.strict_service_actions",
          security.strict_service_actions !== false
        )}
                  ${security.strict_service_actions !== false ? this._renderTextField(
          "ed.entity.allowed_services_csv",
          "security.allowed_services",
          Array.isArray(security.allowed_services) ? security.allowed_services.join(", ") : "",
          {
            placeholder: "browser_mod.javascript, light.turn_on",
            valueType: "csv",
            fullWidth: true
          }
        ) : ""}
                ` : ""}
            <div class="editor-section__hint editor-field--full" style="margin-top: 8px;">${escapeHtml(this._editorLabel("ed.insignia.hold_section_hint"))}</div>
            ${this._renderSelectField(
          "ed.insignia.hold_action",
          "hold_action",
          holdActionStr,
          [
            { value: "auto", label: "ed.entity.tap_auto" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "navigate", label: "ed.vacuum.tap_navigate" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "none", label: "ed.entity.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${holdActionStr === "service" ? `
                  ${this._renderTextField("ed.entity.hold_service_field", "hold_service", config.hold_service, {
          placeholder: "light.turn_on",
          fullWidth: true
        })}
                  ${this._renderTextareaField("ed.entity.hold_service_data_json", "hold_service_data", config.hold_service_data, {
          placeholder: '{"brightness_pct": 50}'
        })}
                ` : ""}
            ${holdActionStr === "navigate" ? this._renderTextField("ed.insignia.panel_path", "hold_url", config.hold_url, {
          placeholder: "/lovelace/0",
          fullWidth: true
        }) : ""}
            ${holdActionStr === "url" ? `
                  ${this._renderTextField("ed.entity.hold_url_field", "hold_url", config.hold_url, {
          placeholder: "https://example.com",
          fullWidth: true
        })}
                  ${this._renderCheckboxField("ed.entity.hold_new_tab", "hold_new_tab", config.hold_new_tab === true)}
                ` : ""}
          </div>

              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.styles_section_hint"))}</div>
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
            <div class="editor-grid editor-grid--stacked">
              ${this._renderCheckboxField("ed.insignia.tint_auto", "tint_auto", config.tint_auto !== false)}
              ${this._renderColorField("ed.insignia.manual_tint_color", "styles.tint.color", styles.tint?.color || DEFAULT_CONFIG.styles.tint.color, { fullWidth: true })}
              ${this._renderTextField("ed.entity.style_main_button_size", "styles.icon.size", styles.icon?.size || DEFAULT_CONFIG.styles.icon.size)}
              ${this._renderTextField("ed.person.style_title_size", "styles.title_size", styles.title_size || DEFAULT_CONFIG.styles.title_size)}
              ${this._renderTextField("ed.circular_gauge.value_size", "styles.value_size", styles.value_size || DEFAULT_CONFIG.styles.value_size)}
              ${this._renderTextField("ed.person.style_card_padding", "styles.card.padding", styles.card?.padding || DEFAULT_CONFIG.styles.card.padding)}
              ${this._renderTextField("ed.person.style_card_gap", "styles.card.gap", styles.card?.gap || DEFAULT_CONFIG.styles.card.gap)}
              ${this._renderTextField("ed.insignia.icon_only_offset_y", "styles.icon.icon_only_offset_y", styles.icon?.icon_only_offset_y || DEFAULT_CONFIG.styles.icon.icon_only_offset_y)}
              ${this._renderColorField("ed.entity.style_main_bubble_bg", "styles.icon.background", styles.icon?.background || DEFAULT_CONFIG.styles.icon.background, { fullWidth: true })}
              ${this._renderColorField("ed.entity.style_icon_on", "styles.icon.on_color", styles.icon?.on_color || DEFAULT_CONFIG.styles.icon.on_color, { fullWidth: true })}
              ${this._renderColorField("ed.entity.style_icon_off", "styles.icon.off_color", styles.icon?.off_color || DEFAULT_CONFIG.styles.icon.off_color, { fullWidth: true })}
            </div>
          ` : ""}

        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="icon-picker"]').forEach((host) => this._mountIconPicker(host));
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaInsigniaCardEditor = NodaliaInsigniaCardEditor;
    return NodaliaInsigniaCardEditor;
  }

  // src/cards/insignia/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaInsigniaCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaInsigniaCardEditor);
  if (Array.isArray(window.customCards)) {
    for (let index = window.customCards.length - 1; index >= 0; index -= 1) {
      if (window.customCards[index]?.type === CARD_TAG) {
        window.customCards.splice(index, 1);
      }
    }
  }
  window.customBadges = window.customBadges || [];
  if (!window.customBadges.some((item) => item?.type === CARD_TAG)) {
    const language = window.NodaliaI18n?.resolveLanguage?.(null, "auto") ?? "en";
    const catalog = window.NodaliaI18n?.strings?.(language);
    const fallback = window.NodaliaI18n?.strings?.("en");
    const strings = catalog?.insigniaCard ?? fallback?.insigniaCard ?? {};
    window.customBadges.push({
      type: CARD_TAG,
      name: "Nodalia Insignia",
      preview: true,
      description: String(strings.cardDescription || "Compact bubble-style badge for Nodalia dashboards."),
      documentationURL: "https://developers.home-assistant.io/docs/frontend/custom-ui/custom-badge/"
    });
  }
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_INSIGNIA__ = publicApi;
})();
