/* Generated from src/cards/circular-gauge. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/circular-gauge/circular-gauge-constants.ts
  var CARD_TAG = "nodalia-circular-gauge-card";
  var EDITOR_TAG = "nodalia-circular-gauge-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var DIAL_START_ANGLE = 135;
  var DIAL_END_ANGLE = 405;
  var DIAL_SWEEP = DIAL_END_ANGLE - DIAL_START_ANGLE;
  var DIAL_VIEWBOX_SIZE = 240;
  var DIAL_CIRCLE_RADIUS = 86;
  var DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_CIRCLE_RADIUS;
  var DIAL_VISIBLE_LENGTH = DIAL_CIRCUMFERENCE * (DIAL_SWEEP / 360);
  var DIAL_HIDDEN_LENGTH = DIAL_CIRCUMFERENCE - DIAL_VISIBLE_LENGTH;
  var DEFAULT_GAUGE_MIN_TINT_COLOR = "color-mix(in srgb, var(--primary-text-color) 24%, transparent)";
  var DEFAULT_GAUGE_MAX_TINT_COLOR = "#ff7d57";
  var GAUGE_TINT_SEGMENT_COUNT = 16;
  var GAUGE_SVG_FALLBACK_TINT_SCALE = [
    { offset: 0, channels: [126, 136, 146] },
    { offset: 0.28, channels: [113, 207, 120] },
    { offset: 0.52, channels: [217, 196, 90] },
    { offset: 0.76, channels: [245, 160, 61] },
    { offset: 1, channels: [255, 125, 87] }
  ];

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

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/circular-gauge/circular-gauge-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var compactConfig = utils.compactConfig.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var setByPath = utils.setByPath.bind(utils);
  var deleteByPath = utils.deleteByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);
  var normalizeTextKey = utils.normalizeTextKey.bind(utils);

  // src/cards/circular-gauge/circular-gauge-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    icon: "",
    min: "",
    max: "",
    min_label: "",
    max_label: "",
    unit: "",
    decimals: "",
    start_from_zero: true,
    show_header: true,
    show_name: true,
    show_icon: true,
    show_name_chip: true,
    show_percentage_chip: false,
    show_range_labels: true,
    show_unavailable_badge: true,
    show_bottom_icon_bubble: false,
    tap_action: "more-info",
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      dial_duration: 220,
      button_bounce_duration: 320,
      content_duration: 420
    },
    styles: {
      card: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "30px",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "16px",
        gap: "14px"
      },
      icon: {
        size: "58px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 10px",
      chip_border_radius: "999px",
      title_size: "16px",
      value_size: "52px",
      range_size: "14px",
      name_chip_max_width: "170px",
      gauge: {
        size: "280px",
        stroke: "18px",
        thumb_size: "22px",
        track_color: "color-mix(in srgb, var(--primary-text-color) 24%, var(--ha-card-background))",
        background: "color-mix(in srgb, var(--primary-text-color) 2%, transparent)",
        min_tint_color: DEFAULT_GAUGE_MIN_TINT_COLOR,
        max_tint_color: DEFAULT_GAUGE_MAX_TINT_COLOR,
        foreground_color: ""
      }
    }
  };
  var STUB_CONFIG = {
    entity: "sensor.enchufe_inteligente_potencia",
    name: "Potencia",
    min: 0,
    max: 2500
  };
  function normalizeConfig(rawConfig = {}) {
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, isObject(rawConfig) ? rawConfig : {});
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      styles: normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles)
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/shared/css-sanitize.ts
  var UNSAFE_CSS_CHAR_RE = /[<>;"'{}\\]/;
  var UNSAFE_CSS_FUNCTION_RE = /(?:^|[^a-z-])(?:url|expression)\s*\(/i;
  var UNSAFE_CSS_IMPORT_RE = /@import\b/i;
  function hasControlChar(value) {
    for (let index = 0; index < value.length; index += 1) {
      const code = value.charCodeAt(index);
      if (code < 32 || code === 127) {
        return true;
      }
    }
    return false;
  }
  function isUnsafeCssValue(raw) {
    return hasControlChar(raw) || UNSAFE_CSS_CHAR_RE.test(raw) || raw.includes("/*") || raw.includes("*/") || UNSAFE_CSS_FUNCTION_RE.test(raw) || UNSAFE_CSS_IMPORT_RE.test(raw);
  }
  function sanitizeCssText(value, fallback = "") {
    const raw = String(value ?? "").replace(/[\t\n\f\r]+/g, " ").trim();
    const safeFallback = String(fallback ?? "").trim();
    if (!raw || isUnsafeCssValue(raw)) {
      return safeFallback;
    }
    return raw;
  }

  // src/shared/static-color-cache.ts
  var STATIC_COLOR_CACHE_LIMIT = 256;
  var staticColorCache = /* @__PURE__ */ new Map();
  function isStaticCssColor(rawValue) {
    return !/\bvar\(|\bcurrentcolor\b|\blight-dark\(/i.test(rawValue) && !["inherit", "unset", "revert", "revert-layer"].includes(rawValue.toLowerCase());
  }
  function getCachedStaticColor(rawValue) {
    return isStaticCssColor(rawValue) ? staticColorCache.get(rawValue) : void 0;
  }
  function setCachedStaticColor(rawValue, resolved) {
    if (!isStaticCssColor(rawValue)) {
      return;
    }
    if (staticColorCache.size >= STATIC_COLOR_CACHE_LIMIT) {
      const oldest = staticColorCache.keys().next().value;
      if (oldest !== void 0) {
        staticColorCache.delete(oldest);
      }
    }
    staticColorCache.set(rawValue, resolved);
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

  // src/shared/color-luminance.ts
  function parseRgbColor(value) {
    const channels = parseEditorColorChannels(value);
    return channels ? { red: channels.red, green: channels.green, blue: channels.blue } : null;
  }
  function getRelativeLuminance(color) {
    if (!color || ![color.red, color.green, color.blue].every(Number.isFinite)) return null;
    const toLinear = (channel) => {
      const normalized = Math.max(0, Math.min(1, channel / 255));
      return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * toLinear(color.red) + 0.7152 * toLinear(color.green) + 0.0722 * toLinear(color.blue);
  }

  // src/shared/editor-entity-helpers.ts
  function getStubEntityId(hass, domains = [], entities = [], entitiesFallback = []) {
    return window.NodaliaUtils.findStubEntityIds(hass, entities, entitiesFallback, domains, 1)[0] || "";
  }
  function parseSizeToPixels(value, fallback = 0) {
    const numeric = Number.parseFloat(String(value ?? ""));
    return Number.isFinite(numeric) ? numeric : fallback;
  }

  // src/shared/numeric-values.ts
  var numberFormatters = /* @__PURE__ */ new Map();
  var FORMATTED_RESULT_LIMIT = 256;
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }
  function formatFiniteNumericValue(value, decimals = 0, locale = void 0) {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null) {
      return "--";
    }
    const digits = Number.isFinite(decimals) ? Math.min(20, Math.max(0, Math.floor(decimals))) : 0;
    const key = `${locale ?? ""}|${digits}`;
    let cached = numberFormatters.get(key);
    if (!cached) {
      cached = {
        formatter: new Intl.NumberFormat(locale, {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits
        }),
        results: /* @__PURE__ */ new Map()
      };
      if (numberFormatters.size >= 64) {
        const oldest = numberFormatters.keys().next().value;
        if (oldest !== void 0) numberFormatters.delete(oldest);
      }
      numberFormatters.set(key, cached);
    }
    const negativeZero = Object.is(numeric, -0);
    const remembered = negativeZero ? void 0 : cached.results.get(numeric);
    if (remembered !== void 0) return remembered;
    const text = cached.formatter.format(numeric);
    if (!negativeZero) {
      if (cached.results.size >= FORMATTED_RESULT_LIMIT) cached.results.clear();
      cached.results.set(numeric, text);
    }
    return text;
  }

  // src/cards/circular-gauge/circular-gauge-helpers.ts
  var GAUGE_MAX_BY_UNIT = /* @__PURE__ */ new Map([
    ["%", 100],
    ["w", 2500],
    ["watt", 2500],
    ["watts", 2500],
    ["va", 2500],
    ["kw", 10],
    ["l_s", 10],
    ["l_min", 60],
    ["m3_h", 10],
    ["a", 32],
    ["ma", 3e3],
    ["v", 260],
    ["mv", 1e3],
    ["c", 40],
    ["f", 40],
    ["degc", 40],
    ["degf", 40],
    ["bar", 1200],
    ["hpa", 1200],
    ["pa", 1200]
  ]);
  function applyStubEntity(config, hass, domains = [], entities = [], entitiesFallback = []) {
    const entityId = getStubEntityId(hass, domains, entities, entitiesFallback);
    if (!entityId) {
      return config;
    }
    Object.assign(config, { entity: entityId });
    const state = hass?.states?.[entityId];
    const unit = String(state?.attributes?.unit_of_measurement || "").trim();
    const numericState = Number(state?.state);
    Object.assign(config, { name: state?.attributes?.friendly_name || entityId });
    if (unit === "%") {
      Object.assign(config, { min: 0, max: 100 });
    } else if (Number.isFinite(numericState) && numericState > Number(config.max || 0)) {
      Object.assign(config, { min: 0, max: Math.ceil(numericState * 1.25) });
    }
    return config;
  }
  function sanitizeCssValue(value, fallback) {
    return sanitizeCssText(value, String(fallback ?? ""));
  }
  function getSafeStyles(styles = DEFAULT_CONFIG.styles) {
    return normalizeControlStyles(styles, DEFAULT_CONFIG.styles);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("icon.background")) {
      return "color-mix(in srgb, var(--primary-text-color) 6%, transparent)";
    }
    if (normalizedField.endsWith("gauge.background")) {
      return "color-mix(in srgb, var(--primary-text-color) 2%, transparent)";
    }
    if (normalizedField.endsWith("track_color")) {
      return "color-mix(in srgb, var(--primary-text-color) 24%, var(--ha-card-background))";
    }
    if (normalizedField.endsWith("min_tint_color")) {
      return DEFAULT_GAUGE_MIN_TINT_COLOR;
    }
    if (normalizedField.endsWith("max_tint_color")) {
      return DEFAULT_GAUGE_MAX_TINT_COLOR;
    }
    if (normalizedField.endsWith("foreground_color")) {
      return DEFAULT_GAUGE_MAX_TINT_COLOR;
    }
    if (normalizedField.endsWith("icon.color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function resolveColorInContext(contextNode, value) {
    const rawValue = String(value ?? "").trim();
    if (!rawValue || typeof document === "undefined") {
      return rawValue;
    }
    const cached = getCachedStaticColor(rawValue);
    if (cached !== void 0) {
      return cached;
    }
    const probe = document.createElement("span");
    probe.style.position = "fixed";
    probe.style.opacity = "0";
    probe.style.pointerEvents = "none";
    probe.style.color = "";
    probe.style.color = rawValue;
    (contextNode || document.body || document.documentElement).appendChild(probe);
    try {
      const resolved = getComputedStyle(probe).color || rawValue;
      setCachedStaticColor(rawValue, resolved);
      return resolved;
    } finally {
      probe.remove();
    }
  }
  function getGaugeSvgFallbackColor(ratio) {
    const safeRatio = clamp(Number(ratio) || 0, 0, 1);
    const upperIndex = GAUGE_SVG_FALLBACK_TINT_SCALE.findIndex((stop) => safeRatio <= stop.offset);
    if (upperIndex <= 0) {
      return `rgb(${GAUGE_SVG_FALLBACK_TINT_SCALE[0]?.channels.join(", ") || "126, 136, 146"})`;
    }
    const upper = GAUGE_SVG_FALLBACK_TINT_SCALE[upperIndex];
    const lower = GAUGE_SVG_FALLBACK_TINT_SCALE[upperIndex - 1];
    if (!upper || !lower) return "rgb(126, 136, 146)";
    const localRatio = (safeRatio - lower.offset) / Math.max(upper.offset - lower.offset, 1e-4);
    const channels = lower.channels.map((channel, index) => Math.round(channel + ((upper.channels[index] ?? channel) - channel) * localRatio));
    return `rgb(${channels.join(", ")})`;
  }
  function resolveGaugeSvgStrokeColor(value, fallback) {
    const source = String(value || "").trim();
    if (!source || /(?:color-mix|var)\(/i.test(source) || !/^(?:#[\da-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)|[a-z]+)$/i.test(source)) {
      return fallback;
    }
    return source;
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function inferDecimals(rawValue) {
    const text = String(rawValue ?? "").trim();
    const normalized = text.replace(",", ".");
    if (!normalized.includes(".")) {
      return 0;
    }
    return Math.min(3, normalized.split(".")[1]?.length ?? 0);
  }
  function getHassLocaleTag(hass, language = "auto") {
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, language);
    return (lang === void 0 ? void 0 : window.NodaliaI18n?.localeTag?.(lang)) || hass?.locale?.language || void 0;
  }
  function inferReasonableMax(currentValue, unit, state) {
    const normalizedUnit = normalizeTextKey(unit);
    const knownUnitMax = GAUGE_MAX_BY_UNIT.get(String(unit ?? "").trim() === "%" ? "%" : normalizedUnit);
    if (knownUnitMax !== void 0) return knownUnitMax;
    const domainHint = `${state?.entity_id || ""} ${state?.attributes?.device_class || ""} ${state?.attributes?.friendly_name || ""}`.toLowerCase();
    if (domainHint.includes("battery") || domainHint.includes("humidity")) {
      return 100;
    }
    if (domainHint.includes("power") || domainHint.includes("potencia")) {
      return 2500;
    }
    if (domainHint.includes("current") || domainHint.includes("corriente")) {
      return 32;
    }
    if (domainHint.includes("voltage") || domainHint.includes("tension")) {
      return 260;
    }
    if (normalizedUnit.includes("l_s") || normalizedUnit.includes("l_min") || normalizedUnit.includes("m3_h") || domainHint.includes("water") || domainHint.includes("agua") || domainHint.includes("caudal") || domainHint.includes("flow")) {
      if (normalizedUnit.includes("l_s")) {
        return 10;
      }
      if (normalizedUnit.includes("l_min")) {
        return 60;
      }
      if (normalizedUnit.includes("m3_h")) {
        return 10;
      }
      return 100;
    }
    if (domainHint.includes("temperature") || domainHint.includes("temperatura")) {
      return 40;
    }
    if (domainHint.includes("pressure") || domainHint.includes("presion")) {
      return 1200;
    }
    if (currentValue !== null && Number.isFinite(currentValue)) {
      if (currentValue <= 10) return 10;
      if (currentValue <= 50) return 50;
      if (currentValue <= 100) return 100;
      if (currentValue <= 250) return 250;
      if (currentValue <= 500) return 500;
      if (currentValue <= 1e3) return 1e3;
      if (currentValue <= 2500) return 2500;
      if (currentValue <= 5e3) return 5e3;
      if (currentValue <= 1e4) return 1e4;
    }
    return 100;
  }
  function getDialThumbRotate(angle) {
    return Number((angle + 90).toFixed(3));
  }
  function getContinuousThumbRotate(previousRotate, nextAngle) {
    if (previousRotate == null || !Number.isFinite(previousRotate)) {
      return getDialThumbRotate(nextAngle);
    }
    const nextRotate = getDialThumbRotate(nextAngle);
    let delta = nextRotate - previousRotate;
    if (delta > DIAL_SWEEP / 2) {
      delta -= 360;
    } else if (delta < -(DIAL_SWEEP / 2)) {
      delta += 360;
    }
    return Number((previousRotate + delta).toFixed(3));
  }
  function getDialMarkerCoordinates(angle) {
    const center = DIAL_VIEWBOX_SIZE / 2;
    const radians = angle * Math.PI / 180;
    return {
      x: Number((center + Math.cos(radians) * DIAL_CIRCLE_RADIUS).toFixed(3)),
      y: Number((center + Math.sin(radians) * DIAL_CIRCLE_RADIUS).toFixed(3))
    };
  }
  function mixCssColors(leftColor, rightColor, ratio) {
    const safeRatio = clamp(Number(ratio) || 0, 0, 1);
    if (safeRatio <= 0) {
      return leftColor;
    }
    if (safeRatio >= 1) {
      return rightColor;
    }
    const rightPercent = Number((safeRatio * 100).toFixed(2));
    const leftPercent = Number((100 - rightPercent).toFixed(2));
    return `color-mix(in srgb, ${leftColor} ${leftPercent}%, ${rightColor} ${rightPercent}%)`;
  }
  function buildGaugeTintScale(minTintColor = void 0, maxTintColor = void 0) {
    const safeMinTintColor = String(minTintColor || DEFAULT_GAUGE_MIN_TINT_COLOR).trim() || DEFAULT_GAUGE_MIN_TINT_COLOR;
    const safeMaxTintColor = String(maxTintColor || DEFAULT_GAUGE_MAX_TINT_COLOR).trim() || DEFAULT_GAUGE_MAX_TINT_COLOR;
    return [
      { offset: 0, color: safeMinTintColor },
      { offset: 0.28, color: mixCssColors("#71cf78", safeMaxTintColor, 0.08) },
      { offset: 0.52, color: mixCssColors("#d9c45a", safeMaxTintColor, 0.14) },
      { offset: 0.76, color: mixCssColors("#f5a03d", safeMaxTintColor, 0.22) },
      { offset: 1, color: safeMaxTintColor }
    ];
  }
  function resolveGaugeTintColor(scale, ratio) {
    const safeRatio = clamp(Number(ratio) || 0, 0, 1);
    const validStops = Array.isArray(scale) ? scale.filter((stop) => stop !== null && typeof stop === "object" && "offset" in stop && typeof stop.offset === "number" && Number.isFinite(stop.offset) && "color" in stop && typeof stop.color === "string") : [];
    const tintScale = validStops.length ? validStops : buildGaugeTintScale();
    const first = tintScale[0];
    if (!first) return DEFAULT_GAUGE_MAX_TINT_COLOR;
    if (safeRatio <= first.offset) return first.color;
    for (let index = 1; index < tintScale.length; index += 1) {
      const currentStop = tintScale[index];
      const previousStop = tintScale[index - 1];
      if (!currentStop || !previousStop) continue;
      if (safeRatio <= currentStop.offset) {
        const span = Math.max(currentStop.offset - previousStop.offset, 1e-4);
        return mixCssColors(previousStop.color, currentStop.color, (safeRatio - previousStop.offset) / span);
      }
    }
    return tintScale[tintScale.length - 1]?.color || DEFAULT_GAUGE_MAX_TINT_COLOR;
  }

  // src/cards/circular-gauge/circular-gauge-card.ts
  var _lazyNodaliaCircularGaugeCard;
  function loadNodaliaCircularGaugeCard() {
    if (_lazyNodaliaCircularGaugeCard) {
      return _lazyNodaliaCircularGaugeCard;
    }
    class NodaliaCircularGaugeCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity(
          cloneConfigValue(STUB_CONFIG),
          hass,
          ["sensor", "number", "input_number"],
          entities,
          entitiesFallback
        );
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
          domains: ["sensor", "number", "input_number"]
        });
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._gaugeSvgColorCache = /* @__PURE__ */ new Map();
        this._fallbackAnimationTimers = /* @__PURE__ */ new Set();
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._lastRenderSignature = "";
        this._lastGaugeVisualState = null;
        this._gaugeVisualFrame = 0;
        this._animateContentOnNextRender = true;
        this._entranceAnimationResetTimer = 0;
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
      }
      connectedCallback() {
        this._animateContentOnNextRender = true;
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      _releaseGaugeWork() {
        if (this._gaugeVisualFrame) {
          window.cancelAnimationFrame(this._gaugeVisualFrame);
          this._gaugeVisualFrame = 0;
        }
        if (this._entranceAnimationResetTimer) {
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        for (const timer of this._fallbackAnimationTimers) window.clearTimeout(timer);
        this._fallbackAnimationTimers.clear();
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      disconnectedCallback() {
        this._releaseGaugeWork();
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
        this._lastGaugeVisualState = null;
      }
      setConfig(config) {
        const previousEntity = this._config.entity;
        this._releaseGaugeWork();
        this._config = normalizeConfig(config || {});
        if (previousEntity !== this._config.entity) this._lastGaugeVisualState = null;
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._render();
      }
      set hass(hass) {
        const nextSignature = this._getRenderSignature(hass);
        this._hass = hass;
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        return 3;
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: 5,
          min_columns: 6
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
        const values = [
          entityId,
          String(state?.state || ""),
          String(attrs.native_value ?? ""),
          String(attrs.friendly_name || ""),
          String(attrs.icon || ""),
          String(attrs.unit_of_measurement || attrs.native_unit_of_measurement || ""),
          String(attrs.device_class || ""),
          String(attrs.min ?? ""),
          String(attrs.max ?? ""),
          String(getHassLocaleTag(hass, this._config?.language ?? "auto") || ""),
          this._getConfiguredGridRows(),
          this._getConfiguredGridColumns()
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "gauge:", values }]);
        }
        return values.join("::");
      }
      _getConfiguredGridRows() {
        const grid = isObject(this._config.grid_options) ? this._config.grid_options : {};
        return parseFiniteNumericValue(grid.rows);
      }
      _getConfiguredGridColumns() {
        const grid = isObject(this._config.grid_options) ? this._config.grid_options : {};
        return parseFiniteNumericValue(grid.columns);
      }
      _getCompactLevel() {
        const configuredRows = this._getConfiguredGridRows();
        const configuredColumns = this._getConfiguredGridColumns();
        if (configuredRows !== null && configuredRows <= 3 || configuredColumns !== null && configuredColumns <= 6) {
          return "compact";
        }
        return "default";
      }
      _getTitle(state) {
        return this._config?.name || state?.attributes?.friendly_name || this._config?.entity || "Gauge";
      }
      _getIcon(state) {
        return this._config?.icon || state?.attributes?.icon || "mdi:gauge";
      }
      _getUnit(state) {
        return String(
          this._config?.unit || state?.attributes?.unit_of_measurement || state?.attributes?.native_unit_of_measurement || ""
        ).trim();
      }
      _getNumericValue(state) {
        const direct = parseFiniteNumericValue(String(state?.state ?? "").replace(",", "."));
        if (direct !== null) {
          return direct;
        }
        return parseFiniteNumericValue(state?.attributes?.native_value);
      }
      _getDecimals(state) {
        const configured = parseFiniteNumericValue(this._config?.decimals);
        if (configured !== null && configured >= 0) {
          return Math.min(3, Math.floor(configured));
        }
        const rawState = String(state?.state ?? "").trim();
        return inferDecimals(rawState);
      }
      _getRange(state, currentValue) {
        const configuredMin = parseFiniteNumericValue(this._config?.min);
        const configuredMax = parseFiniteNumericValue(this._config?.max);
        const attrMin = parseFiniteNumericValue(state?.attributes?.min);
        const attrMax = parseFiniteNumericValue(state?.attributes?.max);
        const unit = this._getUnit(state);
        const min = configuredMin !== null ? configuredMin : attrMin !== null ? attrMin : this._config?.start_from_zero === false && typeof currentValue === "number" && Number.isFinite(currentValue) && currentValue < 0 ? Math.floor(currentValue) : 0;
        let max = configuredMax !== null ? configuredMax : attrMax !== null ? attrMax : inferReasonableMax(currentValue, unit, state);
        if (!Number.isFinite(max) || max <= min) {
          max = min + 100;
        }
        return { min, max };
      }
      _getRangeLabel(boundary, range, state) {
        const configuredLabel = String(
          boundary === "min" ? this._config?.min_label ?? "" : this._config?.max_label ?? ""
        ).trim();
        if (configuredLabel) {
          return configuredLabel;
        }
        return formatFiniteNumericValue(boundary === "min" ? range.min : range.max, this._getDecimals(state), this._getLocaleTag());
      }
      _getGaugeTintScale() {
        const gaugeStyles = this._config?.styles?.gauge || DEFAULT_CONFIG.styles.gauge;
        return buildGaugeTintScale(gaugeStyles.min_tint_color, gaugeStyles.max_tint_color);
      }
      _resolveGaugeSvgStrokeColor(value, fallback) {
        const cacheKey = `${value}\0${fallback}`;
        const cached = this._gaugeSvgColorCache.get(cacheKey);
        if (cached !== void 0) return cached;
        const resolved = resolveGaugeSvgStrokeColor(value, fallback);
        this._gaugeSvgColorCache?.set(cacheKey, resolved);
        return resolved;
      }
      _getGaugeProgressSegments(ratio, tintScale) {
        const safeRatio = clamp(Number(ratio) || 0, 0, 1);
        const configuredColor = String(this._config?.styles?.gauge?.foreground_color || "").trim();
        const segmentLength = DIAL_VISIBLE_LENGTH / GAUGE_TINT_SEGMENT_COUNT;
        const segmentRatioSize = 1 / GAUGE_TINT_SEGMENT_COUNT;
        return Array.from({ length: GAUGE_TINT_SEGMENT_COUNT }, (_, index) => {
          const startRatio = index * segmentRatioSize;
          const fillRatio = clamp((safeRatio - startRatio) / segmentRatioSize, 0, 1);
          const visibleLength = Number((segmentLength * fillRatio).toFixed(3));
          const sampleRatio = startRatio + segmentRatioSize * 0.5;
          const rawColor = configuredColor || resolveGaugeTintColor(tintScale, sampleRatio);
          return {
            color: this._resolveGaugeSvgStrokeColor(rawColor, getGaugeSvgFallbackColor(sampleRatio)),
            dasharray: `${visibleLength} ${DIAL_CIRCUMFERENCE}`,
            dashoffset: `${Number((-segmentLength * index).toFixed(3))}`,
            opacity: visibleLength > 0.05 ? 0.96 : 0
          };
        });
      }
      _getAccentColor(_state, ratio) {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        const configuredColor = String(styles?.gauge?.foreground_color || "").trim();
        if (configuredColor) {
          return configuredColor;
        }
        return resolveGaugeTintColor(this._getGaugeTintScale(), ratio);
      }
      _formatValue(value, state, withUnit = false) {
        const decimals = this._getDecimals(state);
        const formatted = formatFiniteNumericValue(value, decimals, this._getLocaleTag());
        if (!withUnit) {
          return formatted;
        }
        const unit = this._getUnit(state);
        return unit ? `${formatted} ${unit}` : formatted;
      }
      _getLocaleTag() {
        return getHassLocaleTag(this._hass, this._config?.language ?? "auto");
      }
      _getAnimationSettings() {
        const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          dialDuration: clamp(
            Number(configuredAnimations.dial_duration) || DEFAULT_CONFIG.animations.dial_duration,
            80,
            2e3
          ),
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
      _isLightThemeSurface() {
        const textColor = parseRgbColor(resolveColorInContext(this, "var(--primary-text-color)"));
        const backgroundColor = parseRgbColor(resolveColorInContext(this, "var(--ha-card-background, var(--card-background-color, #ffffff))"));
        const textLuminance = getRelativeLuminance(textColor);
        if (textLuminance !== null) {
          return textLuminance < 0.36;
        }
        const backgroundLuminance = getRelativeLuminance(backgroundColor);
        if (backgroundLuminance !== null) {
          return backgroundLuminance > 0.62;
        }
        return false;
      }
      _canRunTapAction() {
        return (this._config?.tap_action || "more-info") !== "none" && Boolean(this._config?.entity);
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
        if (haptics.fallback_vibrate === true && typeof navigator?.vibrate === "function") {
          const patterns = HAPTIC_PATTERNS;
          try {
            navigator.vibrate(patterns[style] ?? HAPTIC_PATTERNS.selection);
          } catch {
          }
        }
      }
      _triggerContentBounce(content) {
        if (!(content instanceof HTMLElement)) {
          return;
        }
        const animations = this._getAnimationSettings();
        if (!animations.enabled) {
          return;
        }
        content.classList.remove("is-pressing");
        content.getBoundingClientRect();
        content.classList.add("is-pressing");
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        const done = () => {
          if (!content.isConnected) {
            return;
          }
          content.classList.remove("is-pressing");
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
          this._finalizeGaugeEntranceProgress();
        }, safeDelay);
      }
      _finalizeGaugeEntranceProgress() {
        const dial = this.shadowRoot?.querySelector(".gauge-card__dial");
        if (!(dial instanceof HTMLElement)) {
          return;
        }
        const visualState = this._lastGaugeVisualState;
        const ratio = Number(visualState?.ratio) || 0;
        const tintScale = this._getGaugeTintScale();
        const segments = this._getGaugeProgressSegments(ratio, tintScale);
        const dialStartCapColor = sanitizeCssValue(this._config?.styles?.gauge?.foreground_color, "") || resolveGaugeTintColor(tintScale, 0.02);
        dial.classList.remove("gauge-card__dial--entrance-progress");
        const smoothProgress = dial.querySelector("[data-progress-smooth]");
        if (smoothProgress instanceof SVGElement) {
          smoothProgress.style.opacity = "0";
        }
        dial.querySelectorAll("[data-progress-segment]").forEach((segmentElement, index) => {
          const segment = segments[index];
          if (!(segmentElement instanceof SVGElement) || !segment) {
            return;
          }
          segmentElement.style.transition = "none";
          segmentElement.style.stroke = segment.color;
          segmentElement.style.strokeDasharray = segment.dasharray;
          segmentElement.style.strokeDashoffset = segment.dashoffset;
          segmentElement.style.opacity = String(segment.opacity);
          void segmentElement.getBoundingClientRect();
          segmentElement.style.transition = "";
        });
        const startCap = dial.querySelector("[data-progress-start]");
        if (startCap instanceof SVGElement) {
          startCap.style.fill = dialStartCapColor;
          startCap.style.opacity = ratio > 0 ? "0.96" : "0";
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
      _onShadowClick(event) {
        const target = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset.gaugeAction === "primary");
        if (!target || !this._canRunTapAction()) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        this._triggerHaptic();
        this._triggerContentBounce(target);
        this._openMoreInfo();
      }
      _onShadowKeyDown(event) {
        if (window.NodaliaUtils?.isKeyboardActivationEvent?.(event) !== true) {
          return;
        }
        this._onShadowClick(event);
      }
      _circularGaugeCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.circularGaugeCard;
        const enPack = window.NodaliaI18n?.strings?.("en")?.circularGaugeCard;
        const raw = (isObject(pack) ? pack[key] : void 0) ?? (isObject(enPack) ? enPack[key] : void 0);
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _renderEmptyState() {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        const title = escapeHtml(this._circularGaugeCardUi("emptyTitle", "Nodalia Circular Gauge Card"));
        const body = escapeHtml(
          this._circularGaugeCardUi("emptyBody", "Set `entity` to a numeric entity to show the dial.")
        );
        return `
      <style>
        :host {
          display: block;
        }

        * {
          box-sizing: border-box;
        }

        .gauge-card--empty {
          background: ${styles.card.background};
          border: ${styles.card.border};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${styles.card.box_shadow};
          display: grid;
          gap: 6px;
          padding: ${styles.card.padding};
        }

        .gauge-card__empty-title {
          color: var(--primary-text-color);
          font-size: 15px;
          font-weight: 700;
        }

        .gauge-card__empty-text {
          color: var(--secondary-text-color);
          font-size: 13px;
          line-height: 1.5;
        }
      ${card_focus_default}
      </style>
      <ha-card class="gauge-card gauge-card--empty">
        <div class="gauge-card__empty-title">${title}</div>
        <div class="gauge-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const styles = getSafeStyles(config.styles);
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          config.entity,
          { cardClass: "gauge-card" }
        );
        if (entityGuard) {
          this._releaseGaugeWork();
          this._lastGaugeVisualState = null;
          this.shadowRoot.innerHTML = entityGuard;
          return;
        }
        const state = this._getState();
        if (!state) {
          this._releaseGaugeWork();
          this._lastGaugeVisualState = null;
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: (config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const compactLayout = this._getCompactLevel() === "compact";
        const title = this._getTitle(state);
        const icon = this._getIcon(state);
        const value = this._getNumericValue(state);
        const unit = this._getUnit(state);
        const range = this._getRange(state, value);
        const ratio = value === null ? 0 : clamp((value - range.min) / Math.max(range.max - range.min, 1), 0, 1);
        this._gaugeSvgColorCache = /* @__PURE__ */ new Map();
        const tintScale = this._getGaugeTintScale();
        const accentColor = this._getAccentColor(state, ratio);
        const progressLength = Number((DIAL_VISIBLE_LENGTH * ratio).toFixed(3));
        const dialAngle = DIAL_START_ANGLE + ratio * DIAL_SWEEP;
        const thumbOrbitRatio = DIAL_CIRCLE_RADIUS / DIAL_VIEWBOX_SIZE;
        const dialStartCoordinates = getDialMarkerCoordinates(DIAL_START_ANGLE);
        const dialStartCapColor = sanitizeCssValue(styles.gauge.foreground_color, "") || resolveGaugeTintColor(tintScale, 0.02);
        const showUnavailableBadge = config.show_unavailable_badge !== false && isUnavailableState(state);
        const showHeader = config.show_header !== false;
        const showName = config.show_name !== false;
        const showIcon = config.show_icon !== false;
        const dialSizePx = Math.max(
          220,
          Math.min(parseSizeToPixels(styles.gauge.size, 280), compactLayout ? 248 : 280)
        );
        const dialStrokePx = Math.max(
          15,
          Math.min(parseSizeToPixels(styles.gauge.stroke, 18), compactLayout ? 17 : 18)
        );
        const thumbSizePx = Math.max(
          18,
          Math.min(parseSizeToPixels(styles.gauge.thumb_size, 22), compactLayout ? 20 : 22)
        );
        const effectiveCardPadding = compactLayout ? "14px" : styles.card.padding;
        const effectiveGap = compactLayout ? "12px" : styles.card.gap;
        const effectiveIconSize = `${Math.max(50, Math.min(parseSizeToPixels(styles.icon.size, 58), compactLayout ? 54 : 58))}px`;
        const effectiveTitleSize = `${Math.max(14, Math.min(parseSizeToPixels(styles.title_size, 16), compactLayout ? 15 : 16))}px`;
        const effectiveValueSize = `${Math.max(42, Math.min(parseSizeToPixels(styles.value_size, 52), compactLayout ? 46 : 52))}px`;
        const effectiveRangeSize = `${Math.max(12, Math.min(parseSizeToPixels(styles.range_size, 14), compactLayout ? 13 : 14))}px`;
        const effectiveChipHeight = `${Math.max(22, Math.min(parseSizeToPixels(styles.chip_height, 24), compactLayout ? 23 : 24))}px`;
        const effectiveChipFontSize = `${Math.max(10, Math.min(parseSizeToPixels(styles.chip_font_size, 11), compactLayout ? 10.5 : 11))}px`;
        const effectiveChipPadding = compactLayout ? "0 9px" : styles.chip_padding;
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const effectiveNameChipMaxWidth = `${Math.max(120, Math.min(parseSizeToPixels(styles.name_chip_max_width, 170), compactLayout ? 148 : 170))}px`;
        const cardBackground = value === null ? styles.card.background : `
        linear-gradient(135deg, color-mix(in srgb, ${accentColor} 22%, transparent) 0%, color-mix(in srgb, ${accentColor} 12%, transparent) 56%, transparent 100%), ${styles.card.background}
      `.trim();
        const cardBorder = styles.card.border;
        const cardShadow = value === null ? styles.card.box_shadow : `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)`;
        const dialSurfaceBackground = styles.gauge.background !== DEFAULT_CONFIG.styles.gauge.background ? styles.gauge.background : `radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--primary-text-color) 4%, transparent), transparent 72%)`;
        const dialTrackColor = `color-mix(in srgb, ${styles.gauge.track_color} 68%, var(--primary-text-color) 32%)`;
        const animations = this._getAnimationSettings();
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const previousVisualState = animations.enabled && !shouldAnimateEntrance ? this._lastGaugeVisualState : null;
        const initialRatio = previousVisualState ? previousVisualState.ratio : shouldAnimateEntrance ? 0 : ratio;
        const initialProgressLength = Number((DIAL_VISIBLE_LENGTH * initialRatio).toFixed(3));
        const initialThumbAngle = previousVisualState ? previousVisualState.dialAngle : shouldAnimateEntrance ? DIAL_START_ANGLE : dialAngle;
        const initialThumbRotate = previousVisualState?.thumbRotate ?? getDialThumbRotate(initialThumbAngle);
        const targetThumbRotate = previousVisualState ? getContinuousThumbRotate(initialThumbRotate, dialAngle) : getDialThumbRotate(dialAngle);
        const initialProgressSegments = this._getGaugeProgressSegments(initialRatio, tintScale);
        const chips = [];
        if (config.show_percentage_chip === true && value !== null) {
          chips.push(`<div class="gauge-card__chip">${escapeHtml(`${Math.round(ratio * 100)}%`)}</div>`);
        }
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --gauge-card-dial-duration: ${animations.enabled ? animations.dialDuration : 0}ms;
          --gauge-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --gauge-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          display: block;
          height: 100%;
          min-height: 0;
        }

        * {
          box-sizing: border-box;
        }

        ha-card {
          height: 100%;
          min-height: 0;
          overflow: hidden;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .gauge-card {
          background:
            radial-gradient(circle at 14% 14%, color-mix(in srgb, ${accentColor} 10%, transparent) 0%, transparent 50%),
            ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          isolation: isolate;
          overflow: hidden;
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .gauge-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px);
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .gauge-card::after {
          background:
            radial-gradient(circle at 16% 16%, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 14%, transparent) 36%, transparent 64%);
          content: "";
          inset: 0;
          opacity: ${value === null ? "0" : "1"};
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .gauge-card__content {
          /* Slotted into ha-card, whose slot is the flat-tree parent: inherit would resolve to 0. */
          border-radius: ${styles.card.border_radius};
          cursor: ${this._canRunTapAction() ? "pointer" : "default"};
          display: flex;
          flex-direction: column;
          gap: ${effectiveGap};
          height: 100%;
          min-height: 0;
          padding: ${effectiveCardPadding};
          position: relative;
          transform-origin: center;
          transition: transform 160ms ease;
          z-index: 1;
        }

        .gauge-card__content.is-pressing {
          animation: gauge-card-content-bounce var(--gauge-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .gauge-card__hero {
          align-items: center;
          display: grid;
          gap: ${effectiveGap};
          grid-template-columns: ${showIcon ? `${effectiveIconSize} minmax(0, 1fr)` : "minmax(0, 1fr)"};
          min-height: 0;
          width: 100%;
        }

        .gauge-card__icon {
          align-items: center;
          appearance: none;
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            ${styles.icon.background};
          border: 0;
          border-radius: calc(${effectiveIconSize} * 0.5);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent),
            0 10px 26px rgba(0, 0, 0, 0.16);
          color: ${styles.icon.color};
          display: inline-flex;
          height: ${effectiveIconSize};
          justify-content: center;
          margin: 0;
          padding: 0;
          position: relative;
          width: ${effectiveIconSize};
        }

        .gauge-card__icon > ha-icon {
          --mdc-icon-size: calc(${effectiveIconSize} * 0.44);
          display: inline-flex;
          height: calc(${effectiveIconSize} * 0.44);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${effectiveIconSize} * 0.44);
        }

        .gauge-card__unavailable-badge {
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

        .gauge-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          width: 11px;
        }

        .gauge-card__copy {
          display: grid;
          gap: 10px;
          min-width: 0;
        }

        .gauge-card__headline {
          align-items: start;
          display: grid;
          gap: 10px;
          grid-template-columns: minmax(0, 1fr) auto;
          min-width: 0;
        }

        .gauge-card__title {
          color: var(--primary-text-color);
          font-size: ${effectiveTitleSize};
          font-weight: 700;
          line-height: 1.14;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .gauge-card__chips {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: flex-end;
          min-width: 0;
        }

        .gauge-card__chip {
          align-items: center;
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          color: var(--primary-text-color);
          display: inline-flex;
          font-size: ${effectiveChipFontSize};
          font-variant-numeric: tabular-nums;
          font-weight: 700;
          height: ${effectiveChipHeight};
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          padding: ${effectiveChipPadding};
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .gauge-card__hero--entering {
          animation: gauge-card-fade-up calc(var(--gauge-card-content-duration) * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .gauge-card__dial-wrap {
          align-items: center;
          display: flex;
          flex: 1 1 auto;
          justify-content: center;
          min-height: 0;
        }

        .gauge-card__dial-wrap--entering {
          animation: gauge-card-fade-up var(--gauge-card-content-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 40ms;
        }

        .gauge-card__dial-wrap--entering .gauge-card__dial {
          animation: gauge-card-dial-bloom calc(var(--gauge-card-content-duration) * 1.02) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .gauge-card__dial-wrap--entering .gauge-card__dial-center {
          animation: gauge-card-dial-center-bloom calc(var(--gauge-card-content-duration) * 0.92) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 70ms;
        }

        .gauge-card__dial-wrap--entering .gauge-card__dial-thumb::after {
          animation: gauge-card-dial-thumb-pop calc(var(--gauge-card-content-duration) * 0.66) cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
          animation-delay: 90ms;
        }

        .gauge-card__dial {
          --gauge-progress-length: ${initialProgressLength};
          --gauge-dial-size: ${dialSizePx}px;
          --gauge-thumb-orbit: calc(var(--gauge-dial-size) * ${thumbOrbitRatio});
          --gauge-thumb-rotate: ${initialThumbRotate}deg;
          --gauge-thumb-size: ${thumbSizePx}px;
          align-self: center;
          aspect-ratio: 1;
          background: ${dialSurfaceBackground};
          border: 0;
          border-radius: 50%;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 18px 38px rgba(0, 0, 0, 0.16);
          box-sizing: border-box;
          flex-shrink: 0;
          height: auto;
          max-width: 100%;
          position: relative;
          transform: translateZ(0) scale(1);
          transform-origin: center;
          transition:
            background 220ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 220ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: min(var(--gauge-dial-size), 100%);
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
        }

        .gauge-card__dial-svg {
          display: block;
          height: 100%;
          overflow: visible;
          width: 100%;
        }

        .gauge-card__dial-track,
        .gauge-card__dial-progress,
        .gauge-card__dial-progress-segment {
          fill: none;
          stroke-width: ${dialStrokePx};
          transform: rotate(${DIAL_START_ANGLE}deg);
          transform-origin: ${DIAL_VIEWBOX_SIZE / 2}px ${DIAL_VIEWBOX_SIZE / 2}px;
        }

        .gauge-card__dial-track {
          stroke-dasharray: ${DIAL_VISIBLE_LENGTH} ${DIAL_HIDDEN_LENGTH};
          stroke-linecap: round;
          stroke: ${dialTrackColor};
        }

        .gauge-card__dial-progress {
          opacity: 0;
          pointer-events: none;
          stroke: ${sanitizeCssValue(accentColor, styles.gauge.max_tint_color)};
          stroke-dasharray: var(--gauge-progress-length) ${DIAL_CIRCUMFERENCE};
          stroke-linecap: round;
          transition:
            stroke var(--gauge-card-dial-duration) ease,
            stroke-dasharray var(--gauge-card-dial-duration) ease-out,
            opacity 120ms ease;
        }

        .gauge-card__dial--entrance-progress .gauge-card__dial-progress {
          opacity: 0.96;
        }

        .gauge-card__dial--entrance-progress .gauge-card__dial-progress-segment {
          opacity: 0 !important;
          transition: none !important;
        }

        .gauge-card__dial--entrance-progress .gauge-card__dial-progress-start {
          opacity: 0 !important;
          transition: none !important;
        }

        .gauge-card__dial-progress-segment {
          opacity: 0;
          stroke-linecap: butt;
          transition:
            stroke var(--gauge-card-dial-duration) ease,
            stroke-dasharray var(--gauge-card-dial-duration) ease-out,
            opacity 180ms ease,
            stroke-dashoffset 0ms linear;
        }

        .gauge-card__dial-progress-start {
          opacity: ${initialRatio > 0 ? "0.96" : "0"};
          transition:
            fill var(--gauge-card-dial-duration) ease,
            opacity 180ms ease;
        }

        .gauge-card__dial-thumb {
          background: transparent;
          border-radius: 50%;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--primary-text-color) 4%, transparent),
            0 0 0 6px color-mix(in srgb, var(--primary-text-color) 5%, transparent),
            0 0 18px color-mix(in srgb, ${accentColor} 12%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.18);
          height: var(--gauge-thumb-size);
          left: 50%;
          position: absolute;
          top: 50%;
          transform:
            translate(-50%, -50%)
            rotate(var(--gauge-thumb-rotate, 225deg))
            translateY(calc(-1 * var(--gauge-thumb-orbit, 0px)));
          transition:
            transform var(--gauge-card-dial-duration) ease-out,
            border-color var(--gauge-card-dial-duration) ease,
            box-shadow var(--gauge-card-dial-duration) ease,
            background var(--gauge-card-dial-duration) ease;
          width: var(--gauge-thumb-size);
          z-index: 2;
        }

        .gauge-card__dial-thumb::before {
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
          background: radial-gradient(circle, color-mix(in srgb, var(--primary-text-color) 14%, transparent) 0%, color-mix(in srgb, var(--primary-text-color) 8%, transparent) 38%, color-mix(in srgb, var(--primary-text-color) 3%, transparent) 58%, transparent 76%);
          border: 0;
          border-radius: 50%;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          content: "";
          inset: 0;
          position: absolute;
        }

        .gauge-card__dial-thumb::after {
          background: rgba(255, 255, 255, 0.96);
          border-radius: 50%;
          content: "";
          box-shadow: 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          height: 82%;
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 82%;
        }

        .gauge-card__dial-center {
          align-content: center;
          display: grid;
          gap: ${compactLayout ? "8px" : "10px"};
          inset: ${compactLayout ? "28% 16% 24% 16%" : "26% 16% 24% 16%"};
          justify-items: center;
          position: absolute;
          text-align: center;
          transform: scale(1);
          transition:
            opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .gauge-card__name-chip {
          left: ${compactLayout ? "14px" : "16px"};
          max-width: ${effectiveNameChipMaxWidth};
          position: absolute;
          top: ${compactLayout ? "14px" : "16px"};
          z-index: 3;
        }

        .gauge-card__value {
          align-items: baseline;
          color: var(--primary-text-color);
          display: inline-flex;
          font-size: ${effectiveValueSize};
          font-variant-numeric: tabular-nums;
          font-weight: 560;
          gap: 3px;
          justify-content: center;
          letter-spacing: -0.05em;
          line-height: 0.94;
          min-height: calc(${effectiveValueSize} * 0.94);
          min-width: 0;
          padding-right: 0;
          position: relative;
          white-space: nowrap;
        }

        .gauge-card__value-unit {
          color: var(--secondary-text-color);
          font-size: calc(${effectiveValueSize} * 0.28);
          font-weight: 600;
          letter-spacing: 0;
          line-height: 1;
          opacity: 0.84;
          position: static;
        }

        .gauge-card__range-label {
          color: var(--secondary-text-color);
          font-size: ${effectiveRangeSize};
          font-variant-numeric: tabular-nums;
          font-weight: 600;
          line-height: 1;
          opacity: 0.72;
          position: absolute;
          z-index: 2;
        }

        .gauge-card__range-label--min {
          bottom: ${compactLayout ? "6px" : "8px"};
          left: ${compactLayout ? "22px" : "28px"};
        }

        .gauge-card__range-label--max {
          bottom: ${compactLayout ? "6px" : "8px"};
          right: ${compactLayout ? "22px" : "28px"};
        }

        .gauge-card__bottom-icon {
          align-items: center;
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            ${styles.icon.background};
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent),
            0 10px 26px rgba(0, 0, 0, 0.16);
          color: ${styles.icon.color};
          display: inline-flex;
          height: ${compactLayout ? "42px" : "46px"};
          justify-content: center;
          left: 50%;
          bottom: ${compactLayout ? "36px" : "40px"};
          position: absolute;
          transform: translateX(-50%);
          width: ${compactLayout ? "42px" : "46px"};
          z-index: 3;
        }

        .gauge-card__bottom-icon ha-icon {
          --mdc-icon-size: ${compactLayout ? "20px" : "22px"};
          height: ${compactLayout ? "20px" : "22px"};
          width: ${compactLayout ? "20px" : "22px"};
        }

        @keyframes gauge-card-content-bounce {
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

        @keyframes gauge-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes gauge-card-dial-bloom {
          0% {
            opacity: 0;
            transform: translateZ(0) scale(0.968);
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 3%, transparent),
              0 12px 26px rgba(0, 0, 0, 0.10);
          }
          64% {
            opacity: 1;
            transform: translateZ(0) scale(1.006);
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
              0 20px 40px rgba(0, 0, 0, 0.16);
          }
          100% {
            opacity: 1;
            transform: translateZ(0) scale(1);
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent),
              0 18px 38px rgba(0, 0, 0, 0.16);
          }
        }

        @keyframes gauge-card-dial-center-bloom {
          0% {
            opacity: 0;
            transform: scale(0.975);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes gauge-card-dial-thumb-pop {
          0% {
            transform: translate(-50%, -50%) scale(1);
          }
          48% {
            transform: translate(-50%, -50%) scale(1.14);
          }
          76% {
            transform: translate(-50%, -50%) scale(1.04);
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
          }
        }

        ${animations.enabled ? "" : `
        ha-card,
        .gauge-card,
        .gauge-card * {
          animation: none !important;
          transition: none !important;
        }
        `}

        @media (max-width: 560px) {
          .gauge-card__headline {
            grid-template-columns: minmax(0, 1fr);
          }

          .gauge-card__chips {
            justify-content: flex-start;
          }
        }
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card class="gauge-card">
        <div class="gauge-card__content" ${this._canRunTapAction() ? `data-gauge-action="primary" data-nodalia-focus="card" role="button" tabindex="0" aria-label="${escapeHtml(title)}"` : ""}>
          ${showHeader ? `
                <div class="gauge-card__hero ${shouldAnimateEntrance ? "gauge-card__hero--entering" : ""}">
                  ${showIcon ? `
                        <div class="gauge-card__icon">
                          <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
                          ${showUnavailableBadge ? `<span class="gauge-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
                        </div>
                      ` : ""}
                  <div class="gauge-card__copy">
                    <div class="gauge-card__headline">
                      ${showName ? `<div class="gauge-card__title">${escapeHtml(title)}</div>` : `<div></div>`}
                      ${chips.length ? `<div class="gauge-card__chips">${chips.join("")}</div>` : ""}
                    </div>
                  </div>
                </div>
              ` : ""}

          ${!showHeader && showName && config.show_name_chip !== false ? `<div class="gauge-card__chip gauge-card__name-chip">${escapeHtml(title)}</div>` : ""}
          <div class="gauge-card__dial-wrap ${shouldAnimateEntrance ? "gauge-card__dial-wrap--entering" : ""}">
            <div
              class="gauge-card__dial${shouldAnimateEntrance ? " gauge-card__dial--entrance-progress" : ""}"
              aria-hidden="true"
              style="--gauge-progress-length:${initialProgressLength};"
            >
              <svg class="gauge-card__dial-svg" viewBox="0 0 ${DIAL_VIEWBOX_SIZE} ${DIAL_VIEWBOX_SIZE}">
                <circle
                  class="gauge-card__dial-track"
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>
                <circle
                  class="gauge-card__dial-progress"
                  data-progress-smooth
                  cx="${DIAL_VIEWBOX_SIZE / 2}"
                  cy="${DIAL_VIEWBOX_SIZE / 2}"
                  r="${DIAL_CIRCLE_RADIUS}"
                ></circle>
                ${initialProgressSegments.map((segment, index) => `
                    <circle
                      class="gauge-card__dial-progress-segment"
                      data-progress-segment="${index}"
                      cx="${DIAL_VIEWBOX_SIZE / 2}"
                      cy="${DIAL_VIEWBOX_SIZE / 2}"
                      r="${DIAL_CIRCLE_RADIUS}"
                      style="stroke:${sanitizeCssValue(segment.color, styles.gauge.max_tint_color)};stroke-dasharray:${segment.dasharray};stroke-dashoffset:${segment.dashoffset};opacity:${segment.opacity};"
                    ></circle>
                  `).join("")}
                <circle
                  class="gauge-card__dial-progress-start"
                  data-progress-start
                  cx="${dialStartCoordinates.x}"
                  cy="${dialStartCoordinates.y}"
                  r="${Number((dialStrokePx / 2).toFixed(3))}"
                  style="fill:${sanitizeCssValue(dialStartCapColor, styles.gauge.max_tint_color)};"
                ></circle>
              </svg>
              <span class="gauge-card__dial-thumb" aria-hidden="true"></span>
              ${config.show_range_labels !== false ? `
                    <span class="gauge-card__range-label gauge-card__range-label--min">
                      ${escapeHtml(this._getRangeLabel("min", range, state))}
                    </span>
                    <span class="gauge-card__range-label gauge-card__range-label--max">
                      ${escapeHtml(this._getRangeLabel("max", range, state))}
                    </span>
                  ` : ""}
              ${config.show_bottom_icon_bubble === true && showIcon ? `
                    <div class="gauge-card__bottom-icon">
                      <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
                    </div>
                  ` : ""}
              <div class="gauge-card__dial-center">
                <div class="gauge-card__value">
                  ${escapeHtml(this._formatValue(value, state, false))}
                  ${unit ? `<span class="gauge-card__value-unit">${escapeHtml(unit)}</span>` : ""}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ha-card>
    `;
        if (this._gaugeVisualFrame) {
          window.cancelAnimationFrame(this._gaugeVisualFrame);
          this._gaugeVisualFrame = 0;
        }
        if (animations.enabled && (shouldAnimateEntrance || previousVisualState)) {
          const dial = this.shadowRoot.querySelector(".gauge-card__dial");
          if (dial instanceof HTMLElement) {
            this._gaugeVisualFrame = window.requestAnimationFrame(() => {
              if (!this.isConnected || !dial.isConnected) {
                this._gaugeVisualFrame = 0;
                return;
              }
              dial.style.setProperty("--gauge-progress-length", `${progressLength}`);
              dial.style.setProperty("--gauge-thumb-rotate", `${targetThumbRotate}deg`);
              if (shouldAnimateEntrance) {
                this._gaugeVisualFrame = 0;
                return;
              }
              const nextProgressSegments = this._getGaugeProgressSegments(ratio, tintScale);
              dial.querySelectorAll("[data-progress-segment]").forEach((segmentElement, index) => {
                const segment = nextProgressSegments[index];
                if (!(segmentElement instanceof SVGElement) || !segment) {
                  return;
                }
                segmentElement.style.stroke = segment.color;
                segmentElement.style.strokeDasharray = segment.dasharray;
                segmentElement.style.strokeDashoffset = segment.dashoffset;
                segmentElement.style.opacity = String(segment.opacity);
              });
              const startCap = dial.querySelector("[data-progress-start]");
              if (startCap instanceof SVGElement) {
                startCap.style.fill = dialStartCapColor;
                startCap.style.opacity = ratio > 0 ? "0.96" : "0";
              }
              this._gaugeVisualFrame = 0;
            });
          }
        }
        this._lastGaugeVisualState = {
          progressLength,
          ratio,
          dialAngle,
          thumbRotate: previousVisualState || shouldAnimateEntrance ? targetThumbRotate : getDialThumbRotate(dialAngle)
        };
        if (shouldAnimateEntrance) {
          this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
        }
      }
    }
    _lazyNodaliaCircularGaugeCard = NodaliaCircularGaugeCard;
    return NodaliaCircularGaugeCard;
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

  // src/cards/circular-gauge/circular-gauge-editor.ts
  var _lazyNodaliaCircularGaugeCardEditor;
  function loadNodaliaCircularGaugeCardEditor() {
    if (_lazyNodaliaCircularGaugeCardEditor) {
      return _lazyNodaliaCircularGaugeCardEditor;
    }
    class NodaliaCircularGaugeCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._entityOptionsSignature = "";
        this._showStyleSection = false;
        this._showAnimationSection = false;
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
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._render();
        this._restoreFocusState(focusState);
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
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorFilteredStatesSignature?.(
          hass,
          this._config?.language,
          (id) => id.startsWith("sensor.") || id.startsWith("number.") || id.startsWith("input_number.")
        ) ?? "";
      }
      _getNumericEntityOptions() {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => entityId.startsWith("sensor.") || entityId.startsWith("number.") || entityId.startsWith("input_number.")).map(([entityId, state]) => {
          const friendlyName = String(state?.attributes?.friendly_name || "").trim();
          return {
            value: entityId,
            label: friendlyName || entityId,
            displayLabel: friendlyName && friendlyName !== entityId ? `${friendlyName} (${entityId})` : entityId
          };
        }).sort((left, right) => left.label.localeCompare(right.label, sortLoc, { sensitivity: "base" }) || left.value.localeCompare(right.value, sortLoc, { sensitivity: "base" }));
        const currentValue = String(this._config?.entity || "").trim();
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
          case "number": {
            const trimmed = String(input.value || "").trim();
            if (!trimmed) {
              return void 0;
            }
            const parsed = Number(trimmed);
            return Number.isFinite(parsed) ? parsed : trimmed;
          }
          case "color":
            return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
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
        if (toggleButton.dataset.editorToggle === "styles") {
          this._showStyleSection = !this._showStyleSection;
          this._render();
          return;
        }
        if (toggleButton.dataset.editorToggle === "animations") {
          this._showAnimationSection = !this._showAnimationSection;
          this._render();
          return;
        }
        if (toggleButton.dataset.editorToggle === "tap_actions") {
          this._showTapActionsSection = !this._showTapActionsSection;
          this._render();
        }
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
        const tag = options.multiline ? "textarea" : "input";
        const inputType = options.type || "text";
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const valueType = options.valueType || "string";
        const inputValue = value === void 0 || value === null ? "" : String(value);
        if (tag === "textarea") {
          return `
        <label class="editor-field ${options.fullWidth !== false ? "editor-field--full" : ""}">
          <span>${escapeHtml(tLabel)}</span>
          <textarea data-field="${escapeHtml(field)}" data-value-type="${escapeHtml(valueType)}" rows="${options.rows || 2}" ${placeholder}>${escapeHtml(inputValue)}</textarea>
        </label>
      `;
        }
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
            <span class="editor-color-swatch" style="--editor-swatch:${escapeHtml(currentValue)};"></span>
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
      _renderSelectField(label, field, value, options) {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-field">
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
      _renderEntityField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity-picker"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-placeholder="${escapeHtml(options.placeholder || "")}"
        ></div>
      </div>
    `;
      }
      _renderIconPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="icon-picker"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-placeholder="${escapeHtml(options.placeholder || "")}"
        ></div>
      </div>
    `;
      }
      _mountEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, {
            includeDomains: ["sensor", "number", "input_number"],
            allowCustomEntity: true,
            entityFilter: (stateObj) => {
              const entityId = String(stateObj?.entity_id || "");
              return entityId.startsWith("sensor.") || entityId.startsWith("number.") || entityId.startsWith("input_number.");
            }
          });
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { entity: {} } });
        } else {
          control = document.createElement("select");
          const emptyOption = document.createElement("option");
          emptyOption.value = "";
          emptyOption.textContent = placeholder || this._editorLabel("ed.person.select_entity");
          control.appendChild(emptyOption);
          this._getNumericEntityOptions().forEach((option) => {
            const optionElement = document.createElement("option");
            optionElement.value = option.value;
            optionElement.textContent = option.displayLabel;
            control.appendChild(optionElement);
          });
          control.addEventListener("change", this._onShadowInput);
        }
        control.dataset.field = field;
        control.dataset.value = nextValue;
        if ("hass" in control) {
          control.hass = this._hass;
        }
        if ("value" in control) {
          control.value = nextValue;
        }
        if (control.tagName !== "SELECT") {
          control.addEventListener("value-changed", this._onShadowValueChanged);
        }
        host.replaceChildren(control);
      }
      _mountIconPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "icon";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || "";
        let control;
        if (customElements.get("ha-icon-picker")) {
          control = document.createElement("ha-icon-picker");
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { icon: {} } });
        } else {
          control = document.createElement("input");
          Object.assign(control, { type: "text", placeholder });
          control.addEventListener("input", this._onShadowInput);
          control.addEventListener("change", this._onShadowInput);
        }
        control.dataset.field = field;
        control.dataset.value = nextValue;
        if ("hass" in control) {
          control.hass = this._hass;
        }
        if ("value" in control) {
          control.value = nextValue;
        }
        if (control.tagName !== "INPUT") {
          control.addEventListener("value-changed", this._onShadowValueChanged);
        }
        host.replaceChildren(control);
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const haptics = isObject(config.haptics) ? config.haptics : DEFAULT_CONFIG.haptics;
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        const gridOptions = isObject(config.grid_options) ? config.grid_options : {};
        const hapticStyle = haptics.style || "medium";
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_radius_default}
        ${editor_section_action_default}
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.circular_gauge.general_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderEntityField("ed.circular_gauge.numeric_entity", "entity", config.entity, {
          placeholder: "sensor.enchufe_inteligente_potencia",
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: this._editorLabel("ed.circular_gauge.name_placeholder_power"),
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:flash",
          fullWidth: true
        })}
            ${this._renderTextField("ed.circular_gauge.unit", "unit", config.unit, {
          placeholder: "W"
        })}
            ${this._renderTextField("ed.circular_gauge.min_value", "min", config.min, {
          placeholder: "0",
          type: "number",
          valueType: "number"
        })}
            ${this._renderTextField("ed.circular_gauge.max_value", "max", config.max, {
          placeholder: "2500",
          type: "number",
          valueType: "number"
        })}
            ${this._renderTextField("ed.circular_gauge.label_min", "min_label", config.min_label, {
          placeholder: "0"
        })}
            ${this._renderTextField("ed.circular_gauge.label_max", "max_label", config.max_label, {
          placeholder: "∞"
        })}
            ${this._renderTextField("ed.entity.number_decimals", "decimals", config.decimals, {
          placeholder: "0",
          type: "number",
          valueType: "number"
        })}
          </div>
        </section>

        <section class="editor-section">
          ${window.NodaliaUtils.renderEditorCollapsibleSectionHeaderHtml({
          escapeHtml,
          editorLabel: (key) => this._editorLabel(key),
          titleKey: "ed.light.tap_actions_section_title",
          hintKey: "ed.light.tap_actions_section_hint",
          toggleId: "tap_actions",
          expanded: this._showTapActionsSection === true
        })}
          ${this._showTapActionsSection ? `
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.entity.tap_action",
          "tap_action",
          config.tap_action || "more-info",
          [
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "none", label: "ed.entity.tap_none" }
          ]
        )}
          </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.media_player.layout_section"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.circular_gauge.layout_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderTextField("ed.circular_gauge.grid_rows", "grid_options.rows", gridOptions.rows, {
          type: "number",
          valueType: "number"
        })}
            ${this._renderTextField("ed.circular_gauge.grid_columns", "grid_options.columns", gridOptions.columns, {
          type: "number",
          valueType: "number"
        })}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.circular_gauge.visibility_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.circular_gauge.start_from_zero", "start_from_zero", config.start_from_zero !== false)}
            ${this._renderCheckboxField("ed.power_flow.show_header", "show_header", config.show_header !== false)}
            ${this._renderCheckboxField("ed.person.show_name", "show_name", config.show_name !== false)}
            ${this._renderCheckboxField("ed.circular_gauge.show_name_chip", "show_name_chip", config.show_name_chip !== false)}
            ${this._renderCheckboxField("ed.circular_gauge.show_icon", "show_icon", config.show_icon !== false)}
            ${this._renderCheckboxField("ed.circular_gauge.percentage_chip", "show_percentage_chip", config.show_percentage_chip === true)}
            ${this._renderCheckboxField("ed.circular_gauge.range_labels", "show_range_labels", config.show_range_labels !== false)}
            ${this._renderCheckboxField("ed.circular_gauge.bottom_icon_bubble", "show_bottom_icon_bubble", config.show_bottom_icon_bubble === true)}
            ${this._renderCheckboxField("ed.media_player.show_unavailable_badge", "show_unavailable_badge", config.show_unavailable_badge !== false)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.entity.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.haptics_section_hint"))}</div>
          </div>
          <div class="editor-grid">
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
          ]
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.animations_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.circular_gauge.animations_hint"))}</div>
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
                  ${this._renderTextField("ed.circular_gauge.dial_duration_ms", "animations.dial_duration", animations.dial_duration, {
          type: "number",
          valueType: "number"
        })}
                  ${this._renderTextField("ed.notifications.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, {
          type: "number",
          valueType: "number"
        })}
                  ${this._renderTextField("ed.weather.content_entrance_ms", "animations.content_duration", animations.content_duration, {
          type: "number",
          valueType: "number"
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.circular_gauge.styles_hint"))}</div>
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
                  ${this._renderTextField("ed.circular_gauge.entity_bubble_size", "styles.icon.size", config.styles.icon.size)}
                  ${this._renderColorField("ed.entity.style_main_bubble_bg", "styles.icon.background", config.styles.icon.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"
        })}
                  ${this._renderColorField("ed.circular_gauge.bubble_icon_color", "styles.icon.color", config.styles.icon.color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderTextField("ed.person.style_title_size", "styles.title_size", config.styles.title_size)}
                  ${this._renderTextField("ed.circular_gauge.value_size", "styles.value_size", config.styles.value_size)}
                  ${this._renderTextField("ed.circular_gauge.range_size", "styles.range_size", config.styles.range_size)}
                  ${this._renderTextField("ed.circular_gauge.name_chip_max_width", "styles.name_chip_max_width", config.styles.name_chip_max_width)}
                  ${this._renderTextField("ed.circular_gauge.dial_size", "styles.gauge.size", config.styles.gauge.size)}
                  ${this._renderTextField("ed.circular_gauge.dial_stroke", "styles.gauge.stroke", config.styles.gauge.stroke)}
                  ${this._renderTextField("ed.circular_gauge.thumb_size", "styles.gauge.thumb_size", config.styles.gauge.thumb_size)}
                  ${this._renderColorField("ed.circular_gauge.dial_background", "styles.gauge.background", config.styles.gauge.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 2%, transparent)"
        })}
                  ${this._renderColorField("ed.circular_gauge.min_tint", "styles.gauge.min_tint_color", config.styles.gauge.min_tint_color, {
          fallbackValue: DEFAULT_GAUGE_MIN_TINT_COLOR
        })}
                  ${this._renderColorField("ed.circular_gauge.max_tint", "styles.gauge.max_tint_color", config.styles.gauge.max_tint_color, {
          fallbackValue: DEFAULT_GAUGE_MAX_TINT_COLOR
        })}
                  ${this._renderColorField("ed.circular_gauge.fixed_gauge_color", "styles.gauge.foreground_color", config.styles.gauge.foreground_color, {
          fallbackValue: DEFAULT_GAUGE_MAX_TINT_COLOR
        })}
                  ${this._renderColorField("ed.circular_gauge.track_color", "styles.gauge.track_color", config.styles.gauge.track_color, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 24%, var(--ha-card-background))"
        })}
                  ${this._renderTextField("ed.person.style_chip_height", "styles.chip_height", config.styles.chip_height)}
                  ${this._renderTextField("ed.person.style_chip_font", "styles.chip_font_size", config.styles.chip_font_size)}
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
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity-picker"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="icon-picker"]').forEach((host) => this._mountIconPicker(host));
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaCircularGaugeCardEditor = NodaliaCircularGaugeCardEditor;
    return NodaliaCircularGaugeCardEditor;
  }

  // src/cards/circular-gauge/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaCircularGaugeCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaCircularGaugeCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Circular Gauge Card",
    description: "Tarjeta circular para sensores y valores numericos con estetica Nodalia.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_CIRCULAR_GAUGE__ = publicApi;
})();
