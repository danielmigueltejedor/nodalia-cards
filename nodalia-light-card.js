/* Generated from src/cards/light. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

  // src/shared/device-state-memory.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function snapshotDeviceState(state) {
    return state ? { ...state, attributes: { ...state.attributes } } : null;
  }
  function readDeviceStateMemory(storageKey) {
    if (typeof window === "undefined") return {};
    try {
      const parsed = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
      return isRecord(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }
  function readDeviceStateSnapshot(storageKey, entityId, memory) {
    if (!entityId) return null;
    const stored = (memory || readDeviceStateMemory(storageKey))[entityId];
    if (!isRecord(stored) || !isRecord(stored.attributes)) return null;
    const timestamp = typeof stored.last_changed === "string" ? stored.last_changed : (/* @__PURE__ */ new Date()).toISOString();
    return { entity_id: entityId, state: "on", attributes: { ...stored.attributes }, last_changed: timestamp, last_updated: timestamp };
  }

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/shared/light-visual-memory.ts
  var LIGHT_MEMORY_STORAGE_KEY = "nodalia-light-card:last-visual-state:v1";
  var OPTIMISTIC_VISUAL_SETTLE_MS = 420;
  function hasLightColorAttributes(state) {
    const attrs = state?.attributes || {};
    const validChannels = (value, count, maxima) => Array.isArray(value) && value.length === count && value.every((channel, index) => {
      const number = parseFiniteNumericValue(channel);
      return number !== null && number >= 0 && number <= maxima[index];
    });
    return validChannels(attrs.rgb_color, 3, [255, 255, 255]) || validChannels(attrs.hs_color, 2, [360, 100]) || typeof attrs.color_temp_kelvin === "number" && Number.isFinite(attrs.color_temp_kelvin) && attrs.color_temp_kelvin > 0 || typeof attrs.color_temp === "number" && Number.isFinite(attrs.color_temp) && attrs.color_temp > 0;
  }
  function storeLightVisualState(entityId, snapshot) {
    if (!entityId || !snapshot || typeof window === "undefined") return;
    const attrs = snapshot.attributes || {};
    if (!hasLightColorAttributes(snapshot) && typeof attrs.brightness !== "number") return;
    try {
      const memory = readDeviceStateMemory(LIGHT_MEMORY_STORAGE_KEY);
      const previous = readDeviceStateSnapshot(LIGHT_MEMORY_STORAGE_KEY, entityId, memory);
      const visual = withLightVisualFallback(snapshot, previous).attributes;
      memory[entityId] = {
        attributes: {
          brightness: visual.brightness,
          color_temp: visual.color_temp,
          color_temp_kelvin: visual.color_temp_kelvin,
          color_mode: visual.color_mode,
          hs_color: Array.isArray(visual.hs_color) ? [...visual.hs_color] : void 0,
          rgb_color: Array.isArray(visual.rgb_color) ? [...visual.rgb_color] : void 0
        },
        last_changed: snapshot.last_changed || (/* @__PURE__ */ new Date()).toISOString()
      };
      window.localStorage.setItem(LIGHT_MEMORY_STORAGE_KEY, JSON.stringify(memory));
    } catch {
    }
  }
  function withLightVisualFallback(actual, snapshot) {
    if (!snapshot || hasLightColorAttributes(actual)) return actual;
    const attrs = actual.attributes || {};
    const previous = snapshot.attributes || {};
    return { ...actual, attributes: {
      ...previous,
      ...attrs,
      // None of the current color fields are usable (checked above). Some devices
      // clear them to zero or malformed arrays rather than null when switching off.
      rgb_color: previous.rgb_color,
      hs_color: previous.hs_color,
      color_temp_kelvin: previous.color_temp_kelvin,
      color_temp: previous.color_temp,
      brightness: attrs.brightness ?? previous.brightness
    } };
  }

  // src/cards/light/light-constants.ts
  var CARD_TAG = "nodalia-light-card";
  var EDITOR_TAG = "nodalia-light-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var OPTIMISTIC_TURN_ON_TIMEOUT = 3200;
  var OPTIMISTIC_TURN_OFF_TIMEOUT = 3200;
  var COLOR_PRESETS = [
    { color: "#ffd166", hs: [42, 60], label: "Warm" },
    { color: "#fff1c1", hs: [48, 18], label: "Soft" },
    { color: "#ff7f50", hs: [16, 72], label: "Sunset" },
    { color: "#ff4d6d", hs: [348, 70], label: "Pink" },
    { color: "#4dabf7", hs: [210, 70], label: "Blue" },
    { color: "#38d9a9", hs: [160, 68], label: "Mint" }
  ];
  var LEGACY_ICON_OFF_COLOR_VALUES = [
    "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",
    "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))"
  ];

  // src/shared/config-values.ts
  var isRecord2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord2(value)) return isRecord2(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/light/light-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var compactConfig = utils.compactConfig.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var setByPath = utils.setByPath.bind(utils);
  var deleteByPath = utils.deleteByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var escapeSelectorValue = utils.escapeSelectorValue.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);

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

  // src/shared/device-control-geometry.ts
  var CIRCULAR_LAYOUT_DIAL_START_ANGLE = 135;
  var CIRCULAR_LAYOUT_DIAL_END_ANGLE = 405;
  var CIRCULAR_LAYOUT_DIAL_SWEEP = CIRCULAR_LAYOUT_DIAL_END_ANGLE - CIRCULAR_LAYOUT_DIAL_START_ANGLE;
  var clampGeometryValue = (value, min, max) => Math.min(Math.max(value, min), max);
  function getSliderDragGeometry(slider) {
    const rect = slider.getBoundingClientRect();
    return {
      left: rect.left,
      width: rect.width,
      min: Number(slider.min || 0),
      max: Number(slider.max || 100),
      step: slider.step === "any" ? 0 : Number(slider.step || 1)
    };
  }
  function getRangeValueFromGeometry(geometry, currentValue, clientX) {
    if (!geometry || !Number.isFinite(geometry.width) || geometry.width <= 0) {
      return Number(currentValue || 0);
    }
    const ratio = clampGeometryValue((clientX - geometry.left) / geometry.width, 0, 1);
    let nextValue = geometry.min + (geometry.max - geometry.min) * ratio;
    if (Number.isFinite(geometry.step) && geometry.step > 0) {
      nextValue = geometry.min + Math.round((nextValue - geometry.min) / geometry.step) * geometry.step;
    }
    return clampGeometryValue(nextValue, geometry.min, geometry.max);
  }

  // src/cards/light/light-helpers.ts
  function isUnavailableState(state) {
    return String(state?.state || "").toLowerCase() === "unavailable";
  }
  function rgbToHs(rgb) {
    if (!Array.isArray(rgb) || rgb.length !== 3) {
      return null;
    }
    const channels = [Number(rgb[0]), Number(rgb[1]), Number(rgb[2])];
    if (channels.some((value) => !Number.isFinite(value))) return null;
    const rawRed = clamp(Number(rgb[0]) / 255, 0, 1);
    const rawGreen = clamp(Number(rgb[1]) / 255, 0, 1);
    const rawBlue = clamp(Number(rgb[2]) / 255, 0, 1);
    const max = Math.max(rawRed, rawGreen, rawBlue);
    const min = Math.min(rawRed, rawGreen, rawBlue);
    const delta = max - min;
    let hue = 0;
    if (delta !== 0) {
      if (max === rawRed) {
        hue = (rawGreen - rawBlue) / delta % 6;
      } else if (max === rawGreen) {
        hue = (rawBlue - rawRed) / delta + 2;
      } else {
        hue = (rawRed - rawGreen) / delta + 4;
      }
      hue *= 60;
      if (hue < 0) {
        hue += 360;
      }
    }
    const saturation = max === 0 ? 0 : delta / max * 100;
    return [Math.round(hue), Math.round(saturation)];
  }
  function hexToRgb(hex) {
    const normalized = normalizeHexColorForLightPreset(hex);
    if (!normalized) {
      return null;
    }
    const n = Number.parseInt(normalized.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function normalizeHexColorForLightPreset(raw) {
    let s = String(raw ?? "").trim();
    if (!s) {
      return "";
    }
    if (!s.startsWith("#")) {
      s = `#${s}`;
    }
    if (/^#[0-9a-f]{3}$/i.test(s)) {
      const x = s.slice(1).toLowerCase();
      s = `#${x[0]}${x[0]}${x[1]}${x[1]}${x[2]}${x[2]}`;
    }
    return /^#[0-9a-f]{6}$/i.test(s) ? s.toLowerCase() : "";
  }
  function arrayFromCsv(value) {
    return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("off_color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("accent_background")) {
      return "rgba(113, 192, 255, 0.2)";
    }
    const colorPresetSlot = /^color_presets\.(\d+)\.color$/.exec(normalizedField);
    if (colorPresetSlot) {
      const slot = Number(colorPresetSlot[1]);
      const defaults = ["#ffd166", "#fff1c1", "#4dabf7", "#ff4d6d"];
      return defaults[slot] || "#71c0ff";
    }
    if (normalizedField.endsWith("progress_background")) {
      return "color-mix(in srgb, var(--primary-text-color) 12%, transparent)";
    }
    if (normalizedField.endsWith("overlay_color")) {
      return "rgba(0, 0, 0, 0.32)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function miredToKelvin(value) {
    const numeric = Number(value);
    return numeric > 0 ? Math.round(1e6 / numeric) : 0;
  }
  function kelvinToMired(value) {
    const numeric = Number(value);
    return numeric > 0 ? Math.round(1e6 / numeric) : 0;
  }
  function getTemperatureSliderTrackGradient(unit = "kelvin") {
    if (unit === "mired") {
      return "linear-gradient(90deg, #8fd3ff 0%, #b8e4ff 24%, #fff1c1 56%, #ffd166 72%, #f4b55f 100%)";
    }
    return "linear-gradient(90deg, #f4b55f 0%, #ffd166 32%, #fff1c1 56%, #8fd3ff 100%)";
  }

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

  // src/cards/light/light-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    icon: "",
    entity_picture: "",
    show_entity_picture: false,
    show_state: false,
    state_position: "right",
    compact_layout_mode: "auto",
    auto_expand: true,
    show_brightness: true,
    show_slider_mode_buttons: true,
    show_quick_brightness: true,
    show_quick_temperature_presets: false,
    show_quick_color_presets: false,
    show_color_controls: true,
    show_temperature_controls: true,
    quick_brightness: [10, 35, 65, 100],
    color_presets: [
      { color: "#ffd166", label: "Warm" },
      { color: "#fff1c1", label: "Soft" },
      { color: "#4dabf7", label: "Blue" },
      { color: "#ff4d6d", label: "Pink" }
    ],
    tap_action: "toggle",
    tap_service: "",
    tap_service_data: "",
    tap_service_target: "",
    tap_url: "",
    navigation_path: "",
    tap_new_tab: false,
    icon_tap_action: "toggle",
    icon_tap_service: "",
    icon_tap_service_data: "",
    icon_tap_service_target: "",
    icon_tap_url: "",
    icon_navigation_path: "",
    icon_tap_new_tab: false,
    hold_action: "more-info",
    hold_service: "",
    hold_service_data: "",
    hold_service_target: "",
    hold_url: "",
    hold_navigation_path: "",
    hold_new_tab: false,
    icon_hold_action: "",
    icon_hold_service: "",
    icon_hold_service_data: "",
    icon_hold_service_target: "",
    icon_hold_url: "",
    icon_hold_navigation_path: "",
    icon_hold_new_tab: false,
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: []
    },
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false,
      scrolls: {
        brightness: true,
        temperature: true,
        color: true
      }
    },
    animations: {
      enabled: true,
      power_duration: 600,
      controls_duration: 600,
      mode_switch_duration: 600,
      button_bounce_duration: 320,
      mode_switch_horizontal: true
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
        size: "38px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)",
        on_color: "var(--warning-color, #f6b73c)",
        off_color: "var(--primary-text-color)"
      },
      control: {
        size: "36px",
        accent_color: "var(--primary-text-color)",
        accent_background: "rgba(var(--rgb-primary-color), 0.18)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      title_size: "12px",
      slider_wrap_height: "56px",
      slider_height: "16px",
      slider_thumb_size: "28px",
      slider_color: "var(--primary-color)"
    }
  };
  var STUB_CONFIG = {
    entity: "light.salon",
    name: "Salon"
  };
  function migrateLegacyIconOffColor(iconStyles, canonicalOffColor) {
    if (!isObject(iconStyles)) {
      return;
    }
    const raw = String(iconStyles.off_color ?? "").trim();
    if (!raw) {
      return;
    }
    if (LEGACY_ICON_OFF_COLOR_VALUES.includes(raw)) {
      iconStyles.off_color = canonicalOffColor;
      return;
    }
    if (/^var\(\s*--state-inactive-color/i.test(raw)) {
      iconStyles.off_color = canonicalOffColor;
    }
  }
  function normalizeConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, raw);
    if (config.keep_collapsed === true) {
      config.auto_expand = false;
    }
    delete config.keep_collapsed;
    const normalizedStatePosition = String(config.state_position || "").toLowerCase();
    config.state_position = normalizedStatePosition === "below" ? "below" : "right";
    const rawBrightness = Array.isArray(config.quick_brightness) && config.quick_brightness.length ? config.quick_brightness : DEFAULT_CONFIG.quick_brightness;
    let quickBrightness = rawBrightness.map((value) => parseFiniteNumericValue(value)).filter((value) => value !== null).map((value) => clamp(Math.round(value), 1, 100));
    if (!quickBrightness.length) quickBrightness = [...DEFAULT_CONFIG.quick_brightness];
    const rawPresets = Array.isArray(config.color_presets) ? config.color_presets : [];
    const normalizedPresets = [];
    for (let index = 0; index < Math.min(rawPresets.length, 4); index += 1) {
      const entry = rawPresets[index];
      if (!isObject(entry)) {
        continue;
      }
      const color = normalizeHexColorForLightPreset(entry.color);
      if (!color) {
        continue;
      }
      normalizedPresets.push({
        color,
        label: String(entry.label ?? "").trim()
      });
    }
    const colorPresets = normalizedPresets.length ? normalizedPresets : DEFAULT_CONFIG.color_presets.map((preset) => ({ ...preset }));
    const rawAnimations = isObject(config.animations) ? config.animations : {};
    const numericPowerDuration = parseFiniteNumericValue(rawAnimations.power_duration);
    const numericControlsDuration = parseFiniteNumericValue(rawAnimations.controls_duration);
    const numericModeSwitchDuration = parseFiniteNumericValue(rawAnimations.mode_switch_duration);
    const numericButtonBounceDuration = parseFiniteNumericValue(rawAnimations.button_bounce_duration);
    const animations = {
      enabled: rawAnimations.enabled !== false,
      power_duration: numericPowerDuration !== null ? clamp(Math.round(numericPowerDuration), 120, 4e3) : DEFAULT_CONFIG.animations.power_duration,
      controls_duration: numericControlsDuration !== null ? clamp(Math.round(numericControlsDuration), 120, 2400) : DEFAULT_CONFIG.animations.controls_duration,
      mode_switch_duration: numericModeSwitchDuration !== null ? clamp(Math.round(numericModeSwitchDuration), 120, 2400) : DEFAULT_CONFIG.animations.mode_switch_duration,
      button_bounce_duration: numericButtonBounceDuration !== null ? clamp(Math.round(numericButtonBounceDuration), 120, 1200) : DEFAULT_CONFIG.animations.button_bounce_duration,
      mode_switch_horizontal: rawAnimations.mode_switch_horizontal !== false
    };
    const rawStyles = isObject(config.styles) ? config.styles : {};
    migrateLegacyIconOffColor(rawStyles.icon, DEFAULT_CONFIG.styles.icon.off_color);
    const applyTap = window.NodaliaUtils?.applyCardTapActionField?.bind(window.NodaliaUtils);
    if (typeof applyTap === "function") {
      applyTap(config, {
        actionKey: "tap_action",
        serviceKey: "tap_service",
        serviceDataKey: "tap_service_data",
        serviceTargetKey: "tap_service_target",
        urlKey: "tap_url",
        navigationKey: "navigation_path",
        newTabKey: "tap_new_tab"
      }, raw.tap_action ?? config.tap_action, "toggle");
      applyTap(config, {
        actionKey: "icon_tap_action",
        serviceKey: "icon_tap_service",
        serviceDataKey: "icon_tap_service_data",
        serviceTargetKey: "icon_tap_service_target",
        urlKey: "icon_tap_url",
        navigationKey: "icon_navigation_path",
        newTabKey: "icon_tap_new_tab"
      }, raw.icon_tap_action ?? config.icon_tap_action, "toggle");
      applyTap(config, {
        actionKey: "hold_action",
        serviceKey: "hold_service",
        serviceDataKey: "hold_service_data",
        serviceTargetKey: "hold_service_target",
        urlKey: "hold_url",
        navigationKey: "hold_navigation_path",
        newTabKey: "hold_new_tab"
      }, raw.hold_action ?? config.hold_action, "more-info");
      applyTap(config, {
        actionKey: "icon_hold_action",
        serviceKey: "icon_hold_service",
        serviceDataKey: "icon_hold_service_data",
        serviceTargetKey: "icon_hold_service_target",
        urlKey: "icon_hold_url",
        navigationKey: "icon_hold_navigation_path",
        newTabKey: "icon_hold_new_tab"
      }, raw.icon_hold_action ?? config.icon_hold_action, "");
    }
    const serializeActionObject = (value) => isObject(value) ? JSON.stringify(value) : String(value ?? "").trim();
    const TAP_ACTIONS = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);
    const normTap = String(config.tap_action ?? "toggle").trim().toLowerCase();
    config.tap_action = TAP_ACTIONS.has(normTap) ? normTap : "toggle";
    const normIconTap = String(config.icon_tap_action ?? "toggle").trim().toLowerCase();
    config.icon_tap_action = TAP_ACTIONS.has(normIconTap) ? normIconTap : "toggle";
    config.tap_service = String(config.tap_service ?? "").trim();
    config.tap_service_data = serializeActionObject(config.tap_service_data);
    config.tap_service_target = serializeActionObject(config.tap_service_target);
    config.tap_url = String(config.tap_url ?? "").trim();
    config.navigation_path = String(config.navigation_path ?? "").trim();
    config.tap_new_tab = config.tap_new_tab === true;
    config.icon_tap_service = String(config.icon_tap_service ?? "").trim();
    config.icon_tap_service_data = serializeActionObject(config.icon_tap_service_data);
    config.icon_tap_service_target = serializeActionObject(config.icon_tap_service_target);
    config.icon_tap_url = String(config.icon_tap_url ?? "").trim();
    config.icon_navigation_path = String(config.icon_navigation_path ?? "").trim();
    config.icon_tap_new_tab = config.icon_tap_new_tab === true;
    const normHold = String(config.hold_action ?? "none").trim().toLowerCase();
    config.hold_action = TAP_ACTIONS.has(normHold) ? normHold : "none";
    const iconHoldRaw = config.icon_hold_action;
    const iconHoldStr = iconHoldRaw === void 0 || iconHoldRaw === null ? "" : String(iconHoldRaw).trim();
    if (!iconHoldStr) {
      config.icon_hold_action = "";
    } else {
      const normIconHold = iconHoldStr.toLowerCase();
      config.icon_hold_action = TAP_ACTIONS.has(normIconHold) ? normIconHold : "";
    }
    config.hold_service = String(config.hold_service ?? "").trim();
    config.hold_service_data = serializeActionObject(config.hold_service_data);
    config.hold_service_target = serializeActionObject(config.hold_service_target);
    config.hold_url = String(config.hold_url ?? "").trim();
    config.hold_navigation_path = String(config.hold_navigation_path ?? "").trim();
    config.hold_new_tab = config.hold_new_tab === true;
    config.icon_hold_service = String(config.icon_hold_service ?? "").trim();
    config.icon_hold_service_data = serializeActionObject(config.icon_hold_service_data);
    config.icon_hold_service_target = serializeActionObject(config.icon_hold_service_target);
    config.icon_hold_url = String(config.icon_hold_url ?? "").trim();
    config.icon_hold_navigation_path = String(config.icon_hold_navigation_path ?? "").trim();
    config.icon_hold_new_tab = config.icon_hold_new_tab === true;
    config.entity_picture = String(config.entity_picture ?? "").trim();
    config.show_entity_picture = config.show_entity_picture === true;
    if (config.tap_action === "navigate" && !config.navigation_path && config.tap_url) {
      config.navigation_path = config.tap_url;
    }
    if (config.hold_action === "navigate" && !config.hold_navigation_path && config.hold_url) {
      config.hold_navigation_path = config.hold_url;
    }
    const security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      state_position: normalizedStatePosition === "below" ? "below" : "right",
      quick_brightness: quickBrightness,
      color_presets: colorPresets,
      animations,
      entity_picture: String(config.entity_picture),
      show_entity_picture: config.show_entity_picture === true,
      security,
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

  // src/shared/entity-suggestion-presets.ts
  function suggestionState(hass, entityId) {
    const id = String(entityId || "").trim();
    const state = hass?.states?.[id];
    return state || null;
  }
  function suggestionIsOn(state) {
    return String(state?.state || "").trim().toLowerCase() === "on";
  }
  function colorModes(state) {
    const modes = state?.attributes?.supported_color_modes;
    return Array.isArray(modes) ? modes.map((mode) => String(mode || "")) : [];
  }
  function lightSupportsBrightness(state) {
    if (typeof state?.attributes?.brightness === "number") {
      return true;
    }
    return colorModes(state).some(
      (mode) => ["brightness", "color_temp", "hs", "rgb", "rgbw", "rgbww", "xy", "white"].includes(mode)
    );
  }
  function lightSupportsColor(state) {
    return colorModes(state).some((mode) => ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(mode));
  }
  function lightSupportsColorTemperature(state) {
    return colorModes(state).includes("color_temp") || typeof state?.attributes?.color_temp_kelvin === "number" || typeof state?.attributes?.color_temp === "number";
  }

  // src/shared/home-assistant-services.ts
  function callHassService(hass, domain, service, data = {}, target = null) {
    if (!hass?.callService) return;
    const failure = (error) => console.warn("Nodalia Cards: service call failed", `${domain}.${service}`, error);
    try {
      void Promise.resolve(target !== null ? hass.callService(domain, service, data, target) : hass.callService(domain, service, data)).catch(failure);
    } catch (error) {
      failure(error);
    }
  }
  function invokeHassService(host, hass, domain, service, data = {}, target = null) {
    const utils2 = window.NodaliaUtils;
    const invoke = utils2?.invokeHomeAssistantService;
    if (!invoke) {
      callHassService(hass, domain, service, data, target);
      return;
    }
    const failure = (error) => console.warn("Nodalia Cards: service call failed", `${domain}.${service}`, error);
    try {
      void Promise.resolve(invoke.call(utils2, host, hass, domain, service, data, target)).catch(failure);
    } catch (error) {
      failure(error);
    }
  }

  // src/shared/view-animation-work.ts
  function createViewAnimationWork() {
    return { generation: 0, timers: /* @__PURE__ */ new Set(), cancels: /* @__PURE__ */ new Set() };
  }
  function scheduleViewFallback(work, callback, delay) {
    const timer = window.setTimeout(() => {
      work.timers.delete(timer);
      callback();
    }, delay);
    work.timers.add(timer);
    return timer;
  }
  function cancelViewPanelAnimations(work) {
    ++work.generation;
    work.cancels.forEach((cancel) => cancel());
    work.cancels.clear();
  }
  function releaseViewAnimationWork(work) {
    cancelViewPanelAnimations(work);
    work.timers.forEach((timer) => window.clearTimeout(timer));
    work.timers.clear();
  }

  // src/cards/light/light-card.ts
  var _lazyNodaliaLightCard;
  function loadNodaliaLightCard() {
    if (_lazyNodaliaLightCard) {
      return _lazyNodaliaLightCard;
    }
    class NodaliaLightCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["light"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        const state = suggestionState(hass, entityId);
        const on = suggestionIsOn(state);
        const brightness = lightSupportsBrightness(state);
        const color = lightSupportsColor(state);
        const temperature = lightSupportsColorTemperature(state);
        const suggestions = [
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["light"],
            label: "Light — Compact",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              compact_layout_mode: "always",
              auto_expand: false,
              show_brightness: false,
              show_color_controls: false,
              show_temperature_controls: false,
              show_slider_mode_buttons: false,
              show_quick_brightness: false
            })
          })
        ];
        if (on && brightness) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["light"],
            label: "Light — Brightness",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              compact_layout_mode: "never",
              auto_expand: true,
              show_brightness: true,
              show_color_controls: false,
              show_temperature_controls: false,
              show_slider_mode_buttons: false,
              show_quick_brightness: true
            })
          }));
        }
        if (on && (color || temperature)) {
          const label = color && temperature ? "Light — Color and temperature" : color ? "Light — Color" : "Light — Temperature";
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["light"],
            label,
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              compact_layout_mode: "never",
              auto_expand: true,
              show_brightness: brightness,
              show_color_controls: color,
              show_temperature_controls: temperature,
              show_slider_mode_buttons: color && temperature
            })
          }));
        }
        return suggestions.filter(Boolean);
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig({});
        this._hass = null;
        this._hassContext = null;
        this._draftBrightness = /* @__PURE__ */ new Map();
        this._draftTemperature = /* @__PURE__ */ new Map();
        this._draftHue = /* @__PURE__ */ new Map();
        this._lastKnownOnState = /* @__PURE__ */ new Map();
        this._activeControlMode = "brightness";
        this._cardWidth = 0;
        this._isCompactLayout = false;
        this._activeSliderDrag = null;
        this._pendingRenderAfterDrag = false;
        this._skipNextSliderChange = null;
        this._dragWindowListenersAttached = false;
        this._lastRenderSignature = "";
        this._lastEntityRevision = "";
        this._lastRenderedIsOn = null;
        this._lastRenderedShowDetailedControls = null;
        this._lastControlsMarkup = "";
        this._optimisticTurnOn = null;
        this._optimisticTurnOnTimer = 0;
        this._optimisticTurnOff = null;
        this._optimisticTurnOffTimer = 0;
        this._optimisticVisualSettle = null;
        this._animationCleanupTimer = 0;
        this._entranceAnimationResetTimer = 0;
        this._animateContentOnNextRender = true;
        this._suppressNextLightTap = false;
        this._powerTransition = null;
        this._controlsTransition = null;
        this._modeSwitchTimer = 0;
        this._modeSwitchPressTimer = 0;
        this._modeTransition = null;
        this._controlsPanelUserOpen = false;
        this._resizeFrame = 0;
        this._modeFrames = /* @__PURE__ */ new Set();
        this._modeGeneration = 0;
        this._optimisticVisualSettleTimer = 0;
        this._lastIdleSliderHapticValue = void 0;
        this._panelWork = createViewAnimationWork();
        this._resizeObserver = new ResizeObserver((entries) => {
          if (this._resizeFrame) window.cancelAnimationFrame(this._resizeFrame);
          this._resizeFrame = window.requestAnimationFrame(() => {
            this._resizeFrame = 0;
            if (!this.isConnected) return;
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
            if (this._activeSliderDrag) {
              this._pendingRenderAfterDrag = true;
              return;
            }
            const signature = this._getRenderSignature();
            if (signature === this._lastRenderSignature) {
              return;
            }
            this._lastRenderSignature = signature;
            this._render();
          });
        });
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowChange = this._onShadowChange.bind(this);
        this._onShadowPointerDown = this._onShadowPointerDown.bind(this);
        this._onShadowMouseDown = this._onShadowMouseDown.bind(this);
        this._onShadowTouchStart = this._onShadowTouchStart.bind(this);
        this._onWindowPointerMove = this._onWindowPointerMove.bind(this);
        this._onWindowPointerUp = this._onWindowPointerUp.bind(this);
        this._onWindowMouseMove = this._onWindowMouseMove.bind(this);
        this._onWindowMouseUp = this._onWindowMouseUp.bind(this);
        this._onWindowTouchStartCapture = this._onWindowTouchStartCapture.bind(this);
        this._onWindowTouchMove = this._onWindowTouchMove.bind(this);
        this._onWindowTouchEnd = this._onWindowTouchEnd.bind(this);
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("input", this._onShadowInput);
        this.shadowRoot?.addEventListener("change", this._onShadowChange);
        this.shadowRoot?.addEventListener("pointerdown", this._onShadowPointerDown);
        this.shadowRoot?.addEventListener("mousedown", this._onShadowMouseDown);
        if (typeof PointerEvent !== "function") {
          this.shadowRoot?.addEventListener("touchstart", this._onShadowTouchStart, { passive: false });
        }
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const path = event.composedPath();
            if (path.some((node) => node instanceof HTMLInputElement && Boolean(node.dataset.lightControl))) {
              return null;
            }
            if (window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
              return null;
            }
            const actionButton = path.find(
              (node) => node instanceof HTMLElement && Boolean(node.dataset.lightAction)
            );
            const zone = actionButton?.dataset?.lightAction;
            return zone === "body" || zone === "icon" ? zone : null;
          },
          shouldBeginHold: (zone) => this._resolveHoldEffect(zone) !== "none",
          onHold: (zone) => {
            const effect = this._resolveHoldEffect(zone);
            if (effect === "none") {
              return;
            }
            this._triggerHaptic();
            this._clearModeSwitchTransition();
            this._executeHoldEffect(zone, effect);
          },
          markHoldConsumedClick: () => {
            this._suppressNextLightTap = true;
          }
        }) : () => {
        };
      }
      connectedCallback() {
        this._detachHostHold?.reconnect?.();
        this._resizeObserver?.observe(this);
        this._scheduleOptimisticTurnOnTimeout();
        this._scheduleOptimisticTurnOffTimeout();
        this._animateContentOnNextRender = true;
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      disconnectedCallback() {
        this._detachHostHold?.();
        this._cardLayoutNotifier?.cancel();
        this._resizeObserver?.disconnect();
        if (this._resizeFrame) window.cancelAnimationFrame(this._resizeFrame);
        this._resizeFrame = 0;
        this._releaseViewWork();
        this._cancelSliderDrag(false);
        this._skipNextSliderChange = null;
        this._suppressNextLightTap = false;
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
        this._clearModeSwitchTransition();
        this._clearOptimisticVisualSettle();
        if (this._animationCleanupTimer) {
          window.clearTimeout(this._animationCleanupTimer);
          this._animationCleanupTimer = 0;
        }
        this._clearOptimisticTurnOnTimer();
        this._clearOptimisticTurnOffTimer();
        if (this._entranceAnimationResetTimer) {
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        this._powerTransition = null;
        this._controlsTransition = null;
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
      }
      setConfig(config) {
        const previousEntityId = this._config?.entity || "";
        const nextConfig = normalizeConfig(config || {});
        if (previousEntityId !== nextConfig.entity) {
          this._releaseViewWork();
          this._cancelSliderDrag(false);
          this._skipNextSliderChange = null;
          this._suppressNextLightTap = false;
          window.NodaliaUtils?.cancelCardZoneTap?.(this);
          this._clearModeSwitchTransition();
          this._clearOptimisticVisualSettle();
          window.clearTimeout(this._animationCleanupTimer);
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._animationCleanupTimer = 0;
          this._entranceAnimationResetTimer = 0;
          this._powerTransition = null;
          this._controlsTransition = null;
          this._lastRenderedIsOn = null;
          this._lastControlsMarkup = "";
          this._lastEntityRevision = "";
          this._activeControlMode = "brightness";
          this._lastKnownOnState.delete(previousEntityId);
          this._clearDraftValues(previousEntityId);
          this._clearOptimisticTurnOnState();
          this._clearOptimisticTurnOffState();
          this._controlsPanelUserOpen = false;
          this._lastRenderedShowDetailedControls = null;
        }
        this._config = nextConfig;
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._isCompactLayout = this._shouldUseCompactLayout(
          Math.round(this._cardWidth || this.clientWidth || 0)
        );
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._render();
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
      set hass(hass) {
        const context = captureHassContext(hass);
        if (this._hassContext && !sameHassContext(this._hassContext, context)) {
          this._releaseViewWork();
          this._cancelSliderDrag(false);
          this._clearModeSwitchTransition();
          this._clearOptimisticVisualSettle();
          this._clearOptimisticTurnOnState();
          this._clearOptimisticTurnOffState();
          this._draftBrightness.clear();
          this._draftTemperature.clear();
          this._draftHue.clear();
          this._lastKnownOnState.clear();
          this._lastEntityRevision = "";
          this._powerTransition = this._controlsTransition = null;
          this._suppressNextLightTap = false;
          this._skipNextSliderChange = null;
          window.NodaliaUtils?.clearDeferTimers?.(this);
          window.NodaliaUtils?.cancelCardZoneTap?.(this);
          this._detachHostHold?.();
          if (this.isConnected) this._detachHostHold?.reconnect?.();
          this._lastRenderSignature = "";
        }
        this._hassContext = context;
        this._hass = hass;
        const actualState = this._getActualState();
        const entityId = this._config?.entity || "";
        const entityRevision = entityId && actualState ? `${entityId}:${actualState.state}:${actualState.last_updated || actualState.last_changed || ""}` : "";
        const revisionUnchanged = Boolean(entityRevision && entityRevision === this._lastEntityRevision);
        if (entityRevision) {
          this._lastEntityRevision = entityRevision;
        }
        let nextSignature = this._getRenderSignature();
        const hasPendingOptimistic = Boolean(this._optimisticTurnOn || this._optimisticTurnOff || this._optimisticVisualSettle);
        const signatureUnchanged = Boolean(
          this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature
        );
        if (signatureUnchanged && !hasPendingOptimistic) {
          return;
        }
        const hadPendingOptimistic = hasPendingOptimistic;
        if (!revisionUnchanged || hasPendingOptimistic) {
          this._syncLastKnownOnState(actualState);
          this._syncOptimisticTurnOnState(actualState);
          this._syncOptimisticTurnOffState(actualState);
        }
        nextSignature = this._getRenderSignature();
        const optimisticJustConfirmed = hadPendingOptimistic && !this._optimisticTurnOn && !this._optimisticTurnOff;
        if (signatureUnchanged && !optimisticJustConfirmed) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        if (this._activeSliderDrag) {
          this._pendingRenderAfterDrag = true;
          return;
        }
        this._render();
      }
      getCardSize() {
        return 3;
      }
      getGridOptions() {
        return {
          columns: "full",
          rows: "auto",
          min_columns: 2,
          min_rows: 2
        };
      }
      _getRenderSignature(state = this._getState()) {
        const entityId = this._config?.entity || "";
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          entityId,
          String(state?.state || ""),
          String(attrs.friendly_name || ""),
          String(attrs.icon || ""),
          this._config?.show_entity_picture ? 1 : 0,
          String(this._config?.entity_picture || attrs.entity_picture_local || attrs.entity_picture || ""),
          Number(attrs.brightness ?? -1),
          Number(attrs.color_temp ?? -1),
          Number(attrs.color_temp_kelvin ?? -1),
          String(attrs.min_mireds ?? ""),
          String(attrs.max_mireds ?? ""),
          String(attrs.min_color_temp_kelvin ?? ""),
          String(attrs.max_color_temp_kelvin ?? ""),
          Array.isArray(attrs.hs_color) ? attrs.hs_color.join(",") : "",
          Array.isArray(attrs.rgb_color) ? attrs.rgb_color.join(",") : "",
          String(attrs.effect || ""),
          Array.isArray(attrs.supported_color_modes) ? attrs.supported_color_modes.join("|") : "",
          Number(attrs.supported_features ?? -1),
          window.NodaliaI18n?.resolveLanguage?.(this._hass, this._config?.language ?? "auto") || "en",
          this._isCompactLayout ? 1 : 0,
          this._shouldShowCompactTitle() ? 1 : 0,
          this._shouldUseMiniLayout() ? 1 : 0,
          String(this._activeControlMode || ""),
          this._config?.show_state === true ? 1 : 0,
          String(this._config?.state_position || "right"),
          this._config?.auto_expand === false ? 0 : 1,
          this._controlsPanelUserOpen ? 1 : 0,
          this._config?.show_quick_temperature_presets === true ? 1 : 0,
          this._config?.show_quick_color_presets === true ? 1 : 0,
          Array.isArray(this._config?.color_presets) ? this._config.color_presets.map((p) => `${String(p?.label ?? "").trim()}~${normalizeHexColorForLightPreset(p?.color)}`).join(";") : "",
          [
            String(this._config?.tap_action || ""),
            String(this._config?.icon_tap_action || ""),
            String(this._config?.tap_service || ""),
            String(this._config?.icon_tap_service || ""),
            String(this._config?.tap_url || ""),
            String(this._config?.icon_tap_url || ""),
            this._config?.tap_new_tab === true ? 1 : 0,
            this._config?.icon_tap_new_tab === true ? 1 : 0,
            String(this._config?.tap_service_data || ""),
            String(this._config?.icon_tap_service_data || ""),
            this._config?.security?.strict_service_actions === true ? 1 : 0,
            Array.isArray(this._config?.security?.allowed_services) ? this._config.security.allowed_services.join(",") : ""
          ].join("~"),
          [
            String(this._config?.hold_action || ""),
            String(this._config?.icon_hold_action ?? ""),
            String(this._config?.hold_service || ""),
            String(this._config?.icon_hold_service || ""),
            String(this._config?.hold_url || ""),
            String(this._config?.icon_hold_url || ""),
            this._config?.hold_new_tab === true ? 1 : 0,
            this._config?.icon_hold_new_tab === true ? 1 : 0,
            String(this._config?.hold_service_data || ""),
            String(this._config?.icon_hold_service_data || "")
          ].join("~")
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "light:", values }]);
        }
        return values.join("|");
      }
      _controlsEditorStr(key) {
        const hass = this._hass;
        if (typeof key !== "string" || !window.NodaliaI18n?.editorStr) {
          return key;
        }
        return window.NodaliaI18n.editorStr(hass, this._config?.language ?? "auto", key);
      }
      _lightCardUi(path, fallback = "", values = {}) {
        if (typeof window.NodaliaI18n?.translateLightUi === "function") {
          return window.NodaliaI18n.translateLightUi(
            this._hass,
            this._config?.language ?? "auto",
            path,
            fallback,
            values
          );
        }
        return fallback;
      }
      _getConfiguredGridColumns() {
        const numericColumns = Number(isObject(this._config.grid_options) ? this._config.grid_options.columns : void 0);
        return Number.isFinite(numericColumns) && numericColumns > 0 ? numericColumns : null;
      }
      _getQuickColorPresetRows(config = this._config) {
        const rows = Array.isArray(config?.color_presets) ? config.color_presets : [];
        const out = [];
        for (const row of rows.slice(0, 4)) {
          const color = normalizeHexColorForLightPreset(row?.color);
          if (!color) {
            continue;
          }
          const rgb = hexToRgb(color);
          const hs = rgb ? rgbToHs(rgb) : null;
          if (!hs) {
            continue;
          }
          out.push({
            color,
            label: String(row?.label ?? "").trim(),
            hs
          });
        }
        return out;
      }
      _getMiniLayoutThreshold() {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        const iconSize = parseSizeToPixels(styles?.icon?.size, 58);
        const cardPadding = parseSizeToPixels(styles?.card?.padding, 14);
        return Math.max(
          116,
          Math.round(iconSize + cardPadding * 2 + 12)
        );
      }
      _shouldUseMiniLayout(width = Math.round(this._cardWidth || this.clientWidth || 0)) {
        const gridColumns = this._getConfiguredGridColumns();
        if (gridColumns !== null) {
          return gridColumns <= 2;
        }
        return width > 0 && width < this._getMiniLayoutThreshold();
      }
      _shouldUseCompactLayout(width = Math.round(this._cardWidth || this.clientWidth || 0)) {
        return window.NodaliaUtils.shouldUseCompactCardLayout({
          mode: this._config?.compact_layout_mode,
          width,
          gridColumns: this._getConfiguredGridColumns(),
          parentWidth: () => window.NodaliaUtils.resolveCompactLayoutParentWidth?.(this) || 0
        });
      }
      _shouldShowCompactTitle(width = Math.round(this._cardWidth || this.clientWidth || 0)) {
        return window.NodaliaUtils.shouldShowCompactCardTitle({ width });
      }
      _triggerHaptic(style = void 0) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        if (!haptics.enabled) {
          return;
        }
        const hapticStyle = String(style || haptics.style || "medium");
        try {
          fireEvent(this, "haptic", hapticStyle);
        } catch (_error) {
        }
        if (!haptics.fallback_vibrate || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") {
          return;
        }
        const patterns = HAPTIC_PATTERNS;
        navigator.vibrate(patterns[hapticStyle] || HAPTIC_PATTERNS.selection);
      }
      _getState() {
        const actualState = this._getActualState();
        if (this._isOptimisticTurnOffPending(actualState)) {
          return this._buildOptimisticTurnOffState(actualState);
        }
        if (this._isOptimisticTurnOnPending(actualState)) {
          return this._buildOptimisticTurnOnState(actualState);
        }
        if (this._shouldUseOptimisticVisualSettle(actualState)) {
          return this._buildOptimisticVisualSettleState(actualState);
        }
        return actualState;
      }
      _getActualState() {
        if (!this._config?.entity || !this._hass?.states) {
          return null;
        }
        return this._hass.states[this._config.entity] || null;
      }
      _getStoredLightMemory() {
        return readDeviceStateMemory(LIGHT_MEMORY_STORAGE_KEY);
      }
      _storeLightMemory(entityId, snapshot) {
        storeLightVisualState(entityId, snapshot);
      }
      _getStoredLightSnapshot(entityId) {
        return readDeviceStateSnapshot(LIGHT_MEMORY_STORAGE_KEY, entityId);
      }
      _syncLastKnownOnState(actualState) {
        const entityId = this._config?.entity || "";
        if (!entityId || !actualState) {
          return;
        }
        const snapshot = snapshotDeviceState(actualState);
        if (!snapshot) return;
        if (actualState.state === "on") {
          this._lastKnownOnState.set(entityId, snapshot);
          this._storeLightMemory(entityId, snapshot);
          return;
        }
        const attrs = actualState.attributes || {};
        if (Array.isArray(attrs.rgb_color) || Array.isArray(attrs.hs_color) || typeof attrs.color_temp_kelvin === "number" || typeof attrs.color_temp === "number" || typeof attrs.brightness === "number") {
          this._lastKnownOnState.set(entityId, {
            ...snapshot,
            state: "on"
          });
          this._storeLightMemory(entityId, snapshot);
        }
      }
      _getLastKnownOnState(entityId = this._config?.entity || "") {
        if (!entityId) {
          return null;
        }
        const cached = this._lastKnownOnState.get(entityId);
        if (cached) {
          return cached;
        }
        const stored = this._getStoredLightSnapshot(entityId);
        if (stored) {
          this._lastKnownOnState.set(entityId, stored);
        }
        return stored;
      }
      _clearDraftValues(entityId = this._config?.entity) {
        if (!entityId) {
          return;
        }
        this._draftBrightness.delete(entityId);
        this._draftTemperature.delete(entityId);
        this._draftHue.delete(entityId);
      }
      _clearOptimisticTurnOnTimer() {
        if (this._optimisticTurnOnTimer) {
          window.clearTimeout(this._optimisticTurnOnTimer);
          this._optimisticTurnOnTimer = 0;
        }
      }
      _clearOptimisticTurnOnState(options = {}) {
        const clearDrafts = options.clearDrafts === true;
        const entityId = this._optimisticTurnOn?.entityId || this._config?.entity;
        this._clearOptimisticTurnOnTimer();
        this._optimisticTurnOn = null;
        if (clearDrafts) {
          this._clearDraftValues(entityId);
        }
      }
      _clearOptimisticVisualSettle() {
        window.clearTimeout(this._optimisticVisualSettleTimer);
        this._optimisticVisualSettleTimer = 0;
        this._optimisticVisualSettle = null;
      }
      _startOptimisticVisualSettle(actualState, optimisticState) {
        const entityId = this._config?.entity || "";
        if (!entityId || !actualState || actualState.state !== "on" || !optimisticState) {
          this._clearOptimisticVisualSettle();
          return;
        }
        this._clearOptimisticVisualSettle();
        this._optimisticVisualSettle = {
          entityId,
          expiresAt: Date.now() + OPTIMISTIC_VISUAL_SETTLE_MS,
          stateSnapshot: snapshotDeviceState(optimisticState)
        };
        this._optimisticVisualSettleTimer = window.setTimeout(() => {
          this._clearOptimisticVisualSettle();
          if (this.isConnected) {
            this._lastRenderSignature = "";
            this._render();
          }
        }, OPTIMISTIC_VISUAL_SETTLE_MS);
      }
      _hasUsefulColorAttributes(state) {
        const attrs = state?.attributes || {};
        return Array.isArray(attrs.rgb_color) || Array.isArray(attrs.hs_color) || typeof attrs.color_temp_kelvin === "number" || typeof attrs.color_temp === "number";
      }
      _shouldUseOptimisticVisualSettle(actualState = this._getActualState()) {
        if (!this._optimisticVisualSettle) {
          return false;
        }
        if (this._optimisticVisualSettle.entityId !== (this._config?.entity || "")) {
          this._clearOptimisticVisualSettle();
          return false;
        }
        if (actualState?.state !== "on" || Date.now() >= this._optimisticVisualSettle.expiresAt) {
          this._clearOptimisticVisualSettle();
          return false;
        }
        const settledSnapshot = this._optimisticVisualSettle.stateSnapshot;
        if (this._hasUsefulColorAttributes(actualState) && this._hasUsefulColorAttributes(settledSnapshot)) {
          this._clearOptimisticVisualSettle();
          return false;
        }
        return true;
      }
      _buildOptimisticVisualSettleState(actualState = this._getActualState()) {
        const snapshot = this._optimisticVisualSettle?.stateSnapshot;
        if (!actualState || !snapshot) {
          return actualState;
        }
        return {
          ...actualState,
          attributes: {
            ...snapshot.attributes || {},
            ...actualState.attributes || {},
            rgb_color: actualState.attributes?.rgb_color || snapshot.attributes?.rgb_color,
            hs_color: actualState.attributes?.hs_color || snapshot.attributes?.hs_color,
            color_temp_kelvin: actualState.attributes?.color_temp_kelvin ?? snapshot.attributes?.color_temp_kelvin,
            color_temp: actualState.attributes?.color_temp ?? snapshot.attributes?.color_temp,
            brightness: actualState.attributes?.brightness ?? snapshot.attributes?.brightness
          }
        };
      }
      _clearOptimisticTurnOffTimer() {
        if (this._optimisticTurnOffTimer) {
          window.clearTimeout(this._optimisticTurnOffTimer);
          this._optimisticTurnOffTimer = 0;
        }
      }
      _clearOptimisticTurnOffState() {
        this._clearOptimisticTurnOffTimer();
        this._optimisticTurnOff = null;
      }
      _isOptimisticTurnOnPending(actualState = this._getActualState()) {
        const entityId = this._config?.entity || "";
        if (!entityId || !this._optimisticTurnOn || this._optimisticTurnOn.entityId !== entityId) {
          return false;
        }
        if (actualState?.state === "on") {
          return false;
        }
        return Date.now() < this._optimisticTurnOn.expiresAt;
      }
      _scheduleOptimisticTurnOnTimeout() {
        this._clearOptimisticTurnOnTimer();
        if (!this._optimisticTurnOn) {
          return;
        }
        const remaining = Math.max(0, this._optimisticTurnOn.expiresAt - Date.now());
        if (!remaining || typeof window === "undefined") {
          if (!this.isConnected) {
            return;
          }
          if (this._optimisticTurnOn?.entityId === this._config.entity && this._getActualState()?.state === "off") this._flushOptimisticTurnOnQueue();
          this._clearOptimisticTurnOnState({ clearDrafts: true });
          this._render();
          return;
        }
        this._optimisticTurnOnTimer = window.setTimeout(() => {
          this._optimisticTurnOnTimer = 0;
          if (!this.isConnected) {
            return;
          }
          if (this._optimisticTurnOn?.entityId === this._config.entity && this._getActualState()?.state === "off") this._flushOptimisticTurnOnQueue();
          this._clearOptimisticTurnOnState({ clearDrafts: true });
          this._render();
        }, remaining);
      }
      _startOptimisticTurnOn(actualState = this._getActualState()) {
        if (!this._config?.entity) {
          return;
        }
        const cachedState = this._getLastKnownOnState(this._config.entity);
        this._optimisticTurnOn = {
          entityId: this._config.entity,
          expiresAt: Date.now() + OPTIMISTIC_TURN_ON_TIMEOUT,
          queuedData: {},
          stateSnapshot: snapshotDeviceState(cachedState || actualState)
        };
        this._scheduleOptimisticTurnOnTimeout();
      }
      _queueOptimisticTurnOnChange(data = {}) {
        if (!this._isOptimisticTurnOnPending(this._getActualState()) || !this._optimisticTurnOn) {
          return false;
        }
        const nextQueuedData = {
          ...this._optimisticTurnOn.queuedData || {}
        };
        if (Object.prototype.hasOwnProperty.call(data, "hs_color")) {
          delete nextQueuedData.color_temp_kelvin;
        }
        if (Object.prototype.hasOwnProperty.call(data, "color_temp_kelvin")) {
          delete nextQueuedData.hs_color;
        }
        Object.entries(data).forEach(([key, value]) => {
          if (value === void 0) {
            delete nextQueuedData[key];
            return;
          }
          nextQueuedData[key] = Array.isArray(value) ? [...value] : value;
        });
        this._optimisticTurnOn.queuedData = nextQueuedData;
        return true;
      }
      _buildOptimisticTurnOnState(actualState = this._getActualState()) {
        const snapshot = this._optimisticTurnOn?.stateSnapshot || this._getLastKnownOnState() || null;
        const baseState = snapshot || actualState;
        if (!baseState) {
          return actualState;
        }
        const entityId = this._config?.entity || "";
        const attrs = {
          ...baseState.attributes || {}
        };
        if (entityId && this._draftBrightness.has(entityId)) {
          attrs.brightness = clamp(Math.round(Number(this._draftBrightness.get(entityId)) / 100 * 255), 1, 255);
        }
        if (entityId && this._draftTemperature.has(entityId)) {
          const nextKelvin = clamp(Math.round(Number(this._draftTemperature.get(entityId))), 1, 1e5);
          attrs.color_temp_kelvin = nextKelvin;
          attrs.color_temp = kelvinToMired(nextKelvin);
        }
        if (entityId && this._draftHue.has(entityId)) {
          attrs.hs_color = [
            clamp(Math.round(Number(this._draftHue.get(entityId))), 0, 360),
            Math.max(this._getCurrentSaturation(baseState), 50)
          ];
        }
        return {
          ...baseState,
          state: "on",
          attributes: {
            ...attrs,
            _nodalia_optimistic_on: true
          }
        };
      }
      _flushOptimisticTurnOnQueue() {
        const queuedData = this._optimisticTurnOn?.queuedData || {};
        if (!Object.keys(queuedData).length) {
          return;
        }
        this._setLightState(queuedData);
      }
      _syncOptimisticTurnOnState(actualState) {
        if (!this._optimisticTurnOn) {
          return;
        }
        if (this._optimisticTurnOn.entityId !== (this._config?.entity || "")) {
          this._clearOptimisticTurnOnState();
          return;
        }
        if (actualState?.state === "on") {
          const optimisticState = this._buildOptimisticTurnOnState(actualState);
          const queuedData = {
            ...this._optimisticTurnOn.queuedData || {}
          };
          this._clearOptimisticTurnOnState();
          this._startOptimisticVisualSettle(actualState, optimisticState);
          if (Object.keys(queuedData).length) {
            this._setLightState(queuedData);
          }
          return;
        }
        if (["unavailable", "unknown"].includes(actualState?.state || "")) {
          this._clearOptimisticTurnOnState({ clearDrafts: true });
          return;
        }
        if (!this._isOptimisticTurnOnPending(actualState)) {
          if (actualState?.state === "off") this._flushOptimisticTurnOnQueue();
          this._clearOptimisticTurnOnState({ clearDrafts: true });
          return;
        }
        this._scheduleOptimisticTurnOnTimeout();
      }
      _isOptimisticTurnOffPending(actualState = this._getActualState()) {
        const entityId = this._config?.entity || "";
        if (!entityId || !this._optimisticTurnOff || this._optimisticTurnOff.entityId !== entityId) {
          return false;
        }
        if (actualState?.state === "off") {
          return false;
        }
        return Date.now() < this._optimisticTurnOff.expiresAt;
      }
      _scheduleOptimisticTurnOffTimeout() {
        this._clearOptimisticTurnOffTimer();
        if (!this._optimisticTurnOff) {
          return;
        }
        const remaining = Math.max(0, this._optimisticTurnOff.expiresAt - Date.now());
        if (!remaining || typeof window === "undefined") {
          if (!this.isConnected) {
            return;
          }
          this._clearOptimisticTurnOffState();
          this._render();
          return;
        }
        this._optimisticTurnOffTimer = window.setTimeout(() => {
          this._optimisticTurnOffTimer = 0;
          if (!this.isConnected) {
            return;
          }
          this._clearOptimisticTurnOffState();
          this._render();
        }, remaining);
      }
      _startOptimisticTurnOff(actualState = this._getActualState()) {
        if (!this._config?.entity) {
          return;
        }
        const stateSnapshotSource = actualState?.state === "on" ? actualState : this._getLastKnownOnState(this._config.entity) || actualState;
        this._optimisticTurnOff = {
          entityId: this._config.entity,
          expiresAt: Date.now() + OPTIMISTIC_TURN_OFF_TIMEOUT,
          stateSnapshot: snapshotDeviceState(stateSnapshotSource)
        };
        this._scheduleOptimisticTurnOffTimeout();
      }
      _buildOptimisticTurnOffState(actualState = this._getActualState()) {
        const baseState = this._optimisticTurnOff?.stateSnapshot || actualState || this._getLastKnownOnState();
        if (!baseState) {
          return actualState;
        }
        return {
          ...baseState,
          state: "off",
          attributes: {
            ...baseState.attributes || {},
            _nodalia_optimistic_off: true
          }
        };
      }
      _syncOptimisticTurnOffState(actualState) {
        if (!this._optimisticTurnOff) {
          return;
        }
        if (this._optimisticTurnOff.entityId !== (this._config?.entity || "")) {
          this._clearOptimisticTurnOffState();
          return;
        }
        if (actualState?.state === "off") {
          this._clearOptimisticTurnOffState();
          return;
        }
        if (["unavailable", "unknown"].includes(actualState?.state || "")) {
          this._clearOptimisticTurnOffState();
          return;
        }
        if (!this._isOptimisticTurnOffPending(actualState)) {
          this._clearOptimisticTurnOffState();
          return;
        }
        this._scheduleOptimisticTurnOffTimeout();
      }
      _supportsBrightness(state) {
        if (typeof state?.attributes?.brightness === "number") {
          return true;
        }
        const supportedColorModes = Array.isArray(state?.attributes?.supported_color_modes) ? state.attributes.supported_color_modes : [];
        return supportedColorModes.some(
          (mode) => ["brightness", "color_temp", "hs", "rgb", "rgbw", "rgbww", "xy", "white"].includes(mode)
        );
      }
      _supportsColor(state) {
        const supportedColorModes = Array.isArray(state?.attributes?.supported_color_modes) ? state.attributes.supported_color_modes : [];
        return supportedColorModes.some(
          (mode) => ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(mode)
        );
      }
      _supportsColorTemperature(state) {
        const supportedColorModes = Array.isArray(state?.attributes?.supported_color_modes) ? state.attributes.supported_color_modes : [];
        return supportedColorModes.includes("color_temp") || typeof state?.attributes?.color_temp_kelvin === "number" || typeof state?.attributes?.color_temp === "number";
      }
      _getBrightnessPercent(state) {
        const entityId = this._config?.entity;
        if (entityId && this._draftBrightness.has(entityId)) {
          return clamp(Number(this._draftBrightness.get(entityId)), 1, 100);
        }
        if (typeof state?.attributes?.brightness === "number") {
          return clamp(Math.round(state.attributes.brightness / 255 * 100), 1, 100);
        }
        return state?.state === "on" ? 100 : 50;
      }
      _getTemperatureRange(state) {
        const minKelvin = Number(state?.attributes?.min_color_temp_kelvin);
        const maxKelvin = Number(state?.attributes?.max_color_temp_kelvin);
        if (Number.isFinite(minKelvin) && Number.isFinite(maxKelvin) && minKelvin > 0 && maxKelvin > 0) {
          return {
            min: Math.min(minKelvin, maxKelvin),
            max: Math.max(minKelvin, maxKelvin)
          };
        }
        const minMireds = Number(state?.attributes?.min_mireds);
        const maxMireds = Number(state?.attributes?.max_mireds);
        if (Number.isFinite(minMireds) && Number.isFinite(maxMireds) && minMireds > 0 && maxMireds > 0) {
          const min = miredToKelvin(Math.max(minMireds, maxMireds));
          const max = miredToKelvin(Math.min(minMireds, maxMireds));
          return {
            min: Math.min(min, max),
            max: Math.max(min, max)
          };
        }
        return {
          min: 2200,
          max: 6500
        };
      }
      _getTemperatureControlDomain(state) {
        const minMireds = Number(state?.attributes?.min_mireds);
        const maxMireds = Number(state?.attributes?.max_mireds);
        if (Number.isFinite(minMireds) && Number.isFinite(maxMireds) && minMireds > 0 && maxMireds > 0) {
          return {
            unit: "mired",
            min: Math.min(minMireds, maxMireds),
            max: Math.max(minMireds, maxMireds),
            step: 1
          };
        }
        const range = this._getTemperatureRange(state);
        return {
          unit: "kelvin",
          min: range.min,
          max: range.max,
          step: 25
        };
      }
      _temperatureSliderValueToKelvin(value, state) {
        const domain = this._getTemperatureControlDomain(state);
        const boundedValue = clamp(Math.round(Number(value)), domain.min, domain.max);
        return domain.unit === "mired" ? miredToKelvin(boundedValue) : boundedValue;
      }
      _kelvinToTemperatureSliderValue(kelvin, state) {
        const domain = this._getTemperatureControlDomain(state);
        const numericKelvin = clamp(Math.round(Number(kelvin)), 1, 1e5);
        const nextValue = domain.unit === "mired" ? kelvinToMired(numericKelvin) : numericKelvin;
        return clamp(Math.round(nextValue), domain.min, domain.max);
      }
      _getCurrentKelvin(state) {
        const entityId = this._config?.entity;
        const draft = entityId ? this._draftTemperature.get(entityId) : void 0;
        if (draft !== void 0) return draft;
        if (typeof state?.attributes?.color_temp_kelvin === "number") {
          return Math.round(state.attributes.color_temp_kelvin);
        }
        if (typeof state?.attributes?.color_temp === "number") {
          return miredToKelvin(state.attributes.color_temp);
        }
        const range = this._getTemperatureRange(state);
        return Math.round((range.min + range.max) / 2);
      }
      _getCurrentHue(state) {
        const entityId = this._config?.entity;
        const draft = entityId ? this._draftHue.get(entityId) : void 0;
        if (draft !== void 0) return draft;
        const hsColor = Array.isArray(state?.attributes?.hs_color) ? state.attributes.hs_color : null;
        if (hsColor?.length === 2 && hsColor.every((value) => parseFiniteNumericValue(value) !== null)) {
          return clamp(Math.round(Number(hsColor[0])), 0, 360);
        }
        const rgbColor = Array.isArray(state?.attributes?.rgb_color) ? state.attributes.rgb_color : null;
        const derivedHs = rgbColor?.every((value) => parseFiniteNumericValue(value) !== null) ? rgbToHs(rgbColor) : null;
        if (derivedHs) {
          return clamp(derivedHs[0], 0, 360);
        }
        return 42;
      }
      _getCurrentSaturation(state) {
        const hsColor = Array.isArray(state?.attributes?.hs_color) ? state.attributes.hs_color : null;
        if (hsColor?.length === 2 && hsColor.every((value) => parseFiniteNumericValue(value) !== null)) {
          return clamp(Math.round(Number(hsColor[1])), 0, 100);
        }
        const rgbColor = Array.isArray(state?.attributes?.rgb_color) ? state.attributes.rgb_color : null;
        const derivedHs = rgbColor?.every((value) => parseFiniteNumericValue(value) !== null) ? rgbToHs(rgbColor) : null;
        if (derivedHs) {
          return clamp(derivedHs[1], 0, 100);
        }
        return 75;
      }
      _getTemperaturePresets(state) {
        const range = this._getTemperatureRange(state);
        const middle = Math.round((range.min + range.max) / 2);
        return [
          { label: this._lightCardUi("temperaturePresets.warm", "Warm"), kelvin: range.min },
          { label: this._lightCardUi("temperaturePresets.neutral", "Neutral"), kelvin: middle },
          { label: this._lightCardUi("temperaturePresets.cool", "Cool"), kelvin: range.max }
        ];
      }
      _getStateLabel(state) {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang);
        const entityCard = isObject(pack?.entityCard) ? pack.entityCard : {};
        const entityStates = isObject(entityCard.states) ? entityCard.states : {};
        const alarmPanel = isObject(pack?.alarmPanel) ? pack.alarmPanel : {};
        if (state?.attributes?._nodalia_optimistic_off === true) {
          return entityStates?.closing || "Apagando";
        }
        if (state?.attributes?._nodalia_optimistic_on === true) {
          return entityStates?.opening || "Turning on";
        }
        switch (state?.state) {
          case "on":
            return entityStates?.on || "On";
          case "off":
            return entityStates?.off || "Off";
          case "unavailable":
            return entityStates?.unavailable || "Unavailable";
          case "unknown":
            return entityStates?.unknown || "Unknown";
          default:
            return state?.state ? String(state.state) : alarmPanel.noState || "No state";
        }
      }
      _getLightName(state) {
        if (this._config?.name) {
          return this._config.name;
        }
        if (state?.attributes?.friendly_name) {
          return state.attributes.friendly_name;
        }
        return this._config?.entity || "Luz";
      }
      _getLightIcon(state) {
        return this._config?.icon || state?.attributes?.icon || "mdi:lightbulb";
      }
      _getEntityPicture(state) {
        if (this._config?.show_entity_picture !== true) {
          return "";
        }
        return String(
          this._config?.entity_picture || state?.attributes?.entity_picture_local || state?.attributes?.entity_picture || ""
        ).trim();
      }
      _getAccentColor(state) {
        const rgbColor = Array.isArray(state?.attributes?.rgb_color) ? state.attributes.rgb_color : null;
        if (state?.state === "on" && rgbColor?.length === 3) {
          return `rgb(${rgbColor[0]}, ${rgbColor[1]}, ${rgbColor[2]})`;
        }
        if (state?.state === "on") {
          const kelvin = this._getCurrentKelvin(state);
          if (kelvin >= 5200) {
            return "#8fd3ff";
          }
          if (kelvin <= 3e3) {
            return "#f4b55f";
          }
          return "#ffd166";
        }
        return this._config?.styles?.icon?.off_color || "var(--primary-text-color)";
      }
      _getAnimationSettings() {
        const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          powerDuration: clamp(Number(configuredAnimations.power_duration) || DEFAULT_CONFIG.animations.power_duration, 120, 4e3),
          controlsDuration: clamp(Number(configuredAnimations.controls_duration) || DEFAULT_CONFIG.animations.controls_duration, 120, 2400),
          modeSwitchDuration: clamp(Number(configuredAnimations.mode_switch_duration) || DEFAULT_CONFIG.animations.mode_switch_duration, 120, 2400),
          buttonBounceDuration: clamp(Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration, 120, 1200),
          modeSwitchHorizontal: configuredAnimations.mode_switch_horizontal !== false
        };
      }
      _scheduleAnimationCleanup(delay) {
        if (this._animationCleanupTimer) {
          window.clearTimeout(this._animationCleanupTimer);
          this._animationCleanupTimer = 0;
        }
        const safeDelay = clamp(Math.round(Number(delay) || 0), 0, 5e3);
        if (!safeDelay || typeof window === "undefined") {
          return;
        }
        this._animationCleanupTimer = window.setTimeout(() => {
          this._animationCleanupTimer = 0;
          const shouldFinalizeRender = Boolean(this._powerTransition || this._controlsTransition);
          this._powerTransition = null;
          this._controlsTransition = null;
          if (!shouldFinalizeRender || !this.isConnected) {
            return;
          }
          if (this._activeSliderDrag) {
            this._pendingRenderAfterDrag = true;
            return;
          }
          this._lastRenderSignature = "";
          this._render();
        }, safeDelay);
      }
      _clearModeSwitchTransition() {
        ++this._modeGeneration;
        this._modeFrames.forEach((frame) => window.cancelAnimationFrame(frame));
        this._modeFrames.clear();
        if (this._modeSwitchTimer) {
          window.clearTimeout(this._modeSwitchTimer);
          this._modeSwitchTimer = 0;
        }
        if (this._modeSwitchPressTimer) {
          window.clearTimeout(this._modeSwitchPressTimer);
          this._modeSwitchPressTimer = 0;
        }
        this._modeTransition = null;
      }
      _releaseViewWork() {
        releaseViewAnimationWork(this._panelWork);
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      _scheduleModeFrame(callback, generation) {
        const frame = window.requestAnimationFrame(() => {
          this._modeFrames.delete(frame);
          if (generation === this._modeGeneration && this.isConnected) callback();
        });
        this._modeFrames.add(frame);
      }
      _triggerButtonBounce(button) {
        if (!(button instanceof HTMLElement)) {
          return;
        }
        const animations = this._getAnimationSettings();
        if (!animations.enabled) {
          return;
        }
        button.classList.remove("is-pressing");
        button.getBoundingClientRect();
        button.classList.add("is-pressing");
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        const done = () => {
          if (!button.isConnected) {
            return;
          }
          button.classList.remove("is-pressing");
        };
        if (typeof schedule === "function") {
          schedule(this, done, animations.buttonBounceDuration + 40);
        } else {
          scheduleViewFallback(this._panelWork, done, animations.buttonBounceDuration + 40);
        }
      }
      _startModeSwitchTransition(nextMode, state = this._getState()) {
        const animations = this._getAnimationSettings();
        const availableModes = this._getAvailableControlModes(state);
        const currentMode = this._getActiveControlMode(state);
        if (!animations.enabled || !state || !nextMode || !currentMode || nextMode === currentMode || !availableModes.includes(nextMode) || !availableModes.includes(currentMode)) {
          this._clearModeSwitchTransition();
          this._activeControlMode = nextMode || currentMode || "brightness";
          this._render();
          return;
        }
        this._clearModeSwitchTransition();
        const generation = this._modeGeneration;
        const phaseDuration = Math.max(100, Math.round(animations.modeSwitchDuration / 2));
        const settleDuration = phaseDuration + 34;
        const fromMode = currentMode;
        const toMode = nextMode;
        this._modeTransition = {
          from: fromMode,
          to: toMode,
          phase: "collapsing"
        };
        this._render();
        this._modeSwitchTimer = window.setTimeout(() => {
          this._modeSwitchTimer = 0;
          if (generation !== this._modeGeneration || !this.isConnected) return;
          this._activeControlMode = toMode;
          this._modeTransition = {
            from: fromMode,
            to: toMode,
            phase: "expanding"
          };
          this._render();
          this._modeSwitchTimer = window.setTimeout(() => {
            this._modeSwitchTimer = 0;
            const finalizeTransition = () => {
              if (!this.isConnected || generation !== this._modeGeneration) return;
              if (!this._modeTransition || this._modeTransition.phase !== "expanding" || this._modeTransition.to !== toMode) {
                return;
              }
              this._modeTransition = null;
              this._render();
            };
            if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
              this._scheduleModeFrame(() => this._scheduleModeFrame(finalizeTransition, generation), generation);
              return;
            }
            finalizeTransition();
          }, settleDuration);
        }, phaseDuration);
      }
      _setLightState(data = {}) {
        if (!this._hass || !this._config?.entity) {
          return;
        }
        invokeHassService(this, this._hass, "light", "turn_on", {
          entity_id: this._config.entity,
          ...data
        });
      }
      _setLightOff() {
        if (!this._hass || !this._config?.entity) {
          return;
        }
        invokeHassService(this, this._hass, "light", "turn_off", {
          entity_id: this._config.entity
        });
      }
      _isLightToggleableState(state) {
        const key = String(state?.state || "").trim().toLowerCase();
        return key === "on" || key === "off";
      }
      _resolveTapEffect(zone) {
        const raw = zone === "icon" ? this._config?.icon_tap_action || "toggle" : this._config?.tap_action || "toggle";
        let effect = String(raw || "toggle").trim().toLowerCase();
        const allowed = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);
        if (!allowed.has(effect)) {
          effect = "toggle";
        }
        if (effect === "auto") {
          const state = this._getState();
          return this._isLightToggleableState(state) ? "toggle" : "more-info";
        }
        return effect;
      }
      _openMoreInfo(entityId = this._config?.entity) {
        const id = String(entityId || "").trim();
        if (!id) {
          return;
        }
        fireEvent(this, "hass-more-info", {
          entityId: id
        });
      }
      _parseServiceData(rawValue) {
        if (!rawValue) {
          return {};
        }
        if (isObject(rawValue)) {
          return cloneConfigValue(rawValue);
        }
        try {
          if (typeof rawValue !== "string") return {};
          const parsed = JSON.parse(rawValue);
          return isObject(parsed) ? parsed : {};
        } catch (_error) {
          return {};
        }
      }
      _isServiceAllowed(serviceValue) {
        const security = this._config?.security || {};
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
        return services.includes(normalizedService) || Boolean(domain && domains.includes(domain));
      }
      _callConfiguredService(serviceValue, entityId = this._config.entity, rawData = "", rawTarget = "") {
        if (!this._hass || !serviceValue) {
          return;
        }
        if (!this._isServiceAllowed(serviceValue)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Light Card", serviceValue);
          return;
        }
        const [domain, service] = String(serviceValue).split(".");
        if (!domain || !service) {
          return;
        }
        const payload = this._parseServiceData(rawData);
        const target = this._parseServiceData(rawTarget);
        const hasTarget = Object.keys(target).length > 0;
        if (!hasTarget && entityId && payload.entity_id === void 0) {
          payload.entity_id = entityId;
        }
        invokeHassService(this, this._hass, domain, service, payload, hasTarget ? target : void 0);
      }
      _openConfiguredUrl(urlValue, newTab = false) {
        const url = window.NodaliaUtils?.sanitizeActionUrl(urlValue, { allowRelative: true }) || "";
        if (!url) {
          return;
        }
        if (newTab) {
          window.open(url, "_blank", "noopener,noreferrer");
          return;
        }
        window.location.href = url;
      }
      _openConfiguredNavigation(pathValue) {
        const path = window.NodaliaUtils?.sanitizeActionUrl?.(pathValue, { allowRelative: true }) || "";
        if (!path || path.includes("://")) {
          return;
        }
        fireEvent(this, "hass-navigate", { path });
      }
      _executeTapEffect(zone, effect) {
        const isIcon = zone === "icon";
        switch (effect) {
          case "toggle":
            this._toggleLight();
            break;
          case "more-info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "service": {
            const service = isIcon ? this._config?.icon_tap_service : this._config?.tap_service;
            const data = isIcon ? this._config?.icon_tap_service_data : this._config?.tap_service_data;
            const target = isIcon ? this._config?.icon_tap_service_target : this._config?.tap_service_target;
            this._callConfiguredService(service, this._config?.entity, data, target);
            break;
          }
          case "navigate":
            this._openConfiguredNavigation(
              isIcon ? this._config?.icon_navigation_path : this._config?.navigation_path
            );
            break;
          case "url":
            this._openConfiguredUrl(isIcon ? this._config?.icon_tap_url : this._config?.tap_url, isIcon ? this._config?.icon_tap_new_tab === true : this._config?.tap_new_tab === true);
            break;
          case "none":
          default:
            break;
        }
      }
      _resolveHoldEffect(zone) {
        const inheritIcon = zone === "icon" && String(this._config?.icon_hold_action ?? "").trim() === "";
        const raw = inheritIcon ? String(this._config?.hold_action ?? "none").trim() : String((zone === "icon" ? this._config?.icon_hold_action : this._config?.hold_action) ?? "none").trim();
        let effect = raw.toLowerCase();
        const allowed = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);
        if (!allowed.has(effect)) {
          effect = "none";
        }
        if (effect === "auto") {
          const state = this._getState();
          return this._isLightToggleableState(state) ? "toggle" : "more-info";
        }
        return effect;
      }
      _executeHoldEffect(zone, effect) {
        const isIcon = zone === "icon";
        switch (effect) {
          case "toggle":
            this._toggleLight();
            break;
          case "more-info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "service": {
            let service = isIcon ? this._config?.icon_hold_service : this._config?.hold_service;
            let data = isIcon ? this._config?.icon_hold_service_data : this._config?.hold_service_data;
            let target = isIcon ? this._config?.icon_hold_service_target : this._config?.hold_service_target;
            if (isIcon && !String(service || "").trim()) {
              service = this._config?.hold_service;
              data = this._config?.hold_service_data;
              target = this._config?.hold_service_target;
            }
            this._callConfiguredService(service, this._config?.entity, data, target);
            break;
          }
          case "navigate": {
            let path = isIcon ? this._config?.icon_hold_navigation_path : this._config?.hold_navigation_path;
            if (isIcon && !String(path || "").trim()) {
              path = this._config?.hold_navigation_path;
            }
            this._openConfiguredNavigation(path);
            break;
          }
          case "url": {
            let url = isIcon ? this._config?.icon_hold_url : this._config?.hold_url;
            let tab = isIcon ? this._config?.icon_hold_new_tab === true : this._config?.hold_new_tab === true;
            if (isIcon && !String(url || "").trim()) {
              url = this._config?.hold_url;
              tab = this._config?.hold_new_tab === true;
            }
            this._openConfiguredUrl(url, tab);
            break;
          }
          case "none":
          default:
            break;
        }
      }
      _toggleLight() {
        const actualState = this._getActualState();
        const effectiveState = this._getState();
        if (!this._hass || !this._config?.entity) {
          return;
        }
        if (effectiveState?.state === "on") {
          const shouldClearDrafts = this._isOptimisticTurnOnPending(actualState);
          this._clearOptimisticTurnOnState({ clearDrafts: shouldClearDrafts });
          if (actualState?.state === "on" || shouldClearDrafts) {
            this._startOptimisticTurnOff(actualState);
          }
          this._setLightOff();
          this._render();
          return;
        }
        const wasOptimisticallyTurningOff = this._isOptimisticTurnOffPending(actualState);
        this._clearOptimisticTurnOffState();
        if (wasOptimisticallyTurningOff && actualState?.state === "on") {
          this._startOptimisticTurnOn(actualState);
          this._setLightState();
          this._render();
          return;
        }
        this._startOptimisticTurnOn(actualState);
        this._setLightState();
        this._render();
      }
      _commitBrightness(percent) {
        const nextBrightness = clamp(Math.round(Number(percent)), 1, 100);
        if (!Number.isFinite(nextBrightness)) {
          return;
        }
        if (this._queueOptimisticTurnOnChange({ brightness_pct: nextBrightness })) {
          return;
        }
        this._setLightState({
          brightness_pct: nextBrightness
        });
      }
      _commitColorPreset(hs) {
        if (this._queueOptimisticTurnOnChange({ hs_color: hs })) {
          return;
        }
        this._setLightState({
          hs_color: hs
        });
      }
      _commitColorHue(hue, state) {
        const numericHue = clamp(Math.round(Number(hue)), 0, 360);
        if (!Number.isFinite(numericHue)) {
          return;
        }
        const saturation = Math.max(this._getCurrentSaturation(state), 50);
        if (this._queueOptimisticTurnOnChange({ hs_color: [numericHue, saturation] })) {
          return;
        }
        this._setLightState({
          hs_color: [numericHue, saturation]
        });
      }
      _commitTemperaturePreset(kelvin) {
        const range = this._getTemperatureRange(this._getState());
        const numericKelvin = clamp(Math.round(Number(kelvin)), range.min, range.max);
        if (!Number.isFinite(numericKelvin) || numericKelvin <= 0) {
          return;
        }
        if (this._queueOptimisticTurnOnChange({ color_temp_kelvin: numericKelvin })) {
          return;
        }
        this._setLightState({
          color_temp_kelvin: numericKelvin
        });
      }
      _updateBrightnessPreview(value) {
        const slider = this.shadowRoot?.querySelector('.light-card__slider[data-light-control="brightness"]');
        const nextValue = clamp(Number(value), 1, 100);
        if (slider instanceof HTMLInputElement) {
          slider.style.setProperty("--brightness", String(nextValue));
          slider.closest(".light-card__slider-shell")?.style.setProperty("--brightness", String(nextValue));
        }
      }
      _updateTemperaturePreview(value, state) {
        const slider = this.shadowRoot?.querySelector('.light-card__slider[data-light-control="temperature"]');
        const domain = this._getTemperatureControlDomain(state);
        const boundedValue = clamp(Number(value), domain.min, domain.max);
        const percent = domain.max === domain.min ? 0 : (boundedValue - domain.min) / (domain.max - domain.min) * 100;
        if (slider instanceof HTMLInputElement) {
          slider.style.setProperty("--temperature-progress", String(clamp(percent, 0, 100)));
          slider.closest(".light-card__slider-shell")?.style.setProperty("--temperature-progress", String(clamp(percent, 0, 100)));
        }
      }
      _updateColorPreview(value) {
        const slider = this.shadowRoot?.querySelector('.light-card__slider[data-light-control="color"]');
        const nextValue = clamp(Math.round(Number(value)), 0, 360);
        const percent = nextValue / 360 * 100;
        if (slider instanceof HTMLInputElement) {
          slider.style.setProperty("--color-progress", String(clamp(percent, 0, 100)));
          slider.closest(".light-card__slider-shell")?.style.setProperty("--color-progress", String(clamp(percent, 0, 100)));
        }
      }
      _patchLightActiveChip(sliderKind, text) {
        const chip = this.shadowRoot?.querySelector(`[data-light-chip="${escapeSelectorValue(sliderKind)}"]`);
        if (chip instanceof HTMLElement) {
          chip.textContent = text;
        }
      }
      _hapticOnSliderStep(kind, steppedValue, { commit = false } = {}) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
        if (scrolls[kind] === false) {
          return;
        }
        const next = Number(steppedValue);
        if (!Number.isFinite(next)) {
          return;
        }
        const drag = this._activeSliderDrag;
        if (drag) {
          if (drag.lastHapticValue === next) {
            return;
          }
          drag.lastHapticValue = next;
          this._triggerHaptic("selection");
          return;
        }
        if (commit) {
          this._triggerHaptic("selection");
          this._lastIdleSliderHapticValue = void 0;
          return;
        }
        if (this._lastIdleSliderHapticValue === next) {
          return;
        }
        this._lastIdleSliderHapticValue = next;
        this._triggerHaptic("selection");
      }
      _lightSliderHapticStep(kind, value) {
        const numeric = Number(value);
        if (!Number.isFinite(numeric)) {
          return Number.NaN;
        }
        if (kind === "color") {
          return Math.round(numeric / 5) * 5;
        }
        return Math.round(numeric);
      }
      _applySliderValue(slider, value, options = {}) {
        const commit = options.commit === true;
        const kind = slider.dataset.lightControl || "";
        switch (kind) {
          case "brightness": {
            const nextValue = clamp(Number(value), 1, 100);
            this._draftBrightness.set(this._config.entity, nextValue);
            this._updateBrightnessPreview(nextValue);
            this._patchLightActiveChip("brightness", `${Math.round(nextValue)}%`);
            this._hapticOnSliderStep(kind, this._lightSliderHapticStep(kind, nextValue), { commit });
            if (commit) {
              this._commitBrightness(nextValue);
            }
            break;
          }
          case "temperature": {
            const state = this._getState();
            const domain = this._getTemperatureControlDomain(state);
            const nextValue = clamp(Number(value), domain.min, domain.max);
            const nextKelvin = this._temperatureSliderValueToKelvin(nextValue, state);
            this._draftTemperature.set(this._config.entity, nextKelvin);
            this._updateTemperaturePreview(nextValue, state);
            this._patchLightActiveChip("temperature", `${nextKelvin}K`);
            this._hapticOnSliderStep(kind, this._lightSliderHapticStep(kind, nextKelvin), { commit });
            if (commit) {
              this._commitTemperaturePreset(nextKelvin);
            }
            break;
          }
          case "color": {
            const state = this._getState();
            const nextValue = clamp(Math.round(Number(value)), 0, 360);
            this._draftHue.set(this._config.entity, nextValue);
            this._updateColorPreview(nextValue);
            this._patchLightActiveChip("color", `${nextValue}°`);
            this._hapticOnSliderStep(kind, this._lightSliderHapticStep(kind, nextValue), { commit });
            if (commit) {
              this._commitColorHue(nextValue, state);
            }
            break;
          }
          default:
            break;
        }
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        this._suppressNextLightTap = false;
        const slider = event.composedPath().find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.lightControl)
        );
        if (this._activeSliderDrag || !slider || typeof event.button === "number" && event.button !== 0) {
          return;
        }
        this._startSliderDrag(slider, event.clientX, event, event.pointerId);
      }
      _queueSliderDragUpdate(slider, clientX) {
        const nextValue = getRangeValueFromGeometry(this._activeSliderDrag?.geometry, slider.value, clientX);
        slider.value = String(nextValue);
        this._applySliderValue(slider, nextValue, { commit: false });
      }
      _setSliderDragVisualState(slider, isDragging) {
        const sliderShell = slider?.closest?.(".light-card__slider-shell");
        if (!(sliderShell instanceof HTMLElement)) {
          return;
        }
        sliderShell.classList.toggle("is-dragging", isDragging === true);
      }
      _startSliderDrag(slider, clientX, event = null, pointerId = null) {
        if (!slider) {
          return;
        }
        const kind = slider.dataset.lightControl || "";
        const seedValue = kind === "temperature" ? this._temperatureSliderValueToKelvin(Number(slider.value), this._getState()) : Number(slider.value);
        this._activeSliderDrag = {
          pointerId,
          slider,
          geometry: getSliderDragGeometry(slider),
          lastHapticValue: this._lightSliderHapticStep(kind, seedValue)
        };
        this._attachWindowDragListeners();
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        this._setSliderDragVisualState(slider, true);
        const nextValue = getRangeValueFromGeometry(this._activeSliderDrag.geometry, slider.value, clientX);
        slider.value = String(nextValue);
        this._applySliderValue(slider, nextValue, { commit: false });
      }
      _commitSliderDrag(clientX, event = null, pointerId = null) {
        const drag = this._activeSliderDrag;
        if (!drag) {
          return;
        }
        if (pointerId !== null && drag.pointerId !== pointerId) return;
        if (event) {
          event.preventDefault();
        }
        const nextValue = getRangeValueFromGeometry(drag.geometry, drag.slider.value, clientX);
        drag.slider.value = String(nextValue);
        this._skipNextSliderChange = drag.slider;
        this._applySliderValue(drag.slider, nextValue, { commit: true });
        this._setSliderDragVisualState(drag.slider, false);
        this._activeSliderDrag = null;
        this._detachWindowDragListeners();
        this._suppressNextLightTap = true;
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
      _onShadowMouseDown(event) {
        if (!(event instanceof MouseEvent)) return;
        const slider = event.composedPath().find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.lightControl)
        );
        if (this._activeSliderDrag || !slider || event.button !== 0) {
          return;
        }
        this._startSliderDrag(slider, event.clientX, event);
      }
      _onShadowTouchStart(event) {
        if (!(event instanceof TouchEvent)) return;
        const slider = event.composedPath().find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.lightControl)
        );
        if (this._activeSliderDrag || !slider || !event.touches?.length) {
          return;
        }
        this._startSliderDrag(slider, event.touches[0]?.clientX ?? 0, event);
      }
      _onWindowPointerMove(event) {
        if (!(event instanceof PointerEvent)) return;
        const drag = this._activeSliderDrag;
        if (!drag || !Object.is(drag.pointerId, event.pointerId)) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(drag.slider, event.clientX);
      }
      _cancelSliderDrag(render = true) {
        const drag = this._activeSliderDrag;
        if (drag) this._setSliderDragVisualState(drag.slider, false);
        this._activeSliderDrag = null;
        this._detachWindowDragListeners();
        this._clearDraftValues();
        this._skipNextSliderChange = drag?.slider || null;
        this._pendingRenderAfterDrag = false;
        this._lastIdleSliderHapticValue = void 0;
        if (render && this.isConnected) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      _onWindowPointerUp(event) {
        if (!(event instanceof PointerEvent)) return;
        const drag = this._activeSliderDrag;
        if (!drag || !Object.is(drag.pointerId, event.pointerId)) {
          return;
        }
        if (event.type === "pointercancel") {
          this._cancelSliderDrag();
          return;
        }
        this._commitSliderDrag(event.clientX, event, event.pointerId);
      }
      _onWindowMouseMove(event) {
        if (!(event instanceof MouseEvent)) return;
        if (!this._activeSliderDrag || typeof event.buttons === "number" && (event.buttons & 1) === 0) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(this._activeSliderDrag.slider, event.clientX);
      }
      _onWindowMouseUp(event) {
        if (!(event instanceof MouseEvent)) return;
        if (!this._activeSliderDrag) {
          return;
        }
        this._commitSliderDrag(event.clientX, event);
      }
      _onWindowTouchMove(event) {
        if (!(event instanceof TouchEvent)) return;
        if (!this._activeSliderDrag || !event.touches?.length) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(this._activeSliderDrag.slider, event.touches[0]?.clientX ?? 0);
      }
      _onWindowTouchStartCapture(event) {
        if (!(event instanceof TouchEvent)) return;
        const drag = this._activeSliderDrag;
        if (!drag) {
          return;
        }
        const path = typeof event.composedPath === "function" ? event.composedPath() : [];
        if (path.includes(drag.slider)) {
          return;
        }
        this._cancelSliderDrag();
      }
      _onWindowTouchEnd(event) {
        if (!(event instanceof TouchEvent)) return;
        if (!this._activeSliderDrag) {
          return;
        }
        if (event.type === "touchcancel") {
          this._cancelSliderDrag();
          return;
        }
        const clientX = event.changedTouches?.[0]?.clientX;
        if (clientX === void 0 || !Number.isFinite(clientX)) {
          this._setSliderDragVisualState(this._activeSliderDrag.slider, false);
          this._cancelSliderDrag();
          return;
        }
        this._commitSliderDrag(clientX, event);
      }
      _attachWindowDragListeners() {
        if (this._dragWindowListenersAttached) {
          return;
        }
        this._dragWindowListenersAttached = true;
        window.addEventListener("pointermove", this._onWindowPointerMove);
        window.addEventListener("pointerup", this._onWindowPointerUp);
        window.addEventListener("pointercancel", this._onWindowPointerUp);
        window.addEventListener("mousemove", this._onWindowMouseMove);
        window.addEventListener("mouseup", this._onWindowMouseUp);
        if (typeof PointerEvent !== "function") {
          window.addEventListener("touchstart", this._onWindowTouchStartCapture, { passive: true, capture: true });
          window.addEventListener("touchmove", this._onWindowTouchMove, { passive: false });
          window.addEventListener("touchend", this._onWindowTouchEnd, { passive: false });
          window.addEventListener("touchcancel", this._onWindowTouchEnd, { passive: false });
        }
      }
      _detachWindowDragListeners() {
        if (!this._dragWindowListenersAttached) {
          return;
        }
        this._dragWindowListenersAttached = false;
        window.removeEventListener("pointermove", this._onWindowPointerMove);
        window.removeEventListener("pointerup", this._onWindowPointerUp);
        window.removeEventListener("pointercancel", this._onWindowPointerUp);
        window.removeEventListener("mousemove", this._onWindowMouseMove);
        window.removeEventListener("mouseup", this._onWindowMouseUp);
        if (typeof PointerEvent !== "function") {
          window.removeEventListener("touchstart", this._onWindowTouchStartCapture, true);
          window.removeEventListener("touchmove", this._onWindowTouchMove);
          window.removeEventListener("touchend", this._onWindowTouchEnd);
          window.removeEventListener("touchcancel", this._onWindowTouchEnd);
        }
      }
      _getAvailableControlModes(state) {
        const modes = [];
        if (this._config?.show_brightness !== false && this._supportsBrightness(state)) {
          modes.push("brightness");
        }
        if (this._config?.show_temperature_controls !== false && this._supportsColorTemperature(state)) {
          modes.push("temperature");
        }
        if (this._config?.show_color_controls !== false && this._supportsColor(state)) {
          modes.push("color");
        }
        return modes;
      }
      _getActiveControlMode(state) {
        const availableModes = this._getAvailableControlModes(state);
        if (!availableModes.length) {
          return null;
        }
        if (availableModes.includes(this._activeControlMode)) {
          return this._activeControlMode;
        }
        this._activeControlMode = availableModes[0] || "brightness";
        return this._activeControlMode;
      }
      _getControlModeIcon(mode) {
        switch (mode) {
          case "temperature":
            return "mdi:thermometer";
          case "color":
            return "mdi:palette";
          case "brightness":
          default:
            return "mdi:brightness-6";
        }
      }
      _onShadowInput(event) {
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.lightControl));
        if (!slider) {
          return;
        }
        event.stopPropagation();
        if (this._activeSliderDrag?.slider === slider) {
          return;
        }
        this._applySliderValue(slider, slider.value, { commit: false });
      }
      _onShadowChange(event) {
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.lightControl));
        if (!slider) {
          return;
        }
        event.stopPropagation();
        if (this._skipNextSliderChange === slider) {
          this._skipNextSliderChange = null;
          return;
        }
        this._applySliderValue(slider, slider.value, { commit: true });
      }
      _onShadowKeyDown(event) {
        if (!(event instanceof KeyboardEvent) || !["Enter", " "].includes(event.key)) return;
        this._suppressNextLightTap = false;
        const target = event.composedPath()[0];
        if (target instanceof HTMLElement && !(target instanceof HTMLButtonElement) && target.dataset.lightAction === "body") this._onShadowClick(event);
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const suppressTap = this._suppressNextLightTap;
        this._suppressNextLightTap = false;
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && Boolean(node.dataset.lightControl)
        );
        if (slider) {
          return;
        }
        const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.lightAction));
        if (!actionButton) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const zone = actionButton.dataset.lightAction;
        if (zone === "body" || zone === "icon") {
          if (window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
            return;
          }
          if (suppressTap) {
            return;
          }
          const effect = this._resolveTapEffect(zone);
          if (effect === "none") {
            return;
          }
          this._triggerHaptic();
          this._clearModeSwitchTransition();
          this._executeTapEffect(zone, effect);
          return;
        }
        this._triggerHaptic();
        switch (actionButton.dataset.lightAction) {
          case "mode":
            this._triggerButtonBounce(actionButton);
            if (this._modeSwitchPressTimer) {
              window.clearTimeout(this._modeSwitchPressTimer);
              this._modeSwitchPressTimer = 0;
            }
            this._modeSwitchPressTimer = window.setTimeout(() => {
              this._modeSwitchPressTimer = 0;
              this._startModeSwitchTransition(actionButton.dataset.mode || "brightness", this._getState());
            }, 180);
            break;
          case "brightness": {
            const value = Number(actionButton.dataset.value);
            this._draftBrightness.set(this._config.entity, clamp(Math.round(value), 1, 100));
            this._commitBrightness(value);
            this._render();
            break;
          }
          case "color": {
            const hs = String(actionButton.dataset.hs || "").split(",").map((value) => Number(value));
            if (hs.length === 2 && hs[0] !== void 0 && hs.every((value) => Number.isFinite(value))) {
              this._draftHue.set(this._config.entity, clamp(Math.round(hs[0]), 0, 360));
              this._commitColorPreset(hs);
              this._render();
            }
            break;
          }
          case "temperature":
            this._draftTemperature.set(this._config.entity, Math.round(Number(actionButton.dataset.kelvin)));
            this._commitTemperaturePreset(Number(actionButton.dataset.kelvin));
            this._render();
            break;
          case "toggle-controls-expand":
            if (this._config?.auto_expand === false) {
              this._controlsPanelUserOpen = !this._controlsPanelUserOpen;
              this._lastRenderSignature = "";
              this._render();
            }
            break;
          default:
            break;
        }
      }
      _renderEmptyState() {
        const title = escapeHtml(this._lightCardUi("emptyTitle", "Nodalia Light Card"));
        const body = escapeHtml(
          this._lightCardUi("emptyBody", "Set `entity` to a `light.*` entity to show this card.")
        );
        return `
      <ha-card class="light-card light-card--empty">
        <div class="light-card__empty-title">${title}</div>
        <div class="light-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        if (!this._config) {
          this.shadowRoot.innerHTML = "";
          this._lastRenderSignature = "";
          return;
        }
        const config = this._config;
        const styles = config.styles;
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          config.entity,
          { cardClass: "light-card" }
        );
        if (entityGuard) {
          this.shadowRoot.innerHTML = entityGuard;
          return;
        }
        const state = this._getState();
        if (!state) {
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: (this._config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const isOn = state.state === "on";
        if (!isOn) {
          this._controlsPanelUserOpen = false;
        }
        const supportsBrightness = this._supportsBrightness(state);
        const supportsColor = this._supportsColor(state);
        const supportsColorTemperature = this._supportsColorTemperature(state);
        const brightnessPercent = this._getBrightnessPercent(state);
        const currentKelvin = this._getCurrentKelvin(state);
        const accentColor = this._getAccentColor(state);
        const darkenBubbleIconGlyph = isOn && Boolean(window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor));
        const configuredOnIconColor = String(styles?.icon?.on_color ?? "").trim();
        const defaultOnIconColor = String(DEFAULT_CONFIG?.styles?.icon?.on_color ?? "").trim();
        const lightIconColor = isOn ? configuredOnIconColor && configuredOnIconColor !== defaultOnIconColor ? configuredOnIconColor : `color-mix(in srgb, ${accentColor} ${darkenBubbleIconGlyph ? 42 : 72}%, var(--primary-text-color))` : styles?.icon?.off_color;
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const title = this._getLightName(state);
        const icon = this._getLightIcon(state);
        const entityPicture = this._getEntityPicture(state);
        const showUnavailableBadge = isUnavailableState(state);
        const stateLabel = this._getStateLabel(state);
        const isCompactLayout = this._isCompactLayout;
        const isMiniLayout = this._shouldUseMiniLayout();
        const quickBrightness = Array.isArray(config.quick_brightness) ? config.quick_brightness : [];
        const quickColorPresetRows = this._getQuickColorPresetRows(config);
        const temperaturePresets = this._getTemperaturePresets(state);
        const availableControlModes = isOn ? this._getAvailableControlModes(state) : [];
        const autoExpandControls = config.auto_expand !== false;
        const canShowDetailedControls = isOn && !isMiniLayout && availableControlModes.length > 0;
        const showDetailedControls = canShowDetailedControls && (autoExpandControls || this._controlsPanelUserOpen);
        const useSliderModeButtons = config.show_slider_mode_buttons !== false && availableControlModes.length > 1;
        const activeControlMode = isOn ? this._getActiveControlMode(state) : "brightness";
        const currentHue = this._getCurrentHue(state);
        const temperatureControlDomain = this._getTemperatureControlDomain(state);
        const temperatureTrackGradient = getTemperatureSliderTrackGradient(temperatureControlDomain.unit);
        const currentTemperatureSliderValue = this._kelvinToTemperatureSliderValue(currentKelvin, state);
        const temperatureProgress = temperatureControlDomain.max === temperatureControlDomain.min ? 0 : (currentTemperatureSliderValue - temperatureControlDomain.min) / (temperatureControlDomain.max - temperatureControlDomain.min) * 100;
        const colorProgress = currentHue / 360 * 100;
        let stateChipMarkup = "";
        let activeValueChipMarkup = "";
        const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 52%, transparent 100%), ${styles.card.background}`;
        const onCardShadow = `0 16px 38px color-mix(in srgb, ${accentColor} 26%, transparent), 0 6px 20px color-mix(in srgb, ${accentColor} 16%, rgba(0, 0, 0, 0.14))`;
        const resolvedBrightnessFill = styles.slider_color === DEFAULT_CONFIG.styles.slider_color ? `linear-gradient(90deg, color-mix(in srgb, ${accentColor} 78%, var(--ha-card-background, #1d212b)), ${accentColor})` : styles.slider_color;
        const animations = this._getAnimationSettings();
        const wasOn = this._lastRenderedIsOn;
        const now = Date.now();
        let powerAnimationState = "";
        let controlsAnimationState = "";
        if (!animations.enabled) {
          this._powerTransition = null;
          this._controlsTransition = null;
        } else if (wasOn !== null && wasOn !== isOn) {
          powerAnimationState = isOn ? "powering-up" : "powering-down";
          this._powerTransition = {
            endsAt: now + animations.powerDuration,
            startedAt: now,
            state: powerAnimationState
          };
          if (!isMiniLayout) {
            if (isOn) {
              const willShowDetailedOnEnter = availableControlModes.length > 0 && (autoExpandControls || this._controlsPanelUserOpen);
              if (willShowDetailedOnEnter) {
                controlsAnimationState = "entering";
                this._controlsTransition = {
                  endsAt: now + animations.controlsDuration,
                  startedAt: now,
                  state: controlsAnimationState
                };
              } else {
                this._controlsTransition = null;
              }
            } else if (this._lastControlsMarkup && this._lastRenderedShowDetailedControls) {
              controlsAnimationState = "leaving";
              this._controlsTransition = {
                endsAt: now + animations.controlsDuration,
                startedAt: now,
                state: controlsAnimationState
              };
            } else {
              this._controlsTransition = null;
            }
          } else {
            this._controlsTransition = null;
          }
        } else {
          if ((this._powerTransition?.endsAt ?? 0) > now) {
            powerAnimationState = this._powerTransition?.state || "";
          } else {
            this._powerTransition = null;
          }
          if (!isMiniLayout && (this._controlsTransition?.endsAt ?? 0) > now) {
            controlsAnimationState = this._controlsTransition?.state || "";
          } else {
            this._controlsTransition = null;
          }
        }
        const controlsTransitionStillActive = Boolean((this._controlsTransition?.endsAt ?? 0) > now);
        if (animations.enabled && !isMiniLayout && isOn && this._lastRenderedShowDetailedControls === true && !showDetailedControls && String(this._lastControlsMarkup || "").trim() !== "" && !controlsTransitionStillActive) {
          controlsAnimationState = "leaving";
          this._controlsTransition = {
            endsAt: now + animations.controlsDuration,
            startedAt: now,
            state: "leaving"
          };
        }
        const modeTransition = this._modeTransition && isOn && useSliderModeButtons && availableControlModes.includes(this._modeTransition.from) && availableControlModes.includes(this._modeTransition.to) ? this._modeTransition : null;
        const displayedControlMode = modeTransition ? modeTransition.phase === "collapsing" ? modeTransition.from : modeTransition.to : activeControlMode;
        const controlModeLabel = (mode) => {
          const fallback = mode === "temperature" ? "Show temperature" : mode === "color" ? "Show color" : "Show brightness";
          return this._lightCardUi(`controlModes.${mode}`, fallback);
        };
        const temperatureSectionLabel = this._lightCardUi("sections.temperature", "Temperature");
        const colorSectionLabel = this._lightCardUi("sections.color", "Color");
        const presetsSectionLabel = this._lightCardUi("sections.presets", "Presets");
        const modeTransitionAxisClass = animations.modeSwitchHorizontal ? "light-card__mode-panel-inner--horizontal" : "light-card__mode-panel-inner--vertical";
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const contentEntranceDuration = clamp(Math.round(animations.controlsDuration * 0.9), 180, 900);
        const shouldAnimateBrightnessFill = animations.enabled && powerAnimationState === "powering-up" && isOn && showDetailedControls && supportsBrightness && !isMiniLayout;
        const brightnessFillDuration = shouldAnimateBrightnessFill ? clamp(Math.round(animations.controlsDuration * 0.82), 220, 1100) : 0;
        let brightnessFillDelay = 0;
        if (shouldAnimateBrightnessFill && this._powerTransition?.startedAt != null) {
          const fillElapsed = now - Number(this._powerTransition.startedAt);
          if (fillElapsed > 0) {
            brightnessFillDelay = -clamp(fillElapsed, 0, brightnessFillDuration);
          }
        }
        const brightnessSliderShellClass = shouldAnimateBrightnessFill ? " light-card__slider-shell--brightness-fill" : "";
        const statePosition = config.state_position === "below" ? "below" : "right";
        if (!isMiniLayout && config.show_state === true) {
          stateChipMarkup = `<span class="light-card__chip light-card__chip--state">${escapeHtml(stateLabel)}</span>`;
        }
        const stateChipHeaderMarkup = statePosition === "right" ? stateChipMarkup : "";
        const stateChipBelowMarkup = statePosition === "below" ? stateChipMarkup : "";
        const showControlsExpandToggle = canShowDetailedControls && !autoExpandControls;
        const controlsPanelToggleLabel = showControlsExpandToggle ? escapeHtml(this._controlsEditorStr(
          showDetailedControls ? "ed.light.collapse_controls_panel" : "ed.light.expand_controls_panel"
        )) : "";
        const controlsPanelToggleMarkup = showControlsExpandToggle ? `
          <button
            type="button"
            class="light-card__mode-button"
            data-light-action="toggle-controls-expand"
            aria-label="${controlsPanelToggleLabel}"
            title="${controlsPanelToggleLabel}"
          >
            <ha-icon icon="${showDetailedControls ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
          </button>
        ` : "";
        if (showDetailedControls) {
          let activeValueChip = null;
          if (displayedControlMode === "temperature" && config.show_temperature_controls !== false && supportsColorTemperature) {
            activeValueChip = `${currentKelvin}K`;
          } else if (displayedControlMode === "color" && config.show_color_controls !== false && supportsColor) {
            activeValueChip = `${currentHue}°`;
          } else if (config.show_brightness !== false && supportsBrightness) {
            activeValueChip = `${Math.round(brightnessPercent)}%`;
          }
          if (activeValueChip) {
            activeValueChipMarkup = `
          <span class="light-card__active-chip-shell ${modeTransition ? `light-card__active-chip-shell--${modeTransition.phase}` : ""}">
            <span class="light-card__active-chip-inner">
              <span class="light-card__chip" data-light-chip="${escapeHtml(displayedControlMode)}">${escapeHtml(activeValueChip)}</span>
            </span>
          </span>
        `;
          }
        }
        const activeValueChipHeaderMarkup = statePosition === "right" ? activeValueChipMarkup : "";
        const activeValueChipBelowMarkup = statePosition === "below" ? activeValueChipMarkup : "";
        const hasHeaderChips = Boolean(stateChipHeaderMarkup || activeValueChipHeaderMarkup || controlsPanelToggleMarkup);
        const hasBelowChips = Boolean(stateChipBelowMarkup || activeValueChipBelowMarkup);
        const showTitle = !isMiniLayout && (!isCompactLayout || this._shouldShowCompactTitle());
        const showCopyBlock = showTitle || hasHeaderChips || hasBelowChips;
        const sliderInnerMarkup = showDetailedControls && availableControlModes.length > 0 ? `
        ${displayedControlMode === "temperature" ? `
              <div class="light-card__slider-wrap">
                <div class="light-card__slider-shell" style="--temperature-progress:${clamp(temperatureProgress, 0, 100)};">
                  <div class="light-card__slider-track" data-light-control="temperature"></div>
                  <input
                    type="range"
                    class="light-card__slider"
                    data-light-control="temperature"
                    min="${temperatureControlDomain.min}"
                    max="${temperatureControlDomain.max}"
                    step="any"
                    value="${currentTemperatureSliderValue}"
                    style="--temperature-progress:${clamp(temperatureProgress, 0, 100)};"
                    aria-label="${escapeHtml(controlModeLabel("temperature"))}"
                  />
                  <div class="light-card__slider-thumb" data-light-control="temperature"></div>
                </div>
              </div>
            ` : displayedControlMode === "color" ? `
                <div class="light-card__slider-wrap">
                  <div class="light-card__slider-shell" style="--color-progress:${clamp(colorProgress, 0, 100)};">
                    <div class="light-card__slider-track" data-light-control="color"></div>
                    <input
                      type="range"
                      class="light-card__slider"
                      data-light-control="color"
                      min="0"
                      max="360"
                      step="any"
                      value="${currentHue}"
                      style="--color-progress:${clamp(colorProgress, 0, 100)};"
                      aria-label="${escapeHtml(controlModeLabel("color"))}"
                    />
                    <div class="light-card__slider-thumb" data-light-control="color"></div>
                  </div>
                </div>
              ` : `
                <div class="light-card__slider-wrap">
                  <div class="light-card__slider-shell${brightnessSliderShellClass}" style="--brightness:${brightnessPercent}; --brightness-target:${brightnessPercent};">
                    <div class="light-card__slider-track" data-light-control="brightness"></div>
                    <input
                      type="range"
                      class="light-card__slider"
                      data-light-control="brightness"
                      min="1"
                      max="100"
                      step="any"
                      value="${brightnessPercent}"
                      style="--brightness:${brightnessPercent};"
                      aria-label="${escapeHtml(controlModeLabel("brightness"))}"
                    />
                    <div class="light-card__slider-thumb" data-light-control="brightness" aria-hidden="true"></div>
                  </div>
                </div>
              `}
      ` : "";
        const sliderSectionMarkup = sliderInnerMarkup ? `
        <div class="light-card__section">
          <div class="light-card__slider-row">
            ${useSliderModeButtons ? `
                  <div class="light-card__mode-panel">
                    <div class="light-card__mode-panel-inner ${modeTransition ? `light-card__mode-panel-inner--${modeTransition.phase}` : ""} ${modeTransitionAxisClass}">
                      ${sliderInnerMarkup}
                    </div>
                  </div>
                ` : sliderInnerMarkup}
            ${useSliderModeButtons ? `
                  <div class="light-card__mode-actions">
                      ${availableControlModes.filter((mode) => mode !== displayedControlMode).map((mode) => `
                          <button
                            type="button"
                            class="light-card__mode-button"
                            data-light-action="mode"
                            data-mode="${mode}"
                            ${modeTransition ? "disabled" : ""}
                            aria-label="${escapeHtml(controlModeLabel(mode))}"
                          >
                            <ha-icon icon="${this._getControlModeIcon(mode)}"></ha-icon>
                          </button>
                        `).join("")}
                  </div>
                ` : ""}
          </div>
        </div>
      ` : "";
        const brightnessPresetsMarkup = showDetailedControls && displayedControlMode === "brightness" && config.show_quick_brightness !== false && supportsBrightness && quickBrightness.length ? `
        <div class="light-card__actions">
          ${quickBrightness.map((value) => `
              <button
                type="button"
                class="light-card__brightness-preset ${value === brightnessPercent ? "is-active" : ""}"
                data-light-action="brightness"
                data-value="${value}"
              >
                ${escapeHtml(`${value}%`)}
              </button>
            `).join("")}
        </div>
      ` : "";
        const temperatureQuickPresetsMarkup = showDetailedControls && useSliderModeButtons && config.show_quick_temperature_presets === true && config.show_temperature_controls !== false && supportsColorTemperature && displayedControlMode === "temperature" && temperaturePresets.length ? `
        <div class="light-card__actions">
          ${temperaturePresets.map((item) => `
              <button
                type="button"
                class="light-card__temperature-preset ${Math.abs(item.kelvin - currentKelvin) <= 250 ? "is-active" : ""}"
                data-light-action="temperature"
                data-kelvin="${item.kelvin}"
              >
                ${escapeHtml(item.label)}
              </button>
            `).join("")}
        </div>
      ` : "";
        const colorQuickPresetsMarkup = showDetailedControls && useSliderModeButtons && config.show_quick_color_presets === true && config.show_color_controls !== false && supportsColor && displayedControlMode === "color" && quickColorPresetRows.length ? `
        <div class="light-card__actions">
          ${quickColorPresetRows.map((item) => {
          const label = item.label || item.color;
          return `
              <button
                type="button"
                class="light-card__color-preset"
                style="--swatch-color:${escapeHtml(item.color)};"
                data-light-action="color"
                data-hs="${escapeHtml(item.hs.join(","))}"
                aria-label="${escapeHtml(label)}"
                title="${escapeHtml(label)}"
              ></button>
            `;
        }).join("")}
        </div>
      ` : "";
        const temperatureControlsMarkup = showDetailedControls && !useSliderModeButtons && config.show_temperature_controls !== false && supportsColorTemperature ? `
        <div class="light-card__section">
          <div class="light-card__section-header">
            <span>${escapeHtml(temperatureSectionLabel)}</span>
            <span class="light-card__section-value">${escapeHtml(`${currentKelvin}K`)}</span>
          </div>
          <div class="light-card__actions">
            ${temperaturePresets.map((item) => `
                <button
                  type="button"
                  class="light-card__temperature-preset ${Math.abs(item.kelvin - currentKelvin) <= 250 ? "is-active" : ""}"
                  data-light-action="temperature"
                  data-kelvin="${item.kelvin}"
                >
                  ${escapeHtml(item.label)}
                </button>
              `).join("")}
          </div>
        </div>
      ` : "";
        const colorControlsMarkup = showDetailedControls && !useSliderModeButtons && config.show_color_controls !== false && supportsColor ? `
        <div class="light-card__section">
          <div class="light-card__section-header">
            <span>${escapeHtml(colorSectionLabel)}</span>
            <span class="light-card__section-value">${escapeHtml(presetsSectionLabel)}</span>
          </div>
          <div class="light-card__actions">
            ${COLOR_PRESETS.map((item) => `
                <button
                  type="button"
                  class="light-card__color-preset"
                  style="--swatch-color:${escapeHtml(item.color)};"
                  data-light-action="color"
                  data-hs="${escapeHtml(item.hs.join(","))}"
                  aria-label="${escapeHtml(item.label)}"
                  title="${escapeHtml(item.label)}"
                ></button>
              `).join("")}
          </div>
        </div>
      ` : "";
        const currentControlsMarkup = [
          sliderSectionMarkup,
          brightnessPresetsMarkup,
          temperatureQuickPresetsMarkup,
          colorQuickPresetsMarkup,
          temperatureControlsMarkup,
          colorControlsMarkup
        ].filter(Boolean).join("");
        const controlsContentMarkup = showDetailedControls && currentControlsMarkup ? currentControlsMarkup : controlsAnimationState === "leaving" ? this._lastControlsMarkup : "";
        const controlsShellMarkup = !isMiniLayout && controlsContentMarkup ? `
        <div class="light-card__controls-shell ${controlsAnimationState ? `light-card__controls-shell--${controlsAnimationState}` : ""}" data-nodalia-tap-shield="true">
          <div class="light-card__controls-inner">
            ${controlsContentMarkup}
          </div>
        </div>
      ` : "";
        const powerAnimationRemaining = powerAnimationState && this._powerTransition ? Math.max(0, this._powerTransition.endsAt - now) : 0;
        const powerAnimationDelay = powerAnimationState && this._powerTransition ? -clamp(now - Number(this._powerTransition.startedAt || now), 0, animations.powerDuration) : 0;
        const controlsAnimationRemaining = controlsAnimationState && this._controlsTransition ? Math.max(0, this._controlsTransition.endsAt - now) : 0;
        const controlsAnimationDelay = controlsAnimationState && this._controlsTransition ? -clamp(now - Number(this._controlsTransition.startedAt || now), 0, animations.controlsDuration) : 0;
        const brightnessFillAnimationRemaining = shouldAnimateBrightnessFill ? brightnessFillDuration : 0;
        const shouldCleanupAfterAnimation = Boolean(powerAnimationRemaining || controlsAnimationRemaining || brightnessFillAnimationRemaining);
        const cleanupDelay = shouldCleanupAfterAnimation ? Math.max(powerAnimationRemaining, controlsAnimationRemaining, brightnessFillAnimationRemaining) + 40 : 0;
        if (isOn && showDetailedControls && currentControlsMarkup) {
          this._lastControlsMarkup = currentControlsMarkup;
        } else if (isOn && !showDetailedControls && controlsAnimationState !== "leaving") {
          this._lastControlsMarkup = "";
        } else if (!isOn && controlsAnimationState !== "leaving") {
          this._lastControlsMarkup = "";
        }
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --light-card-content-duration: ${animations.enabled ? contentEntranceDuration : 0}ms;
          display: block;
          width: 100%;
        }

        * {
          box-sizing: border-box;
        }

        ha-card.light-card {
          --light-card-controls-max-height: 420px;
          --light-card-controls-gap: calc(${styles.card.gap} + 4px);
          --light-card-controls-duration: ${animations.controlsDuration}ms;
          --light-card-mode-duration: ${Math.max(100, Math.round(animations.modeSwitchDuration / 2))}ms;
          --light-card-mode-shell-height: ${styles.slider_wrap_height};
          --light-card-power-duration: ${animations.powerDuration}ms;
          --light-card-power-delay: ${powerAnimationDelay}ms;
          --light-card-controls-delay: ${controlsAnimationDelay}ms;
          --light-card-brightness-fill-delay: ${brightnessFillDelay}ms;
          --light-card-brightness-fill-duration: ${brightnessFillDuration}ms;
          --light-card-brightness-empty-duration: ${animations.controlsDuration}ms;
          --light-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          background: ${isOn ? onCardBackground : styles.card.background};
          border: ${styles.card.border};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${isOn ? `${styles.card.box_shadow}, ${onCardShadow}` : styles.card.box_shadow};
          display: block;
          isolation: isolate;
          overflow: hidden;
          padding: ${styles.card.padding};
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .light-card.is-off,
        .light-card.is-on {
          cursor: pointer;
        }

        .light-card--compact.is-off {
          align-items: center;
          display: flex;
          min-height: 100%;
        }

        .light-card--mini {
          align-items: center;
          display: flex;
          justify-content: center;
          min-height: 100%;
        }

        .light-card::before {
          background: ${isOn ? "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)" : "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)"};
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .light-card::after {
          background:
            radial-gradient(circle at 18% 20%, color-mix(in srgb, ${accentColor} 10%, transparent) 0%, color-mix(in srgb, ${accentColor} 4%, transparent) 48%, transparent 86%),
            radial-gradient(ellipse 85% 70% at 86% 108%, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, transparent 66%),
            linear-gradient(145deg, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, color-mix(in srgb, ${accentColor} 5%, transparent) 48%, transparent 82%);
          content: "";
          inset: 0;
          opacity: ${isOn ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .light-card--powering-up {
          animation: light-card-power-up var(--light-card-power-duration) cubic-bezier(0.24, 0.82, 0.25, 1) var(--light-card-power-delay) both;
        }

        .light-card--powering-down {
          animation: light-card-power-down var(--light-card-power-duration) cubic-bezier(0.32, 0, 0.24, 1) var(--light-card-power-delay) both;
        }

        .light-card--powering-up::after {
          animation: light-card-power-glow-in var(--light-card-power-duration) cubic-bezier(0.24, 0.82, 0.25, 1) var(--light-card-power-delay) both;
        }

        .light-card--powering-down::after {
          animation: light-card-power-glow-out var(--light-card-power-duration) cubic-bezier(0.32, 0, 0.24, 1) var(--light-card-power-delay) both;
        }

        .light-card__content {
          display: grid;
          gap: 0;
          position: relative;
          z-index: 1;
        }

        .light-card__content--entering {
          animation: light-card-fade-up var(--light-card-content-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .light-card--mini .light-card__content {
          align-content: center;
          justify-items: center;
          min-height: 100%;
          width: 100%;
        }

        .light-card--compact.is-off .light-card__content {
          align-content: center;
          min-height: 100%;
          width: 100%;
        }

        .light-card__hero {
          align-items: center;
          display: grid;
          gap: 12px;
          grid-template-columns: ${styles.icon.size} minmax(0, 1fr);
          min-width: 0;
        }

        .light-card--mini:not(.light-card--with-copy) .light-card__hero {
          gap: 0;
          grid-template-columns: 1fr;
          justify-items: center;
        }

        .light-card--mini.light-card--with-copy .light-card__hero,
        .light-card--compact .light-card__hero {
          gap: 10px;
          grid-template-columns: ${styles.icon.size} minmax(0, 1fr);
          justify-items: start;
        }

        .light-card--compact.is-off .light-card__hero {
          align-content: center;
        }

        .light-card--compact.is-off:not(.light-card--with-copy) .light-card__hero {
          gap: 0;
        }

        .light-card__icon,
        .light-card__brightness-preset,
        .light-card__temperature-preset,
        .light-card__color-preset {
          align-items: center;
          appearance: none;
          border: 0;
          border-radius: 999px;
          cursor: pointer;
          display: inline-flex;
          justify-content: center;
          line-height: 0;
          padding: 0;
          position: relative;
        }

        .light-card__icon {
          background: ${isOn ? `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))` : "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"};
          border: 0 solid transparent;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          color: ${lightIconColor};
          cursor: pointer;
          height: ${styles.icon.size};
          justify-self: start;
          width: ${styles.icon.size};
        }

        .light-card--mini .light-card__icon {
          height: min(${styles.icon.size}, calc(100vw - 48px));
          width: min(${styles.icon.size}, calc(100vw - 48px));
        }

        .light-card__icon > ha-icon {
          --mdc-icon-size: calc(${styles.icon.size} * 0.46);
          align-items: center;
          color: ${lightIconColor};
          display: inline-flex;
          height: calc(${styles.icon.size} * 0.46);
          justify-content: center;
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${styles.icon.size} * 0.46);
          z-index: 1;
        }

        .light-card__picture {
          border-radius: inherit;
          height: 100%;
          inset: 0;
          object-fit: cover;
          pointer-events: none;
          position: absolute;
          width: 100%;
        }

        .light-card__unavailable-badge {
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

        .light-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .light-card__copy {
          display: grid;
          gap: 6px;
          min-width: 0;
        }

        .light-card__copy-header {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: space-between;
          min-width: 0;
          width: 100%;
        }

        .light-card--compact .light-card__copy {
          min-width: 0;
          width: 100%;
        }

        .light-card--compact .light-card__copy-header {
          justify-content: space-between;
          width: 100%;
        }

        .light-card__title {
          color: var(--primary-text-color);
          flex: 1 1 auto;
          font-size: ${styles.title_size};
          font-weight: 700;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .light-card__chips {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-end;
          margin-left: auto;
          min-width: 0;
        }

        .light-card__chips--below {
          justify-content: flex-start;
          margin-left: 0;
        }

        .light-card--compact .light-card__chips {
          justify-content: flex-end;
        }

        .light-card__chip {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: ${styles.chip_font_size};
          font-variant-numeric: tabular-nums;
          font-weight: 650;
          line-height: 1;
          min-height: ${styles.chip_height};
          padding: ${styles.chip_padding};
        }

        .light-card__chip--state {
          color: var(--primary-text-color);
        }

        .light-card__active-chip-shell {
          backface-visibility: hidden;
          display: inline-flex;
          overflow: hidden;
          transform-origin: right center;
        }

        .light-card__active-chip-inner {
          backface-visibility: hidden;
          display: inline-flex;
          opacity: 1;
          transform: none;
          transform-origin: right center;
        }

        .light-card__active-chip-shell--collapsing .light-card__active-chip-inner {
          animation: light-card-mode-chip-out var(--light-card-mode-duration) cubic-bezier(0.38, 0, 0.24, 1) both;
        }

        .light-card__active-chip-shell--expanding .light-card__active-chip-inner {
          animation: light-card-mode-chip-in var(--light-card-mode-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .light-card__section {
          display: grid;
          gap: 10px;
        }

        .light-card__controls-shell {
          backface-visibility: hidden;
          display: grid;
          grid-template-rows: 1fr;
          margin-top: var(--light-card-controls-gap);
          max-height: 320px;
          overflow: visible;
        }

        .light-card__controls-inner {
          backface-visibility: hidden;
          display: grid;
          gap: 10px;
          min-height: 0;
          overflow: visible;
        }

        .light-card__mode-panel {
          align-items: center;
          backface-visibility: hidden;
          display: grid;
          min-height: var(--light-card-mode-shell-height);
          overflow: visible;
          width: 100%;
        }

        .light-card__mode-panel:has(.light-card__mode-panel-inner--collapsing),
        .light-card__mode-panel:has(.light-card__mode-panel-inner--expanding) {
          overflow: hidden;
        }

        .light-card__mode-panel-inner {
          backface-visibility: hidden;
          display: grid;
          opacity: 1;
          transform: none;
          width: 100%;
        }

        .light-card__mode-panel-inner--horizontal.light-card__mode-panel-inner--collapsing {
          animation: light-card-mode-slider-out-horizontal var(--light-card-mode-duration) cubic-bezier(0.38, 0, 0.24, 1) both;
          pointer-events: none;
          transform-origin: right center;
        }

        .light-card__mode-panel-inner--horizontal.light-card__mode-panel-inner--expanding {
          animation: light-card-mode-slider-in-horizontal var(--light-card-mode-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
          pointer-events: none;
          transform-origin: right center;
        }

        .light-card__mode-panel-inner--vertical.light-card__mode-panel-inner--collapsing {
          animation: light-card-mode-slider-out-vertical var(--light-card-mode-duration) cubic-bezier(0.38, 0, 0.24, 1) both;
          pointer-events: none;
          transform-origin: center;
        }

        .light-card__mode-panel-inner--vertical.light-card__mode-panel-inner--expanding {
          animation: light-card-mode-slider-in-vertical var(--light-card-mode-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
          pointer-events: none;
          transform-origin: center;
        }

        .light-card__controls-shell--entering,
        .light-card__controls-shell--leaving {
          will-change: grid-template-rows, max-height, margin-top, opacity;
        }

        .light-card__controls-shell--entering {
          animation: light-card-controls-expand var(--light-card-controls-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--light-card-controls-delay) both;
          overflow: hidden;
          transform-origin: top;
        }

        .light-card__controls-shell--entering .light-card__controls-inner {
          animation: light-card-controls-content-in var(--light-card-controls-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--light-card-controls-delay) both;
          overflow: hidden;
          transform-origin: top;
        }

        .light-card__controls-shell--leaving {
          animation: light-card-controls-collapse var(--light-card-controls-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--light-card-controls-delay) both;
          pointer-events: none;
          transform-origin: top;
        }

        .light-card__controls-shell--leaving .light-card__controls-inner {
          animation: light-card-controls-content-out var(--light-card-controls-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--light-card-controls-delay) both;
          overflow: hidden;
          transform-origin: top;
        }

        .light-card__section-header {
          align-items: center;
          color: var(--secondary-text-color);
          display: flex;
          font-size: 12px;
          font-weight: 600;
          justify-content: space-between;
          min-width: 0;
        }

        .light-card__section-value {
          color: var(--primary-text-color);
          font-variant-numeric: tabular-nums;
        }

        .light-card__slider-wrap {
          --light-card-slider-track-h: max(28px, ${styles.slider_height});
          --light-card-slider-input-height: max(44px, var(--light-card-slider-thumb-size));
          --light-card-slider-thumb-size: calc(${styles.slider_thumb_size} + 12px);
          align-items: center;
          background: transparent;
          border: 0;
          border-radius: 999px;
          display: grid;
          min-height: ${styles.slider_wrap_height};
          padding: 0;
        }

        .light-card__slider-shell {
          min-width: 0;
          overflow: visible;
          position: relative;
          width: 100%;
        }

        .light-card__slider-track {
          border-radius: 999px;
          height: var(--light-card-slider-track-h);
          left: 0;
          pointer-events: none;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
        }

        .light-card__slider-thumb {
          background: linear-gradient(180deg, #ffffff 0%, #f3f5f8 100%);
          border: 0;
          border-radius: 999px;
          box-shadow:
            0 2px 8px rgba(0, 0, 0, 0.28),
            0 0 0 1px rgba(0, 0, 0, 0.08);
          display: block;
          height: calc(var(--light-card-slider-track-h) - 6px);
          pointer-events: none;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%) scale(1);
          transition: left 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
          width: calc(var(--light-card-slider-track-h) - 6px);
          z-index: 2;
        }

        .light-card__slider-thumb[data-light-control="brightness"] {
          left: calc(
            (var(--light-card-slider-track-h) / 2) +
            ((100% - var(--light-card-slider-track-h)) * (var(--brightness, ${brightnessPercent}) / 100))
          );
        }

        .light-card__slider-shell.is-dragging .light-card__slider-thumb {
          transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 140ms ease;
        }

        .light-card__slider-shell.is-dragging .light-card__slider-thumb,
        .light-card__slider-shell:hover .light-card__slider-thumb {
          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.32),
            0 0 0 2px rgba(255, 255, 255, 0.22);
          transform: translate(-50%, -50%) scale(1.1);
        }

        .light-card__slider-thumb[data-light-control="temperature"],
        .light-card__slider-thumb[data-light-control="color"] {
          box-shadow:
            0 3px 10px rgba(0, 0, 0, 0.34),
            0 0 0 2px rgba(0, 0, 0, 0.16);
        }

        .light-card__slider-thumb[data-light-control="temperature"] {
          left: calc(
            (var(--light-card-slider-track-h) / 2) +
            ((100% - var(--light-card-slider-track-h)) * (var(--temperature-progress, ${clamp(temperatureProgress, 0, 100)}) / 100))
          );
        }

        .light-card__slider-thumb[data-light-control="color"] {
          left: calc(
            (var(--light-card-slider-track-h) / 2) +
            ((100% - var(--light-card-slider-track-h)) * (var(--color-progress, ${clamp(colorProgress, 0, 100)}) / 100))
          );
        }

        .light-card__slider-track[data-light-control="brightness"] {
          background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
          box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.14);
          overflow: hidden;
        }

        .light-card__slider-track[data-light-control="brightness"]::before {
          background: ${resolvedBrightnessFill};
          border-radius: inherit;
          content: "";
          inset: 0 auto 0 0;
          position: absolute;
          transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: calc(
            var(--light-card-slider-track-h) +
            ((100% - var(--light-card-slider-track-h)) * (var(--brightness, ${brightnessPercent}) / 100))
          );
        }

        .light-card__slider-shell.is-dragging .light-card__slider-track[data-light-control="brightness"]::before {
          animation: none;
          transition: none;
        }

        .light-card__slider-shell.is-dragging .light-card__slider-thumb[data-light-control="brightness"] {
          animation: none;
        }

        .light-card__slider-shell--brightness-fill .light-card__slider-track[data-light-control="brightness"]::before {
          animation: light-card-brightness-fill var(--light-card-brightness-fill-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--light-card-brightness-fill-delay, 0ms) both;
        }

        .light-card__slider-shell--brightness-fill .light-card__slider-thumb[data-light-control="brightness"] {
          animation: light-card-brightness-thumb-fill var(--light-card-brightness-fill-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--light-card-brightness-fill-delay, 0ms) both;
        }

        .light-card__controls-shell--leaving .light-card__slider-track[data-light-control="brightness"]::before {
          animation: light-card-brightness-empty var(--light-card-brightness-empty-duration) cubic-bezier(0.38, 0, 0.24, 1) both;
        }

        .light-card__controls-shell--leaving .light-card__slider-thumb[data-light-control="brightness"] {
          animation: light-card-brightness-thumb-empty var(--light-card-brightness-empty-duration) cubic-bezier(0.38, 0, 0.24, 1) both;
        }

        .light-card__slider-track[data-light-control="temperature"] {
          background: ${temperatureTrackGradient};
        }

        .light-card__slider-track[data-light-control="color"] {
          background: linear-gradient(
            90deg,
            #ff4d6d 0%,
            #ff9f1c 17%,
            #ffe66d 33%,
            #4cd964 50%,
            #4dabf7 67%,
            #845ef7 83%,
            #ff4d6d 100%
          );
        }

        .light-card__slider-row {
          align-items: center;
          display: grid;
          gap: 10px;
          grid-template-columns: minmax(0, 1fr) auto;
          padding-inline: 4px;
        }

        .light-card__mode-actions {
          display: flex;
          gap: 10px;
        }

        .light-card__mode-button {
          -webkit-backdrop-filter: blur(18px);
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
          height: ${styles.control.size};
          justify-content: center;
          line-height: 0;
          min-width: ${styles.control.size};
          padding: 0;
          position: relative;
          transform: scale(1);
          transform-origin: center;
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background 160ms ease, box-shadow 160ms ease;
          width: ${styles.control.size};
        }

        .light-card__mode-button:hover:not(:disabled) {
          transform: translateY(-1px);
        }

        .light-card__mode-button ha-icon {
          --mdc-icon-size: 20px;
          align-items: center;
          display: inline-flex;
          justify-content: center;
        }

        .light-card__mode-button:disabled {
          cursor: default;
          opacity: 0.58;
        }

        :is(
          .light-card__icon,
          .light-card__mode-button,
          .light-card__brightness-preset,
          .light-card__temperature-preset,
          .light-card__color-preset
        ) {
          transform: scale(1);
          transform-origin: center;
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        :is(
          .light-card__icon,
          .light-card__mode-button,
          .light-card__brightness-preset,
          .light-card__temperature-preset,
          .light-card__color-preset
        ):active:not(:disabled),
        :is(
          .light-card__icon,
          .light-card__mode-button,
          .light-card__brightness-preset,
          .light-card__temperature-preset,
          .light-card__color-preset
        ).is-pressing:not(:disabled) {
          animation: light-card-button-bounce var(--light-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .light-card__slider {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          box-sizing: border-box;
          cursor: pointer;
          display: block;
          height: var(--light-card-slider-input-height);
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
          width: 100%;
          z-index: 1;
        }

        .light-card__slider::-webkit-slider-runnable-track {
          background: transparent;
          border-radius: 999px;
          height: ${styles.slider_height};
        }

        .light-card__slider::-moz-range-progress {
          background: transparent;
          border: 0;
          height: ${styles.slider_height};
        }

        .light-card__slider::-moz-range-track {
          background: transparent;
          border: 0;
          border-radius: 999px;
          height: ${styles.slider_height};
        }

        .light-card__slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          border-radius: 50%;
          box-shadow: none;
          box-sizing: border-box;
          cursor: pointer;
          height: ${styles.slider_thumb_size};
          margin-top: calc((${styles.slider_height} - ${styles.slider_thumb_size}) / 2);
          width: ${styles.slider_thumb_size};
        }

        .light-card__slider::-moz-range-thumb {
          background: transparent;
          border: 0;
          border-radius: 50%;
          box-shadow: none;
          box-sizing: border-box;
          cursor: pointer;
          height: ${styles.slider_thumb_size};
          width: ${styles.slider_thumb_size};
        }

        .light-card__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .light-card__brightness-preset,
        .light-card__temperature-preset {
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 6px 16px rgba(0, 0, 0, 0.13);
          color: var(--primary-text-color);
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          height: 34px;
          min-width: 48px;
          padding: 0 13px;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .light-card__brightness-preset:hover,
        .light-card__temperature-preset:hover {
          transform: translateY(-1px);
        }

        .light-card__brightness-preset.is-active,
        .light-card__temperature-preset.is-active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 8px 20px color-mix(in srgb, ${accentColor} 20%, rgba(0, 0, 0, 0.14));
          color: ${styles.control.accent_color};
        }

        .light-card__color-preset {
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          height: 32px;
          width: 32px;
        }

        .light-card__color-preset::after {
          background: var(--swatch-color);
          border-radius: inherit;
          content: "";
          inset: 5px;
          position: absolute;
        }

        @keyframes light-card-power-up {
          0% {
            background: ${styles.card.background};
            box-shadow: ${styles.card.box_shadow};
            transform: scale(0.994);
          }
          55% {
            background: linear-gradient(135deg, color-mix(in srgb, ${accentColor} 26%, transparent) 0%, color-mix(in srgb, ${accentColor} 14%, transparent) 52%, transparent 100%), ${styles.card.background};
            box-shadow: ${styles.card.box_shadow}, 0 12px 26px color-mix(in srgb, ${accentColor} 12%, rgba(0, 0, 0, 0.16));
            transform: scale(1);
          }
          100% {
            background: ${onCardBackground};
            box-shadow: ${styles.card.box_shadow}, ${onCardShadow};
            transform: scale(1);
          }
        }

        @keyframes light-card-power-down {
          0% {
            background: ${onCardBackground};
            box-shadow: ${styles.card.box_shadow}, ${onCardShadow};
            transform: scale(1);
          }
          100% {
            background: ${styles.card.background};
            box-shadow: ${styles.card.box_shadow};
            transform: scale(1);
          }
        }

        @keyframes light-card-power-glow-in {
          0% {
            opacity: 0;
          }
          45% {
            opacity: 1;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes light-card-power-glow-out {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes light-card-brightness-fill {
          0% {
            width: var(--light-card-slider-track-h);
          }
          100% {
            width: calc(
              var(--light-card-slider-track-h) +
              ((100% - var(--light-card-slider-track-h)) * (var(--brightness-target, var(--brightness, ${brightnessPercent})) / 100))
            );
          }
        }

        @keyframes light-card-brightness-empty {
          100% {
            width: var(--light-card-slider-track-h);
          }
        }

        @keyframes light-card-brightness-thumb-fill {
          0% {
            left: calc(var(--light-card-slider-track-h) / 2);
          }
          100% {
            left: calc(
              (var(--light-card-slider-track-h) / 2) +
              ((100% - var(--light-card-slider-track-h)) * (var(--brightness-target, var(--brightness, ${brightnessPercent})) / 100))
            );
          }
        }

        @keyframes light-card-brightness-thumb-empty {
          100% {
            left: calc(var(--light-card-slider-track-h) / 2);
          }
        }

        @keyframes light-card-controls-expand {
          0% {
            grid-template-rows: 0fr;
            max-height: 0;
            margin-top: 0;
            opacity: 0;
          }
          100% {
            grid-template-rows: 1fr;
            max-height: 320px;
            margin-top: var(--light-card-controls-gap);
            opacity: 1;
          }
        }

        @keyframes light-card-controls-collapse {
          0% {
            grid-template-rows: 1fr;
            max-height: 320px;
            margin-top: var(--light-card-controls-gap);
            opacity: 1;
          }
          100% {
            grid-template-rows: 0fr;
            max-height: 0;
            margin-top: 0;
            opacity: 0;
          }
        }

        @keyframes light-card-controls-content-in {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes light-card-controls-content-out {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -5px, 0) scale(0.985);
          }
        }

        @keyframes light-card-mode-slider-out-horizontal {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -4px, 0) scale(0.96);
          }
        }

        @keyframes light-card-mode-slider-in-horizontal {
          0% {
            opacity: 0;
            transform: translate3d(0, 4px, 0) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes light-card-mode-slider-out-vertical {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -4px, 0) scale(0.96);
          }
        }

        @keyframes light-card-mode-slider-in-vertical {
          0% {
            opacity: 0;
            transform: translate3d(0, 4px, 0) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes light-card-mode-chip-out {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0.9);
          }
        }

        @keyframes light-card-mode-chip-in {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes light-card-button-bounce {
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

        @keyframes light-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        ${animations.enabled ? "" : `
        .light-card,
        .light-card::after,
        .light-card__controls-shell,
        .light-card__controls-inner,
        .light-card__mode-panel,
        .light-card__mode-panel-inner,
        .light-card__mode-actions,
        .light-card__active-chip-inner,
        .light-card__icon,
        .light-card__mode-button,
        .light-card__brightness-preset,
        .light-card__temperature-preset,
        .light-card__color-preset,
        .light-card__slider-thumb,
        .light-card * {
          animation: none !important;
          transition: none !important;
        }
        `}

        @media (prefers-reduced-motion: reduce) {
          .light-card,
          .light-card::after,
          .light-card__controls-shell,
          .light-card__controls-inner,
          .light-card__mode-panel,
          .light-card__mode-panel-inner,
          .light-card__mode-actions,
          .light-card__active-chip-inner,
          .light-card__icon,
          .light-card__mode-button,
          .light-card__brightness-preset,
          .light-card__temperature-preset,
          .light-card__color-preset,
          .light-card__slider-thumb {
            animation: none !important;
            transition: none !important;
          }
        }

        @media (max-width: 420px) {
          .light-card__hero {
            grid-template-columns: 50px minmax(0, 1fr);
          }

          .light-card--compact .light-card__hero,
          .light-card--mini.light-card--with-copy .light-card__hero {
            grid-template-columns: 50px minmax(0, 1fr);
            justify-items: start;
          }

          .light-card__icon {
            height: 50px;
            width: 50px;
          }
        }
      ${card_focus_default}
      </style>
      <ha-card
        class="light-card ${isOn ? "is-on" : "is-off"} ${isCompactLayout ? "light-card--compact" : ""} ${isMiniLayout ? "light-card--mini" : ""} ${showCopyBlock ? "light-card--with-copy" : ""} ${powerAnimationState ? `light-card--${powerAnimationState}` : ""}"
        data-light-action="body" role="button" tabindex="0"
        style="--accent-color:${escapeHtml(accentColor)};"
      >
        <div class="light-card__content ${shouldAnimateEntrance ? "light-card__content--entering" : ""}">
          <div class="light-card__hero">
            <button
              type="button"
              class="light-card__icon"
              data-light-action="icon"
              aria-label="${escapeHtml(window.NodaliaI18n?.translateCommonAria?.(this._hass, config.language ?? "auto", "togglePower", "Turn on or off") || "Turn on or off")}"
            >
              ${entityPicture ? `<img class="light-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="light-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            ${showCopyBlock ? `
                <div class="light-card__copy">
                  <div class="light-card__copy-header">
                    ${showTitle ? `<div class="light-card__title">${escapeHtml(title)}</div>` : ""}
                    ${hasHeaderChips ? `<div class="light-card__chips">${stateChipHeaderMarkup}${activeValueChipHeaderMarkup}${controlsPanelToggleMarkup}</div>` : ""}
                  </div>
                  ${hasBelowChips ? `<div class="light-card__chips light-card__chips--below">${stateChipBelowMarkup}${activeValueChipBelowMarkup}</div>` : ""}
                </div>
              ` : ""}
          </div>
          ${controlsShellMarkup}
        </div>
      </ha-card>
    `;
        this._lastRenderedIsOn = isOn;
        this._lastRenderedShowDetailedControls = showDetailedControls;
        this._lastRenderSignature = this._getRenderSignature(state);
        if (shouldCleanupAfterAnimation) {
          this._scheduleAnimationCleanup(cleanupDelay);
        } else if (this._animationCleanupTimer) {
          window.clearTimeout(this._animationCleanupTimer);
          this._animationCleanupTimer = 0;
        }
        if (shouldAnimateEntrance) {
          this._scheduleEntranceAnimationReset(contentEntranceDuration + 120);
        }
      }
    }
    _lazyNodaliaLightCard = NodaliaLightCard;
    return NodaliaLightCard;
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

  // src/cards/light/light-editor.ts
  var _lazyNodaliaLightCardEditor;
  function loadNodaliaLightCardEditor() {
    if (_lazyNodaliaLightCardEditor) {
      return _lazyNodaliaLightCardEditor;
    }
    class NodaliaLightCardEditor extends HTMLElement {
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
        return window.NodaliaUtils.editorFilteredStatesSignature?.(hass, this._config?.language, (id) => id.startsWith("light.")) ?? "";
      }
      _getLightEntityOptions() {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => entityId.startsWith("light.")).map(([entityId, state]) => {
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
          case "color":
            return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
          case "csv": {
            const values = arrayFromCsv(input.value).map((value) => Number(value)).filter((value) => Number.isFinite(value)).map((value) => clamp(Math.round(value), 1, 100));
            return values.length ? values : void 0;
          }
          case "number": {
            const numericValue = parseFiniteNumericValue(input.value);
            return numericValue !== null ? Math.round(numericValue) : void 0;
          }
          case "csv_string": {
            const values = String(input.value || "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
            return values.length ? values : void 0;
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
        switch (toggleButton.dataset.editorToggle) {
          case "tap_actions":
            this._showTapActionsSection = !this._showTapActionsSection;
            this._render();
            break;
          case "styles":
            this._showStyleSection = !this._showStyleSection;
            this._render();
            break;
          case "animations":
            this._showAnimationSection = !this._showAnimationSection;
            this._render();
            break;
          default:
            break;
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
        const inputType = options.type || "text";
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const min = options.min !== void 0 ? `min="${escapeHtml(String(options.min))}"` : "";
        const max = options.max !== void 0 ? `max="${escapeHtml(String(options.max))}"` : "";
        const step = options.step !== void 0 ? `step="${escapeHtml(String(options.step))}"` : "";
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
          ${min}
          ${max}
          ${step}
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
      _renderSelectField(label, field, value, selectOptions, layout = {}) {
        const tLabel = this._editorLabel(label);
        const fullClass = layout.fullWidth ? " editor-field--full" : "";
        return `
      <label class="editor-field${fullClass}">
        <span>${escapeHtml(tLabel)}</span>
        <select data-field="${escapeHtml(field)}">
          ${selectOptions.map((option) => `
              <option value="${escapeHtml(option.value)}" ${String(value) === String(option.value) ? "selected" : ""}>
                ${escapeHtml(this._editorLabel(option.label))}
              </option>
            `).join("")}
        </select>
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
      _renderLightEntityField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="light-entity"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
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
      _mountLightEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, {
            includeDomains: ["light"],
            allowCustomEntity: true,
            entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("light.")
          });
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { entity: { domain: "light" } } });
        } else {
          control = document.createElement("select");
          this._getLightEntityOptions().forEach((option) => {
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
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const haptics = isObject(config.haptics) ? config.haptics : DEFAULT_CONFIG.haptics;
        const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
        const hapticStyle = haptics.style || "medium";
        const phLightName = this._editorLabel("ed.light.name_placeholder");
        const tapAction = config.tap_action || "toggle";
        const iconTapAction = config.icon_tap_action || "toggle";
        const showIconTapService = iconTapAction === "service";
        const showCardTapService = tapAction === "service";
        const holdAction = config.hold_action || "none";
        const iconHoldSelect = String(config.icon_hold_action ?? "").trim();
        const showCardHoldService = holdAction === "service";
        const showIconHoldService = iconHoldSelect === "service" || iconHoldSelect === "" && holdAction === "service";
        const showTapServiceSecurity = showIconTapService || showCardTapService || showCardHoldService || showIconHoldService;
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.general_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderLightEntityField("ed.light.light_entity", "entity", config.entity, {
          placeholder: "light.salon",
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:lightbulb",
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: phLightName,
          fullWidth: true
        })}
            ${this._renderCheckboxField("ed.entity.show_entity_picture", "show_entity_picture", config.show_entity_picture === true)}
            ${this._renderTextField("ed.entity.entity_picture", "entity_picture", config.entity_picture, {
          placeholder: "/local/light.png",
          fullWidth: true
        })}
            ${this._renderTextField(
          "ed.light.quick_brightness",
          "quick_brightness",
          Array.isArray(config.quick_brightness) ? config.quick_brightness.join(", ") : "",
          {
            valueType: "csv",
            placeholder: this._editorLabel("ed.light.quick_brightness_placeholder"),
            fullWidth: true
          }
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.visibility_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.vacuum.layout_narrow",
          "compact_layout_mode",
          config.compact_layout_mode || "auto",
          [
            { value: "auto", label: "ed.vacuum.layout_auto" },
            { value: "always", label: "ed.vacuum.layout_always" },
            { value: "never", label: "ed.vacuum.layout_never" }
          ]
        )}
            ${this._renderCheckboxField("ed.light.show_state_bubble", "show_state", config.show_state === true)}
            ${this._renderSelectField(
          "ed.light.state_position_label",
          "state_position",
          config.state_position || "right",
          [
            { value: "right", label: "ed.entity.state_right" },
            { value: "below", label: "ed.entity.state_below" }
          ]
        )}
            ${this._renderCheckboxField("ed.light.show_brightness", "show_brightness", config.show_brightness !== false)}
            ${this._renderCheckboxField("ed.light.slider_mode_buttons", "show_slider_mode_buttons", config.show_slider_mode_buttons !== false)}
            ${this._renderCheckboxField("ed.light.show_quick_brightness", "show_quick_brightness", config.show_quick_brightness !== false)}
            ${this._renderCheckboxField("ed.light.show_quick_temperature_presets", "show_quick_temperature_presets", config.show_quick_temperature_presets === true)}
            ${this._renderCheckboxField("ed.light.show_quick_color_presets", "show_quick_color_presets", config.show_quick_color_presets === true)}
            ${this._renderCheckboxField("ed.light.show_color_controls", "show_color_controls", config.show_color_controls !== false)}
            ${this._renderCheckboxField("ed.light.show_temperature_controls", "show_temperature_controls", config.show_temperature_controls !== false)}
            ${this._renderCheckboxField("ed.light.auto_expand_controls", "auto_expand", config.auto_expand !== false)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.light.color_presets_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.color_presets_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${[0, 1, 2, 3].map(
          (slotIndex) => `
              <div class="editor-field--full" style="display: flex; flex-direction: column; gap: 10px; padding-top: 4px;">
                <div class="editor-section__hint" style="margin: 0; font-weight: 600;">
                  ${escapeHtml(this._editorLabel(`ed.light.color_preset_slot_${slotIndex + 1}_title`))}
                </div>
                ${this._renderTextField(
            "ed.light.color_preset_slot_label",
            `color_presets.${slotIndex}.label`,
            String(config.color_presets?.[slotIndex]?.label ?? "").trim(),
            {
              placeholder: this._editorLabel("ed.light.color_preset_slot_label_placeholder"),
              fullWidth: true
            }
          )}
                ${this._renderColorField(
            "ed.light.color_preset_slot_color",
            `color_presets.${slotIndex}.color`,
            config.color_presets?.[slotIndex]?.color,
            { fallbackValue: getEditorColorFallbackValue(`color_presets.${slotIndex}.color`) }
          )}
              </div>
            `
        ).join("")}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.light.tap_actions_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.tap_actions_section_hint"))}</div>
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
          "ed.light.icon_tap_action",
          "icon_tap_action",
          iconTapAction,
          [
            { value: "auto", label: "ed.entity.tap_auto" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "none", label: "ed.entity.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.light.card_tap_action",
          "tap_action",
          tapAction,
          [
            { value: "auto", label: "ed.entity.tap_auto" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "none", label: "ed.entity.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${showIconTapService ? `
                  ${this._renderTextField("ed.entity.tap_service_field", "icon_tap_service", config.icon_tap_service, {
          placeholder: "light.turn_on",
          fullWidth: true
        })}
                  ${this._renderTextareaField("ed.entity.tap_service_data_json", "icon_tap_service_data", config.icon_tap_service_data, {
          placeholder: '{"brightness_pct": 50}'
        })}
                ` : ""}
            ${showCardTapService ? `
                  ${this._renderTextField("ed.entity.tap_service_field", "tap_service", config.tap_service, {
          placeholder: "light.turn_on",
          fullWidth: true
        })}
                  ${this._renderTextareaField("ed.entity.tap_service_data_json", "tap_service_data", config.tap_service_data, {
          placeholder: '{"brightness_pct": 70}'
        })}
                ` : ""}
            ${showTapServiceSecurity ? `
                  ${this._renderCheckboxField(
          "ed.entity.security_strict",
          "security.strict_service_actions",
          config.security?.strict_service_actions !== false
        )}
                  ${config.security?.strict_service_actions !== false ? this._renderTextField(
          "ed.entity.allowed_services_csv",
          "security.allowed_services",
          Array.isArray(config.security?.allowed_services) ? config.security.allowed_services.join(", ") : "",
          {
            placeholder: "browser_mod.javascript, light.turn_on",
            valueType: "csv_string",
            fullWidth: true
          }
        ) : ""}
                ` : ""}
            ${iconTapAction === "url" ? `
                  ${this._renderTextField("ed.entity.tap_url_field", "icon_tap_url", config.icon_tap_url, {
          placeholder: "https://example.com",
          fullWidth: true
        })}
                  ${this._renderCheckboxField("ed.entity.tap_new_tab", "icon_tap_new_tab", config.icon_tap_new_tab === true)}
                ` : ""}
            ${tapAction === "url" ? `
                  ${this._renderTextField("ed.entity.tap_url_field", "tap_url", config.tap_url, {
          placeholder: "https://example.com",
          fullWidth: true
        })}
                  ${this._renderCheckboxField("ed.entity.tap_new_tab", "tap_new_tab", config.tap_new_tab === true)}
                ` : ""}
            <div class="editor-section__hint editor-field--full" style="margin-top: 8px;">${escapeHtml(this._editorLabel("ed.light.hold_actions_section_hint"))}</div>
            ${this._renderSelectField(
          "ed.light.icon_hold_action",
          "icon_hold_action",
          iconHoldSelect,
          [
            { value: "", label: "ed.entity.icon_hold_inherit" },
            { value: "auto", label: "ed.entity.tap_auto" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "none", label: "ed.entity.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.light.card_hold_action",
          "hold_action",
          holdAction,
          [
            { value: "auto", label: "ed.entity.tap_auto" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "none", label: "ed.entity.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${showIconHoldService ? `
                  ${this._renderTextField("ed.entity.hold_service_field", "icon_hold_service", config.icon_hold_service, {
          placeholder: "light.turn_on",
          fullWidth: true
        })}
                  ${this._renderTextareaField("ed.entity.hold_service_data_json", "icon_hold_service_data", config.icon_hold_service_data, {
          placeholder: '{"brightness_pct": 50}'
        })}
                ` : ""}
            ${showCardHoldService ? `
                  ${this._renderTextField("ed.entity.hold_service_field", "hold_service", config.hold_service, {
          placeholder: "light.turn_on",
          fullWidth: true
        })}
                  ${this._renderTextareaField("ed.entity.hold_service_data_json", "hold_service_data", config.hold_service_data, {
          placeholder: '{"brightness_pct": 70}'
        })}
                ` : ""}
            ${iconHoldSelect === "url" || iconHoldSelect === "" && holdAction === "url" ? `
                  ${this._renderTextField("ed.entity.hold_url_field", "icon_hold_url", config.icon_hold_url, {
          placeholder: "https://example.com",
          fullWidth: true
        })}
                  ${this._renderCheckboxField("ed.entity.hold_new_tab", "icon_hold_new_tab", config.icon_hold_new_tab === true)}
                ` : ""}
            ${holdAction === "url" ? `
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
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.haptics_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.vacuum.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.vacuum.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderCheckboxField("ed.haptics.slider_brightness", "haptics.scrolls.brightness", scrolls.brightness !== false)}
            ${this._renderCheckboxField("ed.haptics.slider_temperature", "haptics.scrolls.temperature", scrolls.temperature !== false)}
            ${this._renderCheckboxField("ed.haptics.slider_color", "haptics.scrolls.color", scrolls.color !== false)}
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.animations_section_hint"))}</div>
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
                  ${this._renderCheckboxField("ed.vacuum.enable_animations", "animations.enabled", config.animations.enabled !== false)}
                  ${this._renderCheckboxField("ed.light.mode_switch_horizontal", "animations.mode_switch_horizontal", config.animations.mode_switch_horizontal !== false)}
                  ${this._renderTextField("ed.light.anim_power_ms", "animations.power_duration", config.animations.power_duration, {
          type: "number",
          valueType: "number",
          min: 120,
          max: 4e3,
          step: 10
        })}
                  ${this._renderTextField("ed.light.anim_controls_ms", "animations.controls_duration", config.animations.controls_duration, {
          type: "number",
          valueType: "number",
          min: 120,
          max: 2400,
          step: 10
        })}
                  ${this._renderTextField("ed.light.anim_mode_switch_ms", "animations.mode_switch_duration", config.animations.mode_switch_duration, {
          type: "number",
          valueType: "number",
          min: 120,
          max: 2400,
          step: 10
        })}
                  ${this._renderTextField("ed.vacuum.button_bounce_ms", "animations.button_bounce_duration", config.animations.button_bounce_duration, {
          type: "number",
          valueType: "number",
          min: 120,
          max: 1200,
          step: 10
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.styles_section_hint"))}</div>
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
                  ${this._renderColorField("ed.entity.style_card_bg", "styles.card.background", config.styles.card.background)}
                  ${this._renderTextField("ed.entity.style_card_border", "styles.card.border", config.styles.card.border)}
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
                  ${this._renderTextField("ed.entity.style_card_shadow", "styles.card.box_shadow", config.styles.card.box_shadow)}
                  ${this._renderTextField("ed.entity.style_card_padding", "styles.card.padding", config.styles.card.padding)}
                  ${this._renderTextField("ed.entity.style_card_gap", "styles.card.gap", config.styles.card.gap)}
                  ${this._renderTextField("ed.entity.style_main_button_size", "styles.icon.size", config.styles.icon.size)}
                  ${this._renderColorField("ed.entity.style_icon_off", "styles.icon.off_color", config.styles.icon.off_color)}
                  ${this._renderTextField("ed.vacuum.style_button_size", "styles.control.size", config.styles.control.size)}
                  ${this._renderColorField("ed.entity.style_accent_bg", "styles.control.accent_background", config.styles.control.accent_background)}
                  ${this._renderColorField("ed.entity.style_accent_color", "styles.control.accent_color", config.styles.control.accent_color)}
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
                  ${this._renderTextField("ed.light.slider_wrap_height", "styles.slider_wrap_height", config.styles.slider_wrap_height)}
                  ${this._renderTextField("ed.light.slider_height", "styles.slider_height", config.styles.slider_height)}
                  ${this._renderTextField("ed.light.slider_thumb_size", "styles.slider_thumb_size", config.styles.slider_thumb_size)}
                  ${this._renderColorField("ed.light.slider_color", "styles.slider_color", config.styles.slider_color)}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="light-entity"]').forEach((host) => this._mountLightEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
          control.addEventListener("value-changed", this._onShadowValueChanged);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaLightCardEditor = NodaliaLightCardEditor;
    return NodaliaLightCardEditor;
  }

  // src/cards/light/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaLightCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaLightCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Light Card",
    description: "Tarjeta de luz con estilo Nodalia, presets y editor visual.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_LIGHT__ = publicApi;
})();
