/* Generated from src/cards/calendar. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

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

  // src/cards/calendar/calendar-constants.ts
  var CARD_TAG = "nodalia-calendar-card";
  var EDITOR_TAG = "nodalia-calendar-card-editor";
  var NODALIA_EVENT_METADATA_RE = /<!--\s*nodalia:event(?:\s+color="([^"]+)")?\s*-->/gi;
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var CALENDAR_DELETE_RECURRENCE_THIS = "";
  var CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE = "THISANDFUTURE";
  var VALID_TIME_RANGES = ["3d", "1w", "2w", "1m"];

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

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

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

  // src/cards/calendar/calendar-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);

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
  function sanitizeCssRuntimeText(value, fallback) {
    const raw = String(value ?? "").trim();
    if (!raw || isUnsafeCssValue(raw)) {
      return fallback;
    }
    return raw;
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

  // src/cards/calendar/calendar-defaults.ts
  var DEFAULT_CONFIG = {
    language: "auto",
    title: "Calendar",
    icon: "mdi:calendar-month",
    calendars: [],
    time_range: "1w",
    days_to_show: 7,
    max_visible_events: 2,
    refresh_interval: 300,
    allow_delete: true,
    weather_entity: "",
    native_event_webhook: "",
    security: {
      allow_webhooks_for_non_admin: false
    },
    tint_auto: true,
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      content_duration: 260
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
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        on_color: "color-mix(in srgb, var(--primary-color) 52%, var(--primary-text-color))",
        off_color: "color-mix(in srgb, var(--primary-text-color) 62%, var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 48%, transparent)))",
        size: "38px"
      },
      tint: {
        color: "var(--primary-color)"
      },
      title_size: "17px",
      event_size: "13px",
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      chip_size: "11px"
    }
  };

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

  // src/cards/calendar/calendar-helpers.ts
  function shouldDarkenCalendarBubbleIconGlyph(state, accentColor) {
    const contrast = typeof window !== "undefined" ? window.NodaliaBubbleContrast : null;
    if (contrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor)) {
      return true;
    }
    const hue = contrast?.parseCssColorHue?.(accentColor);
    if (hue === null || hue === void 0 || Number.isNaN(hue)) {
      return false;
    }
    return hue >= 35 && hue <= 165 || (hue >= 300 || hue <= 20);
  }
  function sanitizeCalendarTint(value) {
    const s = sanitizeCssRuntimeValue(value);
    if (!s) {
      return "";
    }
    if (/^#[0-9a-f]{3,8}$/i.test(s)) {
      return s;
    }
    if (/^rgba?\(/i.test(s) && s.length < 140) {
      return s;
    }
    if (/^color-mix\(/i.test(s) && s.length < 240) {
      return s;
    }
    if (/^var\(--[a-zA-Z0-9_-]+\)$/i.test(s)) {
      return s;
    }
    return "";
  }
  function extractNodaliaEventColor(description) {
    const text = String(description ?? "");
    let color = "";
    text.replace(NODALIA_EVENT_METADATA_RE, (_match, rawColor) => {
      const safeColor = sanitizeCalendarTint(rawColor);
      if (safeColor) {
        color = safeColor;
      }
      return "";
    });
    return color;
  }
  function stripNodaliaEventMetadata(description) {
    return String(description ?? "").replace(NODALIA_EVENT_METADATA_RE, "").replace(/\n{3,}/g, "\n\n").trim();
  }
  function appendNodaliaEventMetadata(description, { color = "" } = {}) {
    const cleanDescription = stripNodaliaEventMetadata(description);
    const safeColor = sanitizeCalendarTint(color);
    if (!safeColor) {
      return cleanDescription;
    }
    const metadata = `<!-- nodalia:event color="${safeColor}" -->`;
    return cleanDescription ? `${cleanDescription}

${metadata}` : metadata;
  }
  function sanitizeCssRuntimeValue(value) {
    return sanitizeCssRuntimeText(value, "");
  }
  function daysFromTimeRange(tr) {
    return (/* @__PURE__ */ new Map([["3d", 3], ["1w", 7], ["2w", 14], ["1m", 31]])).get(String(tr)) || 7;
  }
  function normalizeCalendarEntries(calendars) {
    if (!Array.isArray(calendars)) {
      return [];
    }
    const out = [];
    calendars.forEach((raw) => {
      if (typeof raw === "string") {
        out.push({
          entity: String(raw ?? "").trim(),
          label: "",
          tint: ""
        });
        return;
      }
      if (isObject(raw)) {
        out.push({
          entity: String(raw.entity ?? "").trim(),
          label: String(raw.label ?? "").trim(),
          tint: sanitizeCalendarTint(raw.tint)
        });
      }
    });
    return out;
  }
  function localDateFromInput(value, hour) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? "").trim());
    if (!match) return null;
    const year = Number(match[1]), month = Number(match[2]) - 1, day = Number(match[3]);
    const parsed = /* @__PURE__ */ new Date(0);
    parsed.setHours(hour, 0, 0, 0);
    parsed.setFullYear(year, month, day);
    return Number.isFinite(parsed.getTime()) && parsed.getFullYear() === year && parsed.getMonth() === month && parsed.getDate() === day ? parsed : null;
  }
  function parseCalendarDateOnlyLocal(value) {
    return localDateFromInput(value, 12);
  }
  function eventDate(value) {
    if (value instanceof Date) return Number.isFinite(value.getTime()) ? new Date(value.getTime()) : null;
    if (typeof value === "string") {
      if (/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return parseCalendarDateOnlyLocal(value);
      const parsed = new Date(value);
      return Number.isFinite(parsed.getTime()) ? parsed : null;
    }
    if (isObject(value)) {
      if (value.dateTime) return eventDate(String(value.dateTime));
      if (value.date) return eventDate(String(value.date));
    }
    return null;
  }
  function calendarEventUid(value) {
    const event = isObject(value) ? value : {};
    const data = isObject(event.eventData) ? event.eventData : {};
    return String(event.uid ?? data.uid ?? "").trim();
  }
  function calendarEventRecurrenceId(value) {
    const event = isObject(value) ? value : {};
    const data = isObject(event.eventData) ? event.eventData : {};
    return String(event.recurrence_id ?? data.recurrence_id ?? "").trim();
  }
  function calendarEventKey(value) {
    const event = isObject(value) ? value : {};
    const source = String(event?._entity || "");
    const uid = calendarEventUid(event) || String(event?.id || "");
    const recurrence = calendarEventRecurrenceId(event);
    const start = eventDate(event?.start)?.toISOString() || "";
    const summary = String(event?.summary || event?.message || "");
    return `${source}|${uid}|${recurrence}|${start}|${summary}`;
  }
  function forecastDayKey(value) {
    const formatDateKey = (date) => {
      if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
        return "";
      }
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    };
    if (typeof value === "number" && Number.isFinite(value)) {
      const ms = value > 1e12 ? value : value * 1e3;
      const parsedNum = new Date(ms);
      return formatDateKey(parsedNum);
    }
    const raw = String(value ?? "").trim();
    if (!raw) {
      return "";
    }
    if (/^\d{10,13}$/.test(raw)) {
      const numeric = Number(raw);
      if (Number.isFinite(numeric)) {
        const ms = raw.length >= 13 ? numeric : numeric * 1e3;
        const parsedNum = new Date(ms);
        return formatDateKey(parsedNum);
      }
    }
    const datePrefixMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
    if (datePrefixMatch) return formatDateKey(parseCalendarDateOnlyLocal(datePrefixMatch[0]));
    const parsed = new Date(raw);
    return formatDateKey(parsed);
  }
  function withForecastDateFromKey(key, value) {
    if (!isObject(value) || !forecastDayKey(key)) {
      return value;
    }
    if ("datetime" in value || "date" in value || "day" in value || "time" in value || "timestamp" in value) {
      return value;
    }
    return { date: key, ...value };
  }
  function pickFirstFiniteNumber(...candidates) {
    for (const candidate of candidates) {
      const n = parseFiniteNumericValue(candidate);
      if (n !== null) {
        return n;
      }
    }
    return null;
  }
  function weatherSupportedFeature(state, feature) {
    return Boolean((Number(state?.attributes?.supported_features) || 0) & feature);
  }
  function supportedWeatherForecastTypes(state) {
    const types = [];
    if (weatherSupportedFeature(state, 1)) {
      types.push("daily");
    }
    if (weatherSupportedFeature(state, 4)) {
      types.push("twice_daily");
    }
    if (weatherSupportedFeature(state, 2)) {
      types.push("hourly");
    }
    return types.length ? types : ["daily", "twice_daily", "hourly"];
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("styles.card.background")) {
      return DEFAULT_CONFIG.styles.card.background;
    }
    if (normalizedField.endsWith("styles.icon.background")) {
      return DEFAULT_CONFIG.styles.icon.background;
    }
    if (normalizedField.endsWith("styles.icon.on_color")) {
      return DEFAULT_CONFIG.styles.icon.on_color;
    }
    if (normalizedField.endsWith("styles.icon.off_color")) {
      return DEFAULT_CONFIG.styles.icon.off_color;
    }
    if (normalizedField.endsWith("styles.tint.color")) {
      return DEFAULT_CONFIG.styles.tint.color;
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function formatDateLabel(date, locale) {
    return getDateTimeFormatter(locale, {
      weekday: "short",
      day: "2-digit",
      month: "short"
    }).format(date);
  }
  function formatTimeLabel(date, locale) {
    return getDateTimeFormatter(locale, {
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  }
  function normalizeCalendarFetchResult(raw) {
    const rows = Array.isArray(raw) ? raw : isObject(raw) && Array.isArray(raw.events) ? raw.events : [];
    return rows.filter((item) => isObject(item));
  }
  function eventIsAllDay(value) {
    const event = isObject(value) ? value : {};
    const start = isObject(event.start) ? event.start : {};
    return Boolean(start.date && !start.dateTime);
  }
  function parseDateInputAsLocalDate(value) {
    return localDateFromInput(value, 0);
  }
  function dateInputIsBeforeToday(value) {
    const parsed = parseDateInputAsLocalDate(value);
    if (!parsed) {
      return false;
    }
    const now = /* @__PURE__ */ new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return parsed.getTime() < today.getTime();
  }

  // src/cards/calendar/calendar-config.ts
  function normalizeConfig(config = {}) {
    const defaults = DEFAULT_CONFIG;
    const normalized = mergeConfig(defaults, isObject(config) ? config : {});
    normalized.allow_delete = normalized.allow_delete !== false;
    let timeRange = String(normalized.time_range || "").trim();
    if (!VALID_TIME_RANGES.includes(timeRange)) {
      const legacyDays = parseFiniteNumericValue(normalized.days_to_show);
      if (legacyDays !== null) {
        if (legacyDays <= 3) {
          timeRange = "3d";
        } else if (legacyDays <= 7) {
          timeRange = "1w";
        } else if (legacyDays <= 14) {
          timeRange = "2w";
        } else {
          timeRange = "1m";
        }
      } else {
        timeRange = DEFAULT_CONFIG.time_range;
      }
    }
    normalized.time_range = timeRange;
    const daysToShow = Math.min(62, Math.max(1, daysFromTimeRange(timeRange)));
    normalized.days_to_show = daysToShow;
    delete normalized.quick_reminder_webhook;
    normalized.native_event_webhook = String(normalized.native_event_webhook ?? "").trim();
    const priorSecurity = isObject(normalized.security) ? normalized.security : {};
    const security = {
      ...DEFAULT_CONFIG.security,
      ...priorSecurity
    };
    if (security.allow_webhooks_for_non_admin === void 0) {
      security.allow_webhooks_for_non_admin = priorSecurity.require_admin_for_webhooks === true ? false : DEFAULT_CONFIG.security.allow_webhooks_for_non_admin;
    }
    security.allow_webhooks_for_non_admin = security.allow_webhooks_for_non_admin === true;
    normalized.security = security;
    normalized.weather_entity = String(normalized.weather_entity ?? "").trim();
    normalized.max_visible_events = Math.min(
      12,
      Math.max(1, parseFiniteNumericValue(normalized.max_visible_events) || DEFAULT_CONFIG.max_visible_events)
    );
    const refreshInterval = Math.min(3600, Math.max(30, parseFiniteNumericValue(normalized.refresh_interval) || DEFAULT_CONFIG.refresh_interval));
    normalized.refresh_interval = refreshInterval;
    const rawStyles = isObject(normalized.styles) ? normalized.styles : {};
    if (!rawStyles.chip_font_size && rawStyles.chip_size) rawStyles.chip_font_size = rawStyles.chip_size;
    const card = isObject(rawStyles.card) ? rawStyles.card : {};
    const icon = isObject(rawStyles.icon) ? rawStyles.icon : {};
    const tint = isObject(rawStyles.tint) ? rawStyles.tint : {};
    const projected = normalizeControlStyles(rawStyles, DEFAULT_CONFIG.styles, (value, fallback) => sanitizeCssRuntimeValue(value) || fallback);
    const styles = { ...rawStyles, ...projected, card: { ...card, ...projected.card }, icon: { ...icon, ...projected.icon }, tint: { ...tint, ...projected.tint } };
    if (icon.color && !styles.icon.on_color) styles.icon.on_color = sanitizeCssRuntimeValue(icon.color) || DEFAULT_CONFIG.styles.icon.on_color;
    normalized.styles = styles;
    const haptics = mergeConfig(DEFAULT_CONFIG.haptics, isObject(normalized.haptics) ? normalized.haptics : {});
    const hapticStyle = String(haptics.style ?? "");
    const rawAnimations = isObject(normalized.animations) ? normalized.animations : {};
    const animationDuration = parseFiniteNumericValue(rawAnimations.content_duration);
    const animations = {
      ...rawAnimations,
      enabled: rawAnimations.enabled !== false,
      content_duration: Math.max(120, animationDuration ?? DEFAULT_CONFIG.animations.content_duration)
    };
    const fields = {
      days_to_show: daysToShow,
      refresh_interval: refreshInterval,
      security: { ...security, allow_webhooks_for_non_admin: security.allow_webhooks_for_non_admin === true },
      entity: typeof normalized.entity === "string" ? normalized.entity : "",
      language: typeof normalized.language === "string" ? normalized.language : "auto",
      weather_entity: String(normalized.weather_entity),
      styles,
      animations,
      calendars: normalizeCalendarEntries(normalized.calendars),
      haptics: {
        ...haptics,
        enabled: haptics.enabled === true,
        fallback_vibrate: haptics.fallback_vibrate === true,
        style: Object.prototype.hasOwnProperty.call(HAPTIC_PATTERNS, hapticStyle) ? hapticStyle : DEFAULT_CONFIG.haptics.style
      }
    };
    const configFields = { ...normalized, ...fields };
    return configFields;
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

  // src/cards/calendar/calendar-composer.css
  var calendar_composer_default = '.calendar-composer{display:grid;inset:0;opacity:0;overflow:auto;overscroll-behavior:contain;padding:12px;pointer-events:none;place-items:center;position:absolute;touch-action:pan-y;transition:opacity 180ms ease;-webkit-overflow-scrolling:touch;z-index:3}.calendar-composer.is-open{opacity:1;pointer-events:auto}.calendar-delete-recurrence.is-open{z-index:4}.calendar-delete-recurrence__text{color:var(--secondary-text-color);font-size:13px;line-height:1.45;margin:0}.calendar-delete-recurrence__choices{display:grid;gap:8px}.calendar-delete-recurrence__choices .calendar-composer__btn{justify-self:stretch;width:100%}.calendar-delete-recurrence__error{background:color-mix(in srgb,var(--error-color, #db4437) 12%,transparent);border:1px solid color-mix(in srgb,var(--error-color, #db4437) 35%,transparent);border-radius:10px;color:var(--error-color, #db4437);font-size:13px;line-height:1.4;margin:0;padding:8px 10px}.calendar-composer__backdrop{-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);background:rgba(8,10,16,0.48);inset:0;position:absolute}.calendar-composer__panel{background:radial-gradient(circle at 12% 8%,color-mix(in srgb,var(--calendar-expanded-accent) 18%,transparent) 0%,transparent 48%),var(--ha-card-background, var(--card-background-color, #1d212b));border:0;border-radius:28px;box-shadow:0 28px 72px rgba(0,0,0,0.4),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);display:grid;gap:14px;max-height:calc(100% - 24px);max-width:min(100%,620px);overflow:auto;padding:22px;position:relative;width:min(100%,620px);z-index:1}.calendar-composer__title{font-size:var(--calendar-title-size);font-weight:800;letter-spacing:-0.02em}.calendar-composer__row{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr))}.calendar-composer__row[hidden]{display:none!important}.calendar-composer__row--middle{align-items:center}.calendar-composer__field{display:grid;gap:6px}.calendar-composer__field--color{align-items:start;justify-items:start}.calendar-composer__field>span,.calendar-composer__check>span{font-size:12px;font-weight:700}.calendar-composer__field input,.calendar-composer__field textarea,.calendar-composer__field select{appearance:none;background:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border:0;border-radius:12px;color:var(--primary-text-color);font:inherit;min-height:40px;padding:9px 12px;width:100%}.calendar-composer__field textarea{line-height:1.35;min-height:76px;resize:vertical}.calendar-composer .editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.calendar-composer .editor-color-picker{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 8%,transparent);border-radius:999px;cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.calendar-composer .editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.calendar-composer .editor-color-picker:hover,.calendar-composer .editor-color-picker:focus-within{border-color:color-mix(in srgb,var(--primary-text-color) 22%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}.calendar-composer .editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}.calendar-composer__check{align-items:center;display:inline-grid;gap:8px;grid-template-columns:auto minmax(0,1fr);margin-top:22px}.calendar-composer__check input{appearance:none;background:color-mix(in srgb,var(--primary-text-color) 11%,transparent);border:0;border-radius:999px;cursor:pointer;height:22px;margin:0;position:relative;transition:background 160ms ease;width:40px}.calendar-composer__check input::before{background:#ffffff;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.26);content:"";height:16px;left:3px;position:absolute;top:3px;transition:transform 160ms cubic-bezier(0.22,1,0.36,1);width:16px}.calendar-composer__check input:checked{background:var(--calendar-expanded-accent)}.calendar-composer__check input:checked::before{transform:translateX(18px)}.calendar-composer__error{align-items:center;background:color-mix(in srgb,var(--error-color, #db4437) 13%,transparent);border:1px solid color-mix(in srgb,var(--error-color, #db4437) 34%,transparent);border-radius:12px;color:var(--error-color, #db4437);display:flex;font-size:12px;font-weight:800;gap:8px;line-height:1.35;padding:9px 10px}.calendar-composer__error[hidden]{display:none}.calendar-composer__error ha-icon{flex:0 0 auto;height:18px;width:18px}.calendar-composer__actions{display:flex;gap:8px;justify-content:flex-end}.calendar-composer__btn{appearance:none;background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:0;border-radius:999px;color:var(--primary-text-color);cursor:pointer;font:inherit;font-size:13px;font-weight:700;min-height:40px;padding:0 18px;transition:background 150ms ease,transform 150ms ease,box-shadow 150ms ease}.calendar-composer__btn:hover{background:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.calendar-composer__btn--primary{background:var(--calendar-expanded-accent);box-shadow:0 8px 20px color-mix(in srgb,var(--calendar-expanded-accent) 32%,transparent);color:#ffffff}.calendar-composer__btn--primary:hover{background:color-mix(in srgb,var(--calendar-expanded-accent) 88%,#ffffff)}';

  // src/cards/calendar/calendar-card.ts
  function createCalendarSignature(prefix) {
    let hash = 2166136261;
    return {
      mix(value) {
        const text = value === null || value === void 0 ? "" : String(value);
        for (let i = 0; i < text.length; i += 1) {
          hash ^= text.charCodeAt(i);
          hash = Math.imul(hash, 16777619) >>> 0;
        }
        hash = Math.imul(hash ^ 2654435769, 16777619) >>> 0;
      },
      key: () => `${prefix}:${hash.toString(36)}`
    };
  }
  var _lazyNodaliaCalendarCard;
  function loadNodaliaCalendarCard() {
    if (_lazyNodaliaCalendarCard) {
      return _lazyNodaliaCalendarCard;
    }
    class NodaliaCalendarCard extends HTMLElement {
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        const entityId = window.NodaliaUtils.findStubEntityIds(
          hass,
          entities,
          entitiesFallback,
          ["calendar"],
          1
        )[0];
        return { ...cloneConfigValue(DEFAULT_CONFIG), calendars: entityId ? [{ entity: entityId }] : [] };
      }
      static getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
          domains: ["calendar"],
          buildConfig: (_hass, selectedEntityId) => ({ calendars: [{ entity: selectedEntityId }] })
        });
      }
      getCardSize() {
        const visible = Math.max(1, Math.min(Number(this._config?.max_visible_events) || 2, 6));
        return Math.min(8, visible + 2);
      }
      getGridOptions() {
        return { columns: "full", min_columns: 6, min_rows: 2, rows: "auto" };
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._contextGeneration = 0;
        this._composerGeneration = 0;
        this._composerSavingGeneration = null;
        this._weatherSubscriptionGeneration = 0;
        this._weatherForecastRevision = 0;
        this._weatherForecastConnection = void 0;
        this._config = normalizeConfig(DEFAULT_CONFIG);
        this._hass = null;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._events = [];
        this._loading = false;
        this._error = "";
        this._refreshTimer = 0;
        this._hadHass = false;
        this._lastRenderSignature = "";
        this._calendarEntrancePlayed = false;
        this._expandedOverlayEntrancePlayed = false;
        this._calendarEntrancePlayFrame = 0;
        this._expandedOverlayEntrancePlayFrame = 0;
        this._expandedOpen = false;
        this._composerGeneration += 1;
        this._nativeEventComposerOpen = false;
        this._nativeComposerError = "";
        this._nativeComposerCalendarValue = "";
        this._expandedMonthDayKey = "";
        this._expandedEventDetailKey = "";
        this._deleteRecurringChoiceKey = "";
        this._deleteRecurrenceError = "";
        this._expandedOpenedForDeleteRecurrenceOnly = false;
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowKeydown = this._onShadowKeydown.bind(this);
        this._onDocVisibility = this._onDocVisibility.bind(this);
        this._onExternalOpenRequest = this._onExternalOpenRequest.bind(this);
        this._viewVisibilityObserver = null;
        this._wasInViewport = false;
        this._weatherForecastByDay = /* @__PURE__ */ new Map();
        this._weatherForecastEvents = {};
        this._weatherForecastSubscription = null;
        this._weatherForecastSubscriptionKey = "";
        this._refreshInFlight = false;
        this._refreshQueued = false;
        this._refreshRunId = 0;
      }
      _uiText(path, fallback, values = {}) {
        if (window.NodaliaI18n?.translateCalendarUi) {
          return window.NodaliaI18n.translateCalendarUi(
            this._hass,
            this._config?.language ?? "auto",
            path,
            fallback,
            values
          );
        }
        return fallback;
      }
      _timeRangeChipLabel(timeRange) {
        switch (timeRange || DEFAULT_CONFIG.time_range) {
          case "3d":
            return this._uiText("timeRange.threeDays", "3 days");
          case "1w":
            return this._uiText("timeRange.oneWeek", "1 week");
          case "2w":
            return this._uiText("timeRange.twoWeeks", "2 weeks");
          case "1m":
            return this._uiText("timeRange.oneMonth", "1 month");
          default:
            return this._uiText("timeRange.oneWeek", "1 week");
        }
      }
      _onDocVisibility() {
        if (typeof document === "undefined" || document.visibilityState !== "visible") {
          return;
        }
        if (!this._hass || !(this._config.calendars || []).some((c) => c && c.entity)) {
          return;
        }
        void this._refreshEvents();
      }
      _triggerHaptic(styleOverride = null) {
        const haptics = this._config?.haptics || DEFAULT_CONFIG.haptics;
        if (haptics.enabled !== true) {
          return;
        }
        const style = styleOverride || haptics.style || DEFAULT_CONFIG.haptics.style;
        this.dispatchEvent(new CustomEvent("haptic", {
          bubbles: true,
          cancelable: false,
          composed: true,
          detail: style
        }));
        if (haptics.fallback_vibrate === true && typeof navigator?.vibrate === "function") {
          const patterns = HAPTIC_PATTERNS;
          navigator.vibrate(patterns[style] || HAPTIC_PATTERNS.selection);
        }
      }
      _calendarMatchesExternalRequest(detail = {}) {
        const requested = String(detail.entity_id || detail.entity || "").trim();
        if (!requested) {
          return true;
        }
        return (this._config?.calendars || []).some((calendar) => String(calendar?.entity || "").trim() === requested);
      }
      _openExpandedCalendar({ date = "", eventKey = "" } = {}) {
        this._expandedMonthDayKey = "";
        const focusDate = eventDate(date);
        if ((this._config?.time_range || DEFAULT_CONFIG.time_range) === "1m" && focusDate) {
          this._expandedMonthDayKey = `${focusDate.getFullYear()}-${focusDate.getMonth()}-${focusDate.getDate()}`;
        }
        this._expandedEventDetailKey = String(eventKey || "");
        this._nativeComposerError = "";
        this._composerGeneration += 1;
        this._nativeEventComposerOpen = false;
        this._deleteRecurringChoiceKey = "";
        this._deleteRecurrenceError = "";
        this._expandedOpenedForDeleteRecurrenceOnly = false;
        this._expandedOpen = true;
        this._expandedOverlayEntrancePlayed = false;
        this._triggerHaptic("selection");
        this._renderIfChanged(true);
      }
      _onExternalOpenRequest(event) {
        const detail = event instanceof CustomEvent && isObject(event.detail) ? event.detail : {};
        if (!this._calendarMatchesExternalRequest(detail)) {
          return;
        }
        event?.preventDefault?.();
        this._openExpandedCalendar({
          date: detail.date || detail.start || "",
          eventKey: detail.event_key || detail.eventKey || ""
        });
      }
      async _fetchCalendarEventsViaRest(entityId, start, end, hass = this._hass) {
        if (!hass?.auth?.fetchWithAuth || typeof hass.auth.fetchWithAuth !== "function") {
          return [];
        }
        const qs = `start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
        try {
          const response = await hass.auth.fetchWithAuth(
            `/api/calendars/${encodeURIComponent(entityId)}?${qs}`
          );
          if (!response.ok) {
            return [];
          }
          const data = await response.json();
          return normalizeCalendarFetchResult(data);
        } catch (_error) {
          return [];
        }
      }
      connectedCallback() {
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeydown);
        if (typeof document !== "undefined") {
          document.addEventListener("visibilitychange", this._onDocVisibility);
        }
        if (typeof window !== "undefined") {
          window.addEventListener("nodalia-calendar-card-open", this._onExternalOpenRequest);
        }
        this._attachViewVisibilityObserver();
        this._cancelCalendarEntrancePlayFrames();
        this._calendarEntrancePlayed = false;
        if (this._hadHass) {
          this._renderIfChanged(true);
        }
        this._ensureWeatherForecastSubscription();
        void this._refreshEvents();
      }
      disconnectedCallback() {
        window.NodaliaUtils?.releaseModalFocus?.(this);
        if (typeof document !== "undefined") {
          document.removeEventListener("visibilitychange", this._onDocVisibility);
        }
        if (typeof window !== "undefined") {
          window.removeEventListener("nodalia-calendar-card-open", this._onExternalOpenRequest);
        }
        this._detachViewVisibilityObserver();
        this.shadowRoot?.removeEventListener("click", this._onShadowClick);
        this.shadowRoot?.removeEventListener("keydown", this._onShadowKeydown);
        if (this._refreshTimer) {
          window.clearTimeout(this._refreshTimer);
          this._refreshTimer = 0;
        }
        this._cancelCalendarEntrancePlayFrames();
        this._contextGeneration += 1;
        this._composerGeneration += 1;
        this._invalidateRefresh();
        this._calendarEntrancePlayed = false;
        this._wasInViewport = false;
        this._unsubscribeWeatherForecast();
      }
      _cancelCalendarEntrancePlayFrames() {
        if (this._calendarEntrancePlayFrame) {
          window.cancelAnimationFrame(this._calendarEntrancePlayFrame);
          this._calendarEntrancePlayFrame = 0;
        }
        if (this._expandedOverlayEntrancePlayFrame) {
          window.cancelAnimationFrame(this._expandedOverlayEntrancePlayFrame);
          this._expandedOverlayEntrancePlayFrame = 0;
        }
      }
      _attachViewVisibilityObserver() {
        if (this._viewVisibilityObserver || typeof IntersectionObserver !== "function") {
          return;
        }
        this._viewVisibilityObserver = new IntersectionObserver(
          (entries) => {
            if (!this.isConnected) {
              return;
            }
            const visible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio > 0);
            if (visible === this._wasInViewport) {
              return;
            }
            this._wasInViewport = visible;
            if (!visible) {
              return;
            }
            this._cancelCalendarEntrancePlayFrames();
            this._calendarEntrancePlayed = false;
            this._renderIfChanged(true);
          },
          { threshold: [0, 0.01] }
        );
        this._viewVisibilityObserver.observe(this);
      }
      _detachViewVisibilityObserver() {
        if (!this._viewVisibilityObserver) {
          return;
        }
        this._viewVisibilityObserver.disconnect();
        this._viewVisibilityObserver = null;
      }
      _invalidateRefresh() {
        this._refreshRunId += 1;
        this._refreshInFlight = false;
        this._refreshQueued = false;
        this._loading = false;
        if (this._refreshTimer) window.clearTimeout(this._refreshTimer);
        this._refreshTimer = 0;
      }
      _contextKey(config = this._config) {
        return JSON.stringify([
          config.calendars.map((entry) => entry.entity),
          config.days_to_show,
          config.weather_entity,
          config.native_event_webhook,
          config.security.allow_webhooks_for_non_admin
        ]);
      }
      setConfig(config) {
        const previous = this._config;
        const next = normalizeConfig(config);
        const changed = this._contextKey(previous) !== this._contextKey(next);
        this._config = next;
        if (changed) {
          this._contextGeneration += 1;
          this._composerGeneration += 1;
          this._nativeEventComposerOpen = false;
          this._nativeComposerError = "";
          this._nativeComposerCalendarValue = "";
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._expandedEventDetailKey = "";
          this._events = [];
          this._invalidateRefresh();
        }
        if (previous.weather_entity !== next.weather_entity) {
          this._unsubscribeWeatherForecast();
          this._weatherForecastByDay.clear();
          this._weatherForecastEvents = {};
        }
        this._ensureWeatherForecastSubscription();
        void this._refreshEvents();
      }
      set hass(hass) {
        const user = `${Boolean(hass)}:${hass?.user?.id || ""}:${hass?.user?.is_admin === true}`;
        const changed = this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== user;
        this._contextConnection = hass?.connection;
        this._contextAuth = hass?.auth;
        this._contextUser = user;
        this._hass = hass;
        if (changed) {
          this._contextGeneration += 1;
          this._composerGeneration += 1;
          this._invalidateRefresh();
          this._unsubscribeWeatherForecast();
          this._weatherForecastByDay.clear();
          this._weatherForecastEvents = {};
        }
        if (!hass) {
          this._hadHass = false;
          this._events = [];
          this._renderIfChanged(true);
          return;
        }
        this._ensureWeatherForecastSubscription();
        if (!this._hadHass || changed) {
          this._hadHass = true;
          void this._refreshEvents();
          return;
        }
        this._renderIfChanged(false);
      }
      _getLocale() {
        const resolved = window.NodaliaI18n?.resolveHass?.(null);
        const hass = this._hass ?? resolved;
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto");
        const locale = isObject(resolved) && isObject(resolved.locale) ? resolved.locale : {};
        return (lang ? window.NodaliaI18n?.localeTag?.(lang) : "") || this._hass?.locale?.language || String(locale.language || "en");
      }
      _getCalendarEntityLabel(entityId) {
        const id = String(entityId ?? "").trim();
        if (!id) {
          return "";
        }
        const friendly = String(this._hass?.states?.[id]?.attributes?.friendly_name ?? "").trim();
        if (friendly) {
          return friendly;
        }
        const short = id.includes(".") ? id.slice(id.indexOf(".") + 1) : id;
        const humanized = short.replace(/_/g, " ").trim();
        return humanized || id;
      }
      _getAvailableNativeCalendarIds() {
        const configured = (this._config?.calendars || []).map((c) => String(c?.entity || "").trim()).filter(Boolean);
        if (configured.length) {
          return configured;
        }
        return Object.keys(this._hass?.states || {}).filter((id) => id.startsWith("calendar.")).sort((left, right) => left.localeCompare(right, "en"));
      }
      _getCalendarEntry(entityId) {
        const id = String(entityId ?? "").trim();
        const list = Array.isArray(this._config?.calendars) ? this._config.calendars : [];
        return list.find((c) => c.entity === id) || { entity: id, label: "", tint: "" };
      }
      _getEventSubtitleForDisplay(entityId) {
        const entry = this._getCalendarEntry(entityId);
        if (entry.label) {
          return entry.label;
        }
        return this._getCalendarEntityLabel(entityId);
      }
      _getCalendarTintDotCss(entityId) {
        const tint = sanitizeCalendarTint(this._getCalendarEntry(entityId).tint);
        return tint || "var(--primary-color)";
      }
      _getEventTint(event) {
        const colorOverride = extractNodaliaEventColor(event?.description);
        if (colorOverride) {
          return colorOverride;
        }
        return sanitizeCalendarTint(this._getCalendarEntry(event?._entity).tint);
      }
      _capitalizeFirst(text) {
        const s = String(text ?? "").trim();
        if (!s) {
          return "";
        }
        return s.charAt(0).toUpperCase() + s.slice(1);
      }
      _renderWeatherBadge(dayDate, weatherByDay, className = "calendar-day__weather") {
        const w = this._getWeatherForDay(dayDate, weatherByDay);
        if (!w) {
          return "";
        }
        const icon = weatherConditionIcon(w?.condition);
        const minRaw = w.tempMin !== null && Number.isFinite(w.tempMin) ? Math.round(w.tempMin) : null;
        const maxRaw = w.tempMax !== null && Number.isFinite(w.tempMax) ? Math.round(w.tempMax) : null;
        const hasCondition = Boolean(String(w?.condition || "").trim());
        if (minRaw === null && maxRaw === null && !hasCondition) {
          return "";
        }
        const minText = minRaw === null ? "—" : `${minRaw}°`;
        const maxText = maxRaw === null ? "—" : `${maxRaw}°`;
        return `<div class="${escapeHtml(className)}"><ha-icon icon="${escapeHtml(icon)}"></ha-icon><span>${escapeHtml(minText)} / ${escapeHtml(maxText)}</span></div>`;
      }
      _renderDetailBackButton(action, label) {
        return `<button type="button" class="calendar-expanded__day-back" data-action="${escapeHtml(action)}">
              <ha-icon icon="mdi:chevron-left"></ha-icon>
              <span>${escapeHtml(label)}</span>
            </button>`;
      }
      _renderExpandedMonthDayDetail(events, focusDate, config, locale, weatherByDay) {
        const sorted = [...events].sort((left, right) => {
          const a = eventDate(left?.start)?.getTime() || 0;
          const b = eventDate(right?.start)?.getTime() || 0;
          return a - b;
        });
        const longTitle = this._capitalizeFirst(
          getDateTimeFormatter(locale, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          }).format(focusDate)
        );
        const eventsHtml = sorted.map((ev) => this._renderSingleEventHtml(ev, config, locale, { detailAction: true })).join("");
        return `
      <div class="calendar-expanded__day-detail">
        <div class="calendar-expanded__day-detail-toolbar">
          ${this._renderDetailBackButton("month-day-back", this._uiText("buttons.month", "Month"))}
        </div>
        <div class="calendar-expanded__day-detail-heading">
          <div class="calendar-expanded__day-detail-title">${escapeHtml(longTitle)}</div>
          ${this._renderWeatherBadge(focusDate, weatherByDay, "calendar-expanded__weather")}
        </div>
        ${sorted.length ? `<div class="calendar-expanded__day-detail-scroll">${eventsHtml}</div>` : `<div class="calendar-expanded__day-empty">${escapeHtml(this._uiText("empty.day", "No events this day."))}</div>`}
      </div>
    `;
      }
      _renderExpandedEventDetail(event, config, locale) {
        const start = eventDate(event?.start);
        const end = eventDate(event?.end);
        const eventKey = calendarEventKey(event);
        const summary = String(event?.summary || event?.message || this._uiText("event.untitled", "Untitled event")).trim();
        const subtitle = this._getEventSubtitleForDisplay(event?._entity);
        const timeLabel = eventIsAllDay(event) ? this._uiText("allDay", "All day") : start && end ? `${formatTimeLabel(start, locale)} - ${formatTimeLabel(end, locale)}` : start ? formatTimeLabel(start, locale) : "";
        const dayLabel = start ? this._capitalizeFirst(
          getDateTimeFormatter(locale, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          }).format(start)
        ) : "";
        const description = stripNodaliaEventMetadata(event?.description);
        const location = String(event?.location || "").trim();
        const rrule = String(event?.rrule || "").trim();
        const repeatLabel = this._formatRruleDisplayLabel(rrule);
        const tint = this._getEventTint(event) || "var(--primary-color)";
        return `
      <div class="calendar-expanded__event-detail" style="--cal-detail-tint:${escapeHtml(tint)}">
        <div class="calendar-expanded__day-detail-toolbar">
          ${this._renderDetailBackButton("event-detail-back", this._uiText("buttons.back", "Back"))}
          ${this._canDeleteCalendarEvent(event, config) ? `<button type="button" class="calendar-expanded__event-delete" data-action="delete-event" data-key="${escapeHtml(eventKey)}" aria-label="${escapeHtml(this._uiText("aria.deleteEvent", "Delete event"))}">
                  <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                  <span>${escapeHtml(this._uiText("buttons.delete", "Delete"))}</span>
                </button>` : ""}
        </div>
        <div class="calendar-expanded__event-hero">
          <div class="calendar-expanded__event-title">${escapeHtml(summary)}</div>
          <div class="calendar-expanded__event-meta">
            ${dayLabel ? `<span><ha-icon icon="mdi:calendar"></ha-icon>${escapeHtml(dayLabel)}</span>` : ""}
            ${timeLabel ? `<span><ha-icon icon="mdi:clock-outline"></ha-icon>${escapeHtml(timeLabel)}</span>` : ""}
            ${subtitle ? `<span><ha-icon icon="mdi:calendar-blank"></ha-icon>${escapeHtml(subtitle)}</span>` : ""}
          </div>
        </div>
        <div class="calendar-expanded__event-sections">
          ${description ? `<section class="calendar-expanded__event-section">
                  <div class="calendar-expanded__event-section-title">${escapeHtml(this._uiText("fields.description", "Description"))}</div>
                  <div class="calendar-expanded__event-section-body">${escapeHtml(description).replace(/\n/g, "<br>")}</div>
                </section>` : ""}
          ${location ? `<section class="calendar-expanded__event-section">
                  <div class="calendar-expanded__event-section-title">${escapeHtml(this._uiText("fields.location", "Location"))}</div>
                  <div class="calendar-expanded__event-section-body">${escapeHtml(location)}</div>
                </section>` : ""}
          ${repeatLabel ? `<section class="calendar-expanded__event-section">
                  <div class="calendar-expanded__event-section-title">${escapeHtml(this._uiText("fields.repeat", "Repeat"))}</div>
                  <div class="calendar-expanded__event-section-body">${escapeHtml(repeatLabel)}</div>
                </section>` : ""}
          ${!description && !location && !repeatLabel ? `<div class="calendar-expanded__day-empty">${escapeHtml(this._uiText("empty.eventDetails", "This event has no description or location."))}</div>` : ""}
        </div>
      </div>
    `;
      }
      _formatRruleDisplayLabel(rruleRaw) {
        const raw = String(rruleRaw || "").trim();
        if (!raw) {
          return "";
        }
        const upper = raw.toUpperCase();
        const parts = upper.split(";");
        const freqPart = parts.find((part) => part.startsWith("FREQ=")) || "";
        const intervalPart = parts.find((part) => part.startsWith("INTERVAL=")) || "";
        const freq = freqPart.replace("FREQ=", "").trim();
        const interval = Number.parseInt(intervalPart.replace("INTERVAL=", "").trim(), 10);
        if (Number.isFinite(interval) && interval > 1) {
          return this._uiText("repeat.custom", "Custom");
        }
        const labels = {
          DAILY: this._uiText("repeat.daily", "Daily"),
          WEEKLY: this._uiText("repeat.weekly", "Weekly"),
          MONTHLY: this._uiText("repeat.monthly", "Monthly"),
          YEARLY: this._uiText("repeat.yearly", "Yearly")
        };
        return labels[freq] || this._uiText("repeat.custom", "Custom");
      }
      _expandedLayoutKind(timeRange) {
        const tr = timeRange || DEFAULT_CONFIG.time_range;
        if (tr === "3d") {
          return "column";
        }
        if (tr === "1m") {
          return "month";
        }
        return "horizontal";
      }
      _groupsByDayKey(groups) {
        const map = /* @__PURE__ */ new Map();
        groups.forEach((group) => {
          const d = group.dayDate instanceof Date && !Number.isNaN(group.dayDate.getTime()) ? group.dayDate : eventDate(group.events?.[0]?.start);
          if (d) {
            map.set(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`, group);
          }
        });
        return map;
      }
      _expandedRangeGroups(groups, config, locale) {
        const map = this._groupsByDayKey(groups);
        const days = Math.max(1, Number(config.days_to_show) || daysFromTimeRange(config.time_range || DEFAULT_CONFIG.time_range));
        const now = /* @__PURE__ */ new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return Array.from({ length: days }, (_, index) => {
          const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
          const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
          const existing = map.get(key);
          if (existing) {
            return {
              ...existing,
              dayDate: existing.dayDate instanceof Date && !Number.isNaN(existing.dayDate.getTime()) ? existing.dayDate : date
            };
          }
          return {
            label: formatDateLabel(date, locale),
            dayKey: key,
            dayDate: date,
            events: []
          };
        });
      }
      _weekdayHeadersMondayFirst(locale) {
        const refMonday = new Date(2024, 0, 1);
        return Array.from({ length: 7 }, (_, i) => {
          const d = new Date(refMonday.getTime() + i * 864e5);
          return getDateTimeFormatter(locale, { weekday: "short" }).format(d);
        });
      }
      _renderSingleEventHtml(event, config, locale, options = {}) {
        const compact = options.compact === true;
        const detailAction = options.detailAction === true;
        const eventKey = calendarEventKey(event);
        const start = eventDate(event.start);
        const timeLabel = eventIsAllDay(event) ? this._uiText("allDay", "All day") : start ? formatTimeLabel(start, locale) : "--:--";
        const summary = String(event.summary || event.message || this._uiText("event.untitled", "Untitled event"));
        const subtitle = this._getEventSubtitleForDisplay(event._entity);
        const tintRaw = this._getEventTint(event);
        const tintClass = tintRaw ? " calendar-event--tinted" : "";
        const tintStyle = tintRaw ? ` style="--cal-tint:${escapeHtml(tintRaw)}"` : "";
        const compactClass = compact ? " calendar-event--compact" : "";
        const detailClass = detailAction ? " calendar-event--detail-link" : "";
        const detailAttrs = detailAction ? ` data-action="open-event-detail" data-key="${escapeHtml(eventKey)}" role="button" tabindex="0"` : "";
        const canDelete = this._canDeleteCalendarEvent(event, config);
        const deleteButton = canDelete ? `<button type="button" class="calendar-event__delete" data-action="delete-event" data-key="${escapeHtml(eventKey)}" aria-label="${escapeHtml(this._uiText("aria.deleteEvent", "Delete event"))}">
          <ha-icon icon="mdi:trash-can-outline"></ha-icon>
        </button>` : "";
        const actionsHtml = deleteButton ? `<div class="calendar-event__actions">${deleteButton}</div>` : "";
        return `
      <div class="calendar-event${tintClass}${compactClass}${detailClass}"${detailAttrs}${tintStyle}>
        <div class="calendar-event__time">${escapeHtml(timeLabel)}</div>
        <div class="calendar-event__summary">
          ${escapeHtml(summary)}
          ${subtitle ? `<small>${escapeHtml(subtitle)}</small>` : ""}
        </div>
        ${actionsHtml}
      </div>
    `;
      }
      _renderExpandedBody(groups, config, locale, weatherByDay) {
        const tr = config.time_range || DEFAULT_CONFIG.time_range;
        const mode = this._expandedLayoutKind(tr);
        if (this._expandedEventDetailKey) {
          const detailEvent = groups.flatMap((group) => Array.isArray(group?.events) ? group.events : []).find((event) => calendarEventKey(event) === this._expandedEventDetailKey);
          if (detailEvent) {
            return this._renderExpandedEventDetail(detailEvent, config, locale);
          }
          this._expandedEventDetailKey = "";
        }
        if (mode === "month") {
          const now = /* @__PURE__ */ new Date();
          const y = now.getFullYear();
          const m = now.getMonth();
          const first = new Date(y, m, 1);
          const last = new Date(y, m + 1, 0);
          const daysInMonth = last.getDate();
          const leading = (first.getDay() + 6) % 7;
          const map = this._groupsByDayKey(groups);
          const title = getDateTimeFormatter(locale, { month: "long", year: "numeric" }).format(first);
          const headers = this._weekdayHeadersMondayFirst(locale);
          const cells = [];
          for (let i = 0; i < leading; i += 1) {
            cells.push({ kind: "pad" });
          }
          for (let d = 1; d <= daysInMonth; d += 1) {
            cells.push({ kind: "day", day: d, date: new Date(y, m, d) });
          }
          while (cells.length % 7 !== 0) {
            cells.push({ kind: "pad" });
          }
          if (this._expandedMonthDayKey) {
            const group = map.get(this._expandedMonthDayKey);
            const rawParts = String(this._expandedMonthDayKey).split("-");
            const py = Number(rawParts[0]);
            const pm = Number(rawParts[1]);
            const pd = Number(rawParts[2]);
            if (Number.isFinite(py) && Number.isFinite(pm) && Number.isFinite(pd) && py === y && pm === m && rawParts.length === 3) {
              const focusDate = new Date(py, pm, pd);
              const dayEvents = Array.isArray(group?.events) ? group.events : [];
              return this._renderExpandedMonthDayDetail(dayEvents, focusDate, config, locale, weatherByDay);
            }
            this._expandedMonthDayKey = "";
          }
          return `
        <div class="calendar-expanded__month">
          <div class="calendar-expanded__month-banner">${escapeHtml(title)}</div>
          <div class="calendar-expanded__month-matrix-wrap">
            <div class="calendar-expanded__month-matrix">
              <div class="calendar-expanded__month-weekdays">
                ${headers.map((h) => `<div class="calendar-expanded__month-weekday">${escapeHtml(h)}</div>`).join("")}
              </div>
              <div class="calendar-expanded__month-grid">
                ${cells.map((cell) => {
            if (cell.kind === "pad") {
              return `<div class="calendar-expanded__month-cell calendar-expanded__month-cell--pad"></div>`;
            }
            const key = `${cell.date.getFullYear()}-${cell.date.getMonth()}-${cell.date.getDate()}`;
            const group = map.get(key);
            let monthPeekInner = "";
            if (group?.events?.length) {
              const sortedDay = [...group.events].sort((a, b) => {
                const ta = eventDate(a?.start)?.getTime() || 0;
                const tb = eventDate(b?.start)?.getTime() || 0;
                return ta - tb;
              });
              const headEv = sortedDay[0];
              const tail = sortedDay.slice(1);
              monthPeekInner += headEv ? this._renderSingleEventHtml(headEv, config, locale, { compact: true }) : "";
              if (tail.length) {
                monthPeekInner += `<div class="calendar-expanded__month-cell-dots">${tail.map((ev) => {
                  const tint = this._getEventTint(ev) || this._getCalendarTintDotCss(ev._entity);
                  const summary = String(ev.summary || ev.message || "").trim();
                  const hint = summary || this._getEventSubtitleForDisplay(ev._entity);
                  return `<span class="calendar-expanded__month-cell-dot" style="--cal-dot:${escapeHtml(tint)}" title="${escapeHtml(hint)}"></span>`;
                }).join("")}</div>`;
              }
            }
            return `
                      <div
                        class="calendar-expanded__month-cell calendar-expanded__month-cell--day"
                        data-action="open-month-day"
                        data-day-key="${escapeHtml(key)}"
                        role="button"
                        tabindex="0"
                      >
                        <div class="calendar-expanded__month-cell-head">
                          <div class="calendar-expanded__month-daynum">${cell.day}</div>
                          ${this._renderWeatherBadge(cell.date, weatherByDay, "calendar-expanded__month-weather")}
                        </div>
                        <div class="calendar-expanded__month-events calendar-expanded__month-events--month-grid">
                          ${monthPeekInner}
                        </div>
                      </div>
                    `;
          }).join("")}
              </div>
            </div>
          </div>
        </div>
      `;
        }
        const displayGroups = this._expandedRangeGroups(groups, config, locale);
        const rowClass = mode === "column" ? "calendar-expanded__column" : "calendar-expanded__horizontal";
        return `
      <div class="${rowClass}">
        ${displayGroups.map(
          (group, groupIndex) => `
          <div class="calendar-expanded__col${groupIndex === 0 ? " calendar-expanded__col--today" : ""}">
            <div class="calendar-expanded__col-head">
              <div class="calendar-expanded__col-label">${escapeHtml(group.label)}</div>
              ${this._renderWeatherBadge(group.dayDate, weatherByDay, "calendar-expanded__weather")}
            </div>
            <div class="calendar-expanded__col-events">
              ${group.events.length ? group.events.map((ev) => this._renderSingleEventHtml(ev, config, locale, { detailAction: true })).join("") : `<div class="calendar-expanded__day-empty"><span class="calendar-expanded__day-empty-icon" aria-hidden="true"><ha-icon icon="mdi:calendar-check-outline"></ha-icon></span><span>${escapeHtml(this._uiText("empty.day", "No events this day."))}</span></div>`}
            </div>
          </div>
        `
        ).join("")}
      </div>
    `;
      }
      _scheduleRefresh() {
        if (this._refreshTimer) {
          window.clearTimeout(this._refreshTimer);
          this._refreshTimer = 0;
        }
        this._refreshTimer = window.setTimeout(() => {
          this._refreshTimer = 0;
          void this._refreshEvents();
        }, this._config.refresh_interval * 1e3);
      }
      _getRenderSignature() {
        const config = this._config;
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const visibleEvents = this._events;
        const { mix, key } = createCalendarSignature("r");
        (config.calendars || []).forEach((c) => {
          mix(c?.entity || "");
          mix(c?.label || "");
          mix(c?.tint || "");
          const state = this._hass?.states[c.entity];
          mix(state?.attributes.friendly_name);
          mix(state?.attributes.supported_features);
        });
        mix(config.title);
        mix(config.icon);
        mix(config.time_range || DEFAULT_CONFIG.time_range);
        mix(config.days_to_show);
        mix(config.max_visible_events);
        mix(config.allow_delete ? 1 : 0);
        mix(config.weather_entity || "");
        mix(config.native_event_webhook || "");
        mix(config.security?.allow_webhooks_for_non_admin ? 1 : 0);
        mix(config.tint_auto ? 1 : 0);
        mix(config.haptics?.enabled ? 1 : 0);
        mix(config.haptics?.style || "");
        mix(config.haptics?.fallback_vibrate ? 1 : 0);
        mix(config.animations?.enabled ? 1 : 0);
        mix(config.animations?.content_duration);
        mix(styles.card?.background);
        mix(styles.card?.border);
        mix(styles.card?.border_radius);
        mix(styles.card?.box_shadow);
        mix(styles.card?.padding);
        mix(styles.card?.gap);
        mix(styles.title_size);
        mix(styles.event_size);
        mix(styles.chip_height);
        mix(styles.chip_font_size);
        mix(styles.chip_padding);
        mix(styles.chip_size);
        mix(styles.icon?.background);
        mix(styles.icon?.on_color);
        mix(styles.icon?.off_color);
        mix(styles.icon?.size);
        mix(styles.tint?.color);
        mix(this._getLocale());
        mix(this._loading ? 1 : 0);
        mix(this._error);
        mix(this._getWeatherForecastSignature());
        visibleEvents.forEach((event) => {
          mix(calendarEventKey(event));
          mix(eventDate(event?.start)?.getTime() || 0);
          mix(calendarEventUid(event));
          mix(calendarEventRecurrenceId(event));
          mix(event.summary || event.message || "");
          mix(event.end);
          mix(event?.description || "");
          mix(event?.location || "");
          mix(event?.rrule || "");
        });
        mix(this._expandedOpen ? 1 : 0);
        mix(this._expandedMonthDayKey || "");
        mix(this._expandedEventDetailKey || "");
        mix(this._deleteRecurringChoiceKey || "");
        mix(this._deleteRecurrenceError || "");
        mix(this._expandedOpenedForDeleteRecurrenceOnly ? 1 : 0);
        mix(this._nativeEventComposerOpen ? 1 : 0);
        mix(this._nativeComposerError || "");
        return key();
      }
      _renderIfChanged(force = false) {
        if (!this.isConnected) {
          return;
        }
        const next = this._getRenderSignature();
        if (!force && next === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = next;
        this._render();
      }
      async _refreshEvents() {
        if (!this.isConnected) return;
        if (this._refreshInFlight) {
          this._refreshQueued = true;
          return;
        }
        this._refreshInFlight = true;
        this._refreshQueued = false;
        const refreshRunId = ++this._refreshRunId;
        const calendarIds = (this._config.calendars || []).map((c) => c.entity).filter(Boolean);
        try {
          if (!this._hass) {
            this._events = [];
            this._weatherForecastByDay = /* @__PURE__ */ new Map();
            this._loading = false;
            this._error = "";
            this._renderIfChanged(true);
            return;
          }
          if (!calendarIds.length) {
            this._events = [];
            await this._refreshWeatherForecastByDay(refreshRunId);
            if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
            this._loading = false;
            this._error = "";
            this._renderIfChanged(true);
            return;
          }
          this._loading = true;
          this._error = "";
          this._renderIfChanged(true);
          const hass = this._hass;
          try {
            const start = /* @__PURE__ */ new Date();
            const end = new Date(start.getTime() + this._config.days_to_show * 24 * 60 * 60 * 1e3);
            const all = [];
            for (const entityId of calendarIds) {
              if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
              const path = `calendars/${encodeURIComponent(entityId)}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
              let rows = [];
              try {
                const raw = await hass.callApi?.("GET", path);
                rows = normalizeCalendarFetchResult(raw);
                if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
                if (!rows.length && (raw === void 0 || raw === null)) {
                  const fallback = await this._fetchCalendarEventsViaRest(entityId, start, end, hass);
                  if (fallback.length) {
                    rows = fallback;
                  }
                }
              } catch (_apiError) {
                if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
                rows = await this._fetchCalendarEventsViaRest(entityId, start, end, hass);
              }
              rows.forEach((item) => all.push({ ...item, _entity: entityId }));
            }
            all.sort((left, right) => {
              const a = eventDate(left?.start)?.getTime() || 0;
              const b = eventDate(right?.start)?.getTime() || 0;
              return a - b;
            });
            if (refreshRunId !== this._refreshRunId) {
              return;
            }
            this._events = all;
            await this._refreshWeatherForecastByDay(refreshRunId);
          } catch (_error) {
            if (refreshRunId !== this._refreshRunId) {
              return;
            }
            this._events = [];
            this._error = this._uiText("errors.loadEvents", "Could not load calendar events.");
          } finally {
            if (refreshRunId === this._refreshRunId && this.isConnected) {
              this._loading = false;
              this._renderIfChanged(true);
              if (this.isConnected) {
                this._scheduleRefresh();
              }
            }
          }
        } finally {
          if (refreshRunId === this._refreshRunId) {
            this._refreshInFlight = false;
            if (this._refreshQueued && this.isConnected) {
              this._refreshQueued = false;
              void this._refreshEvents();
            }
          }
        }
      }
      _findEventByKey(key) {
        const targetKey = String(key || "");
        if (!targetKey) {
          return null;
        }
        return this._events.find((event) => calendarEventKey(event) === targetKey) || null;
      }
      _canDeleteCalendarEvent(event, config = this._config) {
        const entityId = String(event?._entity || "").trim();
        const uid = calendarEventUid(event);
        if (!config?.allow_delete || !entityId.startsWith("calendar.") || !uid) {
          return false;
        }
        if (!this._hass || typeof this._hass.callWS !== "function") {
          return false;
        }
        const features = Number(this._hass?.states?.[entityId]?.attributes?.supported_features);
        if (Number.isFinite(features) && features > 0 && (features & 2) !== 2) {
          return false;
        }
        return true;
      }
      _deleteRecurrenceDialogMarkup() {
        const key = String(this._deleteRecurringChoiceKey || "").trim();
        if (!key) {
          return "";
        }
        const event = this._findEventByKey(key);
        if (!event || !this._canDeleteCalendarEvent(event)) {
          return "";
        }
        const title = this._uiText("deleteRecurrence.title", "Delete recurring event");
        const message = this._uiText(
          "deleteRecurrence.message",
          "This event is part of a series. What would you like to delete?"
        );
        const thisOnly = this._uiText("deleteRecurrence.thisOnly", "This occurrence only");
        const thisAndFuture = this._uiText(
          "deleteRecurrence.thisAndFuture",
          "This and all following occurrences"
        );
        const cancel = this._uiText("buttons.cancel", "Cancel");
        const ariaDialog = this._uiText("aria.deleteRecurringDialog", "Choose how to delete the recurring event");
        const err = String(this._deleteRecurrenceError || "").trim();
        const errBlock = err ? `<p class="calendar-delete-recurrence__error" role="alert">${escapeHtml(err)}</p>` : "";
        return `
      <div class="calendar-composer calendar-delete-recurrence is-open">
        <div class="calendar-composer__backdrop" data-action="delete-recurrence-dismiss"></div>
        <div class="calendar-composer__panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(ariaDialog)}">
          <div class="calendar-composer__title">${escapeHtml(title)}</div>
          ${errBlock}
          <p class="calendar-delete-recurrence__text">${escapeHtml(message)}</p>
          <div class="calendar-delete-recurrence__choices">
            <button type="button" class="calendar-composer__btn calendar-composer__btn--primary" data-action="delete-recurrence-this" data-key="${escapeHtml(key)}">
              ${escapeHtml(thisOnly)}
            </button>
            <button type="button" class="calendar-composer__btn" data-action="delete-recurrence-future" data-key="${escapeHtml(key)}">
              ${escapeHtml(thisAndFuture)}
            </button>
          </div>
          <div class="calendar-composer__actions">
            <button type="button" class="calendar-composer__btn" data-action="delete-recurrence-dismiss">${escapeHtml(cancel)}</button>
          </div>
        </div>
      </div>
    `;
      }
      _requestDeleteCalendarEvent(key) {
        const event = this._findEventByKey(key);
        if (!event || !this._canDeleteCalendarEvent(event)) {
          return;
        }
        if (calendarEventRecurrenceId(event)) {
          const keyTrim = String(key || "").trim();
          if (!this._expandedOpen) {
            this._expandedOpen = true;
            this._nativeComposerError = "";
            this._deleteRecurrenceError = "";
            this._composerGeneration += 1;
            this._nativeEventComposerOpen = false;
            this._expandedEventDetailKey = keyTrim;
            const focusDate = eventDate(event.start);
            const tr = this._config?.time_range || DEFAULT_CONFIG.time_range;
            if (tr === "1m" && focusDate) {
              this._expandedMonthDayKey = `${focusDate.getFullYear()}-${focusDate.getMonth()}-${focusDate.getDate()}`;
            } else {
              this._expandedMonthDayKey = "";
            }
            this._expandedOverlayEntrancePlayed = true;
            this._expandedOpenedForDeleteRecurrenceOnly = true;
          }
          this._deleteRecurringChoiceKey = keyTrim;
          this._deleteRecurrenceError = "";
          this._triggerHaptic("selection");
          this._renderIfChanged(true);
          return;
        }
        void this._deleteCalendarEvent(key);
      }
      async _deleteCalendarEvent(key, recurrenceRange = void 0) {
        const keyTrim = String(key || "").trim();
        const event = this._findEventByKey(keyTrim);
        if (!event || !this._canDeleteCalendarEvent(event)) {
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._renderIfChanged(true);
          return;
        }
        const generation = this._contextGeneration;
        const current = () => this.isConnected && generation === this._contextGeneration;
        this._deleteRecurrenceError = "";
        const entityId = String(event._entity || "").trim();
        const uid = calendarEventUid(event);
        const recurrenceId = calendarEventRecurrenceId(event);
        const payload = {
          type: "calendar/event/delete",
          entity_id: entityId,
          uid
        };
        if (recurrenceId) {
          payload.recurrence_id = recurrenceId;
          payload.recurrence_range = Object.is(recurrenceRange, CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE) ? CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE : CALENDAR_DELETE_RECURRENCE_THIS;
        }
        try {
          const hass = this._hass;
          if (!hass?.callWS) throw new Error("calendar/event/delete unavailable");
          await hass.callWS(payload);
          if (!current()) {
            return;
          }
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._events = this._events.filter((item) => calendarEventKey(item) !== keyTrim);
          if (this._expandedEventDetailKey === keyTrim) {
            this._expandedEventDetailKey = "";
          }
          this._collapseExpandedIfOpenedOnlyForRecurrenceDelete();
          this._renderIfChanged(true);
          void this._refreshEvents();
        } catch (err) {
          if (!current()) return;
          const fromWs = String(err instanceof Error ? err.message : isObject(err) ? err.message ?? "" : "").trim();
          this._deleteRecurrenceError = fromWs ? this._uiText("deleteRecurrence.deleteFailedWithMessage", "Could not delete the event: {message}").replace(
            "{message}",
            fromWs
          ) : this._uiText(
            "deleteRecurrence.deleteFailed",
            "Could not delete the event. Please try again."
          );
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn("Nodalia Calendar Card: calendar/event/delete failed", err);
          }
          this._renderIfChanged(true);
        }
      }
      _collapseExpandedIfOpenedOnlyForRecurrenceDelete() {
        if (!this._expandedOpenedForDeleteRecurrenceOnly) {
          return;
        }
        this._expandedOpenedForDeleteRecurrenceOnly = false;
        this._expandedOpen = false;
        this._expandedOverlayEntrancePlayed = false;
        this._expandedMonthDayKey = "";
        this._expandedEventDetailKey = "";
        this._composerGeneration += 1;
        this._nativeEventComposerOpen = false;
        this._nativeComposerError = "";
      }
      _dismissDeleteRecurrenceDialog() {
        if (!this._deleteRecurringChoiceKey) {
          return;
        }
        this._deleteRecurringChoiceKey = "";
        this._deleteRecurrenceError = "";
        this._collapseExpandedIfOpenedOnlyForRecurrenceDelete();
        this._triggerHaptic("light");
        this._renderIfChanged(true);
      }
      _groupEvents(events) {
        const locale = this._getLocale();
        const groups = /* @__PURE__ */ new Map();
        events.forEach((event) => {
          const date = eventDate(event.start);
          if (!date) {
            return;
          }
          const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
          if (!groups.has(key)) {
            groups.set(key, {
              label: formatDateLabel(date, locale),
              dayKey: key,
              dayDate: new Date(date.getFullYear(), date.getMonth(), date.getDate()),
              events: []
            });
          }
          groups.get(key)?.events.push(event);
        });
        return [...groups.values()];
      }
      _getWeatherEntityId() {
        const id = String(this._config?.weather_entity || "").trim();
        return id.startsWith("weather.") ? id : "";
      }
      _buildForecastDayMap(forecastRows) {
        const map = /* @__PURE__ */ new Map();
        (Array.isArray(forecastRows) ? forecastRows : []).forEach((item) => {
          if (!item || typeof item !== "object") {
            return;
          }
          const dayKey = forecastDayKey(item.datetime ?? item.date ?? item.day ?? item.time ?? item.timestamp ?? item.dt ?? "");
          if (!dayKey) {
            return;
          }
          const maxCandidate = pickFirstFiniteNumber(
            item.temperature,
            item.temperature_max,
            item.temp_max,
            item.temperatureHigh,
            item.temperature_high,
            item.tempHigh,
            item.temp_high,
            item.high,
            item.high_temp,
            item.maxtemp,
            item.max_temperature,
            item.max,
            item.max_temp,
            item.day_temp,
            item.native_temperature,
            item.native_temp,
            item.native_temperature_max,
            item.native_temp_max,
            item.temperature_2m_max,
            item.apparent_temperature_max
          );
          const minCandidate = pickFirstFiniteNumber(
            item.templow,
            item.temperature_low,
            item.temp_low,
            item.temperatureLow,
            item.temperatureMin,
            item.temperature_min,
            item.tempMin,
            item.temp_min,
            item.low,
            item.low_temp,
            item.mintemp,
            item.min_temperature,
            item.min,
            item.min_temp,
            item.night_temp,
            item.native_templow,
            item.native_temp_low,
            item.native_temperature_low,
            item.native_temperature_min,
            item.native_temp_min,
            item.temperature_2m_min,
            item.apparent_temperature_min
          );
          const condition = String(
            item.condition ?? item.weather ?? item.main ?? item.state ?? item.symbol ?? ""
          ).trim();
          const existing = map.get(dayKey) || { condition: "", tempMax: null, tempMin: null };
          const temperatureCandidate = pickFirstFiniteNumber(item.temperature, item.native_temperature, item.native_temp);
          const canUsePointTemperatureAsLow = item._nodaliaForecastType === "hourly" || item._nodaliaForecastType === "twice_daily";
          const numericForHigh = Number.isFinite(maxCandidate) ? maxCandidate : temperatureCandidate;
          const numericForLow = Number.isFinite(minCandidate) ? minCandidate : canUsePointTemperatureAsLow ? temperatureCandidate : null;
          const nextMax = Number.isFinite(numericForHigh) ? existing.tempMax !== null && numericForHigh !== null ? Math.max(existing.tempMax, numericForHigh) : numericForHigh : existing.tempMax;
          const nextMin = Number.isFinite(numericForLow) ? existing.tempMin !== null && numericForLow !== null ? Math.min(existing.tempMin, numericForLow) : numericForLow : existing.tempMin;
          map.set(dayKey, {
            condition: existing.condition || condition,
            tempMax: nextMax,
            tempMin: nextMin
          });
        });
        return map;
      }
      _tagForecastRows(rows, forecastType = "") {
        const normalized = this._normalizeForecastRows(rows);
        const type = String(forecastType || "").trim();
        if (!type) {
          return normalized;
        }
        return normalized.map((item) => ({ ...item, _nodaliaForecastType: type }));
      }
      _scoreForecastMap(forecastMap) {
        if (!(forecastMap instanceof Map) || !forecastMap.size) {
          return 0;
        }
        const now = /* @__PURE__ */ new Date();
        const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        let currentOrFutureDays = 0;
        let minDays = 0;
        let maxDays = 0;
        let conditionDays = 0;
        forecastMap.forEach((item, key) => {
          const parsed = parseCalendarDateOnlyLocal(key);
          if (parsed && parsed.getTime() >= todayMs) {
            currentOrFutureDays += 1;
          }
          if (Number.isFinite(item?.tempMin)) {
            minDays += 1;
          }
          if (Number.isFinite(item?.tempMax)) {
            maxDays += 1;
          }
          if (String(item?.condition || "").trim()) {
            conditionDays += 1;
          }
        });
        return currentOrFutureDays * 1e4 + forecastMap.size * 1e3 + minDays * 100 + maxDays * 20 + conditionDays;
      }
      _isRicherForecastMap(candidateMap, currentMap) {
        const candidateScore = this._scoreForecastMap(candidateMap);
        const currentScore = this._scoreForecastMap(currentMap);
        if (!candidateScore) {
          return false;
        }
        return candidateScore >= currentScore;
      }
      _selectBestForecastRows(candidateSets) {
        let bestRows = [];
        let bestMap = /* @__PURE__ */ new Map();
        const normalizedSets = (Array.isArray(candidateSets) ? candidateSets : []).map((rows) => this._normalizeForecastRows(rows)).filter((rows) => rows.length);
        const combinedRows = normalizedSets.flat();
        const setsToCompare = combinedRows.length ? [...normalizedSets, combinedRows] : normalizedSets;
        setsToCompare.forEach((rows) => {
          const candidateMap = this._buildForecastDayMap(rows);
          if (this._isRicherForecastMap(candidateMap, bestMap)) {
            bestRows = rows;
            bestMap = candidateMap;
          }
        });
        return bestRows;
      }
      _normalizeForecastRows(raw) {
        if (Array.isArray(raw)) {
          return raw.flatMap((item) => this._normalizeForecastRows(item));
        }
        if (!isObject(raw)) {
          return [];
        }
        const dateSeries = raw.time ?? raw.datetime ?? raw.date ?? raw.dates;
        if (Array.isArray(dateSeries)) {
          return dateSeries.map((dateValue, index) => {
            const row = { date: dateValue };
            Object.entries(raw).forEach(([key, value]) => {
              if (Array.isArray(value) && index < value.length) {
                row[key] = value[index];
              }
            });
            return row;
          }).filter((item) => item && typeof item === "object");
        }
        for (const key of ["forecast", "daily", "hourly"]) {
          const rows = raw[key];
          if (Array.isArray(rows)) return rows.flatMap((item) => this._normalizeForecastRows(item));
        }
        const objectEntries = Object.entries(raw).filter(([, value]) => value && typeof value === "object");
        const nestedArrays = objectEntries.flatMap(
          ([key, value]) => this._normalizeForecastRows(withForecastDateFromKey(key, value)).map((item) => withForecastDateFromKey(key, item)).filter((item) => isObject(item))
        );
        if (nestedArrays.length) {
          return nestedArrays;
        }
        const looksLikeForecastPoint = "datetime" in raw || "date" in raw || "day" in raw || "time" in raw || "timestamp" in raw || "temperature" in raw || "temperature_2m_max" in raw || "templow" in raw || "temperatureLow" in raw || "temperature_2m_min" in raw || "condition" in raw || "weather" in raw;
        return looksLikeForecastPoint ? [raw] : [];
      }
      _applyWeatherForecastRows(forecastRows, { allowFallback = true } = {}) {
        const forecastMap = this._buildForecastDayMap(forecastRows);
        if (!forecastMap.size && allowFallback) {
          const entityId = this._getWeatherEntityId();
          const stateObj = entityId ? this._hass?.states?.[entityId] : null;
          if (stateObj) {
            const now = /* @__PURE__ */ new Date();
            const todayKey = forecastDayKey(now);
            const currentTemp = pickFirstFiniteNumber(
              stateObj.attributes?.temperature,
              stateObj.attributes?.native_temperature
            );
            const lowTemp = pickFirstFiniteNumber(
              stateObj.attributes?.templow,
              stateObj.attributes?.temperature_low,
              stateObj.attributes?.native_templow
            );
            const condition = String(
              stateObj.attributes?.condition ?? stateObj.state ?? ""
            ).trim();
            if (condition || Number.isFinite(currentTemp) || Number.isFinite(lowTemp)) {
              forecastMap.set(todayKey, {
                condition,
                tempMax: Number.isFinite(currentTemp) ? currentTemp : null,
                tempMin: Number.isFinite(lowTemp) ? lowTemp : null
              });
            }
          }
        }
        this._weatherForecastByDay = forecastMap;
        return forecastMap;
      }
      _unsubscribeWeatherForecast() {
        this._weatherSubscriptionGeneration += 1;
        const pending = this._weatherForecastSubscription;
        this._weatherForecastSubscription = null;
        this._weatherForecastSubscriptionKey = "";
        this._weatherForecastConnection = void 0;
        void pending?.then((unsubscribe) => {
          if (typeof unsubscribe === "function") unsubscribe();
        }).catch(() => {
        });
      }
      _ensureWeatherForecastSubscription() {
        const entityId = this._getWeatherEntityId();
        const stateObj = entityId ? this._hass?.states[entityId] : null;
        const connection = this._hass?.connection;
        if (!this.isConnected || !entityId || !stateObj || !connection?.subscribeMessage) {
          this._unsubscribeWeatherForecast();
          return;
        }
        const forecastType = supportedWeatherForecastTypes(stateObj)[0] || "daily";
        const key = `${entityId}:${forecastType}`;
        if (key === this._weatherForecastSubscriptionKey && connection === this._weatherForecastConnection && this._weatherForecastSubscription) return;
        this._unsubscribeWeatherForecast();
        this._weatherForecastEvents = {};
        this._weatherForecastByDay.clear();
        const generation = this._weatherSubscriptionGeneration;
        const current = () => this.isConnected && generation === this._weatherSubscriptionGeneration;
        this._weatherForecastSubscriptionKey = key;
        this._weatherForecastConnection = connection;
        const started = invokeSafely(() => connection.subscribeMessage((event) => {
          if (!current()) return;
          const value = isObject(event) && "forecast" in event ? event.forecast : event;
          if (!Array.isArray(value) && !isObject(value)) return;
          this._weatherForecastRevision += 1;
          this._weatherForecastEvents[forecastType] = this._tagForecastRows(value, forecastType);
          this._applyWeatherForecastRows(Object.values(this._weatherForecastEvents).flat(), { allowFallback: false });
          this._renderIfChanged(true);
        }, { type: "weather/subscribe_forecast", entity_id: entityId, forecast_type: forecastType }));
        if (!started.ok || started.value === void 0) {
          this._weatherForecastSubscription = null;
          this._weatherForecastSubscriptionKey = "";
          this._weatherForecastConnection = void 0;
        } else {
          this._weatherForecastSubscription = started.value;
          void started.value.catch(() => {
            if (current()) {
              this._weatherForecastSubscription = null;
              this._weatherForecastSubscriptionKey = "";
              this._weatherForecastConnection = void 0;
            }
          });
        }
      }
      _extractForecastRowsFromResponse(response, entityId) {
        const outer = isObject(response) ? response : {};
        const candidates = [
          outer[entityId],
          ...[outer.response, outer.service_response, outer.result].flatMap((value) => isObject(value) ? [value[entityId], value] : [value]),
          response
        ];
        for (const candidate of candidates) {
          const normalized = this._normalizeForecastRows(candidate);
          if (Array.isArray(candidate) || isObject(candidate) && Array.isArray(candidate.forecast) || normalized.length) {
            return normalized;
          }
        }
        return null;
      }
      async _fetchForecastViaWebSocket(entityId, forecastType, hass = this._hass) {
        if (typeof hass?.callWS !== "function") {
          return null;
        }
        const response = await hass.callWS({
          type: "call_service",
          domain: "weather",
          service: "get_forecasts",
          service_data: { type: forecastType },
          target: { entity_id: entityId },
          return_response: true
        });
        const rows = this._extractForecastRowsFromResponse(response, entityId);
        return rows === null ? null : this._tagForecastRows(rows, forecastType);
      }
      async _fetchForecastViaService(entityId, forecastType, hass = this._hass) {
        if (typeof hass?.callService !== "function") {
          return null;
        }
        const response = await hass.callService(
          "weather",
          "get_forecasts",
          { type: forecastType },
          { entity_id: entityId },
          false,
          true
        );
        const rows = this._extractForecastRowsFromResponse(response, entityId);
        return rows === null ? null : this._tagForecastRows(rows, forecastType);
      }
      _getCachedForecastRows(forecastTypes) {
        return (Array.isArray(forecastTypes) ? forecastTypes : []).flatMap((forecastType) => this._tagForecastRows(this._weatherForecastEvents[forecastType], forecastType));
      }
      async _refreshWeatherForecastByDay(refreshRunId = this._refreshRunId) {
        const hass = this._hass;
        const revision = this._weatherForecastRevision;
        const subscriptionGeneration = this._weatherSubscriptionGeneration;
        const entityId = this._getWeatherEntityId();
        if (!entityId || !hass?.states?.[entityId]) {
          this._weatherForecastByDay = /* @__PURE__ */ new Map();
          return;
        }
        if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration) {
          return;
        }
        const stateObj = hass.states[entityId];
        const forecastTypes = supportedWeatherForecastTypes(stateObj);
        const forecastCandidates = [];
        const serviceForecasts = [];
        const addForecastCandidate = (rows) => {
          const normalized = this._normalizeForecastRows(rows);
          if (normalized.length) {
            forecastCandidates.push(normalized);
          }
        };
        addForecastCandidate(this._getCachedForecastRows(forecastTypes));
        for (const forecastType of forecastTypes) {
          if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration || !this.isConnected) {
            return;
          }
          for (const fetch of [this._fetchForecastViaWebSocket, this._fetchForecastViaService]) {
            try {
              const rows = await fetch.call(this, entityId, forecastType, hass);
              if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration || !this.isConnected) return;
              if (rows !== null) {
                serviceForecasts.push(rows);
                break;
              }
            } catch (_error) {
            }
            if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration || !this.isConnected) return;
          }
        }
        if (!serviceForecasts.length) {
          addForecastCandidate(this._tagForecastRows(stateObj.attributes?.forecast, "daily"));
          addForecastCandidate(this._tagForecastRows(stateObj.attributes?.forecast_daily, "daily"));
          addForecastCandidate(this._tagForecastRows(stateObj.attributes?.daily_forecast, "daily"));
          if (typeof hass?.callApi === "function") {
            try {
              const restDaily = await hass.callApi(
                "GET",
                `weather/forecast/${encodeURIComponent(entityId)}?type=daily`
              );
              if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration || !this.isConnected) {
                return;
              }
              addForecastCandidate(this._tagForecastRows(restDaily, "daily"));
            } catch (_error) {
            }
          }
        }
        const forecastRows = this._selectBestForecastRows(serviceForecasts.length ? serviceForecasts : forecastCandidates);
        if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration) {
          return;
        }
        if (revision !== this._weatherForecastRevision || Object.keys(this._weatherForecastEvents).length) {
          this._applyWeatherForecastRows(Object.values(this._weatherForecastEvents).flat(), { allowFallback: false });
        } else {
          this._applyWeatherForecastRows(forecastRows, { allowFallback: !serviceForecasts.length });
        }
      }
      _buildWeatherForecastByDay() {
        return this._weatherForecastByDay instanceof Map ? this._weatherForecastByDay : /* @__PURE__ */ new Map();
      }
      _getWeatherForDay(dayDate, weatherByDay) {
        if (!(weatherByDay instanceof Map) || !(dayDate instanceof Date) || Number.isNaN(dayDate.getTime())) {
          return null;
        }
        const y = dayDate.getFullYear();
        const m = dayDate.getMonth();
        const d = dayDate.getDate();
        const today = /* @__PURE__ */ new Date();
        const todayTs = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
        const targetTs = new Date(y, m, d).getTime();
        if (targetTs < todayTs) {
          return null;
        }
        const key = forecastDayKey(new Date(y, m, d));
        if (weatherByDay.has(key)) {
          return weatherByDay.get(key);
        }
        let nearest = null;
        let nearestDiff = Number.POSITIVE_INFINITY;
        for (const [k, value] of weatherByDay.entries()) {
          const rowKey = forecastDayKey(k);
          if (!rowKey) {
            continue;
          }
          const [ky = Number.NaN, km = Number.NaN, kd = Number.NaN] = rowKey.split("-").map(Number);
          const rowMonth = km - 1;
          if (ky !== y || rowMonth !== m) {
            continue;
          }
          const rowTs = new Date(ky, rowMonth, kd).getTime();
          const diff = Math.abs(rowTs - targetTs);
          if (diff < nearestDiff) {
            nearestDiff = diff;
            nearest = value;
          }
        }
        return nearestDiff <= 864e5 ? nearest : null;
      }
      _getWeatherForecastSignature() {
        const entityId = this._getWeatherEntityId();
        if (!entityId || !this._hass?.states?.[entityId]) {
          return "";
        }
        const stateObj = this._hass.states[entityId];
        const { mix, key: signature } = createCalendarSignature("w");
        mix(entityId);
        mix(String(stateObj.state || ""));
        [...this._buildWeatherForecastByDay().entries()].sort((left, right) => String(left[0]).localeCompare(String(right[0]))).forEach(([key, item]) => {
          mix(key);
          mix(item?.condition || "");
          mix(item?.tempMax ?? "");
          mix(item?.tempMin ?? "");
        });
        return signature();
      }
      _openNativeEventComposer() {
        this._nativeComposerError = "";
        if (!this._nativeComposerCalendarValue) {
          this._nativeComposerCalendarValue = this._getAvailableNativeCalendarIds()[0] || "";
        }
        this._composerGeneration += 1;
        this._nativeEventComposerOpen = true;
        this._renderIfChanged(true);
      }
      _closeNativeEventComposer() {
        if (!this._nativeEventComposerOpen) {
          return;
        }
        this._composerGeneration += 1;
        this._nativeEventComposerOpen = false;
        this._nativeComposerError = "";
        this._renderIfChanged(true);
      }
      _setComposerError(message) {
        const text = message.trim();
        this._nativeComposerError = text;
        const node = this.shadowRoot?.querySelector("[data-native-error]");
        if (!(node instanceof HTMLElement)) return;
        node.hidden = !text;
        const label = node.querySelector("[data-error-text]");
        if (label) label.textContent = text;
        else node.textContent = text;
      }
      _renderComposerError() {
        const message = this._nativeComposerError;
        return `
      <div class="calendar-composer__error" data-native-error role="alert" aria-live="polite" ${message ? "" : "hidden"}>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span data-error-text>${escapeHtml(message)}</span>
      </div>
    `;
      }
      async _postWebhookPayload(webhookId, body) {
        const id = String(webhookId ?? "").trim();
        if (!id) {
          return false;
        }
        if (this._config?.security?.allow_webhooks_for_non_admin === false && !this._hass?.user?.is_admin) {
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn(
              this._uiText(
                "warnings.webhookBlockedNonAdmin",
                "Nodalia Calendar Card: webhook blocked for non-admin user (security.allow_webhooks_for_non_admin=false)."
              )
            );
          }
          return false;
        }
        const post = typeof window !== "undefined" && window.NodaliaUtils && typeof window.NodaliaUtils.postHomeAssistantWebhook === "function" ? window.NodaliaUtils.postHomeAssistantWebhook : null;
        if (!post) {
          return false;
        }
        try {
          return Boolean(await post(id, body, this._hass));
        } catch (_error) {
          return false;
        }
      }
      _buildNativeCalendarCreateEventWebhookBody(servicePayload, eventKind, calendarEvent = null) {
        const calendarId = String(servicePayload?.entity_id || "").trim();
        const serviceData = Object.fromEntries(
          Object.entries(servicePayload || {}).filter(([, value]) => value !== "" && value !== null && value !== void 0)
        );
        const eventData = calendarEvent && typeof calendarEvent === "object" ? Object.fromEntries(
          Object.entries(calendarEvent).filter(([, value]) => value !== "" && value !== null && value !== void 0)
        ) : null;
        const allowedCalendarIds = this._getAvailableNativeCalendarIds();
        return {
          type: "calendar_create_event",
          event_kind: eventKind,
          allowed_calendar_ids: allowedCalendarIds,
          service: "calendar.create_event",
          target: calendarId ? { entity_id: [calendarId] } : {},
          data: serviceData,
          service_data: serviceData,
          calendar_event: eventData,
          ws_message: eventData ? {
            type: "calendar/event/create",
            entity_id: calendarId,
            event: eventData
          } : null,
          ha_action: {
            action: "calendar.create_event",
            target: calendarId ? { entity_id: [calendarId] } : {},
            data: serviceData
          }
        };
      }
      _nativeFieldValue(key, fallback = "") {
        const field = this.shadowRoot?.querySelector(`[data-native-field="${CSS.escape(key)}"]`);
        return field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement ? field.value.trim() || fallback : fallback;
      }
      _nativeFieldChecked(key) {
        const field = this.shadowRoot?.querySelector(`[data-native-field="${CSS.escape(key)}"]`);
        return field instanceof HTMLInputElement && field.checked;
      }
      async _submitNativeEventComposer() {
        if (!this.isConnected || !this._hass || !this.shadowRoot) {
          return;
        }
        const hass = this._hass;
        const context = this._contextGeneration;
        const generation = this._composerGeneration;
        if (this._composerSavingGeneration === generation) return;
        const currentContext = () => this.isConnected && context === this._contextGeneration;
        const current = () => currentContext() && this._nativeEventComposerOpen && generation === this._composerGeneration;
        this._setComposerError("");
        const calendarId = String(this._nativeComposerCalendarValue || this._nativeFieldValue("calendar")).trim();
        const title = this._nativeFieldValue("title");
        const dateRaw = this._nativeFieldValue("date");
        const allDay = this._nativeFieldChecked("allDay");
        const startRaw = this._nativeFieldValue("start");
        const endRaw = this._nativeFieldValue("end");
        const descriptionRaw = this._nativeFieldValue("description");
        const locationRaw = this._nativeFieldValue("location");
        const colorEnabled = this._nativeFieldChecked("colorEnabled");
        const colorRaw = this._nativeFieldValue("color");
        const repeatKind = this._nativeFieldValue("repeatKind", "none").toLowerCase();
        const repeatCustomUnit = this._nativeFieldValue("repeatCustomUnit", "weekly").toLowerCase();
        const repeatCustomIntervalRaw = this._nativeFieldValue("repeatCustomInterval", "1");
        if (!calendarId) {
          this._setComposerError(this._uiText("errors.selectCalendar", "Select a calendar."));
          return;
        }
        const allowedCalendarIds = this._getAvailableNativeCalendarIds();
        if (!allowedCalendarIds.includes(calendarId)) {
          this._setComposerError(
            this._uiText("errors.calendarNotAllowed", "That calendar is not available on this card.")
          );
          return;
        }
        if (!title) {
          this._setComposerError(this._uiText("errors.enterTitle", "Enter a title."));
          return;
        }
        if (!dateRaw || !allDay && (!startRaw || !endRaw)) {
          this._setComposerError(
            allDay ? this._uiText("errors.selectDate", "Select a date.") : this._uiText("errors.selectDateTime", "Select date, start and end.")
          );
          return;
        }
        if (dateInputIsBeforeToday(dateRaw)) {
          this._setComposerError(this._uiText("errors.pastDate", "The date cannot be before today."));
          return;
        }
        const rruleByKind = {
          yearly: "FREQ=YEARLY",
          monthly: "FREQ=MONTHLY",
          weekly: "FREQ=WEEKLY",
          daily: "FREQ=DAILY"
        };
        const resolvedRepeatKind = repeatKind === "custom" ? repeatCustomUnit : repeatKind;
        if (repeatKind === "custom" && !rruleByKind[resolvedRepeatKind]) {
          this._setComposerError(
            this._uiText("errors.selectRepeatFrequency", "Select the frequency for custom repeat.")
          );
          return;
        }
        let customInterval = 1;
        if (repeatKind === "custom") {
          const parsedInterval = Number.parseInt(repeatCustomIntervalRaw, 10);
          if (!Number.isFinite(parsedInterval) || parsedInterval < 1) {
            this._setComposerError(
              this._uiText("errors.invalidRepeatInterval", "The interval must be a number greater than or equal to 1.")
            );
            return;
          }
          customInterval = parsedInterval;
        }
        const rruleBase = rruleByKind[resolvedRepeatKind] || "";
        const rrule = repeatKind === "custom" && rruleBase ? `${rruleBase};INTERVAL=${customInterval}` : rruleBase;
        const colorOverride = colorEnabled ? sanitizeCalendarTint(colorRaw) || "#ff7ab6" : "";
        const description = appendNodaliaEventMetadata(descriptionRaw, { color: colorOverride });
        const withOptionalFields = (payload, includeRecurrence = false) => {
          if (description) payload.description = description;
          if (locationRaw) payload.location = locationRaw;
          if (includeRecurrence && rrule) payload.rrule = rrule;
          return payload;
        };
        const createCalendarEventViaWs = async (eventPayload) => {
          if (typeof hass.callWS !== "function") {
            throw new Error("calendar/event/create unavailable");
          }
          await hass.callWS({
            type: "calendar/event/create",
            entity_id: calendarId,
            event: eventPayload
          });
        };
        this._composerSavingGeneration = generation;
        try {
          const nativeWebhookId = String(this._config?.native_event_webhook || "").trim();
          let payload;
          if (allDay) {
            const startDay = /* @__PURE__ */ new Date(`${dateRaw}T00:00:00`);
            const nextDay = Number.isNaN(startDay.getTime()) ? null : new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + 1);
            const endDate = nextDay ? `${nextDay.getFullYear()}-${String(nextDay.getMonth() + 1).padStart(2, "0")}-${String(nextDay.getDate()).padStart(2, "0")}` : dateRaw;
            payload = { entity_id: calendarId, summary: title, start_date: dateRaw, end_date: endDate };
          } else {
            const formatLocalDateTime = (value) => {
              const pad = (number) => String(number).padStart(2, "0");
              return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}T${pad(value.getHours())}:${pad(value.getMinutes())}:${pad(value.getSeconds())}`;
            };
            const startDateTime = /* @__PURE__ */ new Date(`${dateRaw}T${startRaw}:00`);
            const endDateTime = /* @__PURE__ */ new Date(`${dateRaw}T${endRaw}:00`);
            if (!Number.isNaN(startDateTime.getTime()) && !Number.isNaN(endDateTime.getTime()) && endDateTime <= startDateTime) endDateTime.setDate(endDateTime.getDate() + 1);
            payload = {
              entity_id: calendarId,
              summary: title,
              start_date_time: Number.isNaN(startDateTime.getTime()) ? `${dateRaw}T${startRaw}:00` : formatLocalDateTime(startDateTime),
              end_date_time: Number.isNaN(endDateTime.getTime()) ? `${dateRaw}T${endRaw}:00` : formatLocalDateTime(endDateTime)
            };
          }
          withOptionalFields(payload);
          const calendarEventPayload = withOptionalFields({
            summary: title,
            dtstart: payload.start_date ?? payload.start_date_time,
            dtend: payload.end_date ?? payload.end_date_time
          }, true);
          if (rrule) {
            await createCalendarEventViaWs(calendarEventPayload);
          } else if (nativeWebhookId) {
            const ok = await this._postWebhookPayload(
              nativeWebhookId,
              this._buildNativeCalendarCreateEventWebhookBody(payload, allDay ? "all_day" : "timed", calendarEventPayload)
            );
            if (!ok) {
              if (current()) this._setComposerError(this._uiText("errors.createEvent", "Could not create the event."));
              return;
            }
          } else {
            if (!hass.callService) throw new Error("calendar/create_event unavailable");
            await hass.callService("calendar", "create_event", payload);
          }
          if (!currentContext()) return;
          if (current()) {
            this._nativeComposerError = "";
            this._composerGeneration += 1;
            this._nativeEventComposerOpen = false;
          }
          void this._refreshEvents();
        } catch (error) {
          if (!current()) return;
          const message = String(error instanceof Error ? error.message : isObject(error) ? error.message ?? "" : "").trim();
          this._setComposerError(
            message && message !== "calendar/event/create unavailable" ? this._uiText("errors.createEventWithMessage", "Could not create the event: {message}", { message }) : this._uiText("errors.createEvent", "Could not create the event.")
          );
        } finally {
          if (this._composerSavingGeneration === generation) this._composerSavingGeneration = null;
        }
      }
      _nativeEventComposerMarkup() {
        if (!this._nativeEventComposerOpen) {
          return "";
        }
        const calendarIds = this._getAvailableNativeCalendarIds();
        if (!calendarIds.length) {
          return "";
        }
        const now = /* @__PURE__ */ new Date();
        const pad = (value) => String(value).padStart(2, "0");
        const defaultDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        const defaultStart = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
        const defaultEnd = `${pad((now.getHours() + 1) % 24)}:${pad(now.getMinutes())}`;
        return `
      <div class="calendar-composer ${this._nativeEventComposerOpen ? "is-open" : ""}">
        <div class="calendar-composer__backdrop" data-action="close-native-composer"></div>
        <div class="calendar-composer__panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(this._uiText("aria.newEventDialog", "New calendar event"))}">
          <div class="calendar-composer__title">${escapeHtml(this._uiText("composer.newEvent", "New event"))}</div>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.calendar", "Calendar"))}</span>
            <div data-native-calendar-host></div>
          </label>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.title", "Title"))}</span>
            <input data-native-field="title" type="text" placeholder="${escapeHtml(this._uiText("placeholders.title", "e.g. Doctor appointment"))}" />
          </label>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.description", "Description"))}</span>
            <textarea data-native-field="description" rows="3" placeholder="${escapeHtml(this._uiText("placeholders.optional", "Optional"))}"></textarea>
          </label>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.location", "Location"))}</span>
            <input data-native-field="location" type="text" placeholder="${escapeHtml(this._uiText("placeholders.optional", "Optional"))}" />
          </label>
          <div class="calendar-composer__row">
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.date", "Date"))}</span>
              <input data-native-field="date" type="date" value="${escapeHtml(defaultDate)}" />
            </label>
            <label class="calendar-composer__check">
              <input data-native-field="allDay" type="checkbox" />
              <span>${escapeHtml(this._uiText("allDay", "All day"))}</span>
            </label>
          </div>
          <div class="calendar-composer__row">
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.start", "Start"))}</span>
              <input data-native-field="start" type="time" value="${escapeHtml(defaultStart)}" />
            </label>
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.end", "End"))}</span>
              <input data-native-field="end" type="time" value="${escapeHtml(defaultEnd)}" />
            </label>
          </div>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.repeat", "Repeat"))}</span>
            <select data-native-field="repeatKind">
              <option value="none">${escapeHtml(this._uiText("repeat.none", "Does not repeat"))}</option>
              <option value="yearly">${escapeHtml(this._uiText("repeat.yearly", "Yearly"))}</option>
              <option value="monthly">${escapeHtml(this._uiText("repeat.monthly", "Monthly"))}</option>
              <option value="weekly">${escapeHtml(this._uiText("repeat.weekly", "Weekly"))}</option>
              <option value="daily">${escapeHtml(this._uiText("repeat.daily", "Daily"))}</option>
              <option value="custom">${escapeHtml(this._uiText("repeat.custom", "Custom"))}</option>
            </select>
          </label>
          <div class="calendar-composer__row" data-native-field-group="repeatCustom" hidden>
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.repeatFrequency", "Frequency"))}</span>
              <select data-native-field="repeatCustomUnit">
                <option value="daily">${escapeHtml(this._uiText("repeat.daily", "Daily"))}</option>
                <option value="weekly" selected>${escapeHtml(this._uiText("repeat.weekly", "Weekly"))}</option>
                <option value="monthly">${escapeHtml(this._uiText("repeat.monthly", "Monthly"))}</option>
                <option value="yearly">${escapeHtml(this._uiText("repeat.yearly", "Yearly"))}</option>
              </select>
            </label>
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.repeatInterval", "Every how many units"))}</span>
              <input data-native-field="repeatCustomInterval" type="number" min="1" step="1" value="1" inputmode="numeric" />
            </label>
          </div>
          <div class="calendar-composer__row calendar-composer__row--middle">
            <label class="calendar-composer__check">
              <input data-native-field="colorEnabled" type="checkbox" />
              <span>${escapeHtml(this._uiText("fields.customColor", "Custom color"))}</span>
            </label>
            <label class="calendar-composer__field calendar-composer__field--color">
              <span>${escapeHtml(this._uiText("fields.color", "Color"))}</span>
              <div class="editor-color-field">
                <label class="editor-color-picker" title="${escapeHtml(this._uiText("fields.customColorTitle", "Custom color"))}">
                  <input
                    data-native-field="color"
                    type="color"
                    value="#ff7ab6"
                    aria-label="${escapeHtml(this._uiText("fields.color", "Color"))}"
                  />
                  <span class="editor-color-swatch" style="--editor-swatch:#ff7ab6;" aria-hidden="true"></span>
                </label>
              </div>
            </label>
          </div>
          <div class="calendar-composer__actions">
            <button type="button" class="calendar-composer__btn" data-action="close-native-composer">${escapeHtml(this._uiText("buttons.cancel", "Cancel"))}</button>
            <button type="button" class="calendar-composer__btn calendar-composer__btn--primary" data-action="save-native-composer">${escapeHtml(this._uiText("buttons.create", "Create"))}</button>
          </div>
          ${this._renderComposerError()}
        </div>
      </div>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const draft = this._nativeEventComposerOpen ? [...this.shadowRoot.querySelectorAll("[data-native-field]")].flatMap((field) => field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement ? [{ key: field.dataset.nativeField || "", value: field.value, checked: field instanceof HTMLInputElement && field.checked }] : []) : [];
        const active = this.shadowRoot.activeElement;
        const closeFocused = active instanceof HTMLElement && active.dataset.action === "close-expanded";
        const focus = active instanceof HTMLInputElement || active instanceof HTMLSelectElement || active instanceof HTMLTextAreaElement ? {
          key: active.dataset.nativeField || "",
          start: active instanceof HTMLSelectElement ? null : active.selectionStart,
          end: active instanceof HTMLSelectElement ? null : active.selectionEnd
        } : null;
        const calendarConfig = this._config;
        const calendarEntityIds = (Array.isArray(calendarConfig.calendars) ? calendarConfig.calendars : []).map((entry) => String(entry?.entity ?? "").trim()).filter(Boolean);
        const calendarEntityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardForEntities?.(
          this._hass,
          calendarEntityIds.length ? calendarEntityIds : [""],
          { cardClass: "calendar-card" }
        );
        if (calendarEntityGuard) {
          this.shadowRoot.innerHTML = calendarEntityGuard;
          return;
        }
        const config = this._config;
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const locale = this._getLocale();
        const useAutoPrimaryTint = config.tint_auto !== false;
        const accentColor = useAutoPrimaryTint ? "var(--primary-color, #71c0ff)" : String(styles.tint?.color || DEFAULT_CONFIG.styles.tint.color).trim() || "var(--primary-color, #71c0ff)";
        const baseCardBg = styles.card.background === "var(--ha-card-background)" ? "var(--ha-card-background, var(--card-background-color, #1c1e26))" : styles.card.background;
        const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, color-mix(in srgb, ${accentColor} 5%, transparent) 52%, transparent 100%)`;
        const onCardShadow = `0 12px 28px rgba(0, 0, 0, 0.14)`;
        const cardBorder = styles.card.border;
        const cardShadow = `${styles.card.box_shadow}, ${onCardShadow}`;
        const iconBubbleBg = `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))`;
        const calendarsForIcon = Array.isArray(config.calendars) ? config.calendars : [];
        const firstCalendarEntityId = calendarsForIcon.map((c) => String(c?.entity || "").trim()).find(Boolean);
        const stateForBubbleIcon = firstCalendarEntityId && this._hass?.states?.[firstCalendarEntityId] ? this._hass.states[firstCalendarEntityId] : void 0;
        const darkenBubbleIconGlyph = shouldDarkenCalendarBubbleIconGlyph(stateForBubbleIcon, accentColor);
        const baseIconBubbleGlyph = String(styles.icon?.on_color || DEFAULT_CONFIG.styles.icon.on_color);
        const iconBubbleGlyph = darkenBubbleIconGlyph ? `color-mix(in srgb, var(--primary-text-color) 56%, ${accentColor})` : baseIconBubbleGlyph;
        const iconSize = styles.icon?.size || DEFAULT_CONFIG.styles.icon.size;
        const chipHeight = styles.chip_height || DEFAULT_CONFIG.styles.chip_height;
        const chipFontSize = styles.chip_font_size || styles.chip_size || DEFAULT_CONFIG.styles.chip_font_size;
        const chipPadding = styles.chip_padding || DEFAULT_CONFIG.styles.chip_padding;
        const chipBorderRadius = escapeHtml(
          String(styles.chip_border_radius || DEFAULT_CONFIG.styles.chip_border_radius || "").trim() || "999px"
        );
        const animationDuration = Math.min(
          1600,
          Math.max(120, Number(config.animations?.content_duration) || DEFAULT_CONFIG.animations.content_duration)
        );
        const maxVisibleEvents = Math.max(1, Number(config.max_visible_events) || DEFAULT_CONFIG.max_visible_events);
        const visibleEvents = this._events;
        const groups = this._groupEvents(visibleEvents);
        const weatherByDay = this._buildWeatherForecastByDay();
        const hasEvents = visibleEvents.length > 0;
        const playEntrance = config.animations?.enabled !== false && !this._calendarEntrancePlayed && !this._loading;
        if (playEntrance && !this._calendarEntrancePlayFrame) {
          this._calendarEntrancePlayFrame = window.requestAnimationFrame(() => {
            this._calendarEntrancePlayFrame = 0;
            this._calendarEntrancePlayed = true;
          });
        }
        const playExpandedPanelEntrance = config.animations?.enabled !== false && this._expandedOpen && !this._expandedOverlayEntrancePlayed;
        if (playExpandedPanelEntrance && !this._expandedOverlayEntrancePlayFrame) {
          this._expandedOverlayEntrancePlayFrame = window.requestAnimationFrame(() => {
            this._expandedOverlayEntrancePlayFrame = 0;
            this._expandedOverlayEntrancePlayed = true;
          });
        }
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          display:block;
          position: relative;
          z-index: ${this._expandedOpen ? "2147483000" : "auto"};
        }
        * { box-sizing:border-box; }
        ha-card {
          --nodalia-calendar-surface-base: ${baseCardBg};
          ${cardBorder === "none" ? "--ha-card-border-width: 0px; --ha-card-border-color: transparent;" : ""}
          background: var(--nodalia-calendar-surface-base);
          background-image: ${onCardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          display: block;
          overflow: hidden;
          overscroll-behavior-y: contain;
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        ha-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px);
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        ha-card::after {
          background:
            radial-gradient(circle at 18% 20%, color-mix(in srgb, ${accentColor} 9%, transparent) 0%, color-mix(in srgb, ${accentColor} 3%, transparent) 48%, transparent 82%);
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        .calendar-card {
          cursor: pointer;
          display:grid;
          gap:${styles.card.gap};
          padding:${styles.card.padding};
          position: relative;
          z-index: 1;
        }
        .calendar-header--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .calendar-icon-bubble--entering {
          animation: calendar-card-bubble-bloom calc(${animationDuration}ms * 0.92) cubic-bezier(0.2, 0.9, 0.24, 1) both;
          animation-delay: 40ms;
        }
        .calendar-title--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.92) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 70ms;
        }
        .calendar-chip--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.94) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 110ms;
        }
        .calendar-chip--entering .calendar-chip__text {
          animation: calendar-card-chip-pop calc(${animationDuration}ms * 0.58) cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
          animation-delay: 130ms;
        }
        .calendar-events-scroll--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.96) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 130ms;
        }
        .calendar-events-scroll--entering .calendar-day {
          animation: calendar-card-item-rise calc(${animationDuration}ms * 0.74) cubic-bezier(0.18, 0.9, 0.22, 1.08) both;
          animation-delay: calc(70ms + (var(--calendar-day-index, 0) * 40ms));
        }
        .calendar-events-scroll--entering .calendar-day__label {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.6) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: calc(84ms + (var(--calendar-day-index, 0) * 40ms));
        }
        .calendar-header {
          align-items:center;
          display:flex;
          justify-content:flex-start;
          gap:10px;
        }
        .calendar-icon-bubble {
          -webkit-tap-highlight-color: transparent;
          align-items:center;
          background:${iconBubbleBg};
          border:0;
          border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent),
            0 8px 20px rgba(0, 0, 0, 0.14);
          color:${iconBubbleGlyph};
          display:inline-flex;
          flex:0 0 auto;
          height:${iconSize};
          justify-content:center;
          line-height:0;
          position:relative;
          width:${iconSize};
        }
        .calendar-icon-bubble ha-icon {
          --mdc-icon-size: calc(0.44 * ${iconSize});
          color:${iconBubbleGlyph};
          display:inline-flex;
          height:calc(0.44 * ${iconSize});
          left:50%;
          position:absolute;
          top:50%;
          transform:translate(-50%, -50%);
          width:calc(0.44 * ${iconSize});
        }
        .calendar-title {
          font-size:${styles.title_size};
          font-weight:700;
          letter-spacing:-0.02em;
          line-height:1.15;
          min-width:0;
        }
        .calendar-chip {
          align-items:center;
          background:color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border:0;
          border-radius:${chipBorderRadius};
          color:var(--secondary-text-color);
          display:inline-flex;
          flex:0 0 auto;
          font-size:${chipFontSize};
          font-weight:650;
          line-height:1;
          max-width:100%;
          min-height:${chipHeight};
          min-width:0;
          overflow:hidden;
          padding:${chipPadding};
          text-overflow:ellipsis;
          white-space:nowrap;
        }
        .calendar-header__spacer {
          flex:1 1 auto;
        }
        .calendar-empty,
        .calendar-loading,
        .calendar-error {
          color:var(--secondary-text-color);
          font-size:${styles.event_size};
          line-height:1.45;
          padding:8px 2px;
        }
        .calendar-error { color: var(--error-color); }
        .calendar-day {
          display:grid;
          gap:8px;
        }
        .calendar-day__header {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: space-between;
          min-width: 0;
        }
        .calendar-events-scroll {
          display:grid;
          gap:10px;
          max-height: calc(${maxVisibleEvents} * 62px + 30px);
          overflow-y:auto;
          overscroll-behavior-y: contain;
          padding-right: 2px;
          touch-action: pan-y;
          -webkit-overflow-scrolling: touch;
        }
        .calendar-day__label {
          color:var(--secondary-text-color);
          font-size:11px;
          font-weight:700;
          letter-spacing:0.08em;
          min-width: 0;
          text-transform:uppercase;
        }
        .calendar-day__weather {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: 999px;
          color: var(--secondary-text-color);
          display: inline-flex;
          flex: 0 0 auto;
          font-size: 10.5px;
          font-variant-numeric: tabular-nums;
          font-weight: 650;
          gap: 4px;
          min-height: 24px;
          padding: 0 9px;
          white-space: nowrap;
        }
        .calendar-day__weather ha-icon {
          --mdc-icon-size: 14px;
          color: var(--primary-color);
        }
        .calendar-event {
          align-items:center;
          background: color-mix(in srgb, var(--primary-text-color) 5.5%, transparent);
          border: 0;
          border-radius: 18px;
          display:grid;
          gap:10px;
          grid-template-columns:auto 1fr auto;
          min-height:46px;
          padding:10px 12px 10px 18px;
          position: relative;
        }
        .calendar-event::before {
          background: var(--cal-tint, var(--primary-color));
          border-radius: 999px;
          bottom: 10px;
          content: "";
          left: 7px;
          opacity: 0.85;
          pointer-events: none;
          position: absolute;
          top: 10px;
          width: 3.5px;
        }
        .calendar-event--tinted {
          background: color-mix(in srgb, var(--cal-tint) 11%, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent));
        }
        .calendar-event--compact {
          gap:4px;
          grid-template-columns: 1fr;
          min-height: 0;
          padding:6px 8px 6px 13px;
        }
        .calendar-event--compact::before {
          bottom: 6px;
          left: 5px;
          top: 6px;
          width: 3px;
        }
        .calendar-event--compact .calendar-event__time {
          font-size:10px;
          min-width: 0;
        }
        .calendar-event--compact .calendar-event__summary {
          white-space: normal;
          font-size:11px;
        }
        .calendar-event--compact .calendar-event__actions {
          display:none;
        }
        .calendar-event--detail-link {
          cursor: pointer;
        }
        .calendar-event__time {
          color:var(--secondary-text-color);
          font-size:11.5px;
          font-variant-numeric:tabular-nums;
          font-weight:700;
          min-width:46px;
        }
        .calendar-event__summary {
          font-size:${styles.event_size};
          line-height:1.35;
          overflow:hidden;
          text-overflow:ellipsis;
          white-space:nowrap;
        }
        .calendar-event__summary small {
          color:var(--secondary-text-color);
          display:block;
          font-size:11px;
          margin-top:2px;
        }
        .calendar-event__actions {
          align-items: center;
          display: inline-flex;
          gap: 6px;
          justify-content: flex-end;
        }
        .calendar-event__delete {
          align-items:center;
          appearance:none;
          background:transparent;
          border:0;
          border-radius:999px;
          color:var(--secondary-text-color);
          cursor:pointer;
          display:inline-flex;
          font-size:11px;
          font-weight:700;
          height: 28px;
          justify-content: center;
          min-width: 28px;
          opacity: 0.28;
          padding: 0;
          transition: background 150ms ease, color 150ms ease, opacity 150ms ease;
          width: 28px;
        }
        .calendar-event:hover .calendar-event__delete,
        .calendar-event:focus-within .calendar-event__delete {
          opacity: 0.85;
        }
        .calendar-event__delete:hover,
        .calendar-event__delete:focus-visible {
          background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
          color: var(--error-color, #db4437);
          opacity: 1;
        }
        .calendar-event__delete ha-icon {
          --mdc-icon-size: 16px;
          display: block;
          flex: 0 0 auto;
          margin: 0;
        }
        @keyframes calendar-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes calendar-card-item-rise {
          0% {
            opacity: 0;
            transform: translate3d(0, 6px, 0) scale(0.986);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes calendar-card-chip-pop {
          0% {
            opacity: 0;
            transform: translate3d(0, 3px, 0) scale(0.94);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes calendar-card-bubble-bloom {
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
        .calendar-expanded {
          --calendar-expanded-accent: var(--primary-color);
          inset: 0;
          opacity: 0;
          pointer-events: none;
          position: fixed;
          transition: opacity 220ms cubic-bezier(0.16, 0.84, 0.22, 1);
          z-index: 2147483001;
        }
        .calendar-expanded.is-open {
          opacity: 1;
          pointer-events: auto;
        }
        .calendar-expanded__backdrop {
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
          background: rgba(8, 10, 16, 0.44);
          inset: 0;
          position: absolute;
        }
        .calendar-expanded__panel {
          background:
            radial-gradient(circle at 12% 8%, color-mix(in srgb, var(--calendar-expanded-accent) 16%, transparent) 0%, transparent 48%),
            var(--ha-card-background, var(--card-background-color, #1d212b));
          border: 0;
          border-radius: 26px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.36), inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          color: var(--primary-text-color);
          display: grid;
          gap: 14px;
          isolation: isolate;
          left: 50%;
          max-height: min(88vh, 920px);
          max-width: min(96vw, 1060px);
          overflow: hidden;
          padding: 18px 20px 20px;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: min(96vw, 1060px);
        }
        .calendar-expanded__panel--composer-open {
          height: min(92vh, 940px);
          max-height: min(92vh, 940px);
          min-height: min(82vh, 640px);
        }
        .calendar-expanded__panel--entrance {
          animation: calendar-expanded-panel-in calc(${animationDuration}ms * 0.55) cubic-bezier(0.16, 0.84, 0.22, 1) both;
        }
        .calendar-expanded__toolbar {
          align-items: center;
          display: flex;
          gap: 12px;
          justify-content: space-between;
          min-height: 40px;
          padding-bottom: 4px;
          position: relative;
        }
        .calendar-expanded__toolbar-lead {
          align-items: center;
          display: flex;
          flex: 1 1 auto;
          gap: 12px;
          min-width: 0;
        }
        .calendar-expanded__toolbar-icon {
          align-items: center;
          background: color-mix(in srgb, var(--calendar-expanded-accent) 20%, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 10%, transparent);
          color: var(--calendar-expanded-accent);
          display: inline-flex;
          flex: 0 0 auto;
          height: 40px;
          justify-content: center;
          width: 40px;
        }
        .calendar-expanded__toolbar-icon ha-icon {
          --mdc-icon-size: 20px;
        }
        .calendar-expanded__toolbar-copy {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          min-width: 0;
        }
        .calendar-expanded__toolbar-title {
          font-size: calc(${styles.title_size} + 2px);
          font-weight: 800;
          letter-spacing: -0.025em;
          line-height: 1.15;
          min-width: 0;
        }
        .calendar-expanded__toolbar-range {
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border-radius: 999px;
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 700;
          line-height: 1;
          padding: 6px 10px;
          white-space: nowrap;
        }
        .calendar-expanded__toolbar-actions {
          align-items: center;
          display: inline-flex;
          flex: 0 0 auto;
          gap: 8px;
        }
        .calendar-expanded__close {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          flex: 0 0 auto;
          height: 36px;
          justify-content: center;
          line-height: 0;
          margin: 0;
          padding: 0;
          transition: background 150ms ease, transform 150ms ease;
          width: 36px;
        }
        .calendar-expanded__close:hover {
          background: color-mix(in srgb, var(--primary-text-color) 14%, transparent);
        }
        .calendar-expanded__close--primary {
          background: color-mix(in srgb, var(--calendar-expanded-accent) 20%, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
          color: var(--calendar-expanded-accent);
        }
        .calendar-expanded__close--primary:hover {
          background: color-mix(in srgb, var(--calendar-expanded-accent) 28%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
        }
        .calendar-expanded__close ha-icon {
          --mdc-icon-size: 18px;
        }
        .calendar-expanded__body {
          max-height: min(76vh, 820px);
          overflow: auto;
          overscroll-behavior: contain;
          padding-right: 2px;
          touch-action: pan-y;
        }
        .calendar-expanded__panel--composer-open .calendar-expanded__body {
          max-height: none;
          min-height: 0;
          overflow: hidden;
        }
        ${calendar_composer_default}
        @keyframes calendar-expanded-panel-in {
          0% {
            opacity: 0;
            transform: translate(-50%, calc(-50% + 14px)) scale(0.968);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
        .calendar-expanded__horizontal {
          display: flex;
          gap: 12px;
          overflow-x: auto;
          padding-bottom: 8px;
          scroll-snap-type: x proximity;
        }
        .calendar-expanded__horizontal .calendar-expanded__col {
          background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border-radius: 22px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          display: flex;
          flex: 0 0 min(278px, 82vw);
          flex-direction: column;
          max-width: min(296px, 86vw);
          padding: 14px;
          scroll-snap-align: start;
        }
        .calendar-expanded__horizontal .calendar-expanded__col--today {
          background:
            radial-gradient(circle at 18% 0%, color-mix(in srgb, var(--calendar-expanded-accent) 14%, transparent) 0%, transparent 62%),
            color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
        }
        .calendar-expanded__col--today .calendar-expanded__col-label {
          color: var(--calendar-expanded-accent);
        }
        .calendar-expanded__day-empty {
          align-items: center;
          color: var(--secondary-text-color);
          display: flex;
          flex: 1 1 auto;
          flex-direction: column;
          font-size: 12px;
          font-weight: 600;
          gap: 8px;
          justify-content: center;
          min-height: 120px;
          opacity: 0.72;
          padding: 16px 8px;
          text-align: center;
        }
        .calendar-expanded__day-empty-icon {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          display: inline-flex;
          height: 34px;
          justify-content: center;
          width: 34px;
        }
        .calendar-expanded__day-empty-icon ha-icon {
          --mdc-icon-size: 17px;
          opacity: 0.78;
        }
        .calendar-expanded__column {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .calendar-expanded__column .calendar-expanded__col {
          width: 100%;
        }
        .calendar-expanded__col-head {
          align-items: center;
          display: flex;
          gap: 8px;
          justify-content: space-between;
          margin-bottom: 10px;
          min-width: 0;
        }
        .calendar-expanded__col-label {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          min-width: 0;
          text-transform: uppercase;
        }
        .calendar-expanded__weather,
        .calendar-expanded__month-weather {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: 999px;
          box-sizing: border-box;
          color: var(--secondary-text-color);
          display: inline-flex;
          flex: 0 1 auto;
          font-size: clamp(8px, 2.1vw, 10px);
          font-variant-numeric: tabular-nums;
          font-weight: 700;
          gap: clamp(2px, 0.6vw, 4px);
          max-width: 100%;
          min-height: 22px;
          min-width: 0;
          padding: 0 clamp(6px, 1.4vw, 9px);
          white-space: nowrap;
        }
        .calendar-expanded__weather ha-icon,
        .calendar-expanded__month-weather ha-icon {
          --mdc-icon-size: 14px;
          color: var(--primary-color);
          flex-shrink: 0;
        }
        .calendar-expanded__col-events {
          display: grid;
          gap: 10px;
        }
        .calendar-expanded__month-banner {
          font-size: ${styles.title_size};
          font-weight: 700;
          margin-bottom: 8px;
          text-transform: capitalize;
        }
        .calendar-expanded__month {
          --cal-month-cell-min: 88px;
          --cal-month-cell-h: 122px;
          --cal-month-gap: 6px;
        }
        .calendar-expanded__month-matrix-wrap {
          margin-left: -2px;
          margin-right: -2px;
          overflow-x: auto;
          overscroll-behavior-x: contain;
          padding-bottom: 6px;
          touch-action: pan-x pan-y;
          -webkit-overflow-scrolling: touch;
        }
        .calendar-expanded__month-matrix {
          display: flex;
          flex-direction: column;
          gap: var(--cal-month-gap);
          min-width: max(100%, calc(7 * var(--cal-month-cell-min) + 6 * var(--cal-month-gap)));
          width: 100%;
        }
        .calendar-expanded__month-weekdays {
          color: var(--secondary-text-color);
          display: grid;
          font-size: 10px;
          font-weight: 700;
          gap: var(--cal-month-gap);
          grid-template-columns: repeat(7, minmax(var(--cal-month-cell-min), 1fr));
          letter-spacing: 0.06em;
          margin-bottom: 0;
          text-align: center;
          text-transform: uppercase;
        }
        .calendar-expanded__month-grid {
          display: grid;
          gap: var(--cal-month-gap);
          grid-auto-rows: var(--cal-month-cell-h, 122px);
          grid-template-columns: repeat(7, minmax(var(--cal-month-cell-min), 1fr));
        }
        .calendar-expanded__month-cell {
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 14px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 4px;
          height: 100%;
          max-height: var(--cal-month-cell-h, 122px);
          min-height: 0;
          min-width: 0;
          overflow: hidden;
          padding: 6px;
        }
        .calendar-expanded__month-cell--pad {
          background: transparent;
          border-color: transparent;
          height: auto;
          max-height: none;
          min-height: 0;
          padding: 0;
        }
        .calendar-expanded__month-cell-head {
          align-items: center;
          display: flex;
          flex: 0 0 auto;
          gap: 4px;
          justify-content: space-between;
          min-width: 0;
        }
        .calendar-expanded__month-daynum {
          color: var(--secondary-text-color);
          flex: 0 0 auto;
          font-size: 11px;
          font-weight: 800;
          line-height: 1.2;
        }
        .calendar-expanded__month-weather {
          font-size: clamp(7.5px, 1.85vw, 9px);
          gap: clamp(1px, 0.45vw, 2px);
          min-height: 18px;
          overflow: hidden;
          padding: 0 clamp(3px, 1vw, 5px);
        }
        .calendar-expanded__month-weather ha-icon {
          --mdc-icon-size: clamp(10px, 2.4vw, 12px);
          flex-shrink: 0;
        }
        .calendar-expanded__month-events {
          display: flex;
          flex: 1 1 0;
          flex-direction: column;
          gap: 4px;
          min-height: 0;
          overflow: hidden;
        }
        .calendar-expanded__month-events--month-grid {
          justify-content: flex-start;
        }
        .calendar-expanded__month-events > .calendar-event {
          box-sizing: border-box;
          flex-shrink: 0;
          max-width: 100%;
          min-width: 0;
        }
        .calendar-expanded__month-cell-dots {
          display: flex;
          flex-shrink: 0;
          flex-wrap: wrap;
          gap: 4px;
          justify-content: center;
          padding-top: 2px;
        }
        .calendar-expanded__month-cell-dot {
          background: var(--cal-dot, var(--primary-color));
          border-radius: 999px;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--primary-text-color) 14%, transparent),
            0 1px 3px rgba(0, 0, 0, 0.1);
          flex: 0 0 auto;
          height: 6px;
          width: 6px;
        }
        .calendar-expanded__month-events .calendar-event--compact {
          min-height: unset;
        }
        .calendar-expanded__month-events .calendar-event--compact .calendar-event__summary {
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          display: -webkit-box;
          line-height: 1.25;
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          overflow-wrap: anywhere;
          white-space: normal;
          word-break: break-word;
        }
        .calendar-expanded__month-events .calendar-event--compact .calendar-event__summary small {
          display: block;
          line-height: 1.2;
          margin-top: 2px;
          opacity: 0.85;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .calendar-expanded__month-cell--day {
          -webkit-tap-highlight-color: transparent;
          cursor: pointer;
        }
        .calendar-expanded__day-detail {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 0;
        }
        .calendar-expanded__day-detail-toolbar {
          display: flex;
          gap: 8px;
          justify-content: space-between;
        }
        .calendar-expanded__day-back,
        .calendar-expanded__event-delete {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 0;
          border-radius: 999px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          gap: 4px;
          font: inherit;
          font-size: 13px;
          font-weight: 700;
          min-height: 36px;
          padding: 0 12px 0 8px;
        }
        .calendar-expanded__event-delete {
          color: color-mix(in srgb, var(--error-color, #db4437) 76%, var(--primary-text-color));
          justify-content: center;
          margin-left: auto;
          padding: 0 12px;
        }
        .calendar-expanded__day-back ha-icon,
        .calendar-expanded__event-delete ha-icon {
          --mdc-icon-size: 20px;
          display: block;
          flex: 0 0 auto;
        }
        .calendar-expanded__day-back ha-icon {
          margin-left: -2px;
        }
        .calendar-expanded__day-detail-heading {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: space-between;
          min-width: 0;
        }
        .calendar-expanded__day-detail-title {
          font-size: ${styles.title_size};
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.2;
          min-width: 0;
          text-transform: capitalize;
        }
        .calendar-expanded__day-detail-scroll {
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-height: min(46vh, 420px);
          min-height: 0;
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior-y: contain;
          padding-right: 2px;
          touch-action: pan-y;
          -webkit-overflow-scrolling: touch;
        }
        .calendar-expanded__day-detail-scroll > .calendar-event {
          grid-template-columns: auto 1fr auto;
          min-height: 46px;
        }
        .calendar-expanded__day-empty {
          color: var(--secondary-text-color);
          font-size: ${styles.event_size};
          line-height: 1.45;
          padding: 12px 4px;
        }
        .calendar-expanded__event-detail {
          display: grid;
          gap: 12px;
          min-height: 0;
        }
        .calendar-expanded__event-hero {
          background:
            radial-gradient(circle at 12% 14%, color-mix(in srgb, var(--cal-detail-tint) 22%, transparent) 0%, transparent 62%),
            color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 0;
          border-radius: 22px;
          display: grid;
          gap: 10px;
          padding: 16px 18px;
        }
        .calendar-expanded__event-title {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.15;
          overflow-wrap: anywhere;
        }
        .calendar-expanded__event-meta {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .calendar-expanded__event-meta span {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border: 0;
          border-radius: 999px;
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: 12px;
          font-variant-numeric: tabular-nums;
          font-weight: 650;
          gap: 5px;
          min-height: 28px;
          padding: 0 11px;
        }
        .calendar-expanded__event-meta ha-icon {
          --mdc-icon-size: 15px;
        }
        .calendar-expanded__event-sections {
          display: grid;
          gap: 10px;
          max-height: min(48vh, 460px);
          overflow-y: auto;
          padding-right: 2px;
        }
        .calendar-expanded__event-section {
          background: color-mix(in srgb, var(--primary-text-color) 5.5%, transparent);
          border: 0;
          border-radius: 18px;
          display: grid;
          gap: 6px;
          padding: 14px 16px;
        }
        .calendar-expanded__event-section-title {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .calendar-expanded__event-section-body {
          font-size: ${styles.event_size};
          line-height: 1.45;
          overflow-wrap: anywhere;
          white-space: normal;
        }
        @media (max-width: 520px) {
          .calendar-expanded__month {
            --cal-month-cell-min: 92px;
          }
          .calendar-composer__row {
            grid-template-columns: 1fr;
          }
          .calendar-composer__check {
            margin-top: 0;
          }
        }
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card data-calendar-action="open" role="button" tabindex="0" aria-label="${escapeHtml(config.title)}">
        <div class="calendar-card">
          <div class="calendar-header ${playEntrance ? "calendar-header--entering" : ""}">
            <span class="calendar-icon-bubble ${playEntrance ? "calendar-icon-bubble--entering" : ""}"><ha-icon icon="${escapeHtml(config.icon || DEFAULT_CONFIG.icon)}"></ha-icon></span>
            <div class="calendar-title ${playEntrance ? "calendar-title--entering" : ""}">${escapeHtml(config.title)}</div>
            <span class="calendar-header__spacer"></span>
            <div class="calendar-chip ${playEntrance ? "calendar-chip--entering" : ""}"><span class="calendar-chip__text">${escapeHtml(this._timeRangeChipLabel(config.time_range || DEFAULT_CONFIG.time_range))}</span></div>
          </div>
          ${this._loading ? `<div class="calendar-loading">${escapeHtml(this._uiText("states.loading", "Loading events..."))}</div>` : this._error ? `<div class="calendar-error">${escapeHtml(this._error)}</div>` : !hasEvents ? `<div class="calendar-empty">${escapeHtml(this._uiText("empty.range", "No events in this range."))}</div>` : `<div class="calendar-events-scroll ${playEntrance ? "calendar-events-scroll--entering" : ""}">
                      ${groups.map((group, groupIndex) => `
                        <div class="calendar-day" style="--calendar-day-index:${groupIndex};">
                          <div class="calendar-day__header">
                            <div class="calendar-day__label">${escapeHtml(group.label)}</div>
                            ${(() => {
          return this._renderWeatherBadge(group.dayDate, weatherByDay);
        })()}
                          </div>
                          ${group.events.map((event) => this._renderSingleEventHtml(event, config, locale)).join("")}
                        </div>
                      `).join("")}
                    </div>`}
        </div>
      </ha-card>
      <div class="calendar-expanded ${this._expandedOpen ? "is-open" : ""}" style="--calendar-expanded-accent:${accentColor};--calendar-title-size:${escapeHtml(styles.title_size)};" aria-hidden="${this._expandedOpen ? "false" : "true"}">
        <div class="calendar-expanded__backdrop" data-action="expanded-backdrop"></div>
        <div class="calendar-expanded__panel ${playExpandedPanelEntrance ? "calendar-expanded__panel--entrance" : ""} ${this._nativeEventComposerOpen || this._deleteRecurringChoiceKey ? "calendar-expanded__panel--composer-open" : ""}" role="dialog" aria-modal="true" aria-label="${escapeHtml(config.title)}">
          <div class="calendar-expanded__toolbar">
            <div class="calendar-expanded__toolbar-lead">
              <span class="calendar-expanded__toolbar-icon" aria-hidden="true"><ha-icon icon="${escapeHtml(config.icon || DEFAULT_CONFIG.icon)}"></ha-icon></span>
              <div class="calendar-expanded__toolbar-copy">
                <div class="calendar-expanded__toolbar-title">${escapeHtml(config.title)}</div>
                <span class="calendar-expanded__toolbar-range">${escapeHtml(this._timeRangeChipLabel(config.time_range || DEFAULT_CONFIG.time_range))}</span>
              </div>
            </div>
            <div class="calendar-expanded__toolbar-actions">
              <button type="button" class="calendar-expanded__close calendar-expanded__close--primary" data-action="add-native-event" aria-label="${escapeHtml(this._uiText("aria.createHaEvent", "Create HA event"))}">
                <ha-icon icon="mdi:calendar-plus"></ha-icon>
              </button>
              <button type="button" class="calendar-expanded__close" data-action="close-expanded" aria-label="${escapeHtml(this._uiText("aria.close", "Close"))}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
          </div>
          <div class="calendar-expanded__body">
            ${this._loading ? `<div class="calendar-loading">${escapeHtml(this._uiText("states.loading", "Loading events..."))}</div>` : this._error ? `<div class="calendar-error">${escapeHtml(this._error)}</div>` : this._renderExpandedBody(groups, config, locale, weatherByDay)}
          </div>
          ${this._nativeEventComposerMarkup()}
          ${this._deleteRecurrenceDialogMarkup()}
        </div>
      </div>
    `;
        this._mountNativeCalendarControl();
        for (const entry of draft) {
          const field = this.shadowRoot.querySelector(`[data-native-field="${CSS.escape(entry.key)}"]`);
          if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
            field.value = entry.value;
            if (field instanceof HTMLInputElement) field.checked = entry.checked;
          }
        }
        this._mountNativeColorControl();
        this._mountNativeRepeatControl();
        const calendarDialogs = this.shadowRoot.querySelectorAll('[role="dialog"][aria-modal="true"]');
        const activeCalendarDialog = calendarDialogs[calendarDialogs.length - 1];
        if (this._expandedOpen && activeCalendarDialog instanceof HTMLElement) {
          const initialFocusSelector = focus?.key ? `[data-native-field="${CSS.escape(focus.key)}"]` : closeFocused || active instanceof HTMLElement && active.dataset.calendarAction === "open" ? '[data-action="close-expanded"]' : void 0;
          window.NodaliaUtils?.bindModalFocus?.(this, activeCalendarDialog, {
            ...initialFocusSelector ? { initialFocusSelector } : {},
            restoreFocus: () => this.shadowRoot?.querySelector('ha-card[data-calendar-action="open"]')?.focus({ preventScroll: true })
          });
        } else {
          window.NodaliaUtils?.releaseModalFocus?.(this);
        }
        if (focus?.key && this._nativeEventComposerOpen) {
          const field = this.shadowRoot.querySelector(`[data-native-field="${CSS.escape(focus.key)}"]`);
          if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
            field.focus({ preventScroll: true });
            if (!(field instanceof HTMLSelectElement) && focus.start !== null && focus.end !== null) {
              try {
                field.setSelectionRange(focus.start, focus.end);
              } catch (_error) {
              }
            }
          }
        }
      }
      _mountNativeCalendarControl() {
        if (!this._nativeEventComposerOpen || !this.shadowRoot) {
          return;
        }
        const host = this.shadowRoot.querySelector("[data-native-calendar-host]");
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const calendarIds = this._getAvailableNativeCalendarIds();
        const configuredIds = (this._config?.calendars || []).map((entry) => String(entry?.entity || "").trim()).filter(Boolean);
        const nextValue = calendarIds.includes(this._nativeComposerCalendarValue) ? this._nativeComposerCalendarValue : calendarIds[0] || "";
        this._nativeComposerCalendarValue = nextValue;
        let control;
        if (configuredIds.length) {
          control = document.createElement("select");
          control.className = "calendar-composer__select";
          calendarIds.forEach((calendarId) => {
            const option = document.createElement("option");
            option.value = calendarId;
            option.textContent = this._getCalendarEntityLabel(calendarId) || calendarId;
            control.appendChild(option);
          });
          control.addEventListener("change", () => {
            this._nativeComposerCalendarValue = String("value" in control ? control.value || "" : "").trim();
          });
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { entity: { domain: "calendar" } } });
          control.addEventListener("value-changed", (event) => {
            this._nativeComposerCalendarValue = String(event instanceof CustomEvent && isObject(event.detail) ? event.detail.value ?? "" : "").trim();
          });
        } else if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, { includeDomains: ["calendar"] });
          Object.assign(control, { allowCustomEntity: false });
          Object.assign(control, { entityFilter: (stateObj) => String(stateObj.entity_id || "").startsWith("calendar.") });
          control.addEventListener("value-changed", (event) => {
            this._nativeComposerCalendarValue = String(event instanceof CustomEvent && isObject(event.detail) ? event.detail.value ?? "" : "").trim();
          });
        } else {
          control = document.createElement("input");
          Object.assign(control, { type: "text" });
          control.setAttribute("placeholder", "calendar.ejemplo");
          control.addEventListener("change", () => {
            this._nativeComposerCalendarValue = String("value" in control ? control.value || "" : "").trim();
          });
        }
        control.dataset.nativeField = "calendar";
        if ("hass" in control) {
          control.hass = this._hass;
        }
        if ("value" in control) {
          control.value = nextValue;
        }
        host.replaceChildren(control);
      }
      _mountNativeColorControl() {
        if (!this._nativeEventComposerOpen || !this.shadowRoot) {
          return;
        }
        const input = this.shadowRoot.querySelector('[data-native-field="color"]');
        if (!(input instanceof HTMLInputElement) || input.dataset.nativeMounted === "color") {
          return;
        }
        input.dataset.nativeMounted = "color";
        const sync = () => {
          const swatch = input.closest(".editor-color-picker")?.querySelector(".editor-color-swatch");
          if (swatch instanceof HTMLElement) {
            swatch.style.setProperty("--editor-swatch", input.value || "#ff7ab6");
          }
        };
        input.addEventListener("input", sync);
        input.addEventListener("change", sync);
        sync();
      }
      _mountNativeRepeatControl() {
        if (!this._nativeEventComposerOpen || !this.shadowRoot) {
          return;
        }
        const repeatSelect = this.shadowRoot.querySelector('[data-native-field="repeatKind"]');
        if (!(repeatSelect instanceof HTMLSelectElement) || repeatSelect.dataset.nativeMounted === "repeat") {
          return;
        }
        repeatSelect.dataset.nativeMounted = "repeat";
        const sync = () => {
          const customRow = this.shadowRoot?.querySelector('[data-native-field-group="repeatCustom"]');
          if (customRow instanceof HTMLElement) {
            customRow.hidden = repeatSelect.value !== "custom";
          }
        };
        repeatSelect.addEventListener("change", sync);
        sync();
      }
      _onShadowKeydown(event) {
        if (!(event instanceof KeyboardEvent)) return;
        if (!this._expandedOpen && window.NodaliaUtils?.isKeyboardActivationEvent?.(event) && event.composedPath()[0] instanceof HTMLElement && event.composedPath()[0].dataset.calendarAction === "open") {
          event.preventDefault();
          event.stopPropagation();
          this._openExpandedCalendar();
          this.shadowRoot?.querySelector('[data-action="close-expanded"]')?.focus({ preventScroll: true });
          return;
        }
        if (!this._expandedOpen) {
          return;
        }
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          if (this._deleteRecurringChoiceKey) {
            this._dismissDeleteRecurrenceDialog();
            return;
          }
          this._triggerHaptic("light");
          if (this._nativeEventComposerOpen) {
            this._composerGeneration += 1;
            this._nativeEventComposerOpen = false;
            this._nativeComposerError = "";
            this._deleteRecurrenceError = "";
            this._renderIfChanged(true);
            return;
          }
          if (this._expandedEventDetailKey) {
            this._expandedEventDetailKey = "";
            this._renderIfChanged(true);
            return;
          }
          if (this._expandedMonthDayKey) {
            this._expandedMonthDayKey = "";
            this._renderIfChanged(true);
            return;
          }
          this._expandedOpenedForDeleteRecurrenceOnly = false;
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._expandedOpen = false;
          this._expandedOverlayEntrancePlayed = false;
          this._renderIfChanged(true);
          this.shadowRoot?.querySelector('ha-card[data-calendar-action="open"]')?.focus({ preventScroll: true });
          return;
        }
        if (event.key !== "Enter" && event.key !== " ") {
          return;
        }
        const path = event.composedPath();
        const interactive = path.find(
          (node) => node instanceof HTMLElement && (node.matches?.("button,input,select,textarea") || ["HA-SELECTOR", "HA-ENTITY-PICKER"].includes(node.tagName))
        );
        if (interactive) {
          return;
        }
        const monthDayCell = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "open-month-day" && node.classList?.contains("calendar-expanded__month-cell--day")
        );
        if (monthDayCell instanceof HTMLElement) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._expandedMonthDayKey = monthDayCell.dataset.dayKey || "";
          this._expandedEventDetailKey = "";
          this._renderIfChanged(true);
          return;
        }
        const eventDetail = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "open-event-detail"
        );
        if (eventDetail instanceof HTMLElement) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._expandedEventDetailKey = eventDetail.dataset.key || "";
          this._renderIfChanged(true);
        }
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const deleteRecDismiss = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "delete-recurrence-dismiss"
        );
        if (deleteRecDismiss) {
          event.preventDefault();
          event.stopPropagation();
          this._dismissDeleteRecurrenceDialog();
          return;
        }
        const deleteThis = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "delete-recurrence-this"
        );
        if (deleteThis instanceof HTMLElement) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("warning");
          void this._deleteCalendarEvent(deleteThis.dataset.key || "", CALENDAR_DELETE_RECURRENCE_THIS);
          return;
        }
        const deleteFuture = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "delete-recurrence-future"
        );
        if (deleteFuture instanceof HTMLElement) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("warning");
          void this._deleteCalendarEvent(deleteFuture.dataset.key || "", CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE);
          return;
        }
        const deleteBtn = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "delete-event"
        );
        if (deleteBtn instanceof HTMLElement) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("warning");
          this._requestDeleteCalendarEvent(deleteBtn.dataset.key || "");
          return;
        }
        const closeAction = path.find(
          (node) => node instanceof HTMLElement && (node.dataset?.action === "close-expanded" || node.dataset?.action === "expanded-backdrop")
        );
        if (closeAction) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("light");
          this._expandedMonthDayKey = "";
          this._composerGeneration += 1;
          this._nativeEventComposerOpen = false;
          this._nativeComposerError = "";
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._expandedOpenedForDeleteRecurrenceOnly = false;
          this._expandedEventDetailKey = "";
          this._expandedOpen = false;
          this._expandedOverlayEntrancePlayed = false;
          this._renderIfChanged(true);
          return;
        }
        const monthDayBack = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "month-day-back"
        );
        if (monthDayBack && this._expandedOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("light");
          this._expandedMonthDayKey = "";
          this._expandedEventDetailKey = "";
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._renderIfChanged(true);
          return;
        }
        const eventDetailBack = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "event-detail-back"
        );
        if (eventDetailBack && this._expandedOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("light");
          this._expandedEventDetailKey = "";
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._renderIfChanged(true);
          return;
        }
        const addNativeEvent = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "add-native-event"
        );
        if (addNativeEvent && this._expandedOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._openNativeEventComposer();
          return;
        }
        const closeNativeComposer = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "close-native-composer"
        );
        if (closeNativeComposer && this._expandedOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("light");
          this._closeNativeEventComposer();
          return;
        }
        const saveNativeComposer = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "save-native-composer"
        );
        if (saveNativeComposer && this._expandedOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("success");
          void this._submitNativeEventComposer();
          return;
        }
        const monthDayOpen = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "open-month-day" && node.classList?.contains("calendar-expanded__month-cell--day")
        );
        if (monthDayOpen instanceof HTMLElement && this._expandedOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._expandedMonthDayKey = monthDayOpen.dataset.dayKey || "";
          this._expandedEventDetailKey = "";
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._renderIfChanged(true);
          return;
        }
        const eventDetailOpen = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.action === "open-event-detail"
        );
        if (eventDetailOpen instanceof HTMLElement && this._expandedOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic("selection");
          this._expandedEventDetailKey = eventDetailOpen.dataset.key || "";
          this._deleteRecurringChoiceKey = "";
          this._deleteRecurrenceError = "";
          this._renderIfChanged(true);
          return;
        }
        if (this._expandedOpen) {
          return;
        }
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest?.("button")) {
          return;
        }
        if (!target?.closest?.("ha-card[data-calendar-action='open']")) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        this._openExpandedCalendar();
      }
    }
    _lazyNodaliaCalendarCard = NodaliaCalendarCard;
    return NodaliaCalendarCard;
  }

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

  // src/shared/editor-radius.css
  var editor_radius_default = ".editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option{align-items:center;border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:12px;cursor:pointer;display:inline-flex;gap:8px;padding:8px 12px}.editor-chip-radius__option:has(input:checked){background:color-mix(in srgb,var(--primary-color) 10%,transparent);border-color:var(--primary-color)}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);appearance:auto;margin:0;min-height:auto;padding:0;width:auto}";

  // src/shared/editor-color.css
  var editor_color_default = ".editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 8%,transparent);border-radius:999px;cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-picker:hover,.editor-color-picker:focus-within{border-color:color-mix(in srgb,var(--primary-text-color) 22%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}";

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

  // src/cards/calendar/calendar-editor.ts
  var _lazyNodaliaCalendarCardEditor;
  function loadNodaliaCalendarCardEditor() {
    if (_lazyNodaliaCalendarCardEditor) {
      return _lazyNodaliaCalendarCardEditor;
    }
    class NodaliaCalendarCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(DEFAULT_CONFIG);
        this._hass = null;
        this._showHapticsSection = false;
        this._showAnimationSection = false;
        this._showStyleSection = false;
        this._entityOptionsSignature = "";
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
        if (shouldRender) {
          const focusState = this._captureFocusState();
          this._render();
          this._restoreFocusState(focusState);
          return;
        }
        this.shadowRoot?.querySelectorAll("ha-entity-picker, ha-selector, ha-icon-picker").forEach((el) => {
          if ("hass" in el) {
            el.hass = hass;
          }
        });
      }
      setConfig(config) {
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._render();
        this._restoreFocusState(focusState);
      }
      _getEntityOptionsSignature(hass = this._hass) {
        if (window.NodaliaUtils?.editorFilteredStatesSignature) {
          return window.NodaliaUtils.editorFilteredStatesSignature(
            hass,
            this._config?.language,
            (id) => id.startsWith("calendar.") || id.startsWith("weather.")
          );
        }
        return Object.keys(hass?.states || {}).filter((id) => id.startsWith("calendar.") || id.startsWith("weather.")).join("|");
      }
      _editorLabel(s) {
        if (typeof s !== "string" || !window.NodaliaI18n?.editorStr) {
          return s;
        }
        return window.NodaliaI18n.editorStr(this._hass, this._config?.language ?? "auto", s);
      }
      _emitConfig() {
        const raw = cloneConfigValue(this._config || DEFAULT_CONFIG);
        const stripped = typeof window !== "undefined" && window.NodaliaUtils?.stripEqualToDefaults ? window.NodaliaUtils.stripEqualToDefaults(raw, DEFAULT_CONFIG) : raw;
        const payload = compactConfig(
          stripped !== void 0 && stripped !== null ? stripped : {}
        );
        this.dispatchEvent(
          new CustomEvent("config-changed", {
            bubbles: true,
            composed: true,
            detail: { config: payload }
          })
        );
      }
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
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
      _setFieldValue(targetConfig, field, value) {
        if (!field) {
          return;
        }
        if (!field.startsWith("calendars.") && typeof window !== "undefined" && window.NodaliaUtils && typeof window.NodaliaUtils.setByPath === "function") {
          window.NodaliaUtils.setByPath(targetConfig, field, value);
          return;
        }
        if (field.startsWith("calendars.")) {
          const calendars = Array.isArray(targetConfig.calendars) ? targetConfig.calendars : [];
          targetConfig.calendars = calendars;
          const parts = field.split(".");
          const index = Number(parts[1]);
          if (!Number.isInteger(index) || index < 0 || !parts[1]?.trim() || index > calendars.length || parts.length > 3) {
            return;
          }
          const key = parts.length >= 3 ? parts[2] : null;
          if (parts.length >= 3 && (!key || !["entity", "label", "tint"].includes(key))) return;
          while (calendars.length <= index) {
            calendars.push({ entity: "", label: "", tint: "" });
          }
          if (key) {
            let entry = calendars[index];
            if (typeof entry === "string") {
              entry = { entity: String(entry).trim(), label: "", tint: "" };
            } else if (!isObject(entry)) {
              entry = { entity: "", label: "", tint: "" };
            }
            if (key === "entity") {
              entry.entity = String(value ?? "").trim();
            } else if (key === "label") {
              entry.label = String(value ?? "").trim();
            } else if (key === "tint") {
              entry.tint = sanitizeCalendarTint(value);
            }
            calendars[index] = entry;
            return;
          }
          calendars[index] = {
            entity: String(value ?? "").trim(),
            label: "",
            tint: ""
          };
          return;
        }
      }
      _readFieldValue(input) {
        const valueType = input.dataset.valueType || "string";
        if (valueType === "boolean") {
          return input instanceof HTMLInputElement && input.checked;
        }
        if (valueType === "number") {
          return parseFiniteNumericValue(input.value) ?? void 0;
        }
        if (valueType === "color") {
          return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
        }
        return input.value;
      }
      _onShadowInput(event) {
        const input = event.composedPath().find(isNativeEditorInput);
        if (!input?.dataset?.field) {
          return;
        }
        event.stopPropagation();
        if (input.type === "checkbox" && event.type === "input") {
          return;
        }
        const next = cloneConfigValue(this._config || DEFAULT_CONFIG);
        const field = input.dataset.field || "";
        const value = this._readFieldValue(input);
        this._setFieldValue(next, field, value);
        this._config = normalizeConfig(next);
        if (event.type === "change") {
          this._emitConfig();
          const focusState = this._captureFocusState();
          this._render();
          this._restoreFocusState(focusState);
        }
      }
      _onShadowValueChanged(event) {
        const control = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.field));
        if (!control?.dataset?.field) {
          return;
        }
        event.stopPropagation();
        const field = control.dataset.field;
        const next = cloneConfigValue(this._config || DEFAULT_CONFIG);
        const value = editorControlValue(event, control);
        this._setFieldValue(next, field, value);
        this._config = normalizeConfig(next);
        this._emitConfig();
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
      }
      _moveCalendar(index, delta) {
        const next = cloneConfigValue(this._config || DEFAULT_CONFIG);
        const list = Array.isArray(next.calendars) ? [...next.calendars] : [];
        const j = index + delta;
        if (!Number.isInteger(index) || index < 0 || index >= list.length || !Number.isInteger(j) || j < 0 || j >= list.length) {
          return;
        }
        const source = list[index], target = list[j];
        if (!source || !target) return;
        list[index] = target;
        list[j] = source;
        next.calendars = list;
        this._config = normalizeConfig(next);
        this._emitConfig();
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
      }
      _onShadowClick(event) {
        const rootTarget = event.target instanceof Element ? event.target : null;
        const toggleButton = rootTarget?.closest("[data-editor-toggle]");
        if (toggleButton) {
          event.preventDefault();
          event.stopPropagation();
          if (toggleButton.dataset.editorToggle === "styles") {
            this._showStyleSection = !this._showStyleSection;
          } else if (toggleButton.dataset.editorToggle === "animations") {
            this._showAnimationSection = !this._showAnimationSection;
          } else if (toggleButton.dataset.editorToggle === "haptics") {
            this._showHapticsSection = !this._showHapticsSection;
          }
          const focusState2 = this._captureFocusState();
          this._render();
          this._restoreFocusState(focusState2);
          return;
        }
        const button = rootTarget?.closest("[data-editor-action]");
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const action = button.dataset.editorAction;
        if (action === "move-calendar-up") {
          this._moveCalendar(Number(button.dataset.index || -1), -1);
          return;
        }
        if (action === "move-calendar-down") {
          this._moveCalendar(Number(button.dataset.index || -1), 1);
          return;
        }
        const next = cloneConfigValue(this._config || DEFAULT_CONFIG);
        const calendars = Array.isArray(next.calendars) ? next.calendars : [];
        next.calendars = calendars;
        if (action === "add-calendar") {
          if (!calendars.length) calendars.push({ entity: "", label: "", tint: "" });
          calendars.push({ entity: "", label: "", tint: "" });
        } else if (action === "remove-calendar") {
          const index = Number(button.dataset.index || -1);
          if (!Number.isInteger(index) || index < 0 || index >= calendars.length) return;
          calendars.splice(index, 1);
        } else {
          return;
        }
        this._config = normalizeConfig(next);
        this._emitConfig();
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
      }
      _mountCalendarEntityHost(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "calendars.0";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || "";
        const allowedDomains = String(host.dataset.domains || "").split(",").map((domain) => domain.trim()).filter(Boolean);
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          if (allowedDomains.length) {
            Object.assign(control, { includeDomains: allowedDomains });
            Object.assign(control, { entityFilter: (stateObj) => allowedDomains.some((domain) => String(stateObj.entity_id || "").startsWith(`${domain}.`)) });
          }
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
          Object.assign(control, { allowCustomEntity: true });
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          const entitySelector = allowedDomains.length === 1 ? { domain: allowedDomains[0] } : allowedDomains.length > 1 ? { domain: allowedDomains } : {};
          Object.assign(control, { selector: { entity: entitySelector } });
        } else {
          control = document.createElement("input");
          Object.assign(control, { type: "text", placeholder: placeholder || "calendar.ejemplo" });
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
      _renderTintAutoToggle(checked) {
        const tTitle = this._editorLabel("ed.calendar.tint_auto_title");
        const tHint = this._editorLabel("ed.calendar.tint_auto_hint");
        const aria = escapeHtml(`${tTitle}. ${tHint}`);
        return `
      <div class="editor-tint-block">
        <div class="editor-tint-block__text">
          <div class="editor-tint-block__title">${escapeHtml(tTitle)}</div>
          <div class="editor-tint-block__hint">${escapeHtml(tHint)}</div>
        </div>
        <label class="editor-toggle">
          <input
            type="checkbox"
            data-field="tint_auto"
            data-value-type="boolean"
            aria-label="${aria}"
            ${checked ? "checked" : ""}
          />
          <span class="editor-toggle__switch" aria-hidden="true"></span>
          <span class="editor-toggle__label"></span>
        </label>
      </div>
    `;
      }
      _renderSelectField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const opts = options.options || [];
        const current = String(value ?? "");
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <select data-field="${escapeHtml(field)}">
          ${opts.map(
          (o) => `<option value="${escapeHtml(String(o.value))}" ${String(o.value) === current ? "selected" : ""}>${escapeHtml(
            typeof o.label === "string" && o.label ? this._editorLabel(o.label) : String(o.label ?? "")
          )}</option>`
        ).join("")}
        </select>
      </label>
    `;
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputType = options.type || "text";
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const valueType = options.valueType || (inputType === "number" ? "number" : "string");
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const hintRaw = options.hint ? String(options.hint) : "";
        const hintHtml = hintRaw ? `<span class="editor-field__hint">${escapeHtml(this._editorLabel(hintRaw))}</span>` : "";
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
        ${hintHtml}
      </label>
    `;
      }
      _renderIconPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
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
      _renderColorField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tColorCustom = this._editorLabel("Color personalizado");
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
      _renderCalendarCard(entry, index, total) {
        const ent = entry && typeof entry === "object" && !Array.isArray(entry) ? entry : { entity: String(entry ?? "").trim(), label: "", tint: "" };
        const entityId = String(ent.entity ?? "").trim();
        const label = String(ent.label ?? "").trim();
        const tint = String(ent.tint ?? "").trim();
        return `
      <div class="series-editor-card">
        <div class="series-editor-card__header">
          <div class="series-editor-card__title">${escapeHtml(this._editorLabel("ed.calendar.row_title"))} ${index + 1}</div>
          <div class="series-editor-card__actions">
            <button type="button" data-editor-action="move-calendar-up" data-index="${index}" ${index === 0 ? "disabled" : ""}>${escapeHtml(this._editorLabel("Subir"))}</button>
            <button type="button" data-editor-action="move-calendar-down" data-index="${index}" ${index === total - 1 ? "disabled" : ""}>${escapeHtml(this._editorLabel("Bajar"))}</button>
            <button type="button" data-editor-action="remove-calendar" data-index="${index}" class="danger">${escapeHtml(this._editorLabel("Eliminar"))}</button>
          </div>
        </div>
        <div class="series-editor-subgroup">
          <div class="series-editor-subgroup__title">${escapeHtml(this._editorLabel("Entidad"))}</div>
          <div class="editor-grid editor-grid--stacked">
            <div class="editor-field editor-field--full">
              <span>${escapeHtml(this._editorLabel("ed.calendar.ha_calendar_entity"))}</span>
              <div
                class="editor-control-host"
                data-mounted-control="calendar-entity"
                data-field="calendars.${index}.entity"
                data-value="${escapeHtml(entityId)}"
                data-domains="calendar"
                data-placeholder="calendar.cumpleanos"
              ></div>
            </div>
            ${this._renderTextField("ed.calendar.visible_label", `calendars.${index}.label`, label, {
          fullWidth: true,
          placeholder: this._editorLabel("ed.calendar.label_placeholder")
        })}
            ${this._renderColorField("ed.calendar.row_card_tint", `calendars.${index}.tint`, tint, {
          fullWidth: true,
          fallbackValue: "#71c0ff"
        })}
          </div>
        </div>
      </div>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        this._ensureEditorControlsReady();
        const config = normalizeConfig(this._config || DEFAULT_CONFIG);
        const calendars = Array.isArray(config.calendars) && config.calendars.length ? config.calendars : [{ entity: "", label: "", tint: "" }];
        const hapticStyle = config.haptics?.style || DEFAULT_CONFIG.haptics.style;
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_section_action_default}
        ${editor_radius_default}
        ${editor_color_default}
        ${EDITOR_TOGGLE_STYLES}
        .editor-tint-block {
          align-items: center;
          background: color-mix(in srgb, var(--primary-color) 10%, transparent);
          border-radius: 16px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-color) 22%, transparent);
          display: flex;
          flex-wrap: wrap;
          gap: 12px 18px;
          grid-column: 1 / -1;
          justify-content: space-between;
          padding: 14px 16px;
        }
        .editor-tint-block__text {
          display: grid;
          flex: 1 1 220px;
          gap: 5px;
          min-width: 0;
        }
        .editor-tint-block__title {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .editor-tint-block__hint {
          color: var(--secondary-text-color);
          font-size: 11px;
          line-height: 1.45;
          max-width: 44em;
        }
        .editor-tint-block .editor-toggle {
          align-self: center;
          background: transparent;
          flex: 0 0 auto;
          margin: 0;
          min-height: 0;
          padding: 0;
        }
        .editor-tint-block .editor-toggle__label:empty {
          display: none;
        }
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("General"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.calendar.general_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderTextField("ed.nav.title", "title", config.title, { fullWidth: true, placeholder: "Calendar" })}
            ${this._renderIconPickerField("Icono", "icon", config.icon || DEFAULT_CONFIG.icon, {
          fullWidth: true,
          placeholder: "mdi:calendar-month"
        })}
            ${this._renderSelectField("ed.calendar.visible_range", "time_range", config.time_range || DEFAULT_CONFIG.time_range, {
          fullWidth: true,
          options: [
            { value: "3d", label: this._editorLabel("ed.calendar.period_3d") },
            { value: "1w", label: this._editorLabel("ed.calendar.period_1w") },
            { value: "2w", label: this._editorLabel("ed.calendar.period_2w") },
            { value: "1m", label: this._editorLabel("ed.calendar.period_1m") }
          ]
        })}
            ${this._renderTextField("ed.calendar.max_events_before_scroll", "max_visible_events", config.max_visible_events, { type: "number" })}
            ${this._renderTextField("ed.calendar.refresh_seconds", "refresh_interval", config.refresh_interval, { type: "number" })}
            <div class="editor-field editor-field--full">
              <span>${escapeHtml(this._editorLabel("ed.calendar.weather_entity_label"))}</span>
              <div
                class="editor-control-host"
                data-mounted-control="weather-entity"
                data-field="weather_entity"
                data-value="${escapeHtml(String(config.weather_entity ?? ""))}"
                data-domains="weather"
                data-placeholder="weather.casa"
              ></div>
              <span class="editor-field__hint">${escapeHtml(this._editorLabel("ed.calendar.weather_row_explainer"))}</span>
            </div>
            ${this._renderTintAutoToggle(config.tint_auto !== false)}
            ${this._renderCheckboxField("ed.calendar.allow_delete_native", "allow_delete", config.allow_delete !== false)}
            ${this._renderTextField("ed.calendar.native_webhook_id", "native_event_webhook", config.native_event_webhook || "", {
          fullWidth: true,
          placeholder: "nodalia_calendar_create_event",
          hint: "ed.calendar.native_webhook_hint"
        })}
            ${this._renderCheckboxField(
          "ed.calendar.allow_webhooks_non_admin",
          "security.allow_webhooks_for_non_admin",
          isObject(config.security) && config.security.allow_webhooks_for_non_admin === true
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.calendar.calendars_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.calendar.calendars_section_hint"))}</div>
          </div>
          <div class="series-editor-list">
            ${calendars.length ? calendars.map((entityId, index) => this._renderCalendarCard(entityId, index, calendars.length)).join("") : `<div class="empty-note">${escapeHtml(this._editorLabel("ed.calendar.no_calendars_yet"))}</div>`}
          </div>
          <div class="editor-actions">
            <button type="button" class="editor-section__toggle-button" data-editor-action="add-calendar">
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>${escapeHtml(this._editorLabel("ed.calendar.add_calendar"))}</span>
            </button>
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("Respuesta háptica"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.calendar.haptics_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="haptics"
                aria-expanded="${this._showHapticsSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showHapticsSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showHapticsSection ? this._editorLabel("ed.calendar.hide_haptic_settings") : this._editorLabel("ed.calendar.show_haptic_settings"))}</span>
              </button>
            </div>
          </div>
          ${this._showHapticsSection ? `
                <div class="editor-grid">
                  ${this._renderCheckboxField("Activar respuesta háptica", "haptics.enabled", config.haptics?.enabled === true)}
                  ${this._renderCheckboxField("Usar vibración si no hay háptica", "haptics.fallback_vibrate", config.haptics?.fallback_vibrate === true)}
                  ${this._renderSelectField("Intensidad", "haptics.style", hapticStyle, {
          fullWidth: true,
          options: [
            { value: "selection", label: "ed.calendar.haptic_selection" },
            { value: "light", label: "ed.calendar.haptic_light" },
            { value: "medium", label: "ed.calendar.haptic_medium" },
            { value: "heavy", label: "ed.calendar.haptic_heavy" },
            { value: "success", label: "ed.calendar.haptic_success" },
            { value: "warning", label: "ed.calendar.haptic_warning" },
            { value: "failure", label: "ed.calendar.haptic_failure" }
          ]
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("Animaciones"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.calendar.animation_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="animations"
                aria-expanded="${this._showAnimationSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showAnimationSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showAnimationSection ? this._editorLabel("ed.calendar.hide_animation_settings") : this._editorLabel("ed.calendar.show_animation_settings"))}</span>
              </button>
            </div>
          </div>
          ${this._showAnimationSection ? `
                <div class="editor-grid">
                  ${this._renderCheckboxField("Activar animaciones", "animations.enabled", animations.enabled !== false)}
                  ${this._renderTextField("ed.calendar.content_entrance_ms", "animations.content_duration", animations.content_duration, {
          type: "number"
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("Estilos"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.calendar.styles_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="styles"
                aria-expanded="${this._showStyleSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showStyleSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showStyleSection ? this._editorLabel("ed.calendar.hide_style_settings") : this._editorLabel("ed.calendar.show_style_settings"))}</span>
              </button>
            </div>
          </div>
          ${this._showStyleSection ? `
                <div class="editor-grid">
                  ${this._renderColorField("Fondo tarjeta", "styles.card.background", config.styles?.card?.background, {
          fullWidth: true,
          fallbackValue: DEFAULT_CONFIG.styles.card.background
        })}
                  ${this._renderTextField("Borde tarjeta", "styles.card.border", config.styles?.card?.border)}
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
                  ${this._renderTextField("Sombra tarjeta", "styles.card.box_shadow", config.styles?.card?.box_shadow, { fullWidth: true })}
                  ${this._renderTextField("Padding", "styles.card.padding", config.styles?.card?.padding)}
                  ${this._renderTextField("Separación", "styles.card.gap", config.styles?.card?.gap)}
                  ${this._renderTextField("Tamaño título", "styles.title_size", config.styles?.title_size)}
                  ${this._renderTextField("Tamaño evento", "styles.event_size", config.styles?.event_size)}
                  ${this._renderTextField("Alto chips", "styles.chip_height", config.styles?.chip_height)}
                  ${this._renderTextField("Texto chips", "styles.chip_font_size", config.styles?.chip_font_size)}
                  ${this._renderTextField("Relleno chips", "styles.chip_padding", config.styles?.chip_padding)}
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
                  ${this._renderColorField("Icono burbuja fondo", "styles.icon.background", config.styles?.icon?.background, {
          fullWidth: true,
          fallbackValue: DEFAULT_CONFIG.styles.icon.background
        })}
                  ${this._renderColorField("Color icono activo", "styles.icon.on_color", config.styles?.icon?.on_color, {
          fullWidth: true,
          fallbackValue: DEFAULT_CONFIG.styles.icon.on_color
        })}
                  ${this._renderColorField("Color icono inactivo", "styles.icon.off_color", config.styles?.icon?.off_color, {
          fullWidth: true,
          fallbackValue: DEFAULT_CONFIG.styles.icon.off_color
        })}
                  ${this._renderTextField("Icono burbuja tamaño", "styles.icon.size", config.styles?.icon?.size)}
                  ${this._renderColorField("ed.calendar.accent_if_tint_off", "styles.tint.color", config.styles?.tint?.color, {
          fullWidth: true,
          fallbackValue: DEFAULT_CONFIG.styles.tint.color
        })}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll(
          '[data-mounted-control="calendar-entity"], [data-mounted-control="weather-entity"]'
        ).forEach((host) => {
          this._mountCalendarEntityHost(host);
        });
        window.NodaliaUtils?.enhanceEditorSections?.(this);
      }
    }
    _lazyNodaliaCalendarCardEditor = NodaliaCalendarCardEditor;
    return NodaliaCalendarCardEditor;
  }

  // src/cards/calendar/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaCalendarCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaCalendarCardEditor);
  try {
    const language = window.NodaliaI18n?.resolveLanguage?.(null, "auto") ?? "en";
    const strings = window.NodaliaI18n?.strings?.(language)?.calendarCard ?? window.NodaliaI18n?.strings?.("en")?.calendarCard ?? {};
    const meta = {
      type: CARD_TAG,
      name: "Nodalia Calendar Card",
      description: String(strings.cardDescription || "Calendar card with native events and an expanded agenda."),
      preview: true
    };
    if (typeof window.NodaliaUtils?.registerCustomCard === "function") {
      window.NodaliaUtils.registerCustomCard(meta);
    } else {
      window.customCards = window.customCards || [];
      window.customCards.push(meta);
    }
  } catch {
  }
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_CALENDAR__ = publicApi;
})();
