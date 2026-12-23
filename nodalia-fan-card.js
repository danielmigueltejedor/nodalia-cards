/* Generated from src/cards/fan. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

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
  function getCircularLayoutDialModel(value, min = 0, max = 100) {
    const safeMin = Number.isFinite(Number(min)) ? Number(min) : 0;
    const safeMax = Number.isFinite(Number(max)) && Number(max) > safeMin ? Number(max) : Math.max(100, safeMin + 1);
    const safeValue = clampGeometryValue(Number.isFinite(Number(value)) ? Number(value) : safeMin, safeMin, safeMax);
    const ratio = clampGeometryValue((safeValue - safeMin) / (safeMax - safeMin), 0, 1);
    const angle = CIRCULAR_LAYOUT_DIAL_START_ANGLE + ratio * CIRCULAR_LAYOUT_DIAL_SWEEP;
    const radians = angle * (Math.PI / 180);
    const markerRadius = 86;
    return {
      progress: Number((ratio * 75).toFixed(3)),
      markerLeft: Number(((120 + Math.cos(radians) * markerRadius) / 240 * 100).toFixed(3)),
      markerTop: Number(((120 + Math.sin(radians) * markerRadius) / 240 * 100).toFixed(3))
    };
  }
  function getCircularLayoutDialValueFromPoint(dial, clientX, clientY, range, step, fallbackValue = null, geometry = null) {
    const rect = geometry || dial?.getBoundingClientRect?.();
    const safeMin = Number.isFinite(Number(range?.min)) ? Number(range?.min) : 0;
    const safeMax = Number.isFinite(Number(range?.max)) && Number(range?.max) > safeMin ? Number(range?.max) : Math.max(100, safeMin + 1);
    if (!rect?.width || !rect?.height) {
      return Number.isFinite(Number(fallbackValue)) ? Number(fallbackValue) : safeMin;
    }
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const distance = Math.sqrt(dx ** 2 + dy ** 2);
    const outerRadius = Math.min(rect.width, rect.height) / 2;
    const innerDeadZone = outerRadius * 0.42;
    if (distance < innerDeadZone && Number.isFinite(Number(fallbackValue))) {
      return Number(fallbackValue);
    }
    const angle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
    let normalizedAngle = angle < 0 ? angle + 360 : angle;
    const gapStart = CIRCULAR_LAYOUT_DIAL_END_ANGLE % 360;
    const gapEnd = CIRCULAR_LAYOUT_DIAL_START_ANGLE;
    if (normalizedAngle > gapStart && normalizedAngle < gapEnd && Number.isFinite(Number(fallbackValue))) {
      return Number(fallbackValue);
    }
    if (normalizedAngle < CIRCULAR_LAYOUT_DIAL_START_ANGLE) {
      normalizedAngle += 360;
    }
    normalizedAngle = clampGeometryValue(normalizedAngle, CIRCULAR_LAYOUT_DIAL_START_ANGLE, CIRCULAR_LAYOUT_DIAL_END_ANGLE);
    const ratio = (normalizedAngle - CIRCULAR_LAYOUT_DIAL_START_ANGLE) / CIRCULAR_LAYOUT_DIAL_SWEEP;
    const rawValue = safeMin + (safeMax - safeMin) * ratio;
    const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
    const rounded = safeMin + Math.round((rawValue - safeMin) / safeStep) * safeStep;
    return clampGeometryValue(rounded, safeMin, safeMax);
  }

  // src/cards/fan/fan-constants.ts
  var CARD_TAG = "nodalia-fan-card";
  var EDITOR_TAG = "nodalia-fan-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var OPTIMISTIC_TOGGLE_TIMEOUT = 3200;
  var OPTIMISTIC_VISUAL_SETTLE_MS = 420;
  var FAN_MEMORY_STORAGE_KEY = "nodalia-fan-card:last-visual-state:v1";
  var ALLOWED_DOUBLE_TAP_ACTIONS = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/fan/fan-runtime.ts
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
  function normalizeControlList(value) {
    const values = Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : [];
    return values.map((item) => String(item || "").trim()).filter(Boolean);
  }
  function migrateControlIconOffColor(iconStyles, canonicalOffColor) {
    if (!window.NodaliaUtils.isObject(iconStyles)) return;
    const raw = String(iconStyles.off_color ?? "").trim();
    if (/^var\(\s*--state-inactive-color/i.test(raw)) iconStyles.off_color = canonicalOffColor;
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
  var ALLOWED_ACTIONS = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);
  function normalizeControlActions(config, rawConfig, doubleTap = false) {
    const utils2 = window.NodaliaUtils;
    const source = utils2.isObject(rawConfig) ? rawConfig : {};
    const serialize = (value) => utils2.isObject(value) ? JSON.stringify(value) : String(value ?? "").trim();
    for (const fields of doubleTap ? FIELDS : FIELDS.slice(0, 4)) {
      utils2.applyCardTapActionField?.(config, fields, source[fields.actionKey] ?? config[fields.actionKey], fields.fallback);
      const action = String(config[fields.actionKey] ?? "").trim().toLowerCase();
      config[fields.actionKey] = ALLOWED_ACTIONS.has(action) ? action : fields.fallback;
      config[fields.serviceKey] = String(config[fields.serviceKey] ?? "").trim();
      config[fields.serviceDataKey] = serialize(config[fields.serviceDataKey]);
      config[fields.serviceTargetKey] = serialize(config[fields.serviceTargetKey]);
      config[fields.urlKey] = String(config[fields.urlKey] ?? "").trim();
      config[fields.navigationKey] = String(config[fields.navigationKey] ?? "").trim();
      config[fields.newTabKey] = config[fields.newTabKey] === true;
      if (config[fields.actionKey] === "navigate" && !config[fields.navigationKey] && config[fields.urlKey]) {
        config[fields.navigationKey] = config[fields.urlKey];
      }
    }
  }

  // src/cards/fan/fan-config.ts
  var sanitizeCssValue = window.NodaliaUtils.sanitizeCssValue.bind(window.NodaliaUtils);
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    layout: "compact",
    icon: "",
    entity_picture: "",
    show_entity_picture: false,
    show_state: false,
    show_percentage_chip: true,
    show_mode_chip: true,
    show_slider: true,
    show_oscillation: true,
    show_preset_modes: true,
    hidden_preset_modes: [],
    compact_layout_mode: "auto",
    tap_action: "toggle",
    tap_service: "",
    tap_service_data: "",
    tap_service_target: "",
    tap_url: "",
    navigation_path: "",
    tap_new_tab: false,
    icon_tap_action: "",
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
    double_tap_action: "none",
    icon_double_tap_action: "",
    double_tap_service: "",
    double_tap_service_data: "",
    double_tap_service_target: "",
    double_tap_url: "",
    double_tap_navigation_path: "",
    double_tap_new_tab: false,
    icon_double_tap_service: "",
    icon_double_tap_service_data: "",
    icon_double_tap_service_target: "",
    icon_double_tap_url: "",
    icon_double_tap_navigation_path: "",
    icon_double_tap_new_tab: false,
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
        percentage: true
      }
    },
    animations: {
      enabled: true,
      icon_animation: true,
      power_duration: 600,
      controls_duration: 600,
      preset_duration: 800,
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
        size: "38px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)",
        on_color: "var(--info-color, #71c0ff)",
        off_color: "var(--primary-text-color)"
      },
      control: {
        size: "36px",
        accent_color: "var(--primary-text-color)",
        accent_background: "rgba(113, 192, 255, 0.2)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      title_size: "12px",
      slider_wrap_height: "44px",
      slider_height: "22px",
      slider_thumb_size: "22px",
      slider_color: "var(--info-color, #71c0ff)"
    }
  };
  var STUB_CONFIG = {
    entity: "fan.salon",
    name: "Salon"
  };
  function getSafeStyles(styles = DEFAULT_CONFIG.styles) {
    return normalizeControlStyles(styles, DEFAULT_CONFIG.styles);
  }
  function normalizeConfig(rawConfig = {}) {
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, rawConfig);
    const layout = normalizeTextKey(config.layout) === "circular" ? "circular" : "compact";
    const sourceStyles = isObject(config.styles) ? config.styles : {};
    migrateControlIconOffColor(sourceStyles.icon, DEFAULT_CONFIG.styles.icon.off_color);
    normalizeControlActions(config, rawConfig, true);
    const security = window.NodaliaUtils.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      layout,
      hidden_preset_modes: normalizeControlList(config.hidden_preset_modes),
      entity_picture: String(config.entity_picture ?? "").trim(),
      show_entity_picture: config.show_entity_picture === true,
      security,
      styles: getSafeStyles(config.styles)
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
  function fanSupportsPercentage(state) {
    const percentage = Number(state?.attributes?.percentage);
    const step = Number(state?.attributes?.percentage_step);
    return Number.isFinite(percentage) || Number.isFinite(step);
  }
  function fanSupportsOscillation(state) {
    return typeof state?.attributes?.oscillating === "boolean";
  }
  function fanPresetModes(state) {
    const modes = state?.attributes?.preset_modes;
    if (!Array.isArray(modes)) {
      return [];
    }
    return modes.map((mode) => String(mode || "").trim()).filter(Boolean);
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

  // src/cards/fan/fan-helpers.ts
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("off_color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("accent_background")) {
      return "rgba(113, 192, 255, 0.2)";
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
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function translatePresetLabel(value) {
    const normalized = normalizeTextKey(value);
    switch (normalized) {
      case "auto":
      case "automatic":
        return "Auto";
      case "smart":
      case "smart_mode":
        return "Smart";
      case "sleep":
      case "night":
        return "Night";
      case "breeze":
      case "natural":
      case "nature":
        return "Breeze";
      case "eco":
        return "Eco";
      case "turbo":
        return "Turbo";
      case "boost":
        return "Boost";
      case "low":
        return "Low";
      case "medium":
      case "mid":
        return "Medium";
      case "high":
        return "High";
      case "quiet":
      case "silent":
        return "Quiet";
      case "normal":
      case "balanced":
        return "Normal";
      default:
        return String(value ?? "");
    }
  }

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/shared/view-markup.ts
  function createMarkupElement(markup) {
    if (!markup || typeof document === "undefined") return null;
    const template = document.createElement("template");
    template.innerHTML = markup.trim();
    const node = template.content.firstElementChild;
    return node instanceof HTMLElement ? node : null;
  }

  // src/shared/device-state-memory.ts
  var isRecord2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function snapshotDeviceState(state) {
    return state ? { ...state, attributes: { ...state.attributes } } : null;
  }
  function readDeviceStateMemory(storageKey) {
    if (typeof window === "undefined") return {};
    try {
      const parsed = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
      return isRecord2(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }
  function readDeviceStateSnapshot(storageKey, entityId, memory) {
    if (!entityId) return null;
    const stored = (memory || readDeviceStateMemory(storageKey))[entityId];
    if (!isRecord2(stored) || !isRecord2(stored.attributes)) return null;
    const timestamp = typeof stored.last_changed === "string" ? stored.last_changed : (/* @__PURE__ */ new Date()).toISOString();
    return { entity_id: entityId, state: "on", attributes: { ...stored.attributes }, last_changed: timestamp, last_updated: timestamp };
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
  function waitForViewPanelAnimation(work, panel, callback, delay) {
    let done = false;
    let timer = 0;
    const cancel = () => {
      done = true;
      panel.removeEventListener("animationend", onEnd);
      window.clearTimeout(timer);
      work.timers.delete(timer);
      work.cancels.delete(cancel);
    };
    const finish = () => {
      if (!done) {
        cancel();
        callback();
      }
    };
    const onEnd = (event) => {
      if (event.target === panel) finish();
    };
    panel.addEventListener("animationend", onEnd);
    timer = scheduleViewFallback(work, finish, delay);
    work.cancels.add(cancel);
  }

  // src/cards/fan/fan-card.ts
  var _lazyNodaliaFanCard;
  function loadNodaliaFanCard() {
    if (_lazyNodaliaFanCard) {
      return _lazyNodaliaFanCard;
    }
    class NodaliaFanCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["fan"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        const state = suggestionState(hass, entityId);
        const on = suggestionIsOn(state);
        const percentage = fanSupportsPercentage(state);
        const oscillation = fanSupportsOscillation(state);
        const presets = fanPresetModes(state).length > 0;
        const suggestions = [
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["fan"],
            label: "Fan — Compact",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "compact",
              compact_layout_mode: "always",
              show_slider: false,
              show_oscillation: false,
              show_preset_modes: false
            })
          })
        ];
        if (on && percentage) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["fan"],
            label: "Fan — Speed",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "compact",
              compact_layout_mode: "never",
              show_slider: true,
              show_oscillation: oscillation,
              show_preset_modes: presets
            })
          }));
        } else if (on && (oscillation || presets)) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["fan"],
            label: "Fan — Controls",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "compact",
              compact_layout_mode: "never",
              show_slider: false,
              show_oscillation: oscillation,
              show_preset_modes: presets
            })
          }));
        }
        if (percentage) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["fan"],
            label: "Fan — Circular",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "circular",
              show_slider: true,
              show_oscillation: oscillation,
              show_preset_modes: presets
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
        this._resizeFrame = 0;
        this._panelWork = createViewAnimationWork();
        this._bounceFrames = /* @__PURE__ */ new Set();
        this._fallbackTimers = this._panelWork.timers;
        this._panelAnimationCancels = this._panelWork.cancels;
        this._optimisticToggle = null;
        this._optimisticToggleTimer = 0;
        this._optimisticVisualSettle = null;
        this._optimisticVisualSettleTimer = 0;
        this._lastKnownOnState = /* @__PURE__ */ new Map();
        this._draftPercentage = /* @__PURE__ */ new Map();
        this._presetPanelOpen = false;
        this._cardWidth = 0;
        this._isCompactLayout = false;
        this._activeSliderDrag = null;
        this._pendingRenderAfterDrag = false;
        this._skipNextSliderChange = null;
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._dragWindowListenersAttached = false;
        this._lastRenderSignature = "";
        this._lastEntityRevision = "";
        this._lastRenderedIsOn = null;
        this._lastRenderedPresetPanelVisible = false;
        this._lastControlsMarkup = "";
        this._lastPresetPanelMarkup = "";
        this._animationCleanupTimer = 0;
        this._powerTransition = null;
        this._controlsTransition = null;
        this._presetPanelTransition = null;
        this._suppressNextFanTap = false;
        this._resizeObserver = new ResizeObserver((entries) => {
          const entry = entries[0];
          (this._cardLayoutNotifier ?? (this._cardLayoutNotifier = createCardLayoutNotifier(this))).observe(entry);
          if (!entry) {
            return;
          }
          const nextWidth = Math.round(entry.contentRect?.width || this.clientWidth || 0);
          if (this._resizeFrame) window.cancelAnimationFrame(this._resizeFrame);
          this._resizeFrame = window.requestAnimationFrame(() => {
            this._resizeFrame = 0;
            if (!this.isConnected) return;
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
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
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
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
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
            if (path.some((node) => node instanceof HTMLInputElement && Boolean(node.dataset?.fanControl))) {
              return null;
            }
            if (window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
              return null;
            }
            const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.fanAction));
            const zone = actionButton?.dataset?.fanAction;
            return zone === "body" || zone === "icon" ? zone : null;
          },
          shouldBeginHold: (zone) => this._resolveFanHoldEffect(zone) !== "none",
          onHold: (zone) => {
            const effect = this._resolveFanHoldEffect(zone);
            if (effect === "none") {
              return;
            }
            this._triggerHaptic();
            this._executeFanHoldEffect(zone, effect);
          },
          markHoldConsumedClick: () => {
            this._suppressNextFanTap = true;
            window.NodaliaUtils?.cancelCardZoneTap?.(this);
          }
        }) : () => {
        };
      }
      connectedCallback() {
        this._detachHostHold?.reconnect?.();
        this._resizeObserver?.observe(this);
        this._scheduleOptimisticToggleTimeout();
        this._scheduleOptimisticVisualSettleTimeout();
      }
      disconnectedCallback() {
        this._detachHostHold?.();
        this._cardLayoutNotifier?.cancel();
        this._resizeObserver?.disconnect();
        if (this._resizeFrame) window.cancelAnimationFrame(this._resizeFrame);
        this._resizeFrame = 0;
        this._releaseViewWork();
        this._cancelSliderDrag(false);
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
        this._suppressNextFanTap = false;
        this._skipNextSliderChange = null;
        if (this._animationCleanupTimer) {
          window.clearTimeout(this._animationCleanupTimer);
          this._animationCleanupTimer = 0;
        }
        this._powerTransition = null;
        this._controlsTransition = null;
        this._presetPanelTransition = null;
        this._clearOptimisticToggleTimer();
        this._clearOptimisticVisualSettleTimer();
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      setConfig(config) {
        const previousEntity = this._config?.entity || "";
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        if (previousEntity !== this._config.entity) {
          this._releaseViewWork();
          this._cancelSliderDrag(false);
          window.NodaliaUtils?.cancelCardZoneTap?.(this);
          this._suppressNextFanTap = false;
          this._skipNextSliderChange = null;
          this._presetPanelOpen = false;
          this._draftPercentage.delete(previousEntity);
          this._lastKnownOnState.delete(previousEntity);
          this._clearOptimisticVisualSettle();
          this._clearOptimisticToggleState();
        }
        this._isCompactLayout = this._shouldUseCompactLayout(
          Math.round(this._cardWidth || this.clientWidth || 0)
        );
        this._lastRenderSignature = "";
        this._render();
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        if (this._hassContext && !sameHassContext(this._hassContext, context)) {
          this._releaseViewWork();
          this._cancelSliderDrag(false);
          this._clearOptimisticToggleState();
          this._clearOptimisticVisualSettle();
          this._draftPercentage.clear();
          this._lastKnownOnState.clear();
          this._lastEntityRevision = "";
          this._powerTransition = this._controlsTransition = this._presetPanelTransition = null;
          this._suppressNextFanTap = false;
          this._skipNextSliderChange = null;
          window.NodaliaUtils?.clearDeferTimers?.(this);
          window.NodaliaUtils?.cancelCardZoneTap?.(this);
          this._detachHostHold?.();
          if (this.isConnected) this._detachHostHold?.reconnect?.();
          this._lastRenderSignature = "";
        }
        this._hassContext = context;
        this._hass = hass;
        const entityId = this._config?.entity || "";
        if (entityId && this._draftPercentage.has(entityId) && !this._activeSliderDrag) {
          this._syncDraftWithState();
        }
        const actualState = this._getActualState();
        const entityRevision = entityId && actualState ? `${entityId}:${actualState.state}:${actualState.last_updated || actualState.last_changed || ""}` : "";
        const revisionUnchanged = Boolean(entityRevision && entityRevision === this._lastEntityRevision);
        if (entityRevision) {
          this._lastEntityRevision = entityRevision;
        }
        const hasPendingOptimistic = Boolean(this._optimisticToggle || this._optimisticVisualSettle);
        let nextSignature = this._getRenderSignature();
        const signatureUnchanged = Boolean(
          this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature
        );
        if (signatureUnchanged && !hasPendingOptimistic) {
          return;
        }
        let visualSettleChanged = false;
        if (!revisionUnchanged || hasPendingOptimistic) {
          visualSettleChanged = this._syncOptimisticVisualSettle(actualState);
        }
        const hadOptimisticToggle = Boolean(this._optimisticToggle);
        if (!revisionUnchanged || hasPendingOptimistic) {
          this._syncOptimisticToggleState(actualState);
          this._syncLastKnownOnState(actualState);
        }
        nextSignature = this._getRenderSignature();
        const optimisticJustConfirmed = hadOptimisticToggle && !this._optimisticToggle;
        if (signatureUnchanged && !optimisticJustConfirmed && !visualSettleChanged && this._shouldSkipRenderForUnchangedSignature()) {
          return;
        }
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature && !optimisticJustConfirmed && !this._optimisticToggle && !visualSettleChanged) {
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
        return this._config?.layout === "circular" ? 5 : 3;
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: this._config?.layout === "circular" ? 5 : 2,
          min_columns: this._config?.layout === "circular" ? 7 : 2
        };
      }
      _getRenderSignature(hass = this._hass) {
        const entityId = this._config?.entity || "";
        const actualState = entityId ? hass?.states?.[entityId] || null : null;
        const toggle = this._optimisticToggle;
        const pending = hass === this._hass && toggle && toggle.entityId === entityId && Date.now() < toggle.expiresAt && this._isFanToggleableState(actualState) && normalizeTextKey(actualState?.state) !== normalizeTextKey(toggle.expectedState);
        const state = pending ? this._composeOptimisticToggleState(actualState, toggle) : actualState;
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          entityId,
          String(state?.state || ""),
          String(attrs._nodalia_optimistic_toggle || ""),
          String(attrs.friendly_name || ""),
          String(attrs.icon || ""),
          this._config?.show_entity_picture === true,
          String(this._config?.entity_picture || attrs.entity_picture_local || attrs.entity_picture || ""),
          Number(attrs.percentage ?? -1),
          Number(attrs.percentage_step ?? -1),
          String(attrs.preset_mode || ""),
          Array.isArray(attrs.preset_modes) ? attrs.preset_modes.join("|") : "",
          String(attrs.oscillating ?? ""),
          String(attrs.direction || ""),
          String(this._config?.layout || "compact"),
          Boolean(this._isCompactLayout),
          Boolean(this._presetPanelOpen),
          `${String(this._config?.tap_action || "")}|${String(this._config?.icon_tap_action ?? "")}|${String(this._config?.tap_service || "")}|${String(this._config?.icon_tap_service || "")}`,
          `${String(this._config?.hold_action || "")}|${String(this._config?.icon_hold_action ?? "")}|${String(this._config?.hold_service || "")}|${String(this._config?.icon_hold_service || "")}`,
          `${String(this._config?.double_tap_action || "")}|${String(this._config?.icon_double_tap_action ?? "")}|${String(this._config?.double_tap_service || "")}|${String(this._config?.icon_double_tap_service || "")}`
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "fan:", values }]);
        }
        return values.join("::");
      }
      _getConfiguredGridColumns() {
        const numericColumns = Number(isObject(this._config.grid_options) ? this._config.grid_options.columns : void 0);
        return Number.isFinite(numericColumns) && numericColumns > 0 ? numericColumns : null;
      }
      _shouldUseCompactLayout(width = Math.round(this._cardWidth || this.clientWidth || 0)) {
        return window.NodaliaUtils.shouldUseCompactCardLayout({
          mode: this._config?.compact_layout_mode,
          width,
          gridColumns: this._getConfiguredGridColumns(),
          parentWidth: () => window.NodaliaUtils.resolveCompactLayoutParentWidth?.(this) || 0
        });
      }
      _triggerHaptic(style = void 0) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        if (!haptics.enabled) {
          return;
        }
        const hapticStyle = String(style || haptics.style || "medium");
        this.dispatchEvent(new CustomEvent("haptic", {
          bubbles: true,
          composed: true,
          detail: hapticStyle
        }));
        if (!haptics.fallback_vibrate || !navigator?.vibrate) {
          return;
        }
        const patterns = HAPTIC_PATTERNS;
        const vibration = patterns[hapticStyle];
        if (vibration) {
          navigator.vibrate(vibration);
        }
      }
      _getState() {
        const actualState = this._getActualState();
        const optimisticState = this._buildOptimisticToggleState(actualState);
        if (this._shouldUseOptimisticVisualSettle(actualState)) {
          return this._buildOptimisticVisualSettleState(actualState);
        }
        return optimisticState;
      }
      _getActualState(hass = this._hass) {
        return this._config?.entity ? hass?.states?.[this._config.entity] || null : null;
      }
      _getStoredFanMemory() {
        return readDeviceStateMemory(FAN_MEMORY_STORAGE_KEY);
      }
      _storeFanMemory(entityId, snapshot) {
        if (!entityId || !snapshot || typeof window === "undefined") {
          return;
        }
        try {
          const memory = this._getStoredFanMemory();
          memory[entityId] = {
            attributes: { ...snapshot.attributes || {} },
            last_changed: snapshot.last_changed || (/* @__PURE__ */ new Date()).toISOString()
          };
          window.localStorage.setItem(FAN_MEMORY_STORAGE_KEY, JSON.stringify(memory));
        } catch {
        }
      }
      _getStoredFanSnapshot(entityId) {
        return readDeviceStateSnapshot(FAN_MEMORY_STORAGE_KEY, entityId);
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
          this._storeFanMemory(entityId, snapshot);
          return;
        }
        const rememberedPercentage = Number(actualState.attributes?.percentage);
        if (Number.isFinite(rememberedPercentage) && rememberedPercentage > 0) {
          this._lastKnownOnState.set(entityId, {
            ...snapshot,
            state: "on"
          });
          this._storeFanMemory(entityId, snapshot);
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
        const stored = this._getStoredFanSnapshot(entityId);
        if (stored) {
          this._lastKnownOnState.set(entityId, stored);
        }
        return stored;
      }
      _startOptimisticVisualSettle(actualState, optimisticState) {
        const entityId = this._config?.entity || "";
        if (!entityId || !actualState || actualState.state !== "on" || !optimisticState) {
          this._clearOptimisticVisualSettle();
          return;
        }
        this._optimisticVisualSettle = {
          entityId,
          expiresAt: Date.now() + OPTIMISTIC_VISUAL_SETTLE_MS,
          stateSnapshot: snapshotDeviceState(optimisticState)
        };
        this._scheduleOptimisticVisualSettleTimeout();
      }
      _hasPublishedPercentage(actualState) {
        const percentage = Number(actualState?.attributes?.percentage);
        return Number.isFinite(percentage) && percentage > 0;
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
        if (this._hasPublishedPercentage(actualState)) {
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
        const entityId = this._config?.entity || "";
        const attrs = {
          ...actualState.attributes || {},
          ...snapshot.attributes || {}
        };
        if (entityId && this._draftPercentage.has(entityId)) {
          attrs.percentage = clamp(Math.round(Number(this._draftPercentage.get(entityId))), 0, 100);
        }
        return {
          ...actualState,
          attributes: attrs
        };
      }
      _clearOptimisticToggleTimer() {
        if (this._optimisticToggleTimer) {
          window.clearTimeout(this._optimisticToggleTimer);
          this._optimisticToggleTimer = 0;
        }
      }
      _clearOptimisticVisualSettleTimer() {
        if (this._optimisticVisualSettleTimer) {
          window.clearTimeout(this._optimisticVisualSettleTimer);
          this._optimisticVisualSettleTimer = 0;
        }
      }
      _clearOptimisticVisualSettle() {
        this._clearOptimisticVisualSettleTimer();
        this._optimisticVisualSettle = null;
      }
      _syncOptimisticVisualSettle(actualState = this._getActualState()) {
        const hadSettle = Boolean(this._optimisticVisualSettle);
        this._shouldUseOptimisticVisualSettle(actualState);
        const hasSettle = Boolean(this._optimisticVisualSettle);
        if (hasSettle) {
          this._scheduleOptimisticVisualSettleTimeout();
        } else {
          this._clearOptimisticVisualSettleTimer();
        }
        return hadSettle !== hasSettle;
      }
      _scheduleOptimisticVisualSettleTimeout() {
        this._clearOptimisticVisualSettleTimer();
        if (!this._optimisticVisualSettle || !this.isConnected || typeof window === "undefined") {
          return;
        }
        const remaining = Math.max(0, this._optimisticVisualSettle.expiresAt - Date.now());
        this._optimisticVisualSettleTimer = window.setTimeout(() => {
          this._optimisticVisualSettleTimer = 0;
          if (!this.isConnected) {
            return;
          }
          const nextActualState = this._getActualState();
          if (this._shouldUseOptimisticVisualSettle(nextActualState)) {
            this._scheduleOptimisticVisualSettleTimeout();
            return;
          }
          this._lastRenderSignature = "";
          if (this._activeSliderDrag) {
            this._pendingRenderAfterDrag = true;
            return;
          }
          this._render();
        }, remaining);
      }
      _clearOptimisticToggleState() {
        this._clearOptimisticToggleTimer();
        this._optimisticToggle = null;
      }
      _isOptimisticTogglePending(actualState = this._getActualState()) {
        const entityId = this._config?.entity || "";
        if (!entityId || !this._optimisticToggle || this._optimisticToggle.entityId !== entityId) {
          this._optimisticToggle = null;
          return false;
        }
        const actualKey = normalizeTextKey(actualState?.state);
        const expectedKey = normalizeTextKey(this._optimisticToggle.expectedState);
        if (!actualState || !this._isFanToggleableState(actualState) || actualKey === expectedKey) {
          this._optimisticToggle = null;
          return false;
        }
        if (Date.now() >= this._optimisticToggle.expiresAt) {
          this._optimisticToggle = null;
          return false;
        }
        return true;
      }
      _scheduleOptimisticToggleTimeout() {
        this._clearOptimisticToggleTimer();
        if (!this._optimisticToggle || !this.isConnected || typeof window === "undefined") {
          return;
        }
        const remaining = Math.max(0, this._optimisticToggle.expiresAt - Date.now());
        this._optimisticToggleTimer = window.setTimeout(() => {
          this._optimisticToggleTimer = 0;
          if (!this.isConnected) {
            return;
          }
          if (!this._isOptimisticTogglePending(this._getActualState())) {
            this._lastRenderSignature = "";
            this._render();
            return;
          }
          this._scheduleOptimisticToggleTimeout();
        }, remaining);
      }
      _startOptimisticToggle(expectedState, actualState = this._getActualState()) {
        const entityId = this._config?.entity || "";
        if (!entityId || !this._isFanToggleableState(actualState)) {
          return;
        }
        const turningOn = normalizeTextKey(expectedState) === "on";
        const snapshotSource = turningOn ? this._getLastKnownOnState(entityId) || actualState : actualState;
        this._clearOptimisticToggleState();
        this._clearOptimisticVisualSettle();
        this._optimisticToggle = {
          entityId,
          expectedState,
          expiresAt: Date.now() + OPTIMISTIC_TOGGLE_TIMEOUT,
          stateSnapshot: snapshotDeviceState(snapshotSource)
        };
        this._scheduleOptimisticToggleTimeout();
      }
      _composeOptimisticToggleState(actualState, toggle = this._optimisticToggle) {
        if (!toggle) {
          return actualState;
        }
        const turningOn = normalizeTextKey(toggle.expectedState) === "on";
        const snapshot = (turningOn ? this._getLastKnownOnState(toggle.entityId) || toggle.stateSnapshot : toggle.stateSnapshot) || actualState;
        if (!snapshot) {
          return actualState;
        }
        const entityId = toggle.entityId || this._config?.entity || "";
        const attrs = turningOn ? { ...actualState?.attributes || {}, ...snapshot.attributes || {} } : { ...snapshot.attributes || {}, ...actualState?.attributes || {} };
        if (entityId && this._draftPercentage.has(entityId)) {
          attrs.percentage = clamp(Math.round(Number(this._draftPercentage.get(entityId))), 0, 100);
        }
        return {
          ...snapshot,
          entity_id: snapshot.entity_id || actualState?.entity_id || entityId,
          state: toggle.expectedState,
          attributes: {
            ...attrs,
            _nodalia_optimistic_toggle: toggle.expectedState
          }
        };
      }
      _buildOptimisticToggleState(actualState = this._getActualState()) {
        if (!this._isOptimisticTogglePending(actualState)) {
          return actualState;
        }
        return this._composeOptimisticToggleState(actualState);
      }
      _syncOptimisticToggleState(actualState = this._getActualState()) {
        const toggle = this._optimisticToggle;
        if (!toggle) {
          return;
        }
        const optimisticDisplay = this._composeOptimisticToggleState(actualState, toggle);
        const stillPending = this._isOptimisticTogglePending(actualState);
        if (!stillPending) {
          if (actualState?.state === "on" && normalizeTextKey(toggle.expectedState) === "on") {
            this._startOptimisticVisualSettle(actualState, optimisticDisplay);
          }
          this._clearOptimisticToggleTimer();
          return;
        }
        this._scheduleOptimisticToggleTimeout();
      }
      _isOn(state = this._getState()) {
        const stateValue = String(state?.state || "").toLowerCase();
        return Boolean(state) && !["off", "unavailable", "unknown"].includes(stateValue);
      }
      _getFanName(state) {
        if (this._config?.name) {
          return this._config.name;
        }
        if (state?.attributes?.friendly_name) {
          return state.attributes.friendly_name;
        }
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.fan;
        return this._config.entity || (isObject(pack) ? pack.fallbackName : void 0) || "Fan";
      }
      _getFanIcon(state) {
        if (this._config?.icon) {
          return this._config.icon;
        }
        if (state?.attributes?.icon) {
          return state.attributes.icon;
        }
        return "mdi:fan";
      }
      _getEntityPicture(state) {
        if (this._config?.show_entity_picture !== true) {
          return "";
        }
        return String(
          this._config?.entity_picture || state?.attributes?.entity_picture_local || state?.attributes?.entity_picture || ""
        ).trim();
      }
      _getStateLabel(state) {
        const stateValue = normalizeTextKey(state?.state);
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.fan;
        const fanStrings = isObject(pack) ? pack : {};
        if (fanStrings?.[stateValue]) {
          return fanStrings[stateValue];
        }
        switch (stateValue) {
          case "off":
            return fanStrings?.off || "Off";
          case "on":
            return fanStrings?.on || "On";
          case "unavailable":
            return fanStrings?.unavailable || "Unavailable";
          case "unknown":
            return fanStrings?.unknown || "Unknown";
          default:
            return state?.state ? String(state.state) : fanStrings?.noState || "No state";
        }
      }
      _supportsPercentage(state) {
        return Number.isFinite(parseFiniteNumericValue(state?.attributes?.percentage)) || Number.isFinite(parseFiniteNumericValue(state?.attributes?.percentage_step));
      }
      _getPercentage(state) {
        const draft = this._draftPercentage.get(this._config?.entity);
        if (Number.isFinite(draft)) {
          return clamp(Number(draft), 0, 100);
        }
        const rawPercentage = parseFiniteNumericValue(state?.attributes?.percentage);
        if (rawPercentage !== null) {
          return clamp(Math.round(rawPercentage), 0, 100);
        }
        return this._isOn(state) ? 100 : 0;
      }
      _syncDraftWithState() {
        const state = this._getActualState();
        const entityId = this._config?.entity;
        if (!entityId || !state || !this._draftPercentage.has(entityId)) {
          return;
        }
        const actualPercentage = Number(state.attributes?.percentage);
        const draftPercentage = Number(this._draftPercentage.get(entityId));
        const configuredStep = Number(state.attributes?.percentage_step);
        const step = Number.isFinite(configuredStep) && configuredStep > 0 ? configuredStep : 1;
        const tolerance = Math.max(1, step / 2);
        if (Number.isFinite(actualPercentage) && Number.isFinite(draftPercentage) && Math.abs(actualPercentage - draftPercentage) <= tolerance) {
          this._draftPercentage.delete(entityId);
        }
      }
      _supportsOscillation(state) {
        return typeof state?.attributes?.oscillating === "boolean";
      }
      _isOscillating(state) {
        return state?.attributes?.oscillating === true;
      }
      _getPresetModes(state) {
        return Array.isArray(state?.attributes?.preset_modes) ? state.attributes.preset_modes.map((item) => String(item || "").trim()).filter(Boolean).filter((mode) => !this._isPresetModeHidden(mode)) : [];
      }
      _isPresetModeHidden(value) {
        const hiddenModes = Array.isArray(this._config?.hidden_preset_modes) ? this._config.hidden_preset_modes : [];
        const expectedKey = normalizeTextKey(value);
        return hiddenModes.some((item) => normalizeTextKey(item) === expectedKey);
      }
      _getCurrentPresetMode(state) {
        return state?.attributes?.preset_mode ? String(state.attributes.preset_mode) : "";
      }
      _getAccentColor(state) {
        const styles = getSafeStyles(this._config?.styles);
        return this._isOn(state) ? styles?.icon?.on_color || DEFAULT_CONFIG.styles.icon.on_color : styles?.icon?.off_color || DEFAULT_CONFIG.styles.icon.off_color;
      }
      _getAnimationSettings() {
        const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          iconAnimation: configuredAnimations.icon_animation !== false,
          powerDuration: clamp(Number(configuredAnimations.power_duration) || DEFAULT_CONFIG.animations.power_duration, 120, 4e3),
          controlsDuration: clamp(Number(configuredAnimations.controls_duration) || DEFAULT_CONFIG.animations.controls_duration, 120, 2400),
          presetDuration: clamp(Number(configuredAnimations.preset_duration) || DEFAULT_CONFIG.animations.preset_duration, 120, 2400),
          buttonBounceDuration: clamp(Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration, 120, 1200)
        };
      }
      _isTransitionAnimationActive(now = Date.now()) {
        return Boolean(
          this._powerTransition && this._powerTransition.endsAt > now || this._controlsTransition && this._controlsTransition.endsAt > now || this._presetPanelTransition && this._presetPanelTransition.endsAt > now
        );
      }
      _shouldSkipRenderForUnchangedSignature() {
        if (!this.shadowRoot?.firstChild) {
          return false;
        }
        if (this._activeSliderDrag) {
          this._pendingRenderAfterDrag = true;
          return true;
        }
        return Boolean(this._optimisticToggle && this._isTransitionAnimationActive());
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
          const shouldFinalizeRender = Boolean(
            this._powerTransition || this._controlsTransition || this._presetPanelTransition
          );
          this._powerTransition = null;
          this._controlsTransition = null;
          this._presetPanelTransition = null;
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
          this._scheduleFallback(done, animations.buttonBounceDuration + 40);
        }
      }
      _triggerRenderedButtonBounce(selector) {
        if (!selector || !this.shadowRoot || typeof window === "undefined") {
          return;
        }
        const generation = this._panelWork.generation;
        const frame = window.requestAnimationFrame(() => {
          this._bounceFrames.delete(frame);
          if (!this.isConnected || generation !== this._panelWork.generation) return;
          const button = this.shadowRoot?.querySelector(selector);
          if (!(button instanceof HTMLElement)) {
            return;
          }
          this._triggerButtonBounce(button);
        });
        this._bounceFrames.add(frame);
      }
      _setFanState(service, data = {}) {
        if (!this._hass || !this._config?.entity) {
          return;
        }
        invokeHassService(this, this._hass, "fan", service, {
          entity_id: this._config.entity,
          ...data
        });
      }
      _toggleFan(state) {
        const actualState = this._getActualState();
        const effectiveState = state || this._getState();
        const turnOff = this._isOn(effectiveState);
        this._startOptimisticToggle(turnOff ? "off" : "on", actualState);
        if (turnOff) {
          this._setFanState("turn_off");
          this._render();
          return;
        }
        this._setFanState("turn_on");
        this._render();
      }
      _isFanToggleableState(state) {
        const key = String(state?.state || "").trim().toLowerCase();
        return key === "on" || key === "off";
      }
      _resolveFanTapEffect(zone) {
        const bodyRaw = this._config?.tap_action ?? "toggle";
        const iconRaw = this._config?.icon_tap_action;
        const raw = zone === "icon" ? iconRaw === void 0 || iconRaw === null || String(iconRaw).trim() === "" ? bodyRaw : iconRaw : bodyRaw;
        let effect = String(raw || "toggle").trim().toLowerCase();
        const allowed = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);
        if (!allowed.has(effect)) {
          effect = "toggle";
        }
        if (effect === "auto") {
          const state = this._getState();
          return this._isFanToggleableState(state) ? "toggle" : "more-info";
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
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Fan Card", serviceValue);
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
        invokeHassService(this, this._hass, domain, service, payload, hasTarget ? target : null);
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
      _executeFanTapEffect(zone, effect) {
        const isIcon = zone === "icon";
        switch (effect) {
          case "toggle":
            this._toggleFan(this._getState());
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
            this._openConfiguredUrl(
              isIcon ? this._config?.icon_tap_url : this._config?.tap_url,
              isIcon ? this._config?.icon_tap_new_tab === true : this._config?.tap_new_tab === true
            );
            break;
          case "none":
          default:
            break;
        }
      }
      _resolveFanHoldEffect(zone) {
        const bodyRaw = this._config?.hold_action ?? "none";
        const iconRaw = this._config?.icon_hold_action;
        const raw = zone === "icon" ? iconRaw === void 0 || iconRaw === null || String(iconRaw).trim() === "" ? bodyRaw : iconRaw : bodyRaw;
        let effect = String(raw || "none").trim().toLowerCase();
        const allowed = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);
        if (!allowed.has(effect)) {
          effect = "none";
        }
        if (effect === "auto") {
          const state = this._getState();
          return this._isFanToggleableState(state) ? "toggle" : "more-info";
        }
        return effect;
      }
      _executeFanHoldEffect(zone, effect) {
        const isIcon = zone === "icon";
        switch (effect) {
          case "toggle":
            this._toggleFan(this._getState());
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
      _resolveFanDoubleTapEffect(zone) {
        const bodyRaw = this._config?.double_tap_action ?? "none";
        const iconRaw = this._config?.icon_double_tap_action;
        const raw = zone === "icon" ? iconRaw === void 0 || iconRaw === null || String(iconRaw).trim() === "" ? bodyRaw : iconRaw : bodyRaw;
        let effect = String(raw || "none").trim().toLowerCase();
        if (!ALLOWED_DOUBLE_TAP_ACTIONS.has(effect)) {
          effect = "none";
        }
        if (effect === "auto") {
          const state = this._getState();
          return this._isFanToggleableState(state) ? "toggle" : "more-info";
        }
        return effect;
      }
      _executeFanDoubleTapEffect(zone, effect) {
        const isIcon = zone === "icon";
        switch (effect) {
          case "toggle":
            this._toggleFan(this._getState());
            break;
          case "more-info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "service": {
            let service = isIcon ? this._config?.icon_double_tap_service : this._config?.double_tap_service;
            let data = isIcon ? this._config?.icon_double_tap_service_data : this._config?.double_tap_service_data;
            let target = isIcon ? this._config?.icon_double_tap_service_target : this._config?.double_tap_service_target;
            if (isIcon && !String(service || "").trim()) {
              service = this._config?.double_tap_service;
              data = this._config?.double_tap_service_data;
              target = this._config?.double_tap_service_target;
            }
            this._callConfiguredService(service, this._config?.entity, data, target);
            break;
          }
          case "navigate": {
            let path = isIcon ? this._config?.icon_double_tap_navigation_path : this._config?.double_tap_navigation_path;
            if (isIcon && !String(path || "").trim()) {
              path = this._config?.double_tap_navigation_path;
            }
            this._openConfiguredNavigation(path);
            break;
          }
          case "url": {
            let url = isIcon ? this._config?.icon_double_tap_url : this._config?.double_tap_url;
            let tab = isIcon ? this._config?.icon_double_tap_new_tab === true : this._config?.double_tap_new_tab === true;
            if (isIcon && !String(url || "").trim()) {
              url = this._config?.double_tap_url;
              tab = this._config?.double_tap_new_tab === true;
            }
            this._openConfiguredUrl(url, tab);
            break;
          }
          case "none":
          default:
            break;
        }
      }
      _commitPercentage(percent) {
        const nextValue = clamp(Math.round(Number(percent)), 0, 100);
        if (!Number.isFinite(nextValue)) {
          return;
        }
        this._setFanState("set_percentage", {
          percentage: nextValue
        });
      }
      _changePercentageBy(direction, state = this._getState()) {
        if (!state || !this._supportsPercentage(state)) {
          return;
        }
        const configuredStep = Number(state.attributes?.percentage_step);
        const step = Number.isFinite(configuredStep) && configuredStep > 0 ? configuredStep : 5;
        const current = this._getPercentage(state);
        const nextValue = clamp(current + Number(direction) * step, 0, 100);
        this._draftPercentage.set(this._config.entity, nextValue);
        this._updatePercentagePreview(nextValue);
        this._commitPercentage(nextValue);
      }
      _toggleOscillation(state) {
        if (!this._supportsOscillation(state)) {
          return;
        }
        this._setFanState("oscillate", {
          oscillating: !this._isOscillating(state)
        });
      }
      _commitPresetMode(mode) {
        if (!mode) {
          return;
        }
        this._setFanState("set_preset_mode", {
          preset_mode: mode
        });
      }
      _getPresetPanelMarkup(state = this._getState()) {
        const presetModes = this._config?.show_preset_modes !== false ? this._getPresetModes(state) : [];
        const currentPresetMode = this._getCurrentPresetMode(state);
        if (!presetModes.length) {
          return "";
        }
        return `
      <div class="fan-card__preset-panel">
        ${presetModes.map((mode) => `
            <button
              type="button"
              class="fan-card__preset ${normalizeTextKey(mode) === normalizeTextKey(currentPresetMode) ? "is-active" : ""}"
              data-fan-action="preset"
              data-mode="${escapeHtml(mode)}"
            >
              ${escapeHtml(translatePresetLabel(mode))}
            </button>
          `).join("")}
      </div>
    `;
      }
      _setPresetToggleButtonsState(isOpen) {
        this.shadowRoot?.querySelectorAll('[data-fan-action="toggle-preset-panel"]').forEach((button) => {
          if (button instanceof HTMLElement) {
            button.classList.toggle("fan-card__control--active", isOpen === true);
          }
        });
      }
      _scheduleFallback(callback, delay) {
        return scheduleViewFallback(this._panelWork, callback, delay);
      }
      _cancelPanelAnimations() {
        cancelViewPanelAnimations(this._panelWork);
      }
      _releaseViewWork() {
        this._bounceFrames.forEach((frame) => window.cancelAnimationFrame(frame));
        this._bounceFrames.clear();
        releaseViewAnimationWork(this._panelWork);
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      _waitForPanelAnimation(panel, callback, delay) {
        waitForViewPanelAnimation(this._panelWork, panel, callback, delay);
      }
      _setPresetPanelVisibility(isOpen, state = this._getState()) {
        this._cancelPanelAnimations();
        const generation = this._panelWork.generation;
        this._presetPanelOpen = isOpen === true;
        this._lastRenderedPresetPanelVisible = this._presetPanelOpen;
        this._setPresetToggleButtonsState(this._presetPanelOpen);
        const controlsInner = this.shadowRoot?.querySelector(".fan-card__controls-inner");
        const animations = this._getAnimationSettings();
        const panelMarkup = this._presetPanelOpen ? this._getPresetPanelMarkup(state) : "";
        if (panelMarkup) {
          this._lastPresetPanelMarkup = panelMarkup;
        }
        if (!controlsInner || !(controlsInner instanceof HTMLElement) || !state || !this._isOn(state)) {
          this._render();
          return;
        }
        const existingPanel = controlsInner.querySelector(".fan-card__preset-panel-shell");
        if (!animations.enabled) {
          if (existingPanel instanceof HTMLElement) {
            existingPanel.remove();
          }
          if (panelMarkup) {
            const panelNode = createMarkupElement(`
          <div class="fan-card__preset-panel-shell" data-panel-key="preset">
            <div class="fan-card__preset-panel-inner">
              ${panelMarkup}
            </div>
          </div>
        `);
            if (panelNode instanceof HTMLElement) {
              controlsInner.appendChild(panelNode);
              return;
            }
          }
          this._render();
          return;
        }
        const removePanel = (panel) => {
          if (!(panel instanceof HTMLElement)) {
            return;
          }
          panel.classList.remove("fan-card__preset-panel-shell--entering");
          panel.classList.add("fan-card__preset-panel-shell--leaving");
          const finalizeRemoval = () => {
            if (generation !== this._panelWork.generation || !this.isConnected) return;
            if (panel.isConnected) {
              panel.remove();
            }
          };
          this._waitForPanelAnimation(panel, finalizeRemoval, animations.presetDuration + 80);
        };
        const appendPanel = () => {
          if (!panelMarkup) {
            return;
          }
          const panelNode = createMarkupElement(`
        <div class="fan-card__preset-panel-shell fan-card__preset-panel-shell--entering" data-panel-key="preset">
          <div class="fan-card__preset-panel-inner">
            ${panelMarkup}
          </div>
        </div>
      `);
          if (!(panelNode instanceof HTMLElement)) {
            this._render();
            return;
          }
          controlsInner.appendChild(panelNode);
          const finalizeEnter = () => {
            if (generation === this._panelWork.generation && panelNode.isConnected) panelNode.classList.remove("fan-card__preset-panel-shell--entering");
          };
          this._waitForPanelAnimation(panelNode, finalizeEnter, animations.presetDuration + 80);
        };
        if (!this._presetPanelOpen) {
          if (existingPanel instanceof HTMLElement) {
            removePanel(existingPanel);
          }
          return;
        }
        if (!panelMarkup) {
          if (existingPanel instanceof HTMLElement) {
            removePanel(existingPanel);
          }
          return;
        }
        if (existingPanel instanceof HTMLElement) {
          existingPanel.remove();
        }
        appendPanel();
      }
      _updatePercentagePreview(value) {
        const nextValue = clamp(Number(value), 0, 100);
        const slider = this.shadowRoot?.querySelector('.fan-card__slider[data-fan-control="percentage"]');
        if (slider instanceof HTMLInputElement) {
          slider.style.setProperty("--percentage", String(nextValue));
          slider.closest(".fan-card__slider-shell")?.style.setProperty("--percentage", String(nextValue));
        }
        const dial = this.shadowRoot?.querySelector(".fan-card__circular-dial");
        if (dial instanceof HTMLElement) {
          const model = getCircularLayoutDialModel(nextValue, 0, 100);
          dial.style.setProperty("--circular-progress", String(model.progress));
          dial.style.setProperty("--circular-marker-left", `${model.markerLeft}%`);
          dial.style.setProperty("--circular-marker-top", `${model.markerTop}%`);
        }
        const chip = this.shadowRoot?.querySelector('[data-fan-chip="percentage"]');
        if (chip instanceof HTMLElement) {
          chip.textContent = `${Math.round(nextValue)}%`;
        }
      }
      _hapticOnSliderStep(steppedValue, { commit = false } = {}) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
        if (scrolls.percentage === false) {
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
      _applySliderValue(slider, value, options = {}) {
        const commit = options.commit === true;
        const nextValue = clamp(Number(value), 0, 100);
        const stepped = Math.round(nextValue);
        this._draftPercentage.set(this._config.entity, nextValue);
        this._updatePercentagePreview(nextValue);
        this._hapticOnSliderStep(stepped, { commit });
        if (commit) {
          this._commitPercentage(nextValue);
        }
      }
      _getCircularDialStep(state = this._getState()) {
        const configuredStep = Number(state?.attributes?.percentage_step);
        return Number.isFinite(configuredStep) && configuredStep > 0 ? configuredStep : 5;
      }
      _applyCircularDialValue(value, options = {}) {
        const commit = options.commit === true;
        const nextValue = clamp(Number(value), 0, 100);
        const stepped = Math.round(nextValue);
        this._draftPercentage.set(this._config.entity, nextValue);
        this._updatePercentagePreview(nextValue);
        this._hapticOnSliderStep(stepped, { commit });
        if (commit) {
          this._commitPercentage(nextValue);
        }
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        this._suppressNextFanTap = false;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset?.fanControl)
        );
        if (!this._activeSliderDrag && slider && (typeof event.button !== "number" || event.button === 0)) {
          this._startSliderDrag(slider, event.clientX, event, event.pointerId);
          return;
        }
        if (this._activeSliderDrag || typeof event.button === "number" && event.button !== 0) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.fanAction && node.dataset.fanAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("fan-card__circular-dial"));
        if (!dial || !this._supportsPercentage(this._getState())) {
          return;
        }
        this._startCircularDialDrag(dial, event.clientX, event.clientY, event, event.pointerId);
      }
      _queueSliderDragUpdate(slider, clientX, clientY = null) {
        const drag = this._activeSliderDrag;
        if (drag?.kind === "circular") {
          const nextValue2 = getCircularLayoutDialValueFromPoint(
            drag.dial,
            clientX,
            clientY ?? drag.lastClientY,
            drag.range,
            drag.step,
            drag.lastValue,
            drag.geometry
          );
          drag.lastValue = nextValue2;
          drag.lastClientY = clientY ?? drag.lastClientY;
          this._applyCircularDialValue(nextValue2, { commit: false });
          return;
        }
        if (!slider || drag?.kind !== "linear") return;
        const nextValue = getRangeValueFromGeometry(drag.geometry, slider.value, clientX);
        slider.value = String(nextValue);
        this._applySliderValue(slider, nextValue, { commit: false });
      }
      _startCircularDialDrag(dial, clientX, clientY, event = null, pointerId = null) {
        if (!(dial instanceof HTMLElement)) {
          return;
        }
        const state = this._getState();
        if (!state || !this._supportsPercentage(state)) {
          return;
        }
        const step = this._getCircularDialStep(state);
        const seedValue = this._getPercentage(state);
        this._activeSliderDrag = {
          kind: "circular",
          dial,
          geometry: dial.getBoundingClientRect(),
          range: { min: 0, max: 100 },
          step,
          pointerId,
          lastValue: seedValue,
          lastClientY: clientY,
          lastHapticValue: Math.round(seedValue)
        };
        dial.classList.add("is-dragging");
        this._attachWindowDragListeners();
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        const nextValue = getCircularLayoutDialValueFromPoint(
          dial,
          clientX,
          clientY,
          this._activeSliderDrag.range,
          step,
          seedValue,
          this._activeSliderDrag.geometry
        );
        this._activeSliderDrag.lastValue = nextValue;
        this._applyCircularDialValue(nextValue, { commit: false });
      }
      _startSliderDrag(slider, clientX, event = null, pointerId = null) {
        if (!slider) {
          return;
        }
        this._activeSliderDrag = {
          kind: "linear",
          pointerId,
          slider,
          geometry: getSliderDragGeometry(slider),
          lastHapticValue: Math.round(Number(slider.value))
        };
        slider.closest(".fan-card__slider-shell")?.classList.add("is-dragging");
        this._attachWindowDragListeners();
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        const nextValue = getRangeValueFromGeometry(this._activeSliderDrag.geometry, slider.value, clientX);
        slider.value = String(nextValue);
        this._applySliderValue(slider, nextValue, { commit: false });
      }
      _commitSliderDrag(clientX, event = null, pointerId = null, clientY = null) {
        const drag = this._activeSliderDrag;
        if (!drag) {
          return;
        }
        if (pointerId !== null && drag.pointerId !== pointerId) return;
        if (event) {
          event.preventDefault();
        }
        if (drag.kind === "circular") {
          const nextValue2 = getCircularLayoutDialValueFromPoint(
            drag.dial,
            clientX,
            clientY ?? drag.lastClientY,
            drag.range,
            drag.step,
            drag.lastValue,
            drag.geometry
          );
          drag.dial?.classList?.remove("is-dragging");
          this._applyCircularDialValue(nextValue2, { commit: true });
          this._activeSliderDrag = null;
          this._detachWindowDragListeners();
          this._suppressNextFanTap = true;
          if (this._pendingRenderAfterDrag) {
            this._pendingRenderAfterDrag = false;
            this._render();
          }
          return;
        }
        const nextValue = getRangeValueFromGeometry(drag.geometry, drag.slider.value, clientX);
        drag.slider.closest(".fan-card__slider-shell")?.classList.remove("is-dragging");
        drag.slider.value = String(nextValue);
        this._skipNextSliderChange = drag.slider;
        this._applySliderValue(drag.slider, nextValue, { commit: true });
        this._activeSliderDrag = null;
        this._detachWindowDragListeners();
        this._suppressNextFanTap = true;
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
      _onShadowMouseDown(event) {
        if (!(event instanceof MouseEvent)) return;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset?.fanControl)
        );
        if (!this._activeSliderDrag && slider && event.button === 0) {
          this._startSliderDrag(slider, event.clientX, event);
          return;
        }
        if (this._activeSliderDrag || event.button !== 0) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.fanAction && node.dataset.fanAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("fan-card__circular-dial"));
        if (!dial || !this._supportsPercentage(this._getState())) {
          return;
        }
        this._startCircularDialDrag(dial, event.clientX, event.clientY, event);
      }
      _onShadowTouchStart(event) {
        if (!(event instanceof TouchEvent)) return;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset?.fanControl)
        );
        if (!this._activeSliderDrag && slider && event.touches?.length) {
          this._startSliderDrag(slider, event.touches[0]?.clientX ?? 0, event);
          return;
        }
        if (this._activeSliderDrag || !event.touches?.length) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.fanAction && node.dataset.fanAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("fan-card__circular-dial"));
        if (!dial || !this._supportsPercentage(this._getState())) {
          return;
        }
        this._startCircularDialDrag(dial, event.touches[0]?.clientX ?? 0, event.touches[0]?.clientY ?? 0, event);
      }
      _onWindowPointerMove(event) {
        if (!(event instanceof PointerEvent)) return;
        const drag = this._activeSliderDrag;
        if (!drag || !Object.is(drag.pointerId, event.pointerId)) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(drag.slider, event.clientX, event.clientY);
      }
      _cancelSliderDrag(render = true) {
        const drag = this._activeSliderDrag;
        if (drag?.kind === "circular") drag.dial.classList.remove("is-dragging");
        else if (drag?.kind === "linear") drag.slider.closest(".fan-card__slider-shell")?.classList.remove("is-dragging");
        this._activeSliderDrag = null;
        this._detachWindowDragListeners();
        this._draftPercentage.delete(this._config.entity);
        this._skipNextSliderChange = drag?.kind === "linear" ? drag.slider : null;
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
        this._commitSliderDrag(event.clientX, event, event.pointerId, event.clientY);
      }
      _onWindowMouseMove(event) {
        if (!(event instanceof MouseEvent)) return;
        if (!this._activeSliderDrag || typeof event.buttons === "number" && (event.buttons & 1) === 0) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(this._activeSliderDrag.slider, event.clientX, event.clientY);
      }
      _onWindowMouseUp(event) {
        if (!(event instanceof MouseEvent)) return;
        if (!this._activeSliderDrag) {
          return;
        }
        this._commitSliderDrag(event.clientX, event, null, event.clientY);
      }
      _onWindowTouchMove(event) {
        if (!(event instanceof TouchEvent)) return;
        if (!this._activeSliderDrag || !event.touches?.length) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(
          this._activeSliderDrag.slider,
          event.touches[0]?.clientX ?? 0,
          event.touches[0]?.clientY ?? 0
        );
      }
      _onWindowTouchStartCapture(event) {
        if (!(event instanceof TouchEvent)) return;
        const drag = this._activeSliderDrag;
        if (!drag) {
          return;
        }
        const path = typeof event.composedPath === "function" ? event.composedPath() : [];
        if (drag.kind === "circular" ? path.includes(drag.dial) : path.includes(drag.slider)) {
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
        const touch = event.changedTouches?.[0];
        const clientX = touch?.clientX;
        if (clientX === void 0 || !Number.isFinite(clientX)) {
          this._cancelSliderDrag();
          return;
        }
        this._commitSliderDrag(clientX, event, null, touch?.clientY);
      }
      _attachWindowDragListeners() {
        if (this._dragWindowListenersAttached) {
          return;
        }
        this._dragWindowListenersAttached = true;
        window.addEventListener("pointermove", this._onWindowPointerMove);
        window.addEventListener("pointerup", this._onWindowPointerUp);
        window.addEventListener("pointercancel", this._onWindowPointerUp);
        if (typeof PointerEvent !== "function") {
          window.addEventListener("mousemove", this._onWindowMouseMove);
          window.addEventListener("mouseup", this._onWindowMouseUp);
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
        if (typeof PointerEvent !== "function") {
          window.removeEventListener("mousemove", this._onWindowMouseMove);
          window.removeEventListener("mouseup", this._onWindowMouseUp);
          window.removeEventListener("touchstart", this._onWindowTouchStartCapture, true);
          window.removeEventListener("touchmove", this._onWindowTouchMove);
          window.removeEventListener("touchend", this._onWindowTouchEnd);
          window.removeEventListener("touchcancel", this._onWindowTouchEnd);
        }
      }
      _onShadowInput(event) {
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset?.fanControl));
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
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset?.fanControl));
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
        this._suppressNextFanTap = false;
        const target = event.composedPath()[0];
        if (target instanceof HTMLElement && !(target instanceof HTMLButtonElement) && target.dataset.fanAction === "body") this._onShadowClick(event);
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const suppressTap = this._suppressNextFanTap;
        this._suppressNextFanTap = false;
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && Boolean(node.dataset?.fanControl)
        );
        if (slider) {
          return;
        }
        const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.fanAction));
        if (!actionButton) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const state = this._getState();
        const fanAction = actionButton.dataset.fanAction;
        if (fanAction === "body" || fanAction === "icon") {
          const zone = fanAction;
          if (zone === "body" && window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
            return;
          }
          if (suppressTap) {
            return;
          }
          const tapEffect = this._resolveFanTapEffect(zone);
          const doubleEffect = this._resolveFanDoubleTapEffect(zone);
          const runTap = () => {
            if (tapEffect === "none") {
              return;
            }
            this._triggerHaptic();
            this._executeFanTapEffect(zone, tapEffect);
          };
          const runDouble = () => {
            if (doubleEffect === "none") {
              return;
            }
            this._triggerHaptic();
            this._executeFanDoubleTapEffect(zone, doubleEffect);
          };
          if (doubleEffect !== "none" && typeof window.NodaliaUtils?.scheduleCardZoneTap === "function") {
            window.NodaliaUtils.scheduleCardZoneTap(this, { zone, onSingle: runTap, onDouble: runDouble });
            return;
          }
          runTap();
          return;
        }
        this._triggerHaptic();
        switch (fanAction) {
          case "decrease-percentage":
            this._triggerButtonBounce(actionButton);
            this._changePercentageBy(-1, state);
            break;
          case "increase-percentage":
            this._triggerButtonBounce(actionButton);
            this._changePercentageBy(1, state);
            break;
          case "oscillate":
            this._triggerButtonBounce(actionButton);
            this._toggleOscillation(state);
            break;
          case "toggle-preset-panel":
            this._triggerButtonBounce(actionButton);
            this._setPresetPanelVisibility(!this._presetPanelOpen, state);
            break;
          case "preset":
            this._triggerButtonBounce(actionButton);
            if (actionButton.dataset.mode) {
              this._commitPresetMode(actionButton.dataset.mode);
            }
            break;
          default:
            break;
        }
      }
      _fanCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.fan;
        const enPack = window.NodaliaI18n?.strings?.("en")?.fan;
        const raw = (isObject(pack) ? pack[key] : void 0) ?? (isObject(enPack) ? enPack[key] : void 0);
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _fanAria(key, fallback = "") {
        return window.NodaliaI18n?.translateFanAria?.(this._hass, this._config?.language ?? "auto", key, fallback) || fallback;
      }
      _renderEmptyState() {
        const title = escapeHtml(this._fanCardUi("emptyTitle", "Nodalia Fan Card"));
        const body = escapeHtml(
          this._fanCardUi("emptyBody", "Set `entity` to a `fan.*` entity to show this card.")
        );
        return `
      <ha-card class="fan-card fan-card--empty">
        <div class="fan-card__empty-title">${title}</div>
        <div class="fan-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _render() {
        this._cancelPanelAnimations();
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const styles = config.styles;
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          config.entity,
          { cardClass: "fan-card" }
        );
        if (entityGuard) {
          this.shadowRoot.innerHTML = entityGuard;
          return;
        }
        const state = this._getState();
        if (!state) {
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: (config || DEFAULT_CONFIG).styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        const isOn = this._isOn(state);
        const isCircularLayout = config.layout === "circular";
        const title = this._getFanName(state);
        const icon = this._getFanIcon(state);
        const entityPicture = this._getEntityPicture(state);
        const accentColor = this._getAccentColor(state);
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const darkenBubbleIconGlyph = isOn && Boolean(window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor));
        const showUnavailableBadge = isUnavailableState(state);
        const currentPercentage = this._getPercentage(state);
        const canSetPercentage = this._supportsPercentage(state);
        const supportsPercentage = config.show_slider !== false && canSetPercentage;
        const supportsOscillation = config.show_oscillation !== false && this._supportsOscillation(state);
        const presetModes = config.show_preset_modes !== false ? this._getPresetModes(state) : [];
        const currentPresetMode = this._getCurrentPresetMode(state);
        const translatedPresetMode = currentPresetMode ? translatePresetLabel(currentPresetMode) : "";
        const isCompactLayout = this._isCompactLayout;
        const hasSecondaryControls = isOn && (supportsOscillation || presetModes.length);
        const showCompactSecondary = hasSecondaryControls;
        const chips = [];
        const showTitle = true;
        const showCopyBlock = showTitle || config.show_state === true || isOn && (config.show_percentage_chip !== false && canSetPercentage || config.show_mode_chip !== false && translatedPresetMode);
        if (config.show_state === true) {
          chips.push(`<span class="fan-card__chip fan-card__chip--state">${escapeHtml(this._getStateLabel(state))}</span>`);
        }
        if (isOn && config.show_percentage_chip !== false && canSetPercentage) {
          chips.push(`<span class="fan-card__chip" data-fan-chip="percentage">${escapeHtml(`${Math.round(currentPercentage)}%`)}</span>`);
        }
        if (isOn && config.show_mode_chip !== false && translatedPresetMode) {
          chips.push(`<span class="fan-card__chip">${escapeHtml(translatedPresetMode)}</span>`);
        }
        if (!presetModes.length) {
          this._presetPanelOpen = false;
        }
        const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 54%, transparent 100%), ${styles.card.background}`;
        const onCardShadow = `0 12px 28px rgba(0, 0, 0, 0.14)`;
        const animations = this._getAnimationSettings();
        const now = Date.now();
        const wasOn = this._lastRenderedIsOn;
        const isPresetPanelVisible = Boolean(isOn && this._presetPanelOpen && presetModes.length);
        let powerAnimationState = "";
        let controlsAnimationState = "";
        let presetPanelAnimationState = "";
        if (!animations.enabled) {
          this._powerTransition = null;
          this._controlsTransition = null;
          this._presetPanelTransition = null;
        } else if (wasOn !== null && wasOn !== isOn) {
          powerAnimationState = isOn ? "powering-up" : "powering-down";
          this._powerTransition = {
            endsAt: now + animations.powerDuration,
            startedAt: now,
            state: powerAnimationState
          };
          if (supportsPercentage || hasSecondaryControls || this._lastControlsMarkup) {
            controlsAnimationState = isOn ? "entering" : "leaving";
            this._controlsTransition = {
              endsAt: now + animations.controlsDuration,
              startedAt: now,
              state: controlsAnimationState
            };
          } else {
            this._controlsTransition = null;
          }
          this._presetPanelTransition = null;
        } else {
          if (this._powerTransition && this._powerTransition.endsAt > now) {
            powerAnimationState = this._powerTransition.state;
          } else {
            this._powerTransition = null;
          }
          if (this._controlsTransition && this._controlsTransition.endsAt > now) {
            controlsAnimationState = this._controlsTransition.state;
          } else {
            this._controlsTransition = null;
          }
          if (isOn && wasOn === isOn && this._lastRenderedPresetPanelVisible !== isPresetPanelVisible) {
            presetPanelAnimationState = isPresetPanelVisible ? "entering" : "leaving";
            this._presetPanelTransition = {
              endsAt: now + animations.presetDuration,
              startedAt: now,
              state: presetPanelAnimationState
            };
          } else if (this._presetPanelTransition && this._presetPanelTransition.endsAt > now) {
            presetPanelAnimationState = this._presetPanelTransition.state;
          } else {
            this._presetPanelTransition = null;
          }
          if (!isOn) {
            this._presetPanelTransition = null;
          }
        }
        const shouldAnimatePercentageFill = animations.enabled && powerAnimationState === "powering-up" && isOn && supportsPercentage;
        const percentageFillDuration = shouldAnimatePercentageFill ? clamp(Math.round(animations.controlsDuration * 0.82), 220, 1100) : 0;
        let percentageFillDelay = 0;
        if (shouldAnimatePercentageFill && this._powerTransition?.startedAt != null) {
          const fillElapsed = now - Number(this._powerTransition.startedAt);
          if (fillElapsed > 0) {
            percentageFillDelay = -clamp(fillElapsed, 0, percentageFillDuration);
          }
        }
        const percentageSliderShellClass = shouldAnimatePercentageFill ? " fan-card__slider-shell--percentage-fill" : "";
        const shouldAnimatePercentageEmpty = animations.enabled && controlsAnimationState === "leaving";
        const percentageEmptyDuration = shouldAnimatePercentageEmpty ? clamp(Math.round(animations.controlsDuration * 0.72), 180, 900) : 0;
        let percentageEmptyDelay = 0;
        if (shouldAnimatePercentageEmpty && this._controlsTransition?.startedAt != null) {
          percentageEmptyDelay = -clamp(now - Number(this._controlsTransition.startedAt), 0, percentageEmptyDuration);
        }
        const mainControlsMarkup = isOn && supportsPercentage ? `
        <div class="fan-card__slider-row ${showCompactSecondary ? "" : "fan-card__slider-row--solo"}">
          <div class="fan-card__slider-wrap">
            <div class="fan-card__slider-shell${percentageSliderShellClass}" style="--percentage:${currentPercentage}; --percentage-target:${currentPercentage};">
              <div class="fan-card__slider-track"></div>
              <input
                type="range"
                class="fan-card__slider"
                data-fan-control="percentage"
                min="0"
                max="100"
                step="any"
                value="${currentPercentage}"
                style="--percentage:${currentPercentage};"
                aria-label="${escapeHtml(this._fanAria("speedSlider", "Speed"))}"
              />
              <div class="fan-card__slider-thumb" aria-hidden="true"></div>
            </div>
          </div>
          ${showCompactSecondary ? `
                <div class="fan-card__slider-actions">
                  ${supportsOscillation ? `
                        <button
                          type="button"
                          class="fan-card__control ${this._isOscillating(state) ? "fan-card__control--active" : ""}"
                          data-fan-action="oscillate"
                          aria-label="${escapeHtml(this._fanAria(this._isOscillating(state) ? "oscillationOff" : "oscillationOn", this._isOscillating(state) ? "Turn oscillation off" : "Turn oscillation on"))}"
                        >
                          <ha-icon icon="mdi:rotate-360"></ha-icon>
                        </button>
                      ` : ""}
                  ${presetModes.length ? `
                        <button
                          type="button"
                          class="fan-card__control ${this._presetPanelOpen ? "fan-card__control--active" : ""}"
                          data-fan-action="toggle-preset-panel"
                          aria-label="${escapeHtml(this._fanAria("showModes", "Show modes"))}"
                        >
                          <ha-icon icon="mdi:tune-variant"></ha-icon>
                        </button>
                      ` : ""}
                </div>
              ` : ""}
        </div>
      ` : !supportsPercentage && showCompactSecondary ? `
          <div class="fan-card__controls">
            ${supportsOscillation ? `
                  <button
                    type="button"
                    class="fan-card__control ${this._isOscillating(state) ? "fan-card__control--active" : ""}"
                    data-fan-action="oscillate"
                    aria-label="${escapeHtml(this._fanAria(this._isOscillating(state) ? "oscillationOff" : "oscillationOn", this._isOscillating(state) ? "Turn oscillation off" : "Turn oscillation on"))}"
                  >
                    <ha-icon icon="mdi:rotate-360"></ha-icon>
                  </button>
                ` : ""}
            ${presetModes.length ? `
                  <button
                    type="button"
                    class="fan-card__control ${this._presetPanelOpen ? "fan-card__control--active" : ""}"
                    data-fan-action="toggle-preset-panel"
                    aria-label="${escapeHtml(this._fanAria("showModes", "Show modes"))}"
                  >
                    <ha-icon icon="mdi:tune-variant"></ha-icon>
                  </button>
                ` : ""}
          </div>
        ` : "";
        const currentPresetPanelMarkup = isPresetPanelVisible ? `
        <div class="fan-card__preset-panel">
          ${presetModes.map((mode) => `
              <button
                type="button"
                class="fan-card__preset ${normalizeTextKey(mode) === normalizeTextKey(currentPresetMode) ? "is-active" : ""}"
                data-fan-action="preset"
                data-mode="${escapeHtml(mode)}"
              >
                ${escapeHtml(translatePresetLabel(mode))}
              </button>
            `).join("")}
        </div>
      ` : "";
        const presetPanelContentMarkup = currentPresetPanelMarkup || (presetPanelAnimationState === "leaving" ? this._lastPresetPanelMarkup : "");
        const presetPanelShellMarkup = presetPanelContentMarkup ? `
        <div class="fan-card__preset-panel-shell ${presetPanelAnimationState ? `fan-card__preset-panel-shell--${presetPanelAnimationState}` : ""}" data-panel-key="preset">
          <div class="fan-card__preset-panel-inner">
            ${presetPanelContentMarkup}
          </div>
        </div>
      ` : "";
        const currentControlsAnimatedMarkup = [
          mainControlsMarkup,
          presetPanelShellMarkup
        ].filter(Boolean).join("");
        const currentControlsStaticMarkup = [
          mainControlsMarkup,
          currentPresetPanelMarkup ? `
          <div class="fan-card__preset-panel-shell" data-panel-key="preset">
            <div class="fan-card__preset-panel-inner">
              ${currentPresetPanelMarkup}
            </div>
          </div>
        ` : ""
        ].filter(Boolean).join("");
        const controlsContentMarkup = isOn ? currentControlsAnimatedMarkup : controlsAnimationState === "leaving" ? this._lastControlsMarkup : "";
        const controlsShellMarkup = controlsContentMarkup ? `
        <div class="fan-card__controls-shell ${controlsAnimationState ? `fan-card__controls-shell--${controlsAnimationState}` : ""}" data-nodalia-tap-shield="true">
          <div class="fan-card__controls-inner">
            ${controlsContentMarkup}
          </div>
        </div>
      ` : "";
        const circularDial = getCircularLayoutDialModel(currentPercentage, 0, 100);
        const circularControlsMarkup = `
      <div class="fan-card__circular-layout">
        <div class="fan-card__circular-dial" data-nodalia-tap-shield="true" style="--circular-progress:${circularDial.progress};--circular-marker-left:${circularDial.markerLeft}%;--circular-marker-top:${circularDial.markerTop}%;">
          <svg viewBox="0 0 240 240" aria-hidden="true">
            <circle class="fan-card__circular-track" cx="120" cy="120" r="86" pathLength="100"></circle>
            <circle class="fan-card__circular-hit" cx="120" cy="120" r="86" pathLength="100" data-fan-control="circular-dial"></circle>
            <circle class="fan-card__circular-progress" cx="120" cy="120" r="86" pathLength="100"></circle>
          </svg>
          <span class="fan-card__circular-thumb" data-fan-control="circular-dial" aria-hidden="true"></span>
          <div class="fan-card__circular-center">
            <strong data-fan-chip="percentage">${escapeHtml(`${Math.round(currentPercentage)}%`)}</strong>
            <span class="fan-card__circular-divider" aria-hidden="true"></span>
            <span>${escapeHtml(this._fanAria("speedSlider", "Speed"))}</span>
            <div class="fan-card__circular-actions">
              ${supportsOscillation ? `<button type="button" class="fan-card__control ${this._isOscillating(state) ? "fan-card__control--active" : ""}" data-fan-action="oscillate" aria-label="${escapeHtml(this._fanAria(this._isOscillating(state) ? "oscillationOff" : "oscillationOn", "Oscillation"))}"><ha-icon icon="mdi:rotate-360"></ha-icon></button>` : ""}
              ${presetModes.length ? `<button type="button" class="fan-card__control ${this._presetPanelOpen ? "fan-card__control--active" : ""}" data-fan-action="toggle-preset-panel" aria-label="${escapeHtml(this._fanAria("showModes", "Show modes"))}"><ha-icon icon="mdi:tune-variant"></ha-icon></button>` : ""}
            </div>
          </div>
        </div>
        <div class="fan-card__circular-steps">
          <button type="button" class="fan-card__circular-step" data-nodalia-tap-shield="true" data-fan-action="decrease-percentage" ${supportsPercentage ? "" : "disabled"} aria-label="${escapeHtml(this._fanAria("speedDown", "Decrease speed"))}">&minus;</button>
          <button type="button" class="fan-card__circular-power ${isOn ? "is-active" : ""}" data-fan-action="icon" aria-label="${escapeHtml(window.NodaliaI18n?.translateCommonAria?.(this._hass, config.language ?? "auto", "togglePower", "Turn on or off") || "Turn on or off")}"><ha-icon icon="mdi:power"></ha-icon></button>
          <button type="button" class="fan-card__circular-step" data-nodalia-tap-shield="true" data-fan-action="increase-percentage" ${supportsPercentage ? "" : "disabled"} aria-label="${escapeHtml(this._fanAria("speedUp", "Increase speed"))}">+</button>
        </div>
        <div class="fan-card__controls-inner">${presetPanelShellMarkup}</div>
      </div>
    `;
        const powerAnimationRemaining = powerAnimationState && this._powerTransition ? Math.max(0, this._powerTransition.endsAt - now) : 0;
        const powerAnimationDelay = powerAnimationState && this._powerTransition ? -clamp(now - Number(this._powerTransition.startedAt || now), 0, animations.powerDuration) : 0;
        const controlsAnimationRemaining = controlsAnimationState && this._controlsTransition ? Math.max(0, this._controlsTransition.endsAt - now) : 0;
        const controlsAnimationDelay = controlsAnimationState && this._controlsTransition ? -clamp(now - Number(this._controlsTransition.startedAt || now), 0, animations.controlsDuration) : 0;
        const presetAnimationRemaining = presetPanelAnimationState && this._presetPanelTransition ? Math.max(0, this._presetPanelTransition.endsAt - now) : 0;
        const presetAnimationDelay = presetPanelAnimationState && this._presetPanelTransition ? -clamp(now - Number(this._presetPanelTransition.startedAt || now), 0, animations.presetDuration) : 0;
        const percentageFillAnimationRemaining = shouldAnimatePercentageFill && this._powerTransition ? Math.max(0, Number(this._powerTransition.startedAt) + percentageFillDuration - now) : 0;
        const percentageEmptyAnimationRemaining = shouldAnimatePercentageEmpty && this._controlsTransition ? Math.max(0, Number(this._controlsTransition.startedAt) + percentageEmptyDuration - now) : 0;
        const shouldCleanupAfterAnimation = Boolean(
          powerAnimationRemaining || controlsAnimationRemaining || presetAnimationRemaining || percentageFillAnimationRemaining || percentageEmptyAnimationRemaining
        );
        const cleanupDelay = shouldCleanupAfterAnimation ? Math.max(
          powerAnimationRemaining,
          controlsAnimationRemaining,
          presetAnimationRemaining,
          percentageFillAnimationRemaining,
          percentageEmptyAnimationRemaining
        ) + 40 : 0;
        if (currentPresetPanelMarkup) {
          this._lastPresetPanelMarkup = currentPresetPanelMarkup;
        }
        if (isOn && currentControlsStaticMarkup && presetPanelAnimationState !== "leaving") {
          this._lastControlsMarkup = currentControlsStaticMarkup;
        }
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        * {
          box-sizing: border-box;
        }

        ha-card.fan-card {
          --fan-card-controls-max-height: 360px;
          --fan-card-controls-gap: calc(${styles.card.gap} + 4px);
          --fan-card-controls-duration: ${animations.controlsDuration}ms;
          --fan-card-controls-delay: ${controlsAnimationDelay}ms;
          --fan-card-panel-duration: ${animations.presetDuration}ms;
          --fan-card-panel-delay: ${presetAnimationDelay}ms;
          --fan-card-power-duration: ${animations.powerDuration}ms;
          --fan-card-power-delay: ${powerAnimationDelay}ms;
          --fan-card-percentage-fill-delay: ${percentageFillDelay}ms;
          --fan-card-percentage-fill-duration: ${percentageFillDuration}ms;
          --fan-card-percentage-empty-delay: ${percentageEmptyDelay}ms;
          --fan-card-percentage-empty-duration: ${percentageEmptyDuration}ms;
          --fan-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          background: ${isOn ? onCardBackground : styles.card.background};
          border: ${styles.card.border};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${isOn ? `${styles.card.box_shadow}, ${onCardShadow}` : styles.card.box_shadow};
          min-width: 0;
          overflow: hidden;
          padding: ${styles.card.padding};
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .fan-card.is-off {
          cursor: pointer;
        }

        ha-card::before {
          background: ${isOn ? "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)" : "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)"};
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
            linear-gradient(145deg, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, color-mix(in srgb, ${accentColor} 5%, transparent) 48%, transparent 82%);
          content: "";
          inset: 0;
          opacity: ${isOn ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .fan-card--powering-up {
          animation: fan-card-power-up var(--fan-card-power-duration) cubic-bezier(0.24, 0.82, 0.25, 1) var(--fan-card-power-delay, 0ms) both;
        }

        .fan-card--powering-down {
          animation: fan-card-power-down var(--fan-card-power-duration) cubic-bezier(0.32, 0, 0.24, 1) var(--fan-card-power-delay, 0ms) both;
        }

        .fan-card--powering-up::after {
          animation: fan-card-power-glow-in var(--fan-card-power-duration) cubic-bezier(0.24, 0.82, 0.25, 1) var(--fan-card-power-delay, 0ms) both;
        }

        .fan-card--powering-down::after {
          animation: fan-card-power-glow-out var(--fan-card-power-duration) cubic-bezier(0.32, 0, 0.24, 1) var(--fan-card-power-delay, 0ms) both;
        }

        .fan-card {
          color: var(--primary-text-color);
          display: grid;
          min-width: 0;
          position: relative;
          z-index: 1;
        }

        .fan-card__content {
          display: grid;
          gap: 0;
        }

        .fan-card__hero {
          align-items: center;
          display: grid;
          gap: ${styles.card.gap};
          grid-template-columns: auto minmax(0, 1fr);
          min-width: 0;
        }

        .fan-card--compact .fan-card__hero {
          justify-items: start;
          text-align: start;
        }

        .fan-card--compact {
          /* Same containment as an inline-size container, but not a query container:
             WebKit scroll anchoring treats a re-rendered query container's interim
             layout as content growth and scrolls the dashboard (#320). */
          contain: inline-size layout style;
        }

        .fan-card--compact .fan-card__controls {
          display: flex;
          flex-wrap: nowrap;
          gap: 10px;
          justify-content: center;
          padding-block: 0;
          width: 100%;
        }

        .fan-card--compact .fan-card__control {
          flex: 0 0 auto;
          height: 36px;
          min-width: 36px;
          width: 36px;
        }

        .fan-card--compact .fan-card__control ha-icon {
          --mdc-icon-size: 16px;
        }

        .fan-card--compact .fan-card__title {
          font-size: 12px;
        }

        .fan-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${isOn ? `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))` : "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"};
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          color: ${isOn ? styles.icon.on_color : styles.icon.off_color};
          cursor: pointer;
          display: inline-flex;
          height: ${styles.icon.size};
          justify-content: center;
          line-height: 0;
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          transform: scale(1);
          transform-origin: center;
          transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease, color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
          justify-self: start;
          width: ${styles.icon.size};
        }

        .fan-card__icon > ha-icon {
          --mdc-icon-size: calc(${styles.icon.size} * 0.46);
          color: ${darkenBubbleIconGlyph ? `color-mix(in srgb, var(--primary-text-color) 56%, ${accentColor})` : isOn ? styles.icon.on_color : styles.icon.off_color};
          display: inline-flex;
          height: calc(${styles.icon.size} * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          backface-visibility: hidden;
          transform: translate3d(-50%, -50%, 0);
          transform-origin: 50% 50%;
          width: calc(${styles.icon.size} * 0.46);
        }

        .fan-card__icon--active-motion > ha-icon {
          animation: fan-card-icon-spin 1.35s linear infinite;
          transform: translate3d(-50%, -50%, 0);
        }

        .fan-card__picture {
          border-radius: inherit;
          height: 100%;
          inset: 0;
          object-fit: cover;
          pointer-events: none;
          position: absolute;
          width: 100%;
        }

        .fan-card__unavailable-badge {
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

        .fan-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .fan-card__copy {
          display: grid;
          gap: 10px;
          min-width: 0;
        }

        .fan-card__headline {
          align-items: flex-start;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          min-width: 0;
        }

        .fan-card--compact .fan-card__copy {
          justify-items: stretch;
          min-width: 0;
          width: 100%;
        }

        .fan-card--compact .fan-card__headline {
          width: 100%;
        }

        .fan-card__title {
          flex: 1 1 100px;
          font-size: ${styles.title_size};
          font-weight: 700;
          letter-spacing: -0.01em;
          line-height: 1.15;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .fan-card__chips {
          display: flex;
          flex: 0 1 auto;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: flex-end;
          min-width: 0;
          max-width: 100%;
        }

        .fan-card--compact .fan-card__chips {
          justify-content: flex-start;
        }

        .fan-card__chip {
          align-items: center;
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: ${styles.chip_font_size};
          font-variant-numeric: tabular-nums;
          font-weight: 700;
          height: ${styles.chip_height};
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          padding: ${styles.chip_padding};
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .fan-card__chip--state {
          color: var(--primary-text-color);
        }

        .fan-card__controls-shell {
          backface-visibility: hidden;
          display: grid;
          grid-template-rows: 1fr;
          margin-top: var(--fan-card-controls-gap);
          max-height: 320px;
          overflow: visible;
        }

        .fan-card__controls-inner {
          backface-visibility: hidden;
          display: grid;
          gap: 10px;
          min-height: 0;
          overflow: visible;
        }

        .fan-card__controls-shell--entering,
        .fan-card__controls-shell--leaving {
          will-change: grid-template-rows, max-height, margin-top, opacity;
        }

        .fan-card__controls-shell--entering {
          animation: fan-card-controls-expand var(--fan-card-controls-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--fan-card-controls-delay, 0ms) both;
          overflow: hidden;
          transform-origin: top;
        }

        .fan-card__controls-shell--entering .fan-card__controls-inner {
          animation: fan-card-controls-content-in var(--fan-card-controls-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--fan-card-controls-delay, 0ms) both;
          overflow: hidden;
          transform-origin: top;
        }

        .fan-card__controls-shell--leaving {
          animation: fan-card-controls-collapse var(--fan-card-controls-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--fan-card-controls-delay, 0ms) both;
          overflow: hidden;
          pointer-events: none;
          transform-origin: top;
        }

        .fan-card__controls-shell--leaving .fan-card__controls-inner {
          animation: fan-card-controls-content-out var(--fan-card-controls-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--fan-card-controls-delay, 0ms) both;
          overflow: hidden;
          transform-origin: top;
        }

        .fan-card__controls {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          padding-inline: 4px;
        }

        .fan-card__slider-actions {
          display: inline-flex;
          flex: 0 0 auto;
          gap: 12px;
          justify-content: flex-end;
          padding-block: 10px;
        }

        .fan-card__control {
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
          flex: 0 0 auto;
          height: ${styles.control.size};
          justify-content: center;
          line-height: 0;
          min-width: ${styles.control.size};
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          transform: scale(1);
          transform-origin: center;
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background 160ms ease, box-shadow 160ms ease;
          width: ${styles.control.size};
        }

        .fan-card__control:hover {
          transform: translateY(-1px);
        }

        .fan-card__control--active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color: ${styles.control.accent_color};
        }

        .fan-card__control ha-icon {
          --mdc-icon-size: calc(${styles.control.size} * 0.46);
          display: inline-flex;
          height: calc(${styles.control.size} * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${styles.control.size} * 0.46);
        }

        .fan-card__slider-row {
          align-items: center;
          display: grid;
          gap: 14px;
          grid-template-columns: minmax(0, 1fr) auto;
          overflow: visible;
          padding-inline: 4px;
        }

        .fan-card__slider-wrap {
          --fan-card-slider-track-h: max(28px, ${styles.slider_height});
          --fan-card-slider-input-height: max(44px, var(--fan-card-slider-thumb-size));
          --fan-card-slider-thumb-size: calc(${styles.slider_thumb_size} + 12px);
          align-items: center;
          background: transparent;
          border: 0;
          border-radius: 999px;
          box-shadow: none;
          display: flex;
          min-height: ${styles.slider_wrap_height};
          padding: 0;
        }

        .fan-card__slider-shell {
          flex: 1;
          min-width: 0;
          overflow: visible;
          position: relative;
        }

        .fan-card__slider-track {
          background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.14);
          height: var(--fan-card-slider-track-h);
          left: 0;
          overflow: hidden;
          pointer-events: none;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
        }

        .fan-card__slider-track::before {
          background: ${styles.slider_color};
          border-radius: inherit;
          content: "";
          inset: 0 auto 0 0;
          position: absolute;
          transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: calc(
            var(--fan-card-slider-track-h) +
            ((100% - var(--fan-card-slider-track-h)) * (var(--percentage, ${currentPercentage}) / 100))
          );
        }

        .fan-card__slider-shell.is-dragging .fan-card__slider-track::before {
          animation: none;
          transition: none;
        }

        .fan-card__slider-thumb {
          background: linear-gradient(180deg, #ffffff 0%, #f3f5f8 100%);
          border: 0;
          border-radius: 999px;
          box-shadow:
            0 2px 8px rgba(0, 0, 0, 0.28),
            0 0 0 1px rgba(0, 0, 0, 0.08);
          display: block;
          height: calc(var(--fan-card-slider-track-h) - 6px);
          left: calc(
            (var(--fan-card-slider-track-h) / 2) +
            ((100% - var(--fan-card-slider-track-h)) * (var(--percentage, ${currentPercentage}) / 100))
          );
          pointer-events: none;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%) scale(1);
          transition: left 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
          width: calc(var(--fan-card-slider-track-h) - 6px);
          z-index: 2;
        }

        .fan-card__slider-shell.is-dragging .fan-card__slider-thumb {
          animation: none;
          transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 140ms ease;
        }

        .fan-card__slider-shell:hover .fan-card__slider-thumb,
        .fan-card__slider-shell.is-dragging .fan-card__slider-thumb {
          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.32),
            0 0 0 2px rgba(255, 255, 255, 0.22);
          transform: translate(-50%, -50%) scale(1.1);
        }

        .fan-card__slider-shell--percentage-fill .fan-card__slider-track::before {
          width: var(--fan-card-slider-track-h);
          animation: fan-card-percentage-fill var(--fan-card-percentage-fill-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--fan-card-percentage-fill-delay, 0ms) both;
        }

        .fan-card__slider-shell--percentage-fill .fan-card__slider-thumb {
          left: calc(var(--fan-card-slider-track-h) / 2);
          animation: fan-card-percentage-thumb-fill var(--fan-card-percentage-fill-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--fan-card-percentage-fill-delay, 0ms) both;
        }

        ${shouldAnimatePercentageEmpty ? `
        .fan-card__controls-shell--leaving .fan-card__slider-track::before {
          animation: fan-card-percentage-empty var(--fan-card-percentage-empty-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--fan-card-percentage-empty-delay, 0ms) both;
        }
        .fan-card__controls-shell--leaving .fan-card__slider-thumb {
          animation: fan-card-percentage-thumb-empty var(--fan-card-percentage-empty-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--fan-card-percentage-empty-delay, 0ms) both;
        }
        ` : ""}

        .fan-card__slider-row--solo {
          grid-template-columns: minmax(0, 1fr);
        }

        .fan-card__slider {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          box-sizing: border-box;
          cursor: pointer;
          display: block;
          flex: 1;
          height: var(--fan-card-slider-input-height);
          margin: 0;
          padding: 0;
          position: relative;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
          width: 100%;
          z-index: 1;
        }

        .fan-card__slider::-webkit-slider-runnable-track {
          background: transparent;
          border-radius: 999px;
          height: ${styles.slider_height};
        }

        .fan-card__slider::-moz-range-progress {
          background: transparent;
          border: 0;
          height: ${styles.slider_height};
        }

        .fan-card__slider::-moz-range-track {
          background: transparent;
          border-radius: 999px;
          border: 0;
          height: ${styles.slider_height};
        }

        .fan-card__slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          border-radius: 50%;
          box-shadow: none;
          box-sizing: border-box;
          height: ${styles.slider_thumb_size};
          margin-top: calc((${styles.slider_height} - ${styles.slider_thumb_size}) / 2);
          width: ${styles.slider_thumb_size};
        }

        .fan-card__slider::-moz-range-thumb {
          background: transparent;
          border: 0;
          border-radius: 50%;
          box-shadow: none;
          box-sizing: border-box;
          height: ${styles.slider_thumb_size};
          width: ${styles.slider_thumb_size};
        }

        .fan-card__preset-panel {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          margin-top: 8px;
          min-width: 0;
        }

        .fan-card__preset-panel-shell {
          backface-visibility: hidden;
          overflow: hidden;
        }

        .fan-card__preset-panel-inner {
          backface-visibility: hidden;
          display: grid;
          padding: 4px;
        }

        .fan-card__preset-panel-shell--entering {
          animation: fan-card-preset-panel-expand var(--fan-card-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--fan-card-panel-delay, 0ms) both;
          transform-origin: top;
        }

        .fan-card__preset-panel-shell--entering .fan-card__preset-panel-inner {
          animation: fan-card-preset-panel-content-in var(--fan-card-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--fan-card-panel-delay, 0ms) both;
          transform-origin: top;
        }

        .fan-card__preset-panel-shell--leaving {
          animation: fan-card-preset-panel-collapse var(--fan-card-panel-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--fan-card-panel-delay, 0ms) both;
          pointer-events: none;
          transform-origin: top;
        }

        .fan-card__preset-panel-shell--leaving .fan-card__preset-panel-inner {
          animation: fan-card-preset-panel-content-out var(--fan-card-panel-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--fan-card-panel-delay, 0ms) both;
          transform-origin: top;
        }

        .fan-card__preset {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          color: var(--secondary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: ${styles.chip_font_size};
          font-weight: 700;
          height: max(32px, ${styles.chip_height});
          justify-content: center;
          margin: 0;
          max-width: 100%;
          min-width: 0;
          padding: 0 14px;
          transform: scale(1);
          transform-origin: center;
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
          white-space: nowrap;
        }

        .fan-card__preset.is-active {
          background: ${styles.control.accent_background};
          border-color: color-mix(in srgb, ${accentColor} 48%, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
          color: ${styles.control.accent_color};
        }

        .fan-card--circular .fan-card__content {
          gap: 14px;
        }

        ha-card.fan-card--circular {
          border-radius: 30px;
          padding: 16px;
        }

        .fan-card--circular .fan-card__hero {
          align-items: center;
          gap: 16px;
          grid-template-columns: 58px minmax(0, 1fr);
        }

        .fan-card--circular .fan-card__icon {
          height: 58px;
          width: 58px;
        }

        .fan-card--circular .fan-card__icon > ha-icon {
          --mdc-icon-size: 25.52px;
          height: 25.52px;
          width: 25.52px;
        }

        .fan-card--circular .fan-card__title {
          font-size: 16px;
        }

        .fan-card__circular-layout {
          display: grid;
          gap: 14px;
          justify-items: center;
          min-width: 0;
        }

        .fan-card__circular-dial {
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
          background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--primary-text-color) 4%, transparent), transparent 72%);
          border: 0;
          border-radius: 50%;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 18px 38px rgba(0, 0, 0, 0.16);
          aspect-ratio: 1;
          box-sizing: border-box;
          cursor: pointer;
          max-width: 100%;
          position: relative;
          touch-action: none;
          transform: translateZ(0) scale(1);
          transform-origin: center;
          transition:
            background 220ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 220ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: min(280px, 100%);
        }

        @supports (width: 1cqw) {
          .fan-card__circular-dial { width: min(280px, 100%, 94cqw); }
        }

        .fan-card__circular-dial svg {
          display: block;
          height: 100%;
          overflow: visible;
          width: 100%;
        }

        .fan-card__circular-track,
        .fan-card__circular-hit,
        .fan-card__circular-progress {
          fill: none;
          stroke-dasharray: 75 25;
          stroke-linecap: round;
          stroke-width: 18;
          transform: rotate(135deg);
          transform-origin: 120px 120px;
        }

        .fan-card__circular-track {
          stroke: color-mix(in srgb, color-mix(in srgb, var(--primary-text-color) 32%, var(--divider-color)) 52%, var(--primary-text-color) 48%);
        }

        .fan-card__circular-hit {
          pointer-events: stroke;
          stroke: transparent;
          stroke-width: 28;
        }

        .fan-card__circular-progress {
          filter: drop-shadow(0 0 0 transparent);
          opacity: 0.94;
          pointer-events: none;
          stroke: ${accentColor};
          stroke-dasharray: var(--circular-progress, 0) 100;
          transition: stroke-dasharray 240ms ease-out;
        }

        .fan-card__circular-thumb {
          background: transparent;
          border-radius: 50%;
          box-shadow: 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 4%, transparent), 0 0 0 6px color-mix(in srgb, var(--primary-text-color) 5%, transparent), 0 0 18px color-mix(in srgb, ${accentColor} 12%, transparent), 0 10px 24px rgba(0, 0, 0, 0.18);
          height: 24px;
          left: var(--circular-marker-left);
          pointer-events: auto;
          position: absolute;
          top: var(--circular-marker-top);
          transform: translate(-50%, -50%);
          transition: left 240ms ease-out, top 240ms ease-out;
          width: 24px;
          z-index: 2;
        }

        .fan-card__circular-dial.is-dragging .fan-card__circular-progress,
        .fan-card__circular-dial.is-dragging .fan-card__circular-thumb {
          transition: none;
        }

        .fan-card__circular-dial.is-dragging {
          border-color: color-mix(in srgb, ${accentColor} 18%, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 24px 44px rgba(0, 0, 0, 0.2);
          transform: translateZ(0) scale(1.03);
        }

        .fan-card__circular-dial.is-dragging .fan-card__circular-progress {
          filter: drop-shadow(0 0 10px color-mix(in srgb, ${accentColor} 24%, transparent));
          opacity: 1;
        }

        .fan-card__circular-dial.is-dragging .fan-card__circular-thumb {
          animation: fan-card-circular-dial-thumb-pop 260ms cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 0 0 7px color-mix(in srgb, ${accentColor} 12%, color-mix(in srgb, var(--primary-text-color) 4%, transparent)),
            0 0 22px color-mix(in srgb, ${accentColor} 18%, transparent),
            0 18px 34px rgba(0, 0, 0, 0.24);
          transform: translate(-50%, -50%) scale(1.15);
        }

        .fan-card__circular-thumb::before {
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

        .fan-card__circular-thumb::after {
          background: rgba(255, 255, 255, 0.96);
          border-radius: 50%;
          box-shadow: 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          content: "";
          height: 82%;
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 82%;
        }

        .fan-card__circular-center {
          align-content: center;
          display: grid;
          gap: 11px;
          inset: 19%;
          justify-items: center;
          pointer-events: none;
          position: absolute;
          text-align: center;
          transform: scale(1);
          transition:
            opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .fan-card__circular-dial.is-dragging .fan-card__circular-center {
          transform: scale(1.02);
        }

        .fan-card__circular-center strong {
          font-size: clamp(42px, 12vw, 50px);
          font-weight: 500;
          letter-spacing: -0.055em;
          line-height: 1;
        }

        .fan-card__circular-divider {
          background: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
          border-radius: 999px;
          height: 1px;
          width: clamp(84px, 72%, 148px);
        }

        .fan-card__circular-center > span:not(.fan-card__circular-divider) {
          color: var(--secondary-text-color);
          font-size: 16px;
          font-weight: 500;
        }

        .fan-card__circular-actions,
        .fan-card__circular-steps {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: center;
        }

        .fan-card__circular-actions {
          pointer-events: auto;
        }

        .fan-card__circular-actions .fan-card__control {
          height: 34px;
          min-width: 34px;
          width: 34px;
        }

        .fan-card__circular-step,
        .fan-card__circular-power {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 9%, transparent);
          border-radius: 50%;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: 24px;
          height: 50px;
          justify-content: center;
          padding: 0;
          width: 50px;
        }

        .fan-card__circular-power.is-active {
          background: color-mix(in srgb, ${accentColor} 22%, ${styles.control.accent_background});
          border-color: color-mix(in srgb, ${accentColor} 50%, transparent);
        }

        .fan-card__circular-power ha-icon {
          --mdc-icon-size: 22px;
        }

        .fan-card__circular-step:disabled {
          cursor: default;
          opacity: 0.4;
        }

        :is(.fan-card__icon, .fan-card__control, .fan-card__preset):active:not(:disabled),
        :is(.fan-card__icon, .fan-card__control, .fan-card__preset).is-pressing:not(:disabled) {
          animation: fan-card-button-bounce var(--fan-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        @keyframes fan-card-power-up {
          0% {
            background: ${styles.card.background};
            box-shadow: ${styles.card.box_shadow};
            transform: scale(0.994);
          }
          55% {
            background: linear-gradient(135deg, color-mix(in srgb, ${accentColor} 26%, transparent) 0%, color-mix(in srgb, ${accentColor} 14%, transparent) 54%, transparent 100%), ${styles.card.background};
            box-shadow: ${styles.card.box_shadow}, 0 12px 26px color-mix(in srgb, ${accentColor} 12%, rgba(0, 0, 0, 0.16));
            transform: scale(1);
          }
          100% {
            background: ${onCardBackground};
            box-shadow: ${styles.card.box_shadow}, ${onCardShadow};
            transform: scale(1);
          }
        }

        @keyframes fan-card-power-down {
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

        @keyframes fan-card-power-glow-in {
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

        @keyframes fan-card-power-glow-out {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes fan-card-controls-expand {
          0% {
            grid-template-rows: 0fr;
            max-height: 0;
            margin-top: 0;
            opacity: 0;
          }
          100% {
            grid-template-rows: 1fr;
            max-height: 320px;
            margin-top: var(--fan-card-controls-gap);
            opacity: 1;
          }
        }

        @keyframes fan-card-percentage-fill {
          0% {
            width: var(--fan-card-slider-track-h);
          }
          100% {
            width: calc(
              var(--fan-card-slider-track-h) +
              ((100% - var(--fan-card-slider-track-h)) * (var(--percentage-target, var(--percentage, ${currentPercentage})) / 100))
            );
          }
        }

        @keyframes fan-card-percentage-empty {
          0% {
            width: calc(
              var(--fan-card-slider-track-h) +
              ((100% - var(--fan-card-slider-track-h)) * (var(--percentage-target, var(--percentage, 0)) / 100))
            );
          }
          100% {
            width: var(--fan-card-slider-track-h);
          }
        }

        @keyframes fan-card-percentage-thumb-fill {
          0% {
            left: calc(var(--fan-card-slider-track-h) / 2);
          }
          100% {
            left: calc(
              (var(--fan-card-slider-track-h) / 2) +
              ((100% - var(--fan-card-slider-track-h)) * (var(--percentage-target, var(--percentage, ${currentPercentage})) / 100))
            );
          }
        }

        @keyframes fan-card-percentage-thumb-empty {
          0% {
            left: calc(
              (var(--fan-card-slider-track-h) / 2) +
              ((100% - var(--fan-card-slider-track-h)) * (var(--percentage-target, var(--percentage, 0)) / 100))
            );
          }
          100% {
            left: calc(var(--fan-card-slider-track-h) / 2);
          }
        }

        @keyframes fan-card-controls-collapse {
          0% {
            grid-template-rows: 1fr;
            max-height: 320px;
            margin-top: var(--fan-card-controls-gap);
            opacity: 1;
          }
          100% {
            grid-template-rows: 0fr;
            max-height: 0;
            margin-top: 0;
            opacity: 0;
          }
        }

        @keyframes fan-card-controls-content-in {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes fan-card-controls-content-out {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -5px, 0) scale(0.985);
          }
        }

        @keyframes fan-card-preset-panel-expand {
          0% {
            max-height: 0;
            opacity: 0;
          }
          100% {
            max-height: 180px;
            opacity: 1;
          }
        }

        @keyframes fan-card-preset-panel-collapse {
          0% {
            max-height: 180px;
            opacity: 1;
          }
          100% {
            max-height: 0;
            opacity: 0;
          }
        }

        @keyframes fan-card-preset-panel-content-in {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes fan-card-preset-panel-content-out {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -5px, 0) scale(0.985);
          }
        }

        @keyframes fan-card-button-bounce {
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

        @keyframes fan-card-icon-spin {
          from {
            transform: translate3d(-50%, -50%, 0) rotate(0deg);
          }
          to {
            transform: translate3d(-50%, -50%, 0) rotate(360deg);
          }
        }

        @keyframes fan-card-circular-dial-thumb-pop {
          0% {
            transform: translate(-50%, -50%) scale(1);
          }
          48% {
            transform: translate(-50%, -50%) scale(1.16);
          }
          76% {
            transform: translate(-50%, -50%) scale(1.1);
          }
          100% {
            transform: translate(-50%, -50%) scale(1.12);
          }
        }

        ${animations.enabled ? "" : `
        .fan-card,
        .fan-card::after,
        .fan-card__controls-shell,
        .fan-card__controls-inner,
        .fan-card__preset-panel-shell,
        .fan-card__preset-panel-inner,
        .fan-card__icon,
        .fan-card__slider-mode-button,
        .fan-card__preset,
        .fan-card__control,
        .fan-card * {
          animation: none !important;
          transition: none !important;
        }
        `}

        .fan-card--compact:not(.fan-card--with-copy) .fan-card__hero {
          justify-items: start;
        }

        @media (prefers-reduced-motion: reduce) {
          .fan-card,
          .fan-card::after,
          .fan-card__controls-shell,
          .fan-card__controls-inner,
          .fan-card__preset-panel-shell,
          .fan-card__preset-panel-inner,
          .fan-card__icon,
          .fan-card__control,
          .fan-card__preset {
            animation: none !important;
            transition: none !important;
          }

          .fan-card__icon--active-motion > ha-icon {
            animation: none !important;
          }
        }

        @media (max-width: 420px) {
          .fan-card__hero {
            grid-template-columns: 50px minmax(0, 1fr);
          }

          .fan-card__icon {
            height: 50px;
            width: 50px;
          }

          .fan-card__slider-row {
            gap: 10px;
            grid-template-columns: minmax(0, 1fr) auto;
          }

          .fan-card__slider-actions {
            gap: 10px;
            justify-content: flex-end;
          }
        }
      ${card_focus_default}
      </style>
      <ha-card
        data-fan-action="body" role="button" tabindex="0"
        class="fan-card ${isOn ? "is-on" : "is-off"} ${isCircularLayout ? "fan-card--circular" : ""} ${!isCircularLayout && isCompactLayout ? "fan-card--compact" : ""} ${showCopyBlock ? "fan-card--with-copy" : ""} ${powerAnimationState ? `fan-card--${powerAnimationState}` : ""}"
        style="--accent-color:${escapeHtml(accentColor)};"
      >
        <div class="fan-card__content">
          <div class="fan-card__hero">
            <button
              type="button"
              class="fan-card__icon ${animations.enabled && animations.iconAnimation && isOn ? "fan-card__icon--active-motion" : ""}"
              data-fan-action="icon"
              aria-label="${escapeHtml(window.NodaliaI18n?.translateCommonAria?.(this._hass, config.language ?? "auto", "togglePower", "Turn on or off") || "Turn on or off")}"
            >
              ${entityPicture ? `<img class="fan-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="fan-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            ${showCopyBlock ? `
                <div class="fan-card__copy">
                  <div class="fan-card__headline">
                    ${showTitle ? `<div class="fan-card__title">${escapeHtml(title)}</div>` : ""}
                    ${chips.length ? `<div class="fan-card__chips">${chips.join("")}</div>` : ""}
                  </div>
                </div>
              ` : ""}
          </div>
          ${isCircularLayout ? circularControlsMarkup : controlsShellMarkup}
        </div>
      </ha-card>
    `;
        this._lastRenderedIsOn = isOn;
        this._lastRenderedPresetPanelVisible = isPresetPanelVisible;
        if (shouldCleanupAfterAnimation) {
          this._scheduleAnimationCleanup(cleanupDelay);
        } else if (this._animationCleanupTimer) {
          window.clearTimeout(this._animationCleanupTimer);
          this._animationCleanupTimer = 0;
        }
      }
    }
    _lazyNodaliaFanCard = NodaliaFanCard;
    return NodaliaFanCard;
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

  // src/cards/fan/fan-editor.ts
  var _lazyNodaliaFanCardEditor;
  function loadNodaliaFanCardEditor() {
    if (_lazyNodaliaFanCardEditor) {
      return _lazyNodaliaFanCardEditor;
    }
    class NodaliaFanCardEditor extends HTMLElement {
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
        return window.NodaliaUtils.editorFilteredStatesSignature?.(hass, this._config?.language, (id) => id.startsWith("fan.")) ?? "";
      }
      _getFanEntityOptions() {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => entityId.startsWith("fan.")).map(([entityId, state]) => {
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
            if (input.value === "") {
              return "";
            }
            const numericValue = Number(input.value);
            return Number.isFinite(numericValue) ? numericValue : "";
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
          if (input?.dataset?.modeListField && input.dataset.modeValue !== void 0) {
            event.stopPropagation();
            this._setPresetModeVisibility(input.dataset.modeValue, input instanceof HTMLInputElement && input.checked);
            this._setEditorConfig();
            if (event.type === "change") {
              this._emitConfig();
            }
          }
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
      _renderTextareaField(label, field, value, options = {}) {
        const textValue = isObject(value) ? JSON.stringify(value, null, 2) : value ?? "";
        return `<label class="editor-field editor-field--full">
      <span>${escapeHtml(this._editorLabel(label))}</span>
      <textarea data-field="${escapeHtml(field)}" placeholder="${escapeHtml(options.placeholder || "")}">${escapeHtml(textValue)}</textarea>
    </label>`;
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
      _getFanState() {
        return this._config?.entity ? this._hass?.states?.[this._config.entity] || null : null;
      }
      _getPresetModeVisibilityOptions() {
        const fanState = this._getFanState();
        return Array.isArray(fanState?.attributes?.preset_modes) ? fanState.attributes.preset_modes.map((item) => String(item || "").trim()).filter(Boolean) : [];
      }
      _getHiddenPresetModes() {
        return Array.isArray(this._config?.hidden_preset_modes) ? this._config.hidden_preset_modes.map((item) => String(item || "").trim()).filter(Boolean) : [];
      }
      _isPresetModeVisible(value) {
        const expectedKey = normalizeTextKey(value);
        return !this._getHiddenPresetModes().some((item) => normalizeTextKey(item) === expectedKey);
      }
      _setPresetModeVisibility(value, visible) {
        const rawValue = String(value || "").trim();
        if (!rawValue) {
          return;
        }
        const nextValues = this._getHiddenPresetModes().filter((item) => normalizeTextKey(item) !== normalizeTextKey(rawValue));
        if (!visible) {
          nextValues.push(rawValue);
        }
        if (nextValues.length) {
          setByPath(this._config, "hidden_preset_modes", nextValues);
          return;
        }
        deleteByPath(this._config, "hidden_preset_modes");
      }
      _renderPresetModeVisibilityField(modeValue) {
        const translatedLabel = translatePresetLabel(modeValue);
        const showRawValue = normalizeTextKey(translatedLabel) !== normalizeTextKey(modeValue);
        const label = showRawValue ? `${translatedLabel} (${modeValue})` : translatedLabel;
        return `
      <label class="editor-toggle">
        <input
          type="checkbox"
          data-mode-list-field="hidden_preset_modes"
          data-mode-value="${escapeHtml(modeValue)}"
          ${this._isPresetModeVisible(modeValue) ? "checked" : ""}
        />
        <span class="editor-toggle__switch" aria-hidden="true"></span>
        <span class="editor-toggle__label">${escapeHtml(label)}</span>
      </label>
    `;
      }
      _renderSelectField(label, field, value, options, _renderOptions = {}) {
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
      _renderFanEntityField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="fan-entity"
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
      _mountFanEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, {
            includeDomains: ["fan"],
            allowCustomEntity: true,
            entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("fan.")
          });
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { entity: { domain: "fan" } } });
        } else {
          control = document.createElement("select");
          this._getFanEntityOptions().forEach((option) => {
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
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        const hapticStyle = haptics.style || "medium";
        const presetModeVisibilityOptions = this._getPresetModeVisibilityOptions();
        const phFanName = this._editorLabel("ed.light.name_placeholder");
        const tapAction = config.tap_action || "toggle";
        const iconTapActionRaw = String(config.icon_tap_action ?? "").trim();
        const iconTapSelectValue = iconTapActionRaw;
        const showIconTapService = iconTapSelectValue === "service";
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
            ${this._renderFanEntityField("ed.fan.fan_entity", "entity", config.entity, {
          placeholder: "fan.salon",
          fullWidth: true
        })}
            ${this._renderSelectField("ed.entity.layout", "layout", config.layout || "compact", [
          { value: "compact", label: "ed.shared.layout_compact" },
          { value: "circular", label: "ed.shared.layout_circular" }
        ])}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:fan",
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: phFanName,
          fullWidth: true
        })}
            ${this._renderCheckboxField("ed.entity.show_entity_picture", "show_entity_picture", config.show_entity_picture === true)}
            ${this._renderTextField("ed.entity.entity_picture", "entity_picture", config.entity_picture, {
          placeholder: "/local/fan.png",
          fullWidth: true
        })}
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
          iconTapSelectValue,
          [
            { value: "", label: "ed.entity.icon_tap_inherit" },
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
            valueType: "csv",
            fullWidth: true
          }
        ) : ""}
                ` : ""}
            ${iconTapSelectValue === "url" ? `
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
            ${this._renderCheckboxField("ed.fan.show_state_bubble", "show_state", config.show_state === true)}
            ${this._renderCheckboxField("ed.fan.speed_chip", "show_percentage_chip", config.show_percentage_chip !== false)}
            ${this._renderCheckboxField("ed.fan.mode_chip", "show_mode_chip", config.show_mode_chip !== false)}
            ${this._renderCheckboxField("ed.fan.show_slider", "show_slider", config.show_slider !== false)}
            ${this._renderCheckboxField("ed.fan.oscillation_button", "show_oscillation", config.show_oscillation !== false)}
            ${this._renderCheckboxField("ed.fan.preset_modes_toggle", "show_preset_modes", config.show_preset_modes !== false)}
            ${presetModeVisibilityOptions.length ? `
                  <div class="editor-subsection editor-field--full">
                    <div class="editor-subsection__title">${escapeHtml(this._editorLabel("ed.fan.preset_modes_title"))}</div>
                    <div class="editor-subsection__hint">${escapeHtml(this._editorLabel("ed.fan.preset_modes_hint"))}</div>
                    <div class="editor-grid editor-grid--stacked">
                      ${presetModeVisibilityOptions.map((mode) => this._renderPresetModeVisibilityField(mode)).join("")}
                    </div>
                  </div>
                ` : ""}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.haptics_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.vacuum.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.vacuum.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderCheckboxField("ed.haptics.slider_percentage", "haptics.scrolls.percentage", scrolls.percentage !== false)}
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.fan.animations_section_hint"))}</div>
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
                  ${this._renderCheckboxField("ed.vacuum.icon_animation_active", "animations.icon_animation", animations.icon_animation !== false)}
                  ${this._renderTextField("ed.light.anim_power_ms", "animations.power_duration", animations.power_duration, {
          type: "number",
          valueType: "number",
          min: 120,
          max: 4e3,
          step: 10
        })}
                  ${this._renderTextField("ed.light.anim_controls_ms", "animations.controls_duration", animations.controls_duration, {
          type: "number",
          valueType: "number",
          min: 120,
          max: 2400,
          step: 10
        })}
                  ${this._renderTextField("ed.fan.anim_preset_ms", "animations.preset_duration", animations.preset_duration, {
          type: "number",
          valueType: "number",
          min: 120,
          max: 2400,
          step: 10
        })}
                  ${this._renderTextField("ed.vacuum.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, {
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
                  ${this._renderColorField("ed.entity.style_icon_on", "styles.icon.on_color", config.styles.icon.on_color)}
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
                  ${this._renderColorField("ed.light.slider_color", "styles.slider_color", config.styles.slider_color)}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="fan-entity"]').forEach((host) => this._mountFanEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
          control.addEventListener("value-changed", this._onShadowValueChanged);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaFanCardEditor = NodaliaFanCardEditor;
    return NodaliaFanCardEditor;
  }

  // src/cards/fan/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaFanCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaFanCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Fan Card",
    description: "Tarjeta de ventilador con slider de velocidad, oscilacion y modos.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_FAN__ = publicApi;
})();
