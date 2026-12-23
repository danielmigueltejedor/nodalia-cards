/* Generated from src/cards/weather. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

  // src/cards/weather/weather-constants.ts
  var CARD_TAG = "nodalia-weather-card";
  var EDITOR_TAG = "nodalia-weather-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };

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

  // src/cards/weather/weather-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var setByPath = utils.setByPath.bind(utils);
  var deleteByPath = utils.deleteByPath.bind(utils);
  var getByPath = utils.getByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var escapeSelectorValue = utils.escapeSelectorValue.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);
  var normalizeTextKey = utils.normalizeTextKey.bind(utils);

  // src/cards/weather/weather-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    icon: "",
    language: "auto",
    unit_system: "auto",
    temperature_unit: "auto",
    wind_speed_unit: "auto",
    tap_action: "more-info",
    hold_action: "more-info",
    double_tap_action: "none",
    show_condition: true,
    show_humidity_chip: true,
    show_wind_chip: true,
    show_pressure_chip: false,
    show_meteoalarm_chip: false,
    meteoalarm_entity: "binary_sensor.meteoalarm",
    show_forecast_details: false,
    show_forecast_toggle: true,
    forecast_view: "cards",
    forecast_type: "hourly",
    forecast_chart_labels: false,
    forecast_chart_color_enabled: false,
    forecast_chart_color_mode: "temperature",
    forecast_slots_hourly: 8,
    forecast_slots_daily: 5,
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      icon_animation: true,
      content_duration: 420,
      button_bounce_duration: 320
    },
    styles: {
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
        color: "var(--primary-text-color)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      title_size: "14px",
      temperature_size: "28px",
      condition_size: "13px"
    }
  };
  var STUB_CONFIG = {
    entity: "weather.casa",
    name: "Weather"
  };
  function normalizeConfig(rawConfig = {}) {
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, isObject(rawConfig) ? rawConfig : {});
    const norm = (value, fallback) => {
      const key = String(value ?? fallback).trim().toLowerCase();
      return key === "more-info" || key === "none" ? key : fallback;
    };
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      tap_action: norm(config.tap_action, "more-info"),
      hold_action: norm(config.hold_action, "more-info"),
      double_tap_action: norm(config.double_tap_action, "none"),
      styles: normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles)
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/shared/invoke-safely.ts
  function invokeSafely(action) {
    try {
      return { ok: true, value: action() };
    } catch {
      return { ok: false };
    }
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

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/shared/date-time-format.ts
  var CACHE_LIMIT = 48;
  var dateTimeFormatterCache = /* @__PURE__ */ new Map();
  function getDateTimeFormatter(locale, options) {
    const key = `${String(locale || "default")}|${JSON.stringify(options)}`;
    let formatter = dateTimeFormatterCache.get(key);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat(locale, options);
      dateTimeFormatterCache.set(key, formatter);
      if (dateTimeFormatterCache.size > CACHE_LIMIT) {
        const oldest = dateTimeFormatterCache.keys().next().value;
        if (oldest !== void 0) dateTimeFormatterCache.delete(oldest);
      }
    }
    return formatter;
  }

  // src/shared/weather-condition-icons.ts
  function trimEdgeUnderscores(value) {
    let start = 0;
    let end = value.length;
    while (start < end && value.charCodeAt(start) === 95) start += 1;
    while (end > start && value.charCodeAt(end - 1) === 95) end -= 1;
    return value.slice(start, end);
  }
  function weatherConditionIcon(value) {
    switch (trimEdgeUnderscores(String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_"))) {
      case "clear_night":
        return "mdi:weather-night";
      case "cloudy":
        return "mdi:weather-cloudy";
      case "exceptional":
        return "mdi:alert-circle-outline";
      case "fog":
        return "mdi:weather-fog";
      case "hail":
        return "mdi:weather-hail";
      case "lightning":
        return "mdi:weather-lightning";
      case "lightning_rainy":
        return "mdi:weather-lightning-rainy";
      case "partlycloudy":
        return "mdi:weather-partly-cloudy";
      case "pouring":
        return "mdi:weather-pouring";
      case "rainy":
        return "mdi:weather-rainy";
      case "snowy":
        return "mdi:weather-snowy";
      case "snowy_rainy":
        return "mdi:weather-snowy-rainy";
      case "sunny":
        return "mdi:weather-sunny";
      case "windy":
      case "windy_variant":
        return "mdi:weather-windy";
      default:
        return "mdi:weather-partly-cloudy";
    }
  }

  // src/cards/weather/weather-helpers.ts
  function dateFromUnknown(value) {
    if (value instanceof Date) return new Date(value.getTime());
    if (typeof value === "string" || typeof value === "number") return new Date(value);
    return new Date(Number.NaN);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("icon.background")) {
      return "color-mix(in srgb, var(--primary-text-color) 6%, transparent)";
    }
    if (normalizedField.endsWith("icon.color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function formatNumber(value) {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null) {
      return null;
    }
    if (Math.abs(numeric - Math.round(numeric)) < 0.05) {
      return String(Math.round(numeric));
    }
    return numeric.toFixed(1);
  }
  function formatCompactTemperature(value, unitLabel = "°") {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null) {
      return "";
    }
    return `${Math.round(numeric)}${unitLabel}`;
  }
  function normalizeForecastType(value) {
    return value === "daily" ? "daily" : "hourly";
  }
  function normalizeForecastView(value) {
    return String(value || "cards").toLowerCase() === "chart" ? "chart" : "cards";
  }
  function normalizeForecastChartColorMode(value) {
    return String(value || "").toLowerCase() === "condition" ? "condition" : "temperature";
  }
  function getTemperatureScaleColor(value) {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null) {
      return "var(--info-color, #71c0ff)";
    }
    const stops = [
      { value: -5, color: [22, 58, 143] },
      { value: 2, color: [43, 128, 211] },
      { value: 10, color: [74, 177, 126] },
      { value: 18, color: [238, 206, 76] },
      { value: 26, color: [231, 87, 53] },
      { value: 36, color: [140, 28, 28] }
    ];
    let lower = stops[0];
    let upper = stops[stops.length - 1];
    if (!lower || !upper) return "var(--info-color, #71c0ff)";
    for (const stop of stops) {
      if (numeric >= stop.value) {
        lower = stop;
      }
      if (numeric <= stop.value) {
        upper = stop;
        break;
      }
    }
    if (lower === upper) {
      return `rgb(${lower.color.join(", ")})`;
    }
    const progress = clamp((numeric - lower.value) / Math.max(upper.value - lower.value, 1), 0, 1);
    const channels = lower.color.map((channel, index) => Math.round(channel + ((upper.color[index] ?? channel) - channel) * progress));
    return `rgb(${channels.join(", ")})`;
  }
  function getForecastChartPointColor(value, mode, fallbackCondition) {
    const point = isObject(value) ? value : {};
    const item = isObject(point.item) ? point.item : {};
    if (mode === "condition") {
      return getConditionAccent(item.condition || fallbackCondition);
    }
    return getTemperatureScaleColor(point?.value);
  }
  function getWeatherSupportedFeature(state, feature) {
    return Boolean((Number(state?.attributes?.supported_features) || 0) & feature);
  }
  function getSupportedForecastTypes(state) {
    const types = [];
    if (getWeatherSupportedFeature(state, 2)) {
      types.push("hourly");
    }
    if (getWeatherSupportedFeature(state, 1)) {
      types.push("daily");
    }
    return types.length ? types : ["hourly", "daily"];
  }
  function formatForecastDateTime(value, type, locale) {
    const date = dateFromUnknown(value);
    if (Number.isNaN(date.getTime())) {
      return "";
    }
    const localeArg = locale && locale !== "auto" ? locale : void 0;
    if (type === "hourly") {
      return getDateTimeFormatter(localeArg, {
        hour: "2-digit",
        minute: "2-digit"
      }).format(date);
    }
    return getDateTimeFormatter(localeArg, {
      weekday: "short",
      day: "numeric"
    }).format(date);
  }
  function getForecastTemperatureValue(value, type) {
    const item = isObject(value) ? value : {};
    const temperature = parseFiniteNumericValue(item.temperature);
    if (temperature !== null) {
      return temperature;
    }
    if (type === "daily") {
      const low = parseFiniteNumericValue(item.templow);
      if (low !== null) {
        return low;
      }
    }
    return null;
  }
  function getForecastTemperatureSeriesValue(input, series) {
    const item = isObject(input) ? input : {};
    return parseFiniteNumericValue(series === "low" ? item.templow : item.temperature);
  }
  function getForecastPrecipitationLabel(value, unit = "") {
    const item = isObject(value) ? value : {};
    const probability = formatNumber(item?.precipitation_probability);
    if (probability) {
      return `${probability}%`;
    }
    const precipitation = formatNumber(item?.precipitation);
    if (precipitation) {
      return unit ? `${precipitation} ${unit}` : precipitation;
    }
    return "";
  }
  function getMeteoalarmAwarenessParts(state) {
    const rawLevel = String(state?.attributes?.awareness_level || "").trim();
    const parts = rawLevel.split(";").map((part) => part.trim()).filter(Boolean);
    return {
      color: parts[1] || "",
      label: parts[2] || parts[0] || "",
      level: parts[0] || ""
    };
  }
  function getMeteoalarmAccentColor(state) {
    if (!state) {
      return "var(--secondary-text-color)";
    }
    if (state.state !== "on") {
      return state.state === "off" ? "#61c97a" : "var(--secondary-text-color)";
    }
    const { color, level } = getMeteoalarmAwarenessParts(state);
    switch (normalizeTextKey(color || level)) {
      case "2":
      case "yellow":
      case "moderate":
        return "#f1c24c";
      case "3":
      case "orange":
      case "severe":
        return "#ff9b4a";
      case "4":
      case "red":
      case "high":
        return "#ff5f6d";
      default:
        return "var(--warning-color, #ff9b4a)";
    }
  }
  function formatMeteoalarmDate(value, hass, configLang) {
    const date = dateFromUnknown(value);
    if (Number.isNaN(date.getTime())) {
      return String(value || "").trim();
    }
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, configLang ?? "auto") ?? "en";
    const tag = window.NodaliaI18n?.localeTag?.(lang) || lang;
    return getDateTimeFormatter(tag, {
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      month: "short"
    }).format(date);
  }
  function translateMeteoalarmValue(value, hass, configLang) {
    if (window.NodaliaI18n?.translateMeteoalarmTerm) {
      return window.NodaliaI18n.translateMeteoalarmTerm(hass, configLang ?? "auto", value);
    }
    const text = String(value || "").trim();
    switch (normalizeTextKey(text)) {
      case "moderate":
        return "Moderate";
      case "severe":
        return "Severe";
      case "high":
        return "High";
      case "extreme":
        return "Extreme";
      case "minor":
        return "Minor";
      case "yellow":
        return "Yellow";
      case "orange":
        return "Orange";
      case "red":
        return "Red";
      case "green":
        return "Green";
      case "future":
        return "Future";
      case "immediate":
        return "Immediate";
      case "expected":
        return "Expected";
      case "past":
        return "Past";
      case "likely":
        return "Likely";
      case "observed":
        return "Observed";
      case "possible":
        return "Possible";
      case "unlikely":
        return "Unlikely";
      case "unknown":
        return "Unknown";
      case "met":
        return "Meteorological";
      case "monitor":
        return "Monitor";
      default:
        return text;
    }
  }
  function translateCondition(value, hass = null, configLang = null) {
    const h = hass ?? (typeof window !== "undefined" ? window.NodaliaI18n?.resolveHass?.(null) : null);
    if (window.NodaliaI18n?.translateWeatherCondition) {
      return window.NodaliaI18n.translateWeatherCondition(h, configLang ?? "auto", value);
    }
    switch (normalizeTextKey(value)) {
      case "clear_night":
        return "Clear";
      case "cloudy":
        return "Cloudy";
      case "exceptional":
        return "Exceptional";
      case "fog":
        return "Fog";
      case "hail":
        return "Hail";
      case "lightning":
        return "Thunderstorm";
      case "lightning_rainy":
        return "Thunderstorm with rain";
      case "partlycloudy":
        return "Partly cloudy";
      case "pouring":
        return "Pouring";
      case "rainy":
        return "Rainy";
      case "snowy":
        return "Snowy";
      case "snowy_rainy":
        return "Snowy rainy";
      case "sunny":
        return "Sunny";
      case "windy":
        return "Windy";
      case "windy_variant":
        return "Windy";
      default:
        return String(value || "").trim() || "Weather";
    }
  }
  function getConditionIconMotionClass(value) {
    switch (normalizeTextKey(value)) {
      case "rainy":
      case "pouring":
      case "lightning_rainy":
      case "snowy_rainy":
        return "weather-card__icon--rain-motion";
      case "snowy":
      case "hail":
        return "weather-card__icon--snow-motion";
      case "sunny":
        return "weather-card__icon--sun-motion";
      case "windy":
      case "windy_variant":
        return "weather-card__icon--wind-motion";
      case "cloudy":
      case "partlycloudy":
      case "fog":
        return "weather-card__icon--cloud-motion";
      case "lightning":
        return "weather-card__icon--storm-motion";
      default:
        return "";
    }
  }
  function getConditionAccent(value) {
    switch (normalizeTextKey(value)) {
      case "sunny":
        return "#ffd65b";
      case "clear_night":
        return "#7ea7ff";
      case "partlycloudy":
        return "#9fd1ff";
      case "cloudy":
        return "#8fa4b8";
      case "rainy":
      case "pouring":
      case "lightning_rainy":
        return "#59aef9";
      case "snowy":
      case "snowy_rainy":
      case "hail":
        return "#a9d8ff";
      case "fog":
        return "#9ca8b7";
      case "windy":
      case "windy_variant":
        return "#7dd7d0";
      case "lightning":
        return "#ffce6b";
      case "exceptional":
        return "#ff7a7a";
      default:
        return "var(--info-color, #71c0ff)";
    }
  }
  function getConditionReadableIconColor(value, accentColor = getConditionAccent(value)) {
    const key = normalizeTextKey(value || "");
    const accentWeight = key === "sunny" ? 66 : key === "lightning" || key === "exceptional" ? 70 : 76;
    return `color-mix(in srgb, ${accentColor} ${accentWeight}%, var(--primary-text-color))`;
  }
  function getForecastIconColor(accentColor, conditionValue = "") {
    return getConditionReadableIconColor(conditionValue, accentColor);
  }
  function getMetricReadableIconColor(accentColor) {
    return `color-mix(in srgb, ${accentColor} 72%, var(--primary-text-color))`;
  }
  function normalizeUnitSystem(value) {
    const normalized = normalizeTextKey(value);
    if (["metric", "eu", "europe", "european"].includes(normalized)) {
      return "metric";
    }
    if (["imperial", "us", "usa", "american"].includes(normalized)) {
      return "imperial";
    }
    return "auto";
  }
  function normalizeTemperatureUnitPreference(value) {
    const normalized = normalizeTextKey(value);
    if (["c", "celsius", "centigrade"].includes(normalized)) {
      return "c";
    }
    if (["f", "fahrenheit"].includes(normalized)) {
      return "f";
    }
    return "auto";
  }
  function normalizeWindUnitPreference(value) {
    const normalized = normalizeTextKey(value);
    if (["km_h", "kmh", "kph", "kilometers_per_hour", "kilometres_per_hour"].includes(normalized)) {
      return "kmh";
    }
    if (["mph", "miles_per_hour"].includes(normalized)) {
      return "mph";
    }
    return "auto";
  }
  function normalizeTemperatureUnitFromState(value) {
    const normalized = normalizeTextKey(value);
    if (normalized.includes("f")) {
      return "f";
    }
    return "c";
  }
  function normalizeWindUnitFromState(value) {
    const raw = String(value || "").trim().toLowerCase();
    if (!raw) {
      return "kmh";
    }
    if (raw.includes("mph")) {
      return "mph";
    }
    if (raw.includes("km")) {
      return "kmh";
    }
    if (raw.includes("m/s") || raw.includes("mps")) {
      return "ms";
    }
    return "kmh";
  }

  // src/cards/weather/weather-card.ts
  var weatherActionElement = (node) => (node instanceof HTMLElement || node instanceof SVGElement) && Boolean(node.dataset.weatherAction);
  var forecastRows = (value) => Array.isArray(value) ? value.filter((item) => isObject(item)) : [];
  var _lazyNodaliaWeatherCard;
  function loadNodaliaWeatherCard() {
    if (_lazyNodaliaWeatherCard) {
      return _lazyNodaliaWeatherCard;
    }
    class NodaliaWeatherCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["weather"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, { domains: ["weather"] });
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._entranceAnimationResetTimer = 0;
        this._forecastExpanded = false;
        this._activeForecastView = normalizeForecastView(DEFAULT_CONFIG.forecast_view);
        this._activeForecastType = normalizeForecastType(DEFAULT_CONFIG.forecast_type);
        this._forecastEvents = {};
        this._forecastSubscription = null;
        this._forecastSubscriptionKey = "";
        this._forecastConnection = null;
        this._forecastGeneration = 0;
        this._fallbackAnimationTimers = /* @__PURE__ */ new Set();
        this._animateForecastOnNextRender = false;
        this._meteoalarmPopupOpen = false;
        this._forecastPopup = null;
        this._forecastHoverPreview = null;
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
        this._onShadowPointerMove = this._onShadowPointerMove.bind(this);
        this._onShadowPointerLeave = this._onShadowPointerLeave.bind(this);
        this._onWindowKeyDown = (event) => {
          if (event.key !== "Escape" || !this._meteoalarmPopupOpen) {
            return;
          }
          event.preventDefault();
          this._meteoalarmPopupOpen = false;
          this._lastRenderSignature = "";
          this._render();
        };
        this._detachHostHold = () => {
        };
        this._suppressNextWeatherTap = false;
      }
      connectedCallback() {
        this._detachHostHold?.();
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const path = event.composedPath();
            if (path.some((node) => node instanceof HTMLElement && node.dataset?.weatherAction)) {
              return null;
            }
            return path.some((node) => node instanceof HTMLElement && node.dataset?.weatherCard === "root") ? "body" : null;
          },
          shouldBeginHold: () => {
            const action = String(this._config?.hold_action || "more-info");
            return action !== "none" && Boolean(this._getState());
          },
          onHold: () => {
            this._triggerHaptic();
            this._triggerPressAnimation(this.shadowRoot?.querySelector(".weather-card__content"));
            this._performHoldAction();
          },
          markHoldConsumedClick: () => {
            this._suppressNextWeatherTap = true;
            window.NodaliaUtils?.cancelCardZoneTap?.(this);
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextWeatherTap = false;
          }
        }) : () => {
        };
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
        this.shadowRoot?.addEventListener("pointermove", this._onShadowPointerMove);
        this.shadowRoot?.addEventListener("pointerleave", this._onShadowPointerLeave);
        window.addEventListener("keydown", this._onWindowKeyDown);
        this._animateContentOnNextRender = true;
        this._ensureForecastSubscription();
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      disconnectedCallback() {
        window.NodaliaUtils?.releaseModalFocus?.(this);
        this._detachHostHold?.();
        this._detachHostHold = () => {
        };
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
        this.shadowRoot?.removeEventListener("click", this._onShadowClick);
        this.shadowRoot?.removeEventListener("keydown", this._onShadowKeyDown);
        this.shadowRoot?.removeEventListener("pointermove", this._onShadowPointerMove);
        this.shadowRoot?.removeEventListener("pointerleave", this._onShadowPointerLeave);
        window.removeEventListener("keydown", this._onWindowKeyDown);
        if (this._entranceAnimationResetTimer) {
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._unsubscribeForecast();
        this._fallbackAnimationTimers.forEach((timer) => window.clearTimeout(timer));
        this._fallbackAnimationTimers.clear();
        this._suppressNextWeatherTap = false;
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
      }
      setConfig(config) {
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
        this._suppressNextWeatherTap = false;
        this._meteoalarmPopupOpen = false;
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._activeForecastType = normalizeForecastType(this._config.forecast_type);
        this._activeForecastView = normalizeForecastView(this._config.forecast_view);
        this._forecastExpanded = this._config.show_forecast_details === true;
        this._forecastEvents = {};
        this._forecastPopup = null;
        this._forecastHoverPreview = null;
        this._unsubscribeForecast();
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._render();
      }
      set hass(hass) {
        const user = `${Boolean(hass)}:${hass?.user?.id || ""}:${hass?.user?.is_admin === true}`;
        const changed = this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== user;
        this._contextConnection = hass?.connection;
        this._contextAuth = hass?.auth;
        this._contextUser = user;
        if (changed) {
          this._unsubscribeForecast();
          this._forecastEvents = {};
          this._forecastPopup = null;
          this._forecastHoverPreview = null;
          this._lastRenderSignature = "";
        }
        const nextSignature = this._getRenderSignature(hass);
        this._hass = hass;
        this._ensureForecastSubscription();
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        return this._config?.show_forecast_details === true ? 4 : 2;
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: 2,
          min_columns: 6
        };
      }
      _getState() {
        return this._hass?.states?.[this._config?.entity] || null;
      }
      _getRenderSignature(hass = this._hass) {
        const entityId = this._config?.entity || "";
        const state = entityId ? hass?.states?.[entityId] || null : null;
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          entityId,
          String(state?.state || ""),
          String(attrs.friendly_name || ""),
          String(attrs.icon || ""),
          Number(attrs.temperature ?? -1),
          Number(attrs.humidity ?? -1),
          Number(attrs.pressure ?? -1),
          Number(attrs.wind_speed ?? -1),
          String(attrs.temperature_unit || ""),
          String(attrs.wind_speed_unit || ""),
          String(attrs.pressure_unit || ""),
          String(attrs.precipitation_unit || ""),
          String(attrs.supported_features ?? ""),
          window.NodaliaI18n?.resolveLanguage?.(hass, this._config.language) || this._config.language,
          forecastRows(attrs.forecast).map((row) => ["datetime", "condition", "temperature", "templow", "humidity", "wind_speed", "wind_speed_unit", "precipitation", "precipitation_probability"].map((key) => String(row[key] ?? "")).join("|")).join(";"),
          normalizeUnitSystem(this._config?.unit_system),
          normalizeTemperatureUnitPreference(this._config?.temperature_unit),
          normalizeWindUnitPreference(this._config?.wind_speed_unit),
          Number(attrs.wind_bearing ?? -1),
          Number(attrs.visibility ?? -1),
          Number(attrs.precipitation ?? -1),
          this._config?.show_forecast_details === true,
          this._forecastExpanded,
          this._activeForecastView,
          this._activeForecastType,
          this._forecastPopup?.key || "",
          this._forecastHoverPreview?.key || "",
          String(this._forecastEvents?.[this._activeForecastType]?.forecast?.[0]?.datetime || ""),
          this._getMeteoalarmSignature(hass),
          this._meteoalarmPopupOpen
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "weather:", values }]);
        }
        return values.join("::");
      }
      _getMeteoalarmState(hass = this._hass) {
        const entityId = String(this._config?.meteoalarm_entity || "").trim();
        return entityId ? hass?.states?.[entityId] || null : null;
      }
      _getMeteoalarmSignature(hass = this._hass) {
        if (this._config?.show_meteoalarm_chip !== true) {
          return "";
        }
        const state = this._getMeteoalarmState(hass);
        const attrs = state?.attributes || {};
        return [
          String(this._config?.meteoalarm_entity || ""),
          String(state?.state || ""),
          String(attrs.awareness_level || ""),
          String(attrs.awareness_type || ""),
          String(attrs.event || ""),
          String(attrs.expires || ""),
          String(attrs.headline || ""),
          String(attrs.severity || ""),
          String(attrs.description || ""),
          String(attrs.instruction || ""),
          String(attrs.onset || ""),
          String(attrs.effective || ""),
          String(attrs.urgency || ""),
          String(attrs.certainty || "")
        ].join("|");
      }
      _unsubscribeForecast() {
        ++this._forecastGeneration;
        const subscription = this._forecastSubscription;
        this._forecastSubscription = null;
        this._forecastSubscriptionKey = "";
        this._forecastConnection = null;
        subscription?.then((unsubscribe) => {
          if (typeof unsubscribe === "function") unsubscribe();
        }).catch(() => {
        });
      }
      _ensureForecastSubscription() {
        const hass = this._hass;
        const connection = hass?.connection;
        if (!this.isConnected || !hass || !this._config.entity || this._config.show_forecast_details !== true) {
          this._unsubscribeForecast();
          return;
        }
        const state = hass.states[this._config.entity];
        if (!state) {
          this._unsubscribeForecast();
          return;
        }
        const supportedTypes = getSupportedForecastTypes(state);
        const forecastType = supportedTypes.includes(this._activeForecastType) ? this._activeForecastType : supportedTypes[0] || "daily";
        this._activeForecastType = forecastType;
        const subscriptionKey = `${this._config.entity}:${forecastType}`;
        if (subscriptionKey === this._forecastSubscriptionKey && connection === this._forecastConnection && this._forecastSubscription) return;
        this._unsubscribeForecast();
        if (!connection?.subscribeMessage) return;
        const generation = this._forecastGeneration;
        this._forecastSubscriptionKey = subscriptionKey;
        this._forecastConnection = connection;
        const onFailure = () => {
          if (generation === this._forecastGeneration) {
            this._forecastSubscription = null;
            this._forecastSubscriptionKey = "";
            this._forecastConnection = null;
          }
        };
        const started = invokeSafely(() => connection.subscribeMessage((event) => {
          if (!this.isConnected || generation !== this._forecastGeneration || this._hass?.connection !== connection) return;
          if (!isObject(event) || !Array.isArray(event.forecast)) return;
          this._forecastEvents = { ...this._forecastEvents, [forecastType]: { forecast: forecastRows(event.forecast) } };
          this._animateForecastOnNextRender = true;
          this._lastRenderSignature = "";
          this._render();
        }, { type: "weather/subscribe_forecast", entity_id: this._config.entity, forecast_type: forecastType }));
        if (!started.ok || started.value === void 0) {
          onFailure();
        } else {
          this._forecastSubscription = started.value;
          void started.value.catch(onFailure);
        }
      }
      _getTitle(state) {
        const customName = String(this._config?.name || "").trim();
        if (customName) {
          return customName;
        }
        const friendlyName = String(state?.attributes?.friendly_name || "").trim();
        return friendlyName || "Weather";
      }
      _getIcon(state) {
        const customIcon = String(this._config?.icon || "").trim();
        if (customIcon) {
          return customIcon;
        }
        return weatherConditionIcon(state?.state);
      }
      _getAccentColor(state) {
        return getConditionAccent(state?.state);
      }
      _formatTemperature(state) {
        const prefs = this._getUnitPreferences(state);
        const converted = this._convertTemperatureValue(
          state?.attributes?.temperature,
          prefs.sourceTemperatureUnit,
          prefs.targetTemperatureUnit
        );
        const value = formatNumber(converted);
        if (!value) {
          return "--";
        }
        return `${value}${this._temperatureUnitLabel(prefs.targetTemperatureUnit)}`;
      }
      _formatHumidity(state) {
        const value = formatNumber(state?.attributes?.humidity);
        return value ? `${value}%` : null;
      }
      _formatWind(state) {
        const prefs = this._getUnitPreferences(state);
        const converted = this._convertWindSpeedValue(
          state?.attributes?.wind_speed,
          prefs.sourceWindUnit,
          prefs.targetWindUnit
        );
        const value = formatNumber(converted);
        if (!value) {
          return null;
        }
        return `${value} ${this._windUnitLabel(prefs.targetWindUnit)}`;
      }
      _formatPressure(state) {
        const value = formatNumber(state?.attributes?.pressure);
        const unit = String(state?.attributes?.pressure_unit || "").trim();
        if (!value) {
          return null;
        }
        return unit ? `${value} ${unit}` : value;
      }
      _getUnitPreferences(state) {
        const attrs = state?.attributes || {};
        const unitSystem = normalizeUnitSystem(this._config?.unit_system);
        let temperaturePreference = normalizeTemperatureUnitPreference(this._config?.temperature_unit);
        let windPreference = normalizeWindUnitPreference(this._config?.wind_speed_unit);
        if (temperaturePreference === "auto" && unitSystem !== "auto") {
          temperaturePreference = unitSystem === "imperial" ? "f" : "c";
        }
        if (windPreference === "auto" && unitSystem !== "auto") {
          windPreference = unitSystem === "imperial" ? "mph" : "kmh";
        }
        const sourceTemperatureUnit = normalizeTemperatureUnitFromState(attrs.temperature_unit);
        const sourceWindUnit = normalizeWindUnitFromState(attrs.wind_speed_unit);
        return {
          sourceTemperatureUnit,
          sourceWindUnit,
          targetTemperatureUnit: temperaturePreference === "auto" ? sourceTemperatureUnit : temperaturePreference,
          targetWindUnit: windPreference === "auto" ? sourceWindUnit === "ms" ? "kmh" : sourceWindUnit : windPreference
        };
      }
      _temperatureUnitLabel(unit) {
        return unit === "f" ? "°F" : "°C";
      }
      _windUnitLabel(unit) {
        return unit === "mph" ? "mph" : "km/h";
      }
      _convertTemperatureValue(value, fromUnit, toUnit) {
        const numeric = parseFiniteNumericValue(value);
        if (numeric === null) {
          return null;
        }
        if (fromUnit === toUnit) {
          return numeric;
        }
        if (fromUnit === "f" && toUnit === "c") {
          return (numeric - 32) * (5 / 9);
        }
        if (fromUnit === "c" && toUnit === "f") {
          return numeric * (9 / 5) + 32;
        }
        return numeric;
      }
      _convertWindSpeedValue(value, fromUnit, toUnit) {
        const numeric = parseFiniteNumericValue(value);
        if (numeric === null) {
          return null;
        }
        if (fromUnit === toUnit) {
          return numeric;
        }
        let kmh = numeric;
        if (fromUnit === "mph") {
          kmh = numeric * 1.609344;
        } else if (fromUnit === "ms") {
          kmh = numeric * 3.6;
        }
        if (toUnit === "mph") {
          return kmh * 0.621371192;
        }
        return kmh;
      }
      _formatForecastTemperature(item, type, targetTemperatureUnit) {
        const sourceUnit = normalizeTemperatureUnitFromState(this._getState()?.attributes?.temperature_unit);
        const high = formatNumber(this._convertTemperatureValue(
          getForecastTemperatureSeriesValue(item, "high"),
          sourceUnit,
          targetTemperatureUnit
        ));
        const low = formatNumber(this._convertTemperatureValue(
          getForecastTemperatureSeriesValue(item, "low"),
          sourceUnit,
          targetTemperatureUnit
        ));
        if (!high) {
          return "--";
        }
        const unitLabel = this._temperatureUnitLabel(targetTemperatureUnit);
        if (type === "daily" && low) {
          return `${high}${unitLabel} / ${low}${unitLabel}`;
        }
        return `${high}${unitLabel}`;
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
        if (haptics.fallback_vibrate && typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          const patterns = HAPTIC_PATTERNS;
          navigator.vibrate(patterns[style] || HAPTIC_PATTERNS.selection);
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
      _getAnimationSettings() {
        const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          iconAnimation: configuredAnimations.icon_animation !== false,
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
      _performWeatherCardAction(actionKind) {
        const key = actionKind === "hold" ? "hold_action" : actionKind === "double_tap" ? "double_tap_action" : "tap_action";
        const action = String(this._config?.[key] || "more-info");
        if (action === "none") {
          return;
        }
        this._triggerHaptic();
        if (action === "more-info") {
          fireEvent(this, "hass-more-info", {
            entityId: this._config.entity
          });
        }
      }
      _performTapAction() {
        this._performWeatherCardAction("tap");
      }
      _performHoldAction() {
        this._performWeatherCardAction("hold");
      }
      _performDoubleTapAction() {
        this._performWeatherCardAction("double_tap");
      }
      _getForecastPointOverlayPosition(actionButton, width, height) {
        const chartElement = actionButton.closest?.(".weather-card__forecast-chart");
        const pointElement = actionButton.querySelector?.(".weather-card__forecast-chart-point");
        const bounds = (pointElement instanceof Element ? pointElement : actionButton).getBoundingClientRect();
        const chartBounds = chartElement instanceof Element ? chartElement.getBoundingClientRect() : { left: 0, top: 0, width: width + 24, height: height + 24 };
        const pointerX = bounds.left + bounds.width / 2 - chartBounds.left;
        const pointerY = bounds.top + bounds.height / 2 - chartBounds.top;
        const safeHalfWidth = Math.min(width / 2, Math.max(chartBounds.width / 2 - 10, 0));
        const left = clamp(pointerX, safeHalfWidth + 10, Math.max(safeHalfWidth + 10, chartBounds.width - safeHalfWidth - 10));
        const vertical = pointerY < Math.min(height + 12, 58) ? "below" : "above";
        const top = vertical === "below" ? pointerY + 14 : pointerY - 14;
        return {
          left: `${Math.round(left)}px`,
          top: `${Math.round(top)}px`,
          vertical
        };
      }
      _setForecastPopupFromPoint(actionButton, options = {}) {
        if (!(actionButton instanceof Element)) {
          return;
        }
        const forecastType = normalizeForecastType(actionButton.dataset.forecastType);
        const series = String(actionButton.dataset.forecastSeries || "high");
        const index = Number(actionButton.dataset.forecastIndex);
        const key = `${forecastType}:${series}:${index}`;
        const shouldToggle = options.toggle === true;
        if (!shouldToggle && this._forecastPopup?.key === key) {
          return;
        }
        if (shouldToggle && this._forecastPopup?.key === key) {
          this._forecastPopup = null;
          this._forecastHoverPreview = null;
          this._lastRenderSignature = "";
          this._render();
          return;
        }
        const popupWidth = 206;
        const popupHeight = forecastType === "daily" ? 194 : 166;
        const position = this._getForecastPointOverlayPosition(actionButton, popupWidth, popupHeight);
        this._forecastPopup = {
          key,
          forecastType,
          index,
          left: position.left,
          series,
          top: position.top,
          vertical: position.vertical
        };
        this._forecastHoverPreview = null;
        this._lastRenderSignature = "";
        this._render();
      }
      _setForecastHoverPreviewFromPoint(actionButton) {
        if (!(actionButton instanceof Element) || this._forecastPopup) {
          return;
        }
        const forecastType = normalizeForecastType(actionButton.dataset.forecastType);
        const series = String(actionButton.dataset.forecastSeries || "high");
        const index = Number(actionButton.dataset.forecastIndex);
        const key = `${forecastType}:${series}:${index}`;
        if (this._forecastHoverPreview?.key === key) {
          return;
        }
        const previewWidth = forecastType === "daily" ? 190 : 168;
        const position = this._getForecastPointOverlayPosition(actionButton, previewWidth, 48);
        this._forecastHoverPreview = {
          key,
          forecastType,
          index,
          left: position.left,
          series,
          top: position.top,
          vertical: position.vertical
        };
        this._lastRenderSignature = "";
        this._render();
      }
      _clearForecastHoverPreview() {
        if (!this._forecastHoverPreview) {
          return;
        }
        this._forecastHoverPreview = null;
        this._lastRenderSignature = "";
        this._render();
      }
      _onShadowPointerMove(event) {
        if (!(event instanceof PointerEvent)) return;
        if (event.pointerType && event.pointerType !== "mouse") {
          return;
        }
        const actionButton = event.composedPath().find((node) => weatherActionElement(node) && node.dataset.weatherAction === "open-forecast-point");
        if (!actionButton) {
          this._clearForecastHoverPreview();
          return;
        }
        this._setForecastHoverPreviewFromPoint(actionButton);
      }
      _onShadowPointerLeave() {
        this._clearForecastHoverPreview();
      }
      _onShadowKeyDown(event) {
        if (!(event instanceof KeyboardEvent)) return;
        if (event.key === "Escape" && this._forecastPopup) {
          event.preventDefault();
          this._forecastPopup = null;
          this._forecastHoverPreview = null;
          this._lastRenderSignature = "";
          this._render();
          return;
        }
        if (window.NodaliaUtils?.isKeyboardActivationEvent?.(event)) this._onShadowClick(event);
      }
      _onShadowClick(event) {
        const actionButton = event.composedPath().find(weatherActionElement);
        if (actionButton) {
          event.preventDefault();
          event.stopPropagation();
          if (actionButton.dataset.weatherAction === "noop") {
            return;
          }
          this._triggerHaptic("selection");
          if (actionButton.dataset.weatherAction === "toggle-forecast") {
            this._forecastExpanded = !this._forecastExpanded;
            this._forecastHoverPreview = null;
            this._ensureForecastSubscription();
            this._lastRenderSignature = "";
            this._render();
          } else if (actionButton.dataset.weatherAction === "set-forecast-type") {
            this._activeForecastType = normalizeForecastType(actionButton.dataset.forecastType);
            this._animateForecastOnNextRender = true;
            this._forecastPopup = null;
            this._forecastHoverPreview = null;
            this._ensureForecastSubscription();
            this._lastRenderSignature = "";
            this._render();
          } else if (actionButton.dataset.weatherAction === "set-forecast-view") {
            this._activeForecastView = normalizeForecastView(actionButton.dataset.forecastView);
            this._animateForecastOnNextRender = true;
            this._forecastPopup = null;
            this._forecastHoverPreview = null;
            this._lastRenderSignature = "";
            this._render();
          } else if (actionButton.dataset.weatherAction === "open-forecast-point") {
            this._setForecastPopupFromPoint(actionButton, { toggle: true });
          } else if (actionButton.dataset.weatherAction === "close-forecast-popup") {
            this._forecastPopup = null;
            this._forecastHoverPreview = null;
            this._lastRenderSignature = "";
            this._render();
          } else if (actionButton.dataset.weatherAction === "open-meteoalarm") {
            this._meteoalarmPopupOpen = true;
            this._lastRenderSignature = "";
            this._render();
          } else if (actionButton.dataset.weatherAction === "close-meteoalarm") {
            this._meteoalarmPopupOpen = false;
            this._lastRenderSignature = "";
            this._render();
          }
          return;
        }
        const card = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.weatherCard === "root");
        if (!card) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        if (this._suppressNextWeatherTap) {
          this._suppressNextWeatherTap = false;
          return;
        }
        const tapAction = String(this._config?.tap_action || "more-info");
        const doubleAction = String(this._config?.double_tap_action || "none");
        const runTap = () => {
          if (tapAction === "none") {
            return;
          }
          this._triggerPressAnimation(this.shadowRoot?.querySelector(".weather-card__content"));
          this._triggerPressAnimation(this.shadowRoot?.querySelector(".weather-card__icon"));
          this._performTapAction();
        };
        const runDouble = () => {
          if (doubleAction === "none") {
            return;
          }
          this._triggerPressAnimation(this.shadowRoot?.querySelector(".weather-card__content"));
          this._triggerPressAnimation(this.shadowRoot?.querySelector(".weather-card__icon"));
          this._performDoubleTapAction();
        };
        if (doubleAction !== "none" && typeof window.NodaliaUtils?.scheduleCardZoneTap === "function") {
          window.NodaliaUtils.scheduleCardZoneTap(this, {
            zone: "body",
            onSingle: runTap,
            onDouble: runDouble
          });
          return;
        }
        runTap();
      }
      _renderChip(icon, label, accentColor, iconColor = getMetricReadableIconColor(accentColor)) {
        if (!label) {
          return "";
        }
        return `
      <div class="weather-card__chip" style="--chip-accent:${escapeHtml(accentColor)}; --chip-icon-color:${escapeHtml(iconColor)};">
        <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
        <span>${escapeHtml(label)}</span>
      </div>
    `;
      }
      _renderMeteoalarmChip() {
        if (this._config?.show_meteoalarm_chip !== true) {
          return "";
        }
        const state = this._getMeteoalarmState();
        const attrs = state?.attributes || {};
        const accentColor = getMeteoalarmAccentColor(state);
        const isActive = state?.state === "on";
        const awareness = getMeteoalarmAwarenessParts(state);
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const langCfg = this._config?.language ?? "auto";
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, langCfg) ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.weatherCard;
        const meteoalarm = isObject(pack) ? pack.meteoalarm : void 0;
        const wm = isObject(meteoalarm) ? meteoalarm : {};
        const ev = String(attrs.event || "").trim();
        const headline = String(attrs.headline || "").trim();
        const awareLabel = String(awareness.label || "").trim();
        const label = !isActive ? state?.state === "off" ? wm?.noAlerts || "No alerts" : wm?.name || "Meteoalarm" : ev ? ev : headline ? headline : awareLabel ? translateMeteoalarmValue(awareLabel, hass, langCfg) : wm?.alertFallback || "Alert";
        return `
      <button
        type="button"
        class="weather-card__chip weather-card__chip--button weather-card__chip--meteoalarm ${isActive ? "weather-card__chip--alert-active" : ""}"
        style="--chip-accent:${escapeHtml(accentColor)};"
        data-weather-action="open-meteoalarm"
        title="${escapeHtml(label)}"
      >
        <ha-icon icon="${isActive ? "mdi:alert" : "mdi:shield-check"}"></ha-icon>
        <span>${escapeHtml(label)}</span>
      </button>
    `;
      }
      _renderMeteoalarmChipRow(shouldAnimateEntrance) {
        const chipMarkup = this._renderMeteoalarmChip();
        if (!chipMarkup) {
          return "";
        }
        return `<div class="weather-card__alert-row ${shouldAnimateEntrance ? "weather-card__alert-row--entering" : ""}">${chipMarkup}</div>`;
      }
      _renderMeteoalarmPopup() {
        if (!this._meteoalarmPopupOpen || this._config?.show_meteoalarm_chip !== true) {
          return "";
        }
        const state = this._getMeteoalarmState();
        const attrs = state?.attributes || {};
        const accentColor = getMeteoalarmAccentColor(state);
        const awareness = getMeteoalarmAwarenessParts(state);
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const langCfg = this._config?.language ?? "auto";
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, langCfg) ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.weatherCard;
        const meteoalarm = isObject(pack) ? pack.meteoalarm : void 0;
        const wm = isObject(meteoalarm) ? meteoalarm : {};
        const title = state?.state === "on" ? String(attrs.headline || attrs.event || wm?.weatherAlert || "Weather alert").trim() : state?.state === "off" ? wm?.noWeatherAlerts || "No weather alerts" : wm?.name || "Meteoalarm";
        const rows = [
          [wm?.level || "Level", translateMeteoalarmValue(awareness.label || attrs.severity || "", hass, langCfg)],
          [wm?.type || "Type", attrs.event || attrs.awareness_type || ""],
          [wm?.start || "Start", formatMeteoalarmDate(attrs.onset || attrs.effective, hass, langCfg)],
          [wm?.end || "End", formatMeteoalarmDate(attrs.expires, hass, langCfg)],
          [wm?.severity || "Severity", translateMeteoalarmValue(attrs.severity || "", hass, langCfg)],
          [wm?.urgency || "Urgency", translateMeteoalarmValue(attrs.urgency || "", hass, langCfg)],
          [wm?.certainty || "Certainty", translateMeteoalarmValue(attrs.certainty || "", hass, langCfg)]
        ].filter(([, value]) => String(value || "").trim());
        const description = String(attrs.description || "").trim();
        const instruction = String(attrs.instruction || "").trim();
        return `
      <div class="weather-alert-backdrop" data-weather-action="close-meteoalarm">
        <section class="weather-alert-panel" style="--alert-accent:${escapeHtml(accentColor)};" data-weather-action="noop" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
          <div class="weather-alert-panel__header">
            <div class="weather-alert-panel__icon">
              <ha-icon icon="${state?.state === "on" ? "mdi:alert" : "mdi:shield-check"}"></ha-icon>
            </div>
            <div class="weather-alert-panel__copy">
              <div class="weather-alert-panel__eyebrow">${escapeHtml(wm?.name || "Meteoalarm")}</div>
              <div class="weather-alert-panel__title">${escapeHtml(title)}</div>
            </div>
            <button type="button" class="weather-alert-panel__close" data-weather-action="close-meteoalarm" aria-label="${escapeHtml(wm?.close || "Close")}">
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          ${rows.length ? `<div class="weather-alert-panel__rows">${rows.map(([label, value]) => `
                <div class="weather-alert-panel__row">
                  <span>${escapeHtml(label)}</span>
                  <strong>${escapeHtml(value)}</strong>
                </div>
              `).join("")}</div>` : ""}
          ${description ? `<div class="weather-alert-panel__section"><h3>${escapeHtml(wm?.descriptionTitle || "Descripcion")}</h3><p>${escapeHtml(description)}</p></div>` : ""}
          ${instruction ? `<div class="weather-alert-panel__section"><h3>${escapeHtml(wm?.instructionsTitle || "Instrucciones")}</h3><p>${escapeHtml(instruction)}</p></div>` : ""}
        </section>
      </div>
    `;
      }
      _getForecastItems(type, state) {
        const eventForecast = this._forecastEvents?.[type]?.forecast;
        if (Array.isArray(eventForecast)) {
          return eventForecast;
        }
        const legacyForecast = state?.attributes?.forecast;
        return forecastRows(legacyForecast);
      }
      _renderForecastChart(items, type, state, forecastLocale = void 0, unitPrefs = null) {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const cfgLang = this._config?.language ?? "auto";
        const wf = (key) => window.NodaliaI18n?.translateWeatherForecastUi ? window.NodaliaI18n.translateWeatherForecastUi(hass, cfgLang, key) : "";
        const sourcePoints = items.map((item, index) => ({ index, item })).filter((point) => Number.isFinite(getForecastTemperatureValue(point.item, type)));
        if (sourcePoints.length < 2) {
          const emptyChart = wf("chartInsufficientData") || "Not enough data to display the chart.";
          return `<div class="weather-card__forecast-empty">${escapeHtml(emptyChart)}</div>`;
        }
        const hasDailyLow = type === "daily" && sourcePoints.some((point) => parseFiniteNumericValue(point.item.templow) !== null);
        const rawHighPoints = sourcePoints.map((point) => ({
          ...point,
          value: getForecastTemperatureSeriesValue(point.item, "high")
        })).filter((point) => point.value !== null && Number.isFinite(point.value));
        const rawLowPoints = hasDailyLow ? sourcePoints.map((point) => ({
          ...point,
          value: getForecastTemperatureSeriesValue(point.item, "low")
        })).filter((point) => point.value !== null && Number.isFinite(point.value)) : [];
        const highPoints = rawHighPoints.length >= 2 ? rawHighPoints : rawLowPoints;
        const lowPoints = rawHighPoints.length >= 2 ? rawLowPoints : [];
        if (highPoints.length < 2) {
          const emptyChart = wf("chartInsufficientData") || "Not enough data to display the chart.";
          return `<div class="weather-card__forecast-empty">${escapeHtml(emptyChart)}</div>`;
        }
        const showChartLabels = this._config?.forecast_chart_labels === true;
        const values = [...highPoints, ...lowPoints].map((point) => point.value);
        const minValue = Math.min(...values);
        const maxValue = Math.max(...values);
        const valueRange = Math.max(maxValue - minValue, 1);
        const width = showChartLabels ? 640 : 820;
        const height = showChartLabels ? 150 : 102;
        const padding = showChartLabels ? { top: 24, right: 16, bottom: 56, left: 16 } : { top: 12, right: 5, bottom: 12, left: 5 };
        const plotWidth = width - padding.left - padding.right;
        const plotHeight = height - padding.top - padding.bottom;
        const dateLabelY = height - 10;
        const lowLabelY = dateLabelY - 18;
        const getCoordinates = (points) => points.map((point, pointIndex) => {
          const x = padding.left + (points.length === 1 ? plotWidth / 2 : plotWidth * pointIndex / (points.length - 1));
          const y = padding.top + plotHeight - (point.value - minValue) / valueRange * plotHeight;
          return {
            ...point,
            x,
            y
          };
        });
        const highCoordinates = getCoordinates(highPoints);
        const lowCoordinates = getCoordinates(lowPoints);
        const pathFromCoordinates = (coordinates) => coordinates.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
        const smoothPathFromCoordinates = (coordinates) => {
          if (coordinates.length < 3) {
            return pathFromCoordinates(coordinates);
          }
          return coordinates.reduce((path, point, index) => {
            if (index === 0) {
              return `M ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
            }
            const previous = coordinates[index - 1];
            if (!previous) return path;
            const controlOffset = Math.max(18, Math.min(54, (point.x - previous.x) * 0.42));
            return `${path} C ${(previous.x + controlOffset).toFixed(1)} ${previous.y.toFixed(1)} ${(point.x - controlOffset).toFixed(1)} ${point.y.toFixed(1)} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
          }, "");
        };
        const highPath = smoothPathFromCoordinates(highCoordinates);
        const lowPath = smoothPathFromCoordinates(lowCoordinates);
        const firstHigh = highCoordinates[0], lastHigh = highCoordinates[highCoordinates.length - 1];
        if (!firstHigh || !lastHigh) return "";
        const firstLow = lowCoordinates[0], lastLow = lowCoordinates[lowCoordinates.length - 1];
        const areaPath = `${highPath} L ${lastHigh.x.toFixed(1)} ${height - padding.bottom} L ${firstHigh.x.toFixed(1)} ${height - padding.bottom} Z`;
        const lowAreaPath = lowPath && firstLow && lastLow ? `${lowPath} L ${lastLow.x.toFixed(1)} ${height - padding.bottom} L ${firstLow.x.toFixed(1)} ${height - padding.bottom} Z` : "";
        const chartAccent = getConditionAccent(state?.state);
        const chartFillId = `weather-chart-fill-${type}`;
        const colorChartEnabled = this._config?.forecast_chart_color_enabled === true;
        const colorChartMode = normalizeForecastChartColorMode(this._config?.forecast_chart_color_mode);
        const highGradientId = `weather-chart-line-${type}-high`;
        const lowGradientId = `weather-chart-line-${type}-low`;
        const lowFillId = `weather-chart-fill-${type}-low`;
        const highFillMaskId = `weather-chart-fill-mask-${type}-high`;
        const lowFillMaskId = `weather-chart-fill-mask-${type}-low`;
        const prefs = unitPrefs || this._getUnitPreferences(state);
        const unitLabel = this._temperatureUnitLabel(prefs.targetTemperatureUnit);
        const precipitationUnit = String(state?.attributes?.precipitation_unit || "").trim();
        const allCoordinates = [
          ...highCoordinates.map((point) => ({ ...point, series: "high" })),
          ...lowCoordinates.map((point) => ({ ...point, series: "low" }))
        ];
        const renderGradientStops = (coordinates, opacity = "") => coordinates.map((point, index) => {
          const offset = coordinates.length <= 1 ? 0 : index / (coordinates.length - 1) * 100;
          const color = getForecastChartPointColor(point, colorChartMode, state?.state);
          return `<stop offset="${offset.toFixed(2)}%" stop-color="${escapeHtml(color)}"${opacity ? ` stop-opacity="${opacity}"` : ""}></stop>`;
        }).join("");
        const popupPoint = allCoordinates.find((point) => this._forecastPopup?.forecastType === type && this._forecastPopup?.series === point.series && this._forecastPopup?.index === point.index);
        const hoverPreviewPoint = allCoordinates.find((point) => this._forecastHoverPreview?.forecastType === type && this._forecastHoverPreview?.series === point.series && this._forecastHoverPreview?.index === point.index);
        const popupMarkup = popupPoint ? (() => {
          const item = popupPoint.item || {};
          const conditionValue = item?.condition || state?.state;
          const accent = getConditionAccent(conditionValue);
          const iconColor = getForecastIconColor(accent, conditionValue);
          const precipitationLabel = getForecastPrecipitationLabel(item, precipitationUnit);
          const highLabel = formatNumber(this._convertTemperatureValue(
            getForecastTemperatureSeriesValue(item, "high"),
            prefs.sourceTemperatureUnit,
            prefs.targetTemperatureUnit
          ));
          const lowLabel = formatNumber(this._convertTemperatureValue(
            getForecastTemperatureSeriesValue(item, "low"),
            prefs.sourceTemperatureUnit,
            prefs.targetTemperatureUnit
          ));
          const humidityLabel = formatNumber(item?.humidity);
          const windLabel = formatNumber(this._convertWindSpeedValue(
            item?.wind_speed,
            normalizeWindUnitFromState(state?.attributes?.wind_speed_unit || item?.wind_speed_unit || ""),
            prefs.targetWindUnit
          ));
          const windUnit = this._windUnitLabel(prefs.targetWindUnit);
          const popupRows = [
            type === "daily" && highLabel ? [wf("maxLabel") || "High", `${highLabel}${unitLabel}`] : null,
            type === "daily" && lowLabel ? [wf("minLabel") || "Low", `${lowLabel}${unitLabel}`] : null,
            type !== "daily" ? [wf("temperatureLabel") || "Temperature", `${formatNumber(this._convertTemperatureValue(popupPoint.value, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit))}${unitLabel}`] : null,
            precipitationLabel ? [wf("rainLabel") || "Rain", precipitationLabel] : null,
            humidityLabel ? [wf("humidityLabel") || "Humidity", `${humidityLabel}%`] : null,
            windLabel ? [wf("windLabel") || "Wind", windUnit ? `${windLabel} ${windUnit}` : windLabel] : null
          ].filter((row) => row !== null);
          const vertical = this._forecastPopup?.vertical === "below" ? "below" : "above";
          const popupLeft = this._forecastPopup?.left || "50%";
          const popupTop = this._forecastPopup?.top || "50%";
          return `
        <div
          class="weather-card__forecast-popup weather-card__forecast-popup--${vertical}"
          style="--forecast-accent:${escapeHtml(accent)}; --forecast-icon-color:${escapeHtml(iconColor)}; --forecast-popup-left:${escapeHtml(popupLeft)}; --forecast-popup-top:${escapeHtml(popupTop)};"
          data-weather-action="noop"
        >
          <button type="button" class="weather-card__forecast-popup-close" data-weather-action="close-forecast-popup" aria-label="${escapeHtml(wf("closeDetail") || "Close detail")}">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
          <div class="weather-card__forecast-popup-time">${escapeHtml(formatForecastDateTime(item?.datetime, type, forecastLocale))}</div>
          <div class="weather-card__forecast-popup-main">
            <ha-icon icon="${escapeHtml(weatherConditionIcon(item?.condition || state?.state))}"></ha-icon>
            <span>${escapeHtml(translateCondition(item?.condition || "", this._hass, this._config?.language ?? "auto"))}</span>
          </div>
          <div class="weather-card__forecast-popup-rows">
            ${popupRows.map(([label, value]) => `
              <div>
                <span>${escapeHtml(label)}</span>
                <strong>${escapeHtml(value)}</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `;
        })() : "";
        const hoverPreviewMarkup = hoverPreviewPoint ? (() => {
          const item = hoverPreviewPoint.item || {};
          const conditionValue = item?.condition || state?.state;
          const accent = getConditionAccent(conditionValue);
          const iconColor = getForecastIconColor(accent, conditionValue);
          const vertical = this._forecastHoverPreview?.vertical === "below" ? "below" : "above";
          const left = this._forecastHoverPreview?.left || "50%";
          const top = this._forecastHoverPreview?.top || "50%";
          const highValue = getForecastTemperatureSeriesValue(item, "high");
          const lowValue = getForecastTemperatureSeriesValue(item, "low");
          const convertedHigh = this._convertTemperatureValue(highValue, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit);
          const convertedLow = this._convertTemperatureValue(lowValue, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit);
          const convertedHover = this._convertTemperatureValue(hoverPreviewPoint.value, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit);
          const temperatureLabel = type === "daily" && Number.isFinite(convertedHigh) && Number.isFinite(convertedLow) ? `${formatCompactTemperature(convertedHigh, unitLabel)} / ${formatCompactTemperature(convertedLow, unitLabel)}` : formatCompactTemperature(convertedHover, unitLabel);
          return `
        <div
          class="weather-card__forecast-hover-preview weather-card__forecast-hover-preview--${vertical}"
          style="--forecast-accent:${escapeHtml(accent)}; --forecast-icon-color:${escapeHtml(iconColor)}; --forecast-preview-left:${escapeHtml(left)}; --forecast-preview-top:${escapeHtml(top)};"
          data-weather-action="noop"
        >
          <ha-icon icon="${escapeHtml(weatherConditionIcon(item?.condition || state?.state))}"></ha-icon>
          <span>${escapeHtml(formatForecastDateTime(item?.datetime, type, forecastLocale))}</span>
          ${temperatureLabel ? `<strong>${escapeHtml(temperatureLabel)}</strong>` : ""}
        </div>
      `;
        })() : "";
        return `
      <div class="weather-card__forecast-chart" style="--forecast-chart-height:${height + 8}px; --forecast-chart-svg-height:${height}px;" role="img" aria-label="${escapeHtml(type === "hourly" ? wf("chartAriaHourly") || "Hourly forecast chart" : wf("chartAriaDaily") || "Weekly forecast chart")}">
        <svg viewBox="0 0 ${width} ${height}">
          <defs>
            ${colorChartEnabled ? `<linearGradient id="${chartFillId}" x1="0" x2="1" y1="0" y2="0">
                    ${renderGradientStops(highCoordinates, "0.2")}
                  </linearGradient>` : `<linearGradient id="${chartFillId}" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="${escapeHtml(chartAccent)}" stop-opacity="0.26"></stop>
                    <stop offset="58%" stop-color="${escapeHtml(chartAccent)}" stop-opacity="0.11"></stop>
                    <stop offset="100%" stop-color="${escapeHtml(chartAccent)}" stop-opacity="0"></stop>
                  </linearGradient>`}
            ${colorChartEnabled ? `
              <linearGradient id="${highFillMaskId}-fade" gradientUnits="userSpaceOnUse" x1="0" y1="${padding.top}" x2="0" y2="${height - padding.bottom}">
                <stop offset="0%" stop-color="#fff" stop-opacity="0.86"></stop>
                <stop offset="34%" stop-color="#fff" stop-opacity="0.34"></stop>
                <stop offset="70%" stop-color="#fff" stop-opacity="0.08"></stop>
                <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
              </linearGradient>
              <mask id="${highFillMaskId}" x="0" y="0" width="${width}" height="${height}" maskUnits="userSpaceOnUse">
                <rect x="0" y="0" width="${width}" height="${height}" fill="url(#${highFillMaskId}-fade)"></rect>
              </mask>
              <linearGradient id="${highGradientId}" x1="0" x2="1" y1="0" y2="0">
                ${renderGradientStops(highCoordinates)}
              </linearGradient>
              ${lowCoordinates.length ? `
                <linearGradient id="${lowFillMaskId}-fade" gradientUnits="userSpaceOnUse" x1="0" y1="${padding.top}" x2="0" y2="${height - padding.bottom}">
                  <stop offset="0%" stop-color="#fff" stop-opacity="0.86"></stop>
                  <stop offset="34%" stop-color="#fff" stop-opacity="0.34"></stop>
                  <stop offset="70%" stop-color="#fff" stop-opacity="0.08"></stop>
                  <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
                </linearGradient>
                <mask id="${lowFillMaskId}" x="0" y="0" width="${width}" height="${height}" maskUnits="userSpaceOnUse">
                  <rect x="0" y="0" width="${width}" height="${height}" fill="url(#${lowFillMaskId}-fade)"></rect>
                </mask>
                <linearGradient id="${lowGradientId}" x1="0" x2="1" y1="0" y2="0">
                  ${renderGradientStops(lowCoordinates)}
                </linearGradient>
                <linearGradient id="${lowFillId}" x1="0" x2="1" y1="0" y2="0">
                  ${renderGradientStops(lowCoordinates, "0.2")}
                </linearGradient>
              ` : ""}
            ` : ""}
          </defs>
          <path class="weather-card__forecast-chart-area" style="fill:url(#${chartFillId});" ${colorChartEnabled ? `mask="url(#${highFillMaskId})"` : ""} d="${areaPath}"></path>
          ${colorChartEnabled && lowAreaPath ? `<path class="weather-card__forecast-chart-area weather-card__forecast-chart-area--low" style="fill:url(#${lowFillId});" mask="url(#${lowFillMaskId})" d="${lowAreaPath}"></path>` : ""}
          ${lowPath ? `<path class="weather-card__forecast-chart-line weather-card__forecast-chart-line--low" style="${colorChartEnabled ? `stroke:url(#${lowGradientId});` : ""}" pathLength="1" d="${lowPath}"></path>` : ""}
          <path class="weather-card__forecast-chart-line weather-card__forecast-chart-line--high" style="${colorChartEnabled ? `stroke:url(#${highGradientId});` : ""}" pathLength="1" d="${highPath}"></path>
          ${highCoordinates.map((point, coordinateIndex) => `
            <g class="weather-card__forecast-chart-hit" data-weather-action="open-forecast-point" data-forecast-type="${escapeHtml(type)}" data-forecast-series="high" data-forecast-index="${point.index}" role="button" tabindex="0" aria-label="${escapeHtml(formatForecastDateTime(point.item?.datetime, type, forecastLocale))}: ${escapeHtml(formatNumber(this._convertTemperatureValue(point.value, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit)))}${escapeHtml(unitLabel)}">
              <circle class="weather-card__forecast-chart-touch" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="22"></circle>
              <circle class="weather-card__forecast-chart-point weather-card__forecast-chart-point--high" style="--forecast-delay:${Math.min(point.index, 8) * 34}ms; ${colorChartEnabled ? `--forecast-point-color:${escapeHtml(getForecastChartPointColor(point, colorChartMode, state?.state))};` : ""}" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="5.7"></circle>
              ${showChartLabels ? `<text class="weather-card__forecast-chart-value" x="${point.x.toFixed(1)}" y="${Math.max(13, point.y - 14).toFixed(1)}">${escapeHtml(formatNumber(this._convertTemperatureValue(point.value, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit)))}${escapeHtml(unitLabel)}</text>` : ""}
              ${showChartLabels && (coordinateIndex === 0 || coordinateIndex === highCoordinates.length - 1) ? `<text class="weather-card__forecast-chart-label" x="${point.x.toFixed(1)}" y="${dateLabelY}">${escapeHtml(formatForecastDateTime(point.item?.datetime, type, forecastLocale))}</text>` : ""}
            </g>
          `).join("")}
          ${lowCoordinates.map((point) => `
            <g class="weather-card__forecast-chart-hit" data-weather-action="open-forecast-point" data-forecast-type="${escapeHtml(type)}" data-forecast-series="low" data-forecast-index="${point.index}" role="button" tabindex="0" aria-label="${escapeHtml(formatForecastDateTime(point.item?.datetime, type, forecastLocale))}: ${escapeHtml(formatNumber(this._convertTemperatureValue(point.value, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit)))}${escapeHtml(unitLabel)}">
              <circle class="weather-card__forecast-chart-touch" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="21"></circle>
              <circle class="weather-card__forecast-chart-point weather-card__forecast-chart-point--low" style="--forecast-delay:${Math.min(point.index, 8) * 34}ms; ${colorChartEnabled ? `--forecast-point-color:${escapeHtml(getForecastChartPointColor(point, colorChartMode, state?.state))};` : ""}" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="5"></circle>
              ${showChartLabels ? `<text class="weather-card__forecast-chart-value weather-card__forecast-chart-value--low" x="${point.x.toFixed(1)}" y="${Math.min(lowLabelY, point.y + 31).toFixed(1)}">${escapeHtml(formatNumber(this._convertTemperatureValue(point.value, prefs.sourceTemperatureUnit, prefs.targetTemperatureUnit)))}${escapeHtml(unitLabel)}</text>` : ""}
            </g>
          `).join("")}
        </svg>
        ${popupMarkup}
        ${hoverPreviewMarkup}
      </div>
    `;
      }
      _renderForecastDetails(state, accentColor, shouldAnimateEntrance, shouldAnimateForecast = false) {
        if (this._config?.show_forecast_details !== true) {
          return "";
        }
        const supportedTypes = getSupportedForecastTypes(state);
        const activeType = supportedTypes.includes(this._activeForecastType) ? this._activeForecastType : supportedTypes[0] || "daily";
        const forecastItems = this._getForecastItems(activeType, state);
        const slotCount = activeType === "hourly" ? clamp(Number(this._config?.forecast_slots_hourly) || DEFAULT_CONFIG.forecast_slots_hourly, 3, 24) : clamp(Number(this._config?.forecast_slots_daily) || DEFAULT_CONFIG.forecast_slots_daily, 3, 14);
        const visibleItems = forecastItems.slice(0, slotCount);
        const precipitationUnit = String(state?.attributes?.precipitation_unit || "").trim();
        const activeView = normalizeForecastView(this._activeForecastView);
        const hassFc = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const cfgLangFc = this._config?.language ?? "auto";
        const wfFc = (key) => window.NodaliaI18n?.translateWeatherForecastUi ? window.NodaliaI18n.translateWeatherForecastUi(hassFc, cfgLangFc, key) : "";
        const langFc = window.NodaliaI18n?.resolveLanguage?.(hassFc, cfgLangFc) ?? "en";
        const forecastLocale = window.NodaliaI18n?.localeTag?.(langFc) || langFc;
        const emptyForecastMsg = activeType === "hourly" ? wfFc("emptyHourly") || "No hourly forecast available." : wfFc("emptyDaily") || "No weekly forecast available.";
        const unitPrefs = this._getUnitPreferences(state);
        return `
      <section class="weather-card__forecast ${shouldAnimateEntrance ? "weather-card__forecast--entering" : ""} ${shouldAnimateForecast ? "weather-card__forecast--switching" : ""}">
        <div class="weather-card__forecast-header ${this._config.show_forecast_toggle === false ? "weather-card__forecast-header--tabs-only" : ""}">
          ${this._config.show_forecast_toggle === false ? "" : `
                <div class="weather-card__forecast-tabs" role="tablist" aria-label="${escapeHtml(wfFc("tabsAria") || "Forecast view")}">
                  <button type="button" class="weather-card__forecast-tab ${activeView === "cards" ? "weather-card__forecast-tab--active" : ""}" data-weather-action="set-forecast-view" data-forecast-view="cards" role="tab" aria-selected="${activeView === "cards" ? "true" : "false"}">
                    <ha-icon icon="mdi:view-grid-outline"></ha-icon>
                    <span>${escapeHtml(wfFc("tabCards") || "Cards")}</span>
                  </button>
                  <button type="button" class="weather-card__forecast-tab ${activeView === "chart" ? "weather-card__forecast-tab--active" : ""}" data-weather-action="set-forecast-view" data-forecast-view="chart" role="tab" aria-selected="${activeView === "chart" ? "true" : "false"}">
                    <ha-icon icon="mdi:chart-line"></ha-icon>
                    <span>${escapeHtml(wfFc("tabChart") || "Chart")}</span>
                  </button>
                </div>
              `}
          ${this._forecastExpanded ? `
                <div class="weather-card__forecast-tabs" role="tablist">
                  ${supportedTypes.includes("hourly") ? `
                    <button type="button" class="weather-card__forecast-tab ${activeType === "hourly" ? "weather-card__forecast-tab--active" : ""}" data-weather-action="set-forecast-type" data-forecast-type="hourly" role="tab" aria-selected="${activeType === "hourly" ? "true" : "false"}">${escapeHtml(wfFc("hoursTab") || "Horas")}</button>
                  ` : ""}
                  ${supportedTypes.includes("daily") ? `
                    <button type="button" class="weather-card__forecast-tab ${activeType === "daily" ? "weather-card__forecast-tab--active" : ""}" data-weather-action="set-forecast-type" data-forecast-type="daily" role="tab" aria-selected="${activeType === "daily" ? "true" : "false"}">${escapeHtml(wfFc("weekTab") || "Semana")}</button>
                  ` : ""}
                </div>
              ` : ""}
        </div>
        ${this._forecastExpanded ? `
              ${activeView === "chart" ? this._renderForecastChart(visibleItems, activeType, state, forecastLocale, unitPrefs) : `
                    <div class="weather-card__forecast-strip">
                      ${visibleItems.length ? visibleItems.map((item, index) => {
          const conditionValue = item?.condition || state?.state;
          const accent = getConditionAccent(conditionValue);
          const iconColor = getForecastIconColor(accent, conditionValue);
          const precipitationLabel = getForecastPrecipitationLabel(item, precipitationUnit);
          return `
                              <article class="weather-card__forecast-item" style="--forecast-accent:${escapeHtml(accent)}; --forecast-icon-color:${escapeHtml(iconColor)}; --forecast-delay:${Math.min(index, 8) * 28}ms;">
                                <div class="weather-card__forecast-time">${escapeHtml(formatForecastDateTime(item?.datetime, activeType, forecastLocale))}</div>
                                <ha-icon icon="${escapeHtml(weatherConditionIcon(item?.condition || state?.state))}"></ha-icon>
                                <div class="weather-card__forecast-temp">${escapeHtml(this._formatForecastTemperature(item, activeType, unitPrefs.targetTemperatureUnit))}</div>
                                <div class="weather-card__forecast-condition">${escapeHtml(translateCondition(item?.condition || "", this._hass, this._config?.language ?? "auto"))}</div>
                                ${precipitationLabel ? `<div class="weather-card__forecast-rain"><ha-icon icon="mdi:weather-rainy"></ha-icon><span>${escapeHtml(precipitationLabel)}</span></div>` : ""}
                              </article>
                            `;
        }).join("") : `<div class="weather-card__forecast-empty">${escapeHtml(emptyForecastMsg)}</div>`}
                    </div>
                  `}
            ` : ""}
      </section>
    `;
      }
      _weatherCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.weatherCard;
        const enPack = window.NodaliaI18n?.strings?.("en")?.weatherCard;
        const raw = (isObject(pack) ? pack[key] : void 0) ?? (isObject(enPack) ? enPack[key] : void 0);
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _renderEmptyState() {
        const title = escapeHtml(this._weatherCardUi("emptyTitle", "Nodalia Weather Card"));
        const body = escapeHtml(this._weatherCardUi("emptyBody", "Set `entity` to show the weather."));
        return `
      <ha-card class="weather-card weather-card--empty">
        <div class="weather-card__empty-title">${title}</div>
        <div class="weather-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          this._config?.entity,
          { cardClass: "weather-card" }
        );
        if (entityGuard) {
          window.NodaliaUtils?.releaseModalFocus?.(this);
          this.shadowRoot.innerHTML = entityGuard;
          return;
        }
        const state = this._getState();
        if (!state) {
          window.NodaliaUtils?.releaseModalFocus?.(this);
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: (this._config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const config = this._config;
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const title = this._getTitle(state);
        const icon = this._getIcon(state);
        const animations = this._getAnimationSettings();
        const showUnavailableBadge = isUnavailableState(state);
        const iconMotionClass = animations.enabled && animations.iconAnimation && !showUnavailableBadge ? getConditionIconMotionClass(state?.state) : "";
        const accentColor = this._getAccentColor(state);
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const conditionLabel = translateCondition(state?.state, this._hass, this._config?.language ?? "auto");
        const temperatureLabel = this._formatTemperature(state);
        const chips = [
          config.show_humidity_chip !== false ? this._renderChip("mdi:water-percent", this._formatHumidity(state), "#59aef9") : "",
          config.show_wind_chip !== false ? this._renderChip("mdi:weather-windy", this._formatWind(state), "#7dd7d0") : "",
          config.show_pressure_chip === true ? this._renderChip("mdi:gauge", this._formatPressure(state), "#8fa4b8") : ""
        ].filter(Boolean);
        const tapEnabled = String(config.tap_action || "more-info") !== "none";
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const shouldAnimateForecast = animations.enabled && this._animateForecastOnNextRender;
        const configuredIconColor = String(styles?.icon?.color || "").trim();
        const defaultIconColor = String(DEFAULT_CONFIG?.styles?.icon?.color || "").trim();
        const conditionIconColor = configuredIconColor && configuredIconColor !== defaultIconColor ? configuredIconColor : getConditionReadableIconColor(state?.state, accentColor);
        const weatherBaseBg = styles.card.background === "var(--ha-card-background)" ? "var(--ha-card-background, var(--card-background-color, #1c1e26))" : styles.card.background;
        const cardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 5%, transparent) 52%, transparent 100%), ${weatherBaseBg}`;
        const cardBorder = styles.card.border;
        const cardShadow = `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)`;
        const forecastMarkup = this._renderForecastDetails(state, accentColor, shouldAnimateEntrance, shouldAnimateForecast);
        const meteoalarmChipRowMarkup = this._renderMeteoalarmChipRow(shouldAnimateEntrance);
        const meteoalarmPopupMarkup = this._renderMeteoalarmPopup();
        const hasElevatedOverlay = Boolean(
          this._meteoalarmPopupOpen || this._forecastPopup || this._forecastHoverPreview
        );
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --weather-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --weather-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          --weather-card-popover-surface: color-mix(in srgb, var(--primary-background-color, #111318) 88%, var(--primary-text-color, #ffffff) 12%);
          --weather-card-popover-surface-strong: color-mix(in srgb, var(--primary-background-color, #111318) 78%, var(--primary-text-color, #ffffff) 22%);
          display: block;
          position: relative;
          z-index: ${hasElevatedOverlay ? "2147483000" : "auto"};
        }

        * {
          box-sizing: border-box;
        }

        ha-card {
          background:
            linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px),
            ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          overflow: ${this._forecastPopup || this._forecastHoverPreview ? "visible" : "hidden"};
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .weather-card--clickable {
          cursor: pointer;
        }

        .weather-card__content {
          cursor: ${tapEnabled ? "pointer" : "default"};
          display: grid;
          gap: ${styles.card.gap};
          min-width: 0;
          padding: ${styles.card.padding};
          position: relative;
          transform-origin: center;
          transition: transform 160ms ease;
          z-index: 1;
        }

        .weather-card__content.is-pressing {
          animation: weather-card-content-bounce var(--weather-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .weather-card__hero {
          display: grid;
          gap: 12px;
          isolation: isolate;
          min-width: 0;
          position: relative;
          z-index: 1;
        }

        .weather-card__hero--no-alert {
          gap: 6px;
        }

        .weather-card__topline {
          align-items: flex-start;
          display: flex;
          gap: 12px;
          justify-content: space-between;
          min-width: 0;
        }

        .weather-card__main {
          align-items: center;
          display: grid;
          gap: 12px;
          grid-template-columns: ${styles.icon.size} minmax(0, 1fr);
          min-width: 0;
        }

        .weather-card__hero--entering {
          animation: weather-card-fade-up calc(var(--weather-card-content-duration) * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .weather-card__icon {
          align-items: center;
          background: color-mix(in srgb, ${conditionIconColor} 16%, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.12);
          color: ${conditionIconColor};
          display: inline-flex;
          height: ${styles.icon.size};
          justify-content: center;
          position: relative;
          transform-origin: center;
          transition: transform 160ms ease, box-shadow 180ms ease, background 180ms ease, color 180ms ease;
          width: ${styles.icon.size};
        }

        .weather-card__icon--entering {
          animation: weather-card-bubble-bloom calc(var(--weather-card-content-duration) * 0.92) cubic-bezier(0.2, 0.9, 0.24, 1) both;
          animation-delay: 40ms;
        }

        .weather-card__icon.is-pressing {
          animation: weather-card-bubble-bounce var(--weather-card-button-bounce-duration) cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
        }

        .weather-card__icon > ha-icon {
          --mdc-icon-size: calc(${styles.icon.size} * 0.5);
          position: relative;
          z-index: 1;
        }

        .weather-card__icon--rain-motion { isolation: isolate; }

        .weather-card__icon--rain-motion::after,
        .weather-card__icon--snow-motion::after {
          animation: weather-card-icon-rain 1.05s linear infinite;
          background:
            radial-gradient(ellipse 1.1px 2.4px at 24% 12%, currentColor 0 70%, transparent 72%),
            radial-gradient(ellipse 1px 2.2px at 48% 0%, currentColor 0 70%, transparent 72%),
            radial-gradient(ellipse 1.15px 2.6px at 72% 18%, currentColor 0 70%, transparent 72%),
            radial-gradient(ellipse 0.95px 2px at 36% 36%, currentColor 0 70%, transparent 72%),
            radial-gradient(ellipse 1px 2.3px at 62% 42%, currentColor 0 70%, transparent 72%);
          content: "";
          inset: 14% 16% 8%;
          opacity: 0;
          pointer-events: none;
          position: absolute;
          transform: translate3d(-1px, -8px, 0);
        }

        /* Emit rain at the lower cloud edge, behind the foreground glyph. */
        .weather-card__icon--rain-motion::after {
          inset: 55% 25% 8%;
          z-index: 0;
        }

        .weather-card__icon--snow-motion::after {
          animation: weather-card-icon-snow 1.8s ease-in-out infinite;
          background:
            radial-gradient(circle at 22% 10%, currentColor 0 1.35px, transparent 1.7px),
            radial-gradient(circle at 54% 0%, currentColor 0 1.2px, transparent 1.55px),
            radial-gradient(circle at 78% 16%, currentColor 0 1.1px, transparent 1.45px),
            radial-gradient(circle at 38% 34%, currentColor 0 1.25px, transparent 1.6px),
            radial-gradient(circle at 66% 40%, currentColor 0 1.05px, transparent 1.4px);
          transform: translate3d(0, -6px, 0);
        }

        .weather-card__icon--sun-motion > ha-icon {
          animation: weather-card-icon-pulse 2.4s ease-in-out infinite;
        }

        .weather-card__icon--wind-motion > ha-icon,
        .weather-card__icon--cloud-motion > ha-icon {
          animation: weather-card-icon-drift 2.8s ease-in-out infinite;
        }

        .weather-card__icon--storm-motion > ha-icon {
          animation: weather-card-icon-flash 1.6s ease-in-out infinite;
        }

        .weather-card__unavailable-badge {
          overflow: hidden;
          align-items: center;
          background: #ff9b4a;
          border: 2px solid ${styles.card.background};
          border-radius: 999px;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
          display: inline-flex;
          flex: 0 0 18px;
          height: 18px;
          justify-content: center;
          line-height: 1;
          position: absolute;
          right: -2px;
          top: -2px;
          width: 18px;
          z-index: 2;
        }

        .weather-card__unavailable-badge ha-icon {
          --mdc-icon-size: 12px;
          animation: none !important;
          color:#fff;
          display: block;
          flex: 0 0 12px;
          height: 12px;
          left: auto;
          line-height: 1;
          position: static;
          top: auto;
          transform: none;
          width: 12px;
        }

        .weather-card__copy {
          display: grid;
          gap: 10px;
          min-width: 0;
        }

        .weather-card__copy--entering {
          animation: weather-card-fade-up calc(var(--weather-card-content-duration) * 0.92) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 70ms;
        }

        .weather-card__title {
          flex: 1 1 auto;
          font-size: ${styles.title_size};
          font-weight: 700;
          line-height: 1.2;
          min-width: 0;
        }

        .weather-card__chips {
          display: flex;
          flex: 0 1 auto;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-end;
          margin-left: auto;
          min-width: 0;
        }

        .weather-card__chips--entering {
          animation: weather-card-fade-up calc(var(--weather-card-content-duration) * 0.94) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 110ms;
        }

        .weather-card__chips--entering .weather-card__chip {
          animation: weather-card-chip-pop calc(var(--weather-card-content-duration) * 0.58) cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
        }

        .weather-card__chips--entering .weather-card__chip:nth-child(2) {
          animation-delay: 35ms;
        }

        .weather-card__chips--entering .weather-card__chip:nth-child(3) {
          animation-delay: 70ms;
        }

        .weather-card__alert-row {
          display: flex;
          justify-content: flex-start;
          min-width: 0;
        }

        .weather-card__alert-row--entering {
          animation: weather-card-fade-up calc(var(--weather-card-content-duration) * 0.94) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 88ms;
        }

        .weather-card__chip {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--chip-accent) 12%, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          color: var(--primary-text-color);
          display: inline-flex;
          font-variant-numeric: tabular-nums;
          gap: 6px;
          height: ${styles.chip_height};
          line-height: 1;
          margin: 0;
          padding: ${styles.chip_padding};
          transition: background 160ms ease, box-shadow 180ms ease, transform 180ms cubic-bezier(0.2, 0.9, 0.24, 1);
          white-space: nowrap;
        }

        .weather-card__chip:hover {
          transform: translateY(-1px);
        }

        .weather-card__chip--button {
          cursor: pointer;
          font: inherit;
          max-width: min(100%, 320px);
          min-width: 0;
          overflow: visible;
          transition: background 160ms ease, border-color 160ms ease, transform 160ms ease;
        }

        .weather-card__chip--button:hover {
          background: color-mix(in srgb, var(--chip-accent) 14%, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
        }

        .weather-card__chip--button:active {
          transform: scale(0.97);
        }

        .weather-card__chip--alert-active {
          background: color-mix(in srgb, var(--chip-accent) 18%, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
          border-color: color-mix(in srgb, var(--chip-accent) 45%, transparent);
        }

        .weather-card__chip--meteoalarm {
          max-width: 100%;
        }

        .weather-card__chip ha-icon {
          --mdc-icon-size: 13px;
          color: var(--chip-icon-color, var(--chip-accent));
        }

        .weather-card__chip span {
          font-size: ${styles.chip_font_size};
          font-weight: 700;
          min-width: 0;
          overflow: visible;
          text-overflow: ellipsis;
        }

        .weather-alert-backdrop {
          -webkit-backdrop-filter: blur(16px);
          align-items: center;
          backdrop-filter: blur(16px);
          background: rgba(8, 10, 16, 0.44);
          display: flex;
          inset: 0;
          justify-content: center;
          padding: 16px;
          position: fixed;
          z-index: 2147483000;
        }

        .weather-alert-panel {
          animation: weather-card-alert-panel calc(var(--weather-card-content-duration) * 0.68) cubic-bezier(0.16, 0.84, 0.22, 1) both;
          background:
            radial-gradient(circle at 12% 10%, color-mix(in srgb, var(--alert-accent) 16%, transparent) 0%, transparent 50%),
            var(--ha-card-background, var(--card-background-color, #fff));
          border: 0;
          border-radius: 26px;
          box-shadow:
            0 28px 64px rgba(0, 0, 0, 0.34),
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          color: var(--primary-text-color);
          display: grid;
          gap: 14px;
          max-height: min(680px, calc(100vh - 32px));
          max-height: min(680px, calc(100dvh - 32px));
          max-width: 520px;
          overflow: auto;
          padding: 20px;
          width: min(520px, calc(100vw - 32px));
          transform-origin: 50% 0%;
        }

        .weather-alert-panel__header {
          align-items: center;
          display: grid;
          gap: 12px;
          grid-template-columns: 42px minmax(0, 1fr) 36px;
        }

        .weather-alert-panel__icon,
        .weather-alert-panel__close {
          align-items: center;
          border-radius: 999px;
          display: inline-flex;
          height: 36px;
          justify-content: center;
          width: 36px;
        }

        .weather-alert-panel__icon {
          background: color-mix(in srgb, var(--alert-accent) 24%, transparent);
          color: var(--alert-accent);
        }

        .weather-alert-panel__close {
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          color: var(--primary-text-color);
          cursor: pointer;
          margin: 0;
          padding: 0;
        }

        .weather-alert-panel__icon ha-icon,
        .weather-alert-panel__close ha-icon {
          --mdc-icon-size: 18px;
        }

        .weather-alert-panel__copy {
          display: grid;
          gap: 2px;
          min-width: 0;
        }

        .weather-alert-panel__eyebrow {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
        }

        .weather-alert-panel__title {
          font-size: 16px;
          font-weight: 800;
          line-height: 1.25;
        }

        .weather-alert-panel__rows {
          display: grid;
          gap: 8px;
        }

        .weather-alert-panel__row {
          align-items: baseline;
          display: flex;
          gap: 10px;
          justify-content: space-between;
        }

        .weather-alert-panel__row span {
          color: var(--secondary-text-color);
          font-size: 12px;
          font-weight: 700;
        }

        .weather-alert-panel__row strong {
          font-size: 12px;
          line-height: 1.25;
          text-align: right;
        }

        .weather-alert-panel__section {
          display: grid;
          gap: 5px;
        }

        .weather-alert-panel__section h3 {
          font-size: 12px;
          margin: 0;
        }

        .weather-alert-panel__section p {
          color: var(--secondary-text-color);
          font-size: 13px;
          line-height: 1.45;
          margin: 0;
          white-space: pre-line;
        }

        .weather-card__metrics {
          display: grid;
          gap: 4px;
          min-width: 0;
        }

        .weather-card__metrics--entering {
          animation: weather-card-fade-up calc(var(--weather-card-content-duration) * 0.94) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 95ms;
        }

        .weather-card__temperature {
          font-size: ${styles.temperature_size};
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1;
        }

        .weather-card__condition {
          color: var(--secondary-text-color);
          font-size: ${styles.condition_size};
          font-weight: 600;
          line-height: 1.3;
        }

        .weather-card__forecast {
          display: grid;
          gap: 8px;
          min-width: 0;
          position: relative;
          z-index: 10;
        }

        .weather-card__forecast--entering {
          animation: weather-card-fade-up calc(var(--weather-card-content-duration) * 0.96) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 130ms;
        }

        .weather-card__forecast--switching .weather-card__forecast-strip,
        .weather-card__forecast--switching .weather-card__forecast-chart {
          animation: weather-card-panel-swap calc(var(--weather-card-content-duration) * 0.86) cubic-bezier(0.18, 0.9, 0.22, 1.08) both;
        }

        .weather-card__forecast-header {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: space-between;
          min-width: 0;
        }

        .weather-card__forecast-header--tabs-only {
          justify-content: flex-end;
        }

        .weather-card__forecast-toggle,
        .weather-card__forecast-tab {
          -webkit-backdrop-filter: blur(18px);
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 6px 14px rgba(0, 0, 0, 0.12);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: 11px;
          font-weight: 700;
          gap: 5px;
          height: 28px;
          justify-content: center;
          line-height: 1;
          padding: 0 11px;
          transition: background 160ms ease, box-shadow 180ms ease, transform 180ms cubic-bezier(0.2, 0.9, 0.24, 1);
          white-space: nowrap;
        }

        .weather-card__forecast-toggle:hover,
        .weather-card__forecast-tab:hover {
          background: color-mix(in srgb, ${accentColor} 14%, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
          box-shadow: 0 8px 18px color-mix(in srgb, ${accentColor} 12%, transparent);
          transform: translateY(-1px);
        }

        .weather-card__forecast-toggle:active,
        .weather-card__forecast-tab:active {
          transform: scale(0.97);
        }

        .weather-card__forecast-toggle ha-icon {
          --mdc-icon-size: 16px;
        }

        .weather-card__forecast-tab ha-icon {
          --mdc-icon-size: 14px;
        }

        .weather-card__forecast-tabs {
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 0;
          border-radius: 999px;
          display: inline-flex;
          gap: 3px;
          padding: 3px;
        }

        .weather-card__forecast-tab {
          background: transparent;
          box-shadow: none;
          height: 24px;
          padding: 0 9px;
        }

        .weather-card__forecast-tab--active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 16%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.24),
            0 6px 14px color-mix(in srgb, ${accentColor} 18%, rgba(0, 0, 0, 0.12));
        }

        .weather-card__forecast-strip {
          display: grid;
          gap: 8px;
          grid-auto-columns: minmax(74px, 1fr);
          grid-auto-flow: column;
          min-width: 0;
          overflow-x: auto;
          padding: 5px 0 3px;
          scrollbar-width: thin;
        }

        .weather-card__forecast-item {
          align-content: start;
          background: color-mix(in srgb, var(--forecast-accent) 10%, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent));
          border: 0;
          border-radius: 20px;
          display: grid;
          gap: 5px;
          justify-items: center;
          min-height: 112px;
          min-width: 74px;
          padding: 10px 8px;
          text-align: center;
          transform-origin: center;
          transition: background 180ms ease, box-shadow 180ms ease, transform 180ms cubic-bezier(0.2, 0.9, 0.24, 1);
        }

        .weather-card__forecast-item:hover {
          box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--forecast-accent) 24%, transparent);
          transform: translateY(-2px) scale(1.015);
        }

        .weather-card__forecast--entering .weather-card__forecast-item,
        .weather-card__forecast--switching .weather-card__forecast-item {
          animation: weather-card-item-rise calc(var(--weather-card-content-duration) * 0.74) cubic-bezier(0.18, 0.9, 0.22, 1.08) both;
          animation-delay: calc(70ms + var(--forecast-delay, 0ms));
        }

        .weather-card__forecast-time {
          color: var(--secondary-text-color);
          font-size: 10px;
          font-weight: 800;
          line-height: 1.2;
          min-height: 24px;
          text-transform: capitalize;
        }

        .weather-card__forecast-item > ha-icon {
          --mdc-icon-size: 22px;
          color: var(--forecast-icon-color, var(--forecast-accent));
        }

        .weather-card__forecast-temp {
          font-size: 14px;
          font-weight: 900;
          line-height: 1.1;
        }

        .weather-card__forecast-condition {
          color: var(--secondary-text-color);
          font-size: 9px;
          font-weight: 700;
          line-height: 1.15;
          max-width: 100%;
          min-height: 20px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .weather-card__forecast-rain {
          align-items: center;
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: 9px;
          font-weight: 800;
          gap: 3px;
          line-height: 1;
        }

        .weather-card__forecast-rain ha-icon {
          --mdc-icon-size: 11px;
          color: var(--forecast-icon-color, var(--forecast-accent));
        }

        .weather-card__forecast-chart {
          background:
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 8%, rgba(255,255,255,0.04)), rgba(255,255,255,0)),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 1px solid color-mix(in srgb, ${accentColor} 18%, color-mix(in srgb, var(--primary-text-color) 7%, transparent));
          border-radius: 17px;
          align-self: start;
          height: var(--forecast-chart-height, 160px);
          min-height: 0;
          overflow: visible;
          padding: 4px 2px;
          position: relative;
          isolation: isolate;
          z-index: 20;
        }

        .weather-card__forecast-chart svg {
          display: block;
          height: var(--forecast-chart-svg-height, 150px);
          overflow: visible;
          width: 100%;
        }

        .weather-card__forecast-chart-grid {
          stroke: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          stroke-width: 1;
        }

        .weather-card__forecast-chart-area {
          fill: color-mix(in srgb, ${accentColor} 16%, transparent);
        }

        .weather-card__forecast-chart-line {
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-width: 4.2;
        }

        .weather-card__forecast--entering .weather-card__forecast-chart-line,
        .weather-card__forecast--switching .weather-card__forecast-chart-line {
          animation: weather-card-line-draw calc(var(--weather-card-content-duration) * 0.95) cubic-bezier(0.25, 0.85, 0.25, 1) both;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
        }

        .weather-card__forecast-chart-line--high {
          stroke: ${accentColor};
        }

        .weather-card__forecast-chart-line--low {
          stroke: color-mix(in srgb, ${accentColor} 48%, var(--secondary-text-color));
          stroke-dasharray: 6 5;
          stroke-width: 2.5;
        }

        .weather-card__forecast-chart-point {
          fill: color-mix(in srgb, var(--ha-card-background, #1f1f24) 82%, var(--forecast-point-color, ${accentColor}));
          transform-box: fill-box;
          transform-origin: center;
          stroke-width: 2.6;
        }

        .weather-card__forecast-chart-hit {
          cursor: pointer;
          outline: none;
        }

        .weather-card__forecast-chart-hit:hover .weather-card__forecast-chart-point,
        .weather-card__forecast-chart-hit:focus .weather-card__forecast-chart-point {
          filter: drop-shadow(0 0 7px color-mix(in srgb, ${accentColor} 42%, transparent));
          transform: scale(1.22);
        }

        .weather-card__forecast-chart-touch {
          fill: transparent;
          pointer-events: all;
        }

        .weather-card__forecast--entering .weather-card__forecast-chart-point,
        .weather-card__forecast--switching .weather-card__forecast-chart-point {
          animation: weather-card-point-pop calc(var(--weather-card-content-duration) * 0.58) cubic-bezier(0.18, 0.9, 0.22, 1.2) both;
          animation-delay: calc(90ms + var(--forecast-delay, 0ms));
        }

        .weather-card__forecast-chart-point--high {
          stroke: var(--forecast-point-color, ${accentColor});
        }

        .weather-card__forecast-chart-point--low {
          stroke: color-mix(in srgb, var(--forecast-point-color, ${accentColor}) 58%, var(--secondary-text-color));
        }

        .weather-card__forecast-chart-value,
        .weather-card__forecast-chart-label {
          fill: var(--primary-text-color);
          font-size: 15.8px;
          font-weight: 800;
          paint-order: stroke;
          stroke: color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #1c1e26)) 88%, transparent);
          stroke-linejoin: round;
          stroke-width: 4px;
          text-anchor: middle;
        }

        .weather-card__forecast-chart-label {
          fill: var(--secondary-text-color);
          font-size: 13.5px;
          font-weight: 850;
          text-transform: capitalize;
        }

        .weather-card__forecast-chart-value--low {
          fill: var(--secondary-text-color);
          font-size: 13.8px;
        }

        .weather-card__forecast-popup {
          --weather-popup-transform: translate(-50%, calc(-100% - 16px));
          animation: weather-card-popup-in calc(var(--weather-card-content-duration) * 0.58) cubic-bezier(0.16, 0.84, 0.22, 1) both;
          background-color: var(--weather-card-popover-surface);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--forecast-accent) 18%, rgba(255,255,255,0.08)), rgba(255,255,255,0.02)),
            linear-gradient(180deg, color-mix(in srgb, var(--weather-card-popover-surface-strong) 94%, var(--forecast-accent) 6%), var(--weather-card-popover-surface)),
            var(--weather-card-popover-surface);
          border: 1px solid color-mix(in srgb, var(--forecast-accent) 36%, color-mix(in srgb, var(--primary-text-color) 9%, transparent));
          border-radius: 16px;
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.28);
          color: var(--primary-text-color);
          display: grid;
          gap: 8px;
          left: var(--forecast-popup-left);
          min-width: 150px;
          max-width: min(206px, calc(100% - 20px));
          padding: 10px 12px 11px;
          position: absolute;
          top: var(--forecast-popup-top);
          transform: var(--weather-popup-transform);
          transform-origin: 50% 100%;
          width: min(206px, calc(100% - 20px));
          isolation: isolate;
          z-index: 2147483001;
        }

        .weather-card__forecast-popup--below {
          --weather-popup-transform: translate(-50%, 16px);
          transform-origin: 50% 0%;
        }

        .weather-card__forecast-hover-preview {
          -webkit-backdrop-filter: blur(14px);
          align-items: center;
          animation: weather-card-hover-preview-in calc(var(--weather-card-content-duration) * 0.34) cubic-bezier(0.16, 0.84, 0.22, 1) both;
          backdrop-filter: blur(14px);
          background-color: var(--weather-card-popover-surface);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--forecast-accent) 18%, rgba(255,255,255,0.09)), rgba(255,255,255,0.025)),
            linear-gradient(180deg, color-mix(in srgb, var(--weather-card-popover-surface-strong) 90%, var(--forecast-accent) 10%), var(--weather-card-popover-surface)),
            var(--weather-card-popover-surface);
          border: 1px solid color-mix(in srgb, var(--forecast-accent) 34%, color-mix(in srgb, var(--primary-text-color) 9%, transparent));
          border-radius: 999px;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.24);
          color: var(--primary-text-color);
          display: inline-flex;
          gap: 7px;
          left: var(--forecast-preview-left);
          max-width: min(190px, calc(100% - 20px));
          min-height: 34px;
          padding: 7px 11px;
          pointer-events: none;
          position: absolute;
          top: var(--forecast-preview-top);
          transform: translate(-50%, calc(-100% - 12px));
          white-space: nowrap;
          isolation: isolate;
          z-index: 2147483000;
        }

        .weather-card__forecast-hover-preview--below {
          transform: translate(-50%, 12px);
        }

        .weather-card__forecast-hover-preview ha-icon {
          --mdc-icon-size: 17px;
          color: var(--forecast-icon-color, var(--forecast-accent));
          flex: 0 0 auto;
        }

        .weather-card__forecast-hover-preview span {
          font-size: 11px;
          font-weight: 850;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .weather-card__forecast-hover-preview strong {
          color: var(--primary-text-color);
          flex: 0 0 auto;
          font-size: 12px;
          font-weight: 900;
          line-height: 1;
        }

        .weather-card__forecast-popup-close {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: 999px;
          color: var(--secondary-text-color);
          cursor: pointer;
          display: inline-flex;
          height: 24px;
          justify-content: center;
          margin: 0;
          padding: 0;
          position: absolute;
          right: 7px;
          top: 7px;
          width: 24px;
        }

        .weather-card__forecast-popup-close ha-icon {
          --mdc-icon-size: 14px;
        }

        .weather-card__forecast-popup-time {
          color: var(--secondary-text-color);
          font-size: 10px;
          font-weight: 800;
          padding-right: 26px;
          text-transform: capitalize;
        }

        .weather-card__forecast-popup-main {
          align-items: center;
          display: flex;
          gap: 7px;
          padding-right: 18px;
        }

        .weather-card__forecast-popup-main ha-icon {
          --mdc-icon-size: 20px;
          color: var(--forecast-icon-color, var(--forecast-accent));
        }

        .weather-card__forecast-popup-main span {
          font-size: 13px;
          font-weight: 850;
          line-height: 1.15;
        }

        .weather-card__forecast-popup-rows {
          display: grid;
          gap: 5px;
        }

        .weather-card__forecast-popup-rows div {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: space-between;
          min-width: 0;
        }

        .weather-card__forecast-popup-rows span {
          color: var(--secondary-text-color);
          font-size: 10px;
          font-weight: 750;
        }

        .weather-card__forecast-popup-rows strong {
          font-size: 12px;
          font-weight: 850;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .weather-card__forecast-chart-meta {
          display: grid;
          gap: 6px;
          grid-auto-columns: minmax(88px, 1fr);
          grid-auto-flow: column;
          min-width: 0;
          overflow-x: auto;
          padding: 0 2px 2px;
          scrollbar-width: thin;
        }

        .weather-card__forecast-chart-chip {
          align-items: center;
          background: color-mix(in srgb, var(--forecast-accent) 10%, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
          border: 1px solid color-mix(in srgb, var(--forecast-accent) 20%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          border-radius: 14px;
          color: var(--secondary-text-color);
          display: grid;
          font-size: 9px;
          font-weight: 800;
          gap: 3px;
          justify-items: center;
          min-height: 56px;
          padding: 6px;
          text-align: center;
          transform-origin: center bottom;
          transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease, transform 180ms cubic-bezier(0.2, 0.9, 0.24, 1);
        }

        .weather-card__forecast-chart-chip:hover {
          box-shadow: 0 8px 18px color-mix(in srgb, var(--forecast-accent) 12%, transparent);
          transform: translateY(-2px);
        }

        .weather-card__forecast--entering .weather-card__forecast-chart-chip,
        .weather-card__forecast--switching .weather-card__forecast-chart-chip {
          animation: weather-card-item-rise calc(var(--weather-card-content-duration) * 0.74) cubic-bezier(0.18, 0.9, 0.22, 1.08) both;
          animation-delay: calc(110ms + var(--forecast-delay, 0ms));
        }

        .weather-card__forecast-chart-chip > ha-icon {
          --mdc-icon-size: 18px;
          color: var(--forecast-icon-color, var(--forecast-accent));
        }

        .weather-card__forecast-chart-chip small {
          align-items: center;
          display: inline-flex;
          font-size: 9px;
          gap: 3px;
          line-height: 1;
        }

        .weather-card__forecast-chart-chip small ha-icon {
          --mdc-icon-size: 10px;
        }

        .weather-card__forecast-empty {
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px dashed color-mix(in srgb, var(--primary-text-color) 12%, transparent);
          border-radius: 16px;
          color: var(--secondary-text-color);
          font-size: 12px;
          font-weight: 700;
          padding: 12px;
        }

        .weather-card--empty {
          display: grid;
          gap: 8px;
          padding: 16px;
        }

        .weather-card__empty-title {
          font-size: 15px;
          font-weight: 700;
        }

        .weather-card__empty-text {
          color: var(--secondary-text-color);
          font-size: 13px;
          line-height: 1.5;
        }

        @keyframes weather-card-content-bounce {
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

        @keyframes weather-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes weather-card-panel-swap {
          0% {
            opacity: 0;
            transform: translate3d(0, 6px, 0) scale(0.986);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes weather-card-item-rise {
          0% {
            opacity: 0;
            transform: translate3d(0, 6px, 0) scale(0.986);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes weather-card-line-draw {
          0% {
            opacity: 0;
            stroke-dashoffset: 1;
          }
          30% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            stroke-dashoffset: 0;
          }
        }

        @keyframes weather-card-popup-in {
          0% {
            opacity: 0;
            transform: var(--weather-popup-transform) translate3d(0, 6px, 0) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: var(--weather-popup-transform) translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes weather-card-hover-preview-in {
          0% {
            opacity: 0;
            scale: 0.96;
          }
          100% {
            opacity: 1;
            scale: 1;
          }
        }

        @keyframes weather-card-point-pop {
          0% {
            opacity: 0;
            transform: scale(0.6);
          }
          68% {
            opacity: 1;
            transform: scale(1.1);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes weather-card-chip-pop {
          0% {
            opacity: 0;
            transform: translate3d(0, 3px, 0) scale(0.94);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes weather-card-alert-panel {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.975);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes weather-card-bubble-bloom {
          0% {
            opacity: 0;
            transform: scale(0.94);
          }
          65% {
            opacity: 1;
            transform: scale(1.015);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes weather-card-bubble-bounce {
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

        @media (max-width: 520px) {
          .weather-card__topline {
            align-items: flex-start;
            flex-wrap: nowrap;
          }

          .weather-card__chips {
            flex: 0 1 auto;
            justify-content: flex-end;
            max-width: 58%;
          }
        }

        @keyframes weather-card-icon-rain {
          0% {
            opacity: 0;
            transform: translate3d(-1px, 0, 0);
          }
          12% {
            opacity: 0.55;
          }
          78% {
            opacity: 0.4;
          }
          100% {
            opacity: 0;
            transform: translate3d(2px, 14px, 0);
          }
        }

        @keyframes weather-card-icon-snow {
          0% {
            opacity: 0;
            transform: translate3d(-2px, -6px, 0);
          }
          18% {
            opacity: 0.52;
          }
          50% {
            transform: translate3d(2px, 4px, 0);
          }
          82% {
            opacity: 0.38;
          }
          100% {
            opacity: 0;
            transform: translate3d(-1px, 12px, 0);
          }
        }

        @keyframes weather-card-icon-pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.06);
          }
        }

        @keyframes weather-card-icon-drift {
          0%, 100% {
            transform: translateX(-1.5px);
          }
          50% {
            transform: translateX(2px);
          }
        }

        @keyframes weather-card-icon-flash {
          0%, 100% {
            opacity: 1;
            transform: translateZ(0) scale(1);
          }
          18% {
            opacity: 0.55;
            transform: translateZ(0) scale(0.97);
          }
          32% {
            opacity: 1;
            transform: translateZ(0) scale(1.05);
          }
          48% {
            opacity: 0.7;
            transform: translateZ(0) scale(1);
          }
          64%, 100% {
            opacity: 1;
            transform: translateZ(0) scale(1);
          }
        }

        ${animations.enabled ? `
        @media (prefers-reduced-motion: reduce) {
          .weather-card__icon--rain-motion::after,
          .weather-card__icon--snow-motion::after,
          .weather-card__icon--sun-motion > ha-icon,
          .weather-card__icon--wind-motion > ha-icon,
          .weather-card__icon--cloud-motion > ha-icon,
          .weather-card__icon--storm-motion > ha-icon {
            animation: none !important;
          }
        }
        ` : `
        ha-card,
        .weather-card,
        .weather-card * {
          animation: none !important;
          transition: none !important;
        }
        `}
      ${card_focus_default}
      </style>
      <ha-card class="weather-card ${tapEnabled ? "weather-card--clickable" : ""}" style="--accent-color:${escapeHtml(accentColor)};" data-weather-card="root" ${tapEnabled ? `role="button" tabindex="0" aria-label="${escapeHtml(title)}"` : ""}>
        <div class="weather-card__content">
          <div class="weather-card__hero ${meteoalarmChipRowMarkup ? "" : "weather-card__hero--no-alert"} ${shouldAnimateEntrance ? "weather-card__hero--entering" : ""}">
            <div class="weather-card__topline">
              <div class="weather-card__title">${escapeHtml(title)}</div>
              ${chips.length ? `<div class="weather-card__chips ${shouldAnimateEntrance ? "weather-card__chips--entering" : ""}">${chips.join("")}</div>` : ""}
            </div>
            <div class="weather-card__main">
              <div class="weather-card__icon ${shouldAnimateEntrance ? "weather-card__icon--entering" : ""} ${iconMotionClass}">
                <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
                ${showUnavailableBadge ? `<span class="weather-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
              </div>
              <div class="weather-card__copy ${shouldAnimateEntrance ? "weather-card__copy--entering" : ""}">
                ${meteoalarmChipRowMarkup}
                <div class="weather-card__metrics ${shouldAnimateEntrance ? "weather-card__metrics--entering" : ""}">
                  <div class="weather-card__temperature">${escapeHtml(temperatureLabel)}</div>
                  ${config.show_condition !== false ? `<div class="weather-card__condition">${escapeHtml(conditionLabel)}</div>` : ""}
                </div>
              </div>
            </div>
          </div>
          ${forecastMarkup}
        </div>
      </ha-card>
      ${meteoalarmPopupMarkup}
    `;
        if (shouldAnimateEntrance) {
          this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
        }
        if (shouldAnimateForecast) {
          this._animateForecastOnNextRender = false;
        }
        const meteoalarmDialog = this.shadowRoot.querySelector('.weather-alert-panel[role="dialog"]');
        if (meteoalarmDialog instanceof HTMLElement) {
          window.NodaliaUtils?.bindModalFocus?.(this, meteoalarmDialog, {
            initialFocusSelector: ".weather-alert-panel__close"
          });
        } else {
          window.NodaliaUtils?.releaseModalFocus?.(this);
        }
        this._lastRenderSignature = this._getRenderSignature();
      }
    }
    _lazyNodaliaWeatherCard = NodaliaWeatherCard;
    return NodaliaWeatherCard;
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

  // src/cards/weather/weather-editor.ts
  var _lazyNodaliaWeatherCardEditor;
  function loadNodaliaWeatherCardEditor() {
    if (_lazyNodaliaWeatherCardEditor) {
      return _lazyNodaliaWeatherCardEditor;
    }
    class NodaliaWeatherCardEditor extends HTMLElement {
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
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorFilteredStatesSignature?.(
          hass,
          this._config?.language,
          (id) => id.startsWith("weather.") || id.startsWith("binary_sensor.")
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
      _getEntityOptions(path = "entity", domains = ["weather"]) {
        const normalizedDomains = domains.map((domain) => String(domain).trim()).filter(Boolean);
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
        } else if (toggleButton.dataset.editorToggle === "animations") {
          this._showAnimationSection = !this._showAnimationSection;
          this._render();
        } else if (toggleButton.dataset.editorToggle === "tap_actions") {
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
        const domains = Array.isArray(options.domains) && options.domains.length ? options.domains : ["weather"];
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity"
          data-domains="${escapeHtml(domains.join(","))}"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-placeholder="${escapeHtml(placeholder)}"
        ></div>
      </div>
    `;
      }
      _renderIconPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <ha-icon-picker
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          value="${escapeHtml(inputValue)}"
          ${placeholder}
        ></ha-icon-picker>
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
        const domains = String(host.dataset.domains || "weather").split(",").map((domain) => domain.trim()).filter(Boolean);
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
          Object.assign(control, { selector: { entity: { domain: domains.length === 1 ? domains[0] : domains } } });
        } else {
          control = document.createElement("select");
          const emptyOption = document.createElement("option");
          emptyOption.value = "";
          emptyOption.textContent = placeholder || this._editorLabel("ed.weather.select_entity");
          control.appendChild(emptyOption);
          this._getEntityOptions(field, domains).forEach((option) => {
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
        const tapAction = config.tap_action || "more-info";
        const holdAction = config.hold_action || "more-info";
        const doubleTapAction = config.double_tap_action || "none";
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
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.weather.general_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderEntityPickerField("ed.weather.entity_main", "entity", config.entity, {
          placeholder: "weather.casa",
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.weather.icon", "icon", config.icon, {
          placeholder: "mdi:weather-partly-cloudy",
          fullWidth: true
        })}
            ${this._renderTextField("ed.weather.name", "name", config.name, {
          placeholder: this._editorLabel("ed.weather.name_placeholder"),
          fullWidth: true
        })}
            ${this._renderSelectField(
          "ed.weather.unit_system",
          "unit_system",
          normalizeUnitSystem(config.unit_system),
          [
            { value: "auto", label: "ed.weather.unit_auto_ha" },
            { value: "metric", label: "ed.weather.unit_metric" },
            { value: "imperial", label: "ed.weather.unit_imperial" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.weather.temperature_unit",
          "temperature_unit",
          normalizeTemperatureUnitPreference(config.temperature_unit),
          [
            { value: "auto", label: "ed.weather.unit_auto_short" },
            { value: "c", label: "°C" },
            { value: "f", label: "°F" }
          ]
        )}
            ${this._renderSelectField(
          "ed.weather.wind_speed_unit",
          "wind_speed_unit",
          normalizeWindUnitPreference(config.wind_speed_unit),
          [
            { value: "auto", label: "ed.weather.unit_auto_short" },
            { value: "kmh", label: "ed.weather.wind_kmh" },
            { value: "mph", label: "ed.weather.wind_mph" }
          ]
        )}
            ${this._renderCheckboxField("ed.weather.show_condition", "show_condition", config.show_condition !== false)}
            ${this._renderCheckboxField("ed.weather.show_humidity_chip", "show_humidity_chip", config.show_humidity_chip !== false)}
            ${this._renderCheckboxField("ed.weather.show_wind_chip", "show_wind_chip", config.show_wind_chip !== false)}
            ${this._renderCheckboxField("ed.weather.show_pressure_chip", "show_pressure_chip", config.show_pressure_chip === true)}
            ${this._renderCheckboxField("ed.weather.show_meteoalarm_chip", "show_meteoalarm_chip", config.show_meteoalarm_chip === true)}
            ${config.show_meteoalarm_chip === true ? this._renderEntityPickerField("ed.weather.meteoalarm_entity", "meteoalarm_entity", config.meteoalarm_entity, {
          domains: ["binary_sensor"],
          placeholder: "binary_sensor.meteoalarm",
          fullWidth: true
        }) : ""}
            ${this._renderCheckboxField("ed.weather.show_forecast_details", "show_forecast_details", config.show_forecast_details === true)}
            ${config.show_forecast_details === true ? `
              ${this._renderCheckboxField("ed.weather.show_forecast_toggle", "show_forecast_toggle", config.show_forecast_toggle !== false)}
              ${this._renderSelectField(
          "ed.weather.forecast_view_visual",
          "forecast_view",
          normalizeForecastView(config.forecast_view),
          [
            { value: "cards", label: "ed.weather.forecast_view_cards" },
            { value: "chart", label: "ed.weather.forecast_view_chart" }
          ]
        )}
              ${this._renderSelectField(
          "ed.weather.forecast_type",
          "forecast_type",
          normalizeForecastType(config.forecast_type),
          [
            { value: "hourly", label: "ed.weather.forecast_hourly" },
            { value: "daily", label: "ed.weather.forecast_daily" }
          ]
        )}
              ${this._renderCheckboxField("ed.weather.forecast_chart_labels", "forecast_chart_labels", config.forecast_chart_labels === true)}
              ${this._renderCheckboxField("ed.weather.forecast_chart_color", "forecast_chart_color_enabled", config.forecast_chart_color_enabled === true)}
              ${config.forecast_chart_color_enabled === true ? this._renderSelectField(
          "ed.weather.forecast_chart_color_mode",
          "forecast_chart_color_mode",
          normalizeForecastChartColorMode(config.forecast_chart_color_mode),
          [
            { value: "temperature", label: "ed.weather.chart_color_temperature" },
            { value: "condition", label: "ed.weather.chart_color_condition" }
          ]
        ) : ""}
              ${this._renderTextField("ed.weather.forecast_slots_hourly", "forecast_slots_hourly", config.forecast_slots_hourly, {
          type: "number"
        })}
              ${this._renderTextField("ed.weather.forecast_slots_daily", "forecast_slots_daily", config.forecast_slots_daily, {
          type: "number"
        })}
            ` : ""}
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
          <div class="editor-grid editor-grid--stacked">
            ${this._renderSelectField(
          "ed.weather.tap_action",
          "tap_action",
          tapAction,
          [
            { value: "more-info", label: "ed.weather.tap_more_info" },
            { value: "none", label: "ed.weather.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.weather.hold_action",
          "hold_action",
          holdAction,
          [
            { value: "more-info", label: "ed.weather.tap_more_info" },
            { value: "none", label: "ed.weather.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.weather.double_tap_action",
          "double_tap_action",
          doubleTapAction,
          [
            { value: "none", label: "ed.weather.tap_none" },
            { value: "more-info", label: "ed.weather.tap_more_info" }
          ],
          { fullWidth: true }
        )}
          </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.weather.haptics_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.weather.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.weather.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderSelectField(
          "ed.weather.haptic_style",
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.weather.animations_section_hint"))}</div>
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
                  ${this._renderCheckboxField("ed.weather.enable_animations", "animations.enabled", animations.enabled !== false)}
                  ${this._renderCheckboxField("ed.weather.icon_animation_condition", "animations.icon_animation", animations.icon_animation !== false)}
                  ${this._renderTextField("ed.weather.content_entrance_ms", "animations.content_duration", animations.content_duration, {
          type: "number"
        })}
                  ${this._renderTextField("ed.weather.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, {
          type: "number"
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.weather.styles_section_hint"))}</div>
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
                  ${this._renderColorField("ed.weather.card_background", "styles.card.background", config.styles.card.background)}
                  ${this._renderTextField("ed.weather.card_border", "styles.card.border", config.styles.card.border)}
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
                  ${this._renderTextField("ed.weather.box_shadow", "styles.card.box_shadow", config.styles.card.box_shadow)}
                  ${this._renderTextField("ed.weather.padding", "styles.card.padding", config.styles.card.padding)}
                  ${this._renderTextField("ed.weather.gap", "styles.card.gap", config.styles.card.gap)}
                  ${this._renderTextField("ed.weather.icon_size", "styles.icon.size", config.styles.icon.size)}
                  ${this._renderColorField("ed.weather.icon_bubble_background", "styles.icon.background", config.styles.icon.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"
        })}
                  ${this._renderColorField("ed.weather.icon_color", "styles.icon.color", config.styles.icon.color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderTextField("ed.weather.chip_height", "styles.chip_height", config.styles.chip_height)}
                  ${this._renderTextField("ed.weather.chip_font_size", "styles.chip_font_size", config.styles.chip_font_size)}
                  ${this._renderTextField("ed.weather.chip_padding", "styles.chip_padding", config.styles.chip_padding)}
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
                  ${this._renderTextField("ed.weather.title_size", "styles.title_size", config.styles.title_size)}
                  ${this._renderTextField("ed.weather.temperature_size", "styles.temperature_size", config.styles.temperature_size)}
                  ${this._renderTextField("ed.weather.condition_size", "styles.condition_size", config.styles.condition_size)}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaWeatherCardEditor = NodaliaWeatherCardEditor;
    return NodaliaWeatherCardEditor;
  }

  // src/cards/weather/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaWeatherCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaWeatherCardEditor);
  try {
    window.NodaliaUtils?.registerCustomCard?.({
      type: CARD_TAG,
      name: "Nodalia Weather Card",
      description: "Tarjeta de tiempo elegante para Home Assistant",
      preview: true
    });
  } catch {
  }
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_WEATHER__ = publicApi;
})();
