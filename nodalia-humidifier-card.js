/* Generated from src/cards/humidifier. Do not edit. */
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

  // src/cards/humidifier/humidifier-constants.ts
  var CARD_TAG = "nodalia-humidifier-card";
  var EDITOR_TAG = "nodalia-humidifier-card-editor";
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
  var HUMIDIFIER_MEMORY_STORAGE_KEY = "nodalia-humidifier-card:last-visual-state:v1";

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/humidifier/humidifier-runtime.ts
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

  // src/cards/humidifier/humidifier-config.ts
  var sanitizeCssValue = window.NodaliaUtils.sanitizeCssValue.bind(window.NodaliaUtils);
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    layout: "compact",
    icon: "",
    entity_picture: "",
    show_entity_picture: false,
    mode_entity: "",
    fan_mode_entity: "",
    show_state: false,
    show_target_humidity_chip: true,
    show_mode_chip: true,
    show_fan_mode_chip: true,
    show_slider: true,
    show_mode_button: true,
    show_fan_mode_button: true,
    hidden_modes: [],
    hidden_fan_modes: [],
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
        humidity: true
      }
    },
    animations: {
      enabled: true,
      icon_animation: true,
      power_duration: 600,
      controls_duration: 600,
      panel_duration: 800,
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
        accent_background: "rgba(113, 192, 255, 0.18)"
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
    entity: "humidifier.deshumidificador",
    name: "Deshumidificador"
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
    normalizeControlActions(config, rawConfig, false);
    const security = window.NodaliaUtils.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      mode_entity: typeof config.mode_entity === "string" ? config.mode_entity : "",
      fan_mode_entity: typeof config.fan_mode_entity === "string" ? config.fan_mode_entity : "",
      layout,
      hidden_modes: normalizeControlList(config.hidden_modes),
      hidden_fan_modes: normalizeControlList(config.hidden_fan_modes),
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
  function humidifierSupportsTarget(state) {
    const attrs = state?.attributes || {};
    const numeric = (value) => {
      const parsed = Number(value);
      return Number.isFinite(parsed);
    };
    return numeric(attrs.humidity) || numeric(attrs.target_humidity) || numeric(attrs.min_humidity) && numeric(attrs.max_humidity);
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

  // src/cards/humidifier/humidifier-helpers.ts
  function getHumidityParticleDirection(state, mode) {
    const action = normalizeTextKey(state?.attributes.action || state?.state);
    if (["dehumidifying", "drying"].includes(action)) return "inward";
    if (action === "humidifying") return "outward";
    const deviceClass = normalizeTextKey(state?.attributes.device_class);
    if (deviceClass === "dehumidifier") return "inward";
    if (deviceClass === "humidifier") return "outward";
    return ["dry", "dehumidify", "dehumidifying", "dehumidification", "drying"].includes(normalizeTextKey(mode ?? state?.attributes.mode)) ? "inward" : "outward";
  }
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
  function translateModeLabel(value, hass = null, configLang = null) {
    const h = hass ?? (typeof window !== "undefined" ? window.NodaliaI18n?.resolveHass?.(null) : null);
    if (window.NodaliaI18n?.translateHumidifierMode) {
      return window.NodaliaI18n.translateHumidifierMode(h, configLang ?? "auto", value);
    }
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
      case "eco":
        return "Eco";
      case "quiet":
      case "silent":
        return "Quiet";
      case "low":
        return "Low";
      case "medium":
      case "mid":
        return "Medium";
      case "high":
        return "High";
      case "boost":
        return "Boost";
      case "turbo":
        return "Turbo";
      case "normal":
      case "balanced":
        return "Normal";
      case "dry":
      case "drying":
        return "Dry";
      case "continuous":
        return "Continuous";
      case "clothes_dry":
      case "laundry":
        return "Laundry";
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

  // src/cards/humidifier/humidifier-card.ts
  var _lazyNodaliaHumidifierCard;
  function loadNodaliaHumidifierCard() {
    if (_lazyNodaliaHumidifierCard) {
      return _lazyNodaliaHumidifierCard;
    }
    class NodaliaHumidifierCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["humidifier"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        const state = suggestionState(hass, entityId);
        const humidity = humidifierSupportsTarget(state);
        const on = suggestionIsOn(state);
        const suggestions = [
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["humidifier"],
            label: "Humidifier — Compact",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "compact",
              compact_layout_mode: "always",
              show_slider: false,
              show_mode_button: false,
              show_fan_mode_button: false
            })
          })
        ];
        if (on && humidity) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["humidifier"],
            label: "Humidifier — Humidity",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "compact",
              compact_layout_mode: "never",
              show_slider: true
            })
          }));
        }
        if (humidity) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["humidifier"],
            label: "Humidifier — Circular",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "circular",
              show_slider: true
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
        this._optimisticToggle = null;
        this._optimisticToggleTimer = 0;
        this._optimisticVisualSettle = null;
        this._optimisticVisualSettleTimer = 0;
        this._lastKnownOnState = /* @__PURE__ */ new Map();
        this._draftHumidity = /* @__PURE__ */ new Map();
        this._modePanelOpen = false;
        this._fanModePanelOpen = false;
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
        this._lastRenderedPanelKey = "";
        this._lastControlsMarkup = "";
        this._lastPanelMarkup = "";
        this._animationCleanupTimer = 0;
        this._entranceAnimationResetTimer = 0;
        this._animateContentOnNextRender = true;
        this._powerTransition = null;
        this._controlsTransition = null;
        this._panelTransition = null;
        this._suppressNextHumidifierTap = false;
        this._resizeFrame = 0;
        this._bounceFrames = /* @__PURE__ */ new Set();
        this._panelWork = createViewAnimationWork();
        this._fallbackTimers = this._panelWork.timers;
        this._panelAnimationCancels = this._panelWork.cancels;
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
            if (path.some((node) => node instanceof HTMLInputElement && Boolean(node.dataset.humidifierControl))) {
              return null;
            }
            if (window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
              return null;
            }
            const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.humidifierAction));
            const zone = actionButton?.dataset?.humidifierAction;
            return zone === "body" || zone === "icon" ? zone : null;
          },
          shouldBeginHold: (zone) => this._resolveHumidifierHoldEffect(zone) !== "none",
          onHold: (zone) => {
            const effect = this._resolveHumidifierHoldEffect(zone);
            if (effect === "none") {
              return;
            }
            this._triggerHaptic();
            this._executeHumidifierHoldEffect(zone, effect);
          },
          markHoldConsumedClick: () => {
            this._suppressNextHumidifierTap = true;
          }
        }) : () => {
        };
      }
      connectedCallback() {
        this._detachHostHold?.reconnect?.();
        this._resizeObserver?.observe(this);
        this._scheduleOptimisticToggleTimeout();
        this._scheduleOptimisticVisualSettleTimeout();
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
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
        this._suppressNextHumidifierTap = false;
        if (this._animationCleanupTimer) {
          window.clearTimeout(this._animationCleanupTimer);
          this._animationCleanupTimer = 0;
        }
        if (this._entranceAnimationResetTimer) {
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        this._powerTransition = null;
        this._controlsTransition = null;
        this._panelTransition = null;
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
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
          window.clearTimeout(this._animationCleanupTimer);
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._animationCleanupTimer = 0;
          this._entranceAnimationResetTimer = 0;
          this._powerTransition = null;
          this._controlsTransition = null;
          this._panelTransition = null;
          this._lastRenderedIsOn = null;
          this._lastRenderedPanelKey = "";
          this._lastControlsMarkup = "";
          this._lastPanelMarkup = "";
          this._lastEntityRevision = "";
          this._cancelSliderDrag(false);
          window.NodaliaUtils?.cancelCardZoneTap?.(this);
          this._suppressNextHumidifierTap = false;
          this._skipNextSliderChange = null;
          this._modePanelOpen = false;
          this._fanModePanelOpen = false;
          this._draftHumidity.delete(previousEntity);
          this._lastKnownOnState.delete(previousEntity);
          this._clearOptimisticVisualSettle();
          this._clearOptimisticToggleState();
        }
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
          this._clearOptimisticToggleState();
          this._clearOptimisticVisualSettle();
          this._draftHumidity.clear();
          this._lastKnownOnState.clear();
          this._lastEntityRevision = "";
          this._powerTransition = this._controlsTransition = this._panelTransition = null;
          this._suppressNextHumidifierTap = false;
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
        if (entityId && this._draftHumidity.has(entityId) && !this._activeSliderDrag) {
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
        const modeEntityId = this._config?.mode_entity || "";
        const helperEntityId = this._config?.fan_mode_entity || "";
        const actualState = entityId ? hass?.states?.[entityId] || null : null;
        const toggle = this._optimisticToggle;
        const pending = hass === this._hass && toggle && toggle.entityId === entityId && Date.now() < toggle.expiresAt && this._isHumidifierToggleableState(actualState) && normalizeTextKey(actualState?.state) !== normalizeTextKey(toggle.expectedState);
        const state = pending ? this._composeOptimisticToggleState(actualState, toggle) : actualState;
        const modeEntityState = modeEntityId ? hass?.states?.[modeEntityId] || null : null;
        const helperState = helperEntityId ? hass?.states?.[helperEntityId] || null : null;
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          entityId,
          String(state?.state || ""),
          String(attrs._nodalia_optimistic_toggle || ""),
          String(attrs.friendly_name || ""),
          String(attrs.icon || ""),
          String(attrs.device_class || ""),
          String(attrs.action || ""),
          this._config?.show_entity_picture === true,
          String(this._config?.entity_picture || attrs.entity_picture_local || attrs.entity_picture || ""),
          Number(attrs.humidity ?? -1),
          Number(attrs.target_humidity ?? -1),
          Number(attrs.min_humidity ?? -1),
          Number(attrs.max_humidity ?? -1),
          String(attrs.mode || ""),
          Array.isArray(attrs.available_modes) ? attrs.available_modes.join("|") : "",
          modeEntityId,
          String(modeEntityState?.state || ""),
          Array.isArray(modeEntityState?.attributes?.options) ? modeEntityState.attributes.options.join("|") : "",
          helperEntityId,
          String(helperState?.state || ""),
          Array.isArray(helperState?.attributes?.options) ? helperState.attributes.options.join("|") : "",
          String(this._config?.layout || "compact"),
          Boolean(this._isCompactLayout),
          Boolean(this._modePanelOpen),
          Boolean(this._fanModePanelOpen),
          `${String(this._config?.tap_action || "")}|${String(this._config?.icon_tap_action ?? "")}|${String(this._config?.tap_service || "")}|${String(this._config?.icon_tap_service || "")}`,
          `${String(this._config?.hold_action || "")}|${String(this._config?.icon_hold_action ?? "")}|${String(this._config?.hold_service || "")}|${String(this._config?.icon_hold_service || "")}`
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "humidifier:", values }]);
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
      _getStoredHumidifierMemory() {
        return readDeviceStateMemory(HUMIDIFIER_MEMORY_STORAGE_KEY);
      }
      _storeHumidifierMemory(entityId, snapshot) {
        if (!entityId || !snapshot || typeof window === "undefined") {
          return;
        }
        try {
          const memory = this._getStoredHumidifierMemory();
          memory[entityId] = {
            attributes: { ...snapshot.attributes || {} },
            last_changed: snapshot.last_changed || (/* @__PURE__ */ new Date()).toISOString()
          };
          window.localStorage.setItem(HUMIDIFIER_MEMORY_STORAGE_KEY, JSON.stringify(memory));
        } catch {
        }
      }
      _getStoredHumidifierSnapshot(entityId) {
        return readDeviceStateSnapshot(HUMIDIFIER_MEMORY_STORAGE_KEY, entityId);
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
          this._storeHumidifierMemory(entityId, snapshot);
          return;
        }
        const attrs = actualState.attributes || {};
        const rememberedHumidity = parseFiniteNumericValue(attrs.humidity) ?? parseFiniteNumericValue(attrs.target_humidity);
        if (rememberedHumidity !== null && rememberedHumidity > 0) {
          this._lastKnownOnState.set(entityId, {
            ...snapshot,
            state: "on"
          });
          this._storeHumidifierMemory(entityId, snapshot);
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
        const stored = this._getStoredHumidifierSnapshot(entityId);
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
      _hasPublishedHumidity(actualState) {
        const attrs = actualState?.attributes || {};
        const humidity = Number(attrs.humidity);
        const targetHumidity = Number(attrs.target_humidity);
        return Number.isFinite(humidity) && humidity > 0 || Number.isFinite(targetHumidity) && targetHumidity > 0;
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
        if (this._hasPublishedHumidity(actualState)) {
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
        if (entityId && this._draftHumidity.has(entityId)) {
          const nextHumidity = clamp(
            Math.round(Number(this._draftHumidity.get(entityId))),
            this._getHumidityRange(actualState).min,
            this._getHumidityRange(actualState).max
          );
          attrs.humidity = nextHumidity;
          attrs.target_humidity = nextHumidity;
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
        if (!actualState || !this._isHumidifierToggleableState(actualState) || actualKey === expectedKey) {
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
        if (!entityId || !this._isHumidifierToggleableState(actualState)) {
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
        if (entityId && this._draftHumidity.has(entityId)) {
          const nextHumidity = clamp(
            Math.round(Number(this._draftHumidity.get(entityId))),
            this._getHumidityRange(actualState).min,
            this._getHumidityRange(actualState).max
          );
          attrs.humidity = nextHumidity;
          attrs.target_humidity = nextHumidity;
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
      _getExternalEntityState(entityId) {
        return entityId ? this._hass?.states?.[entityId] || null : null;
      }
      _isOn(state) {
        return String(state?.state || "") === "on";
      }
      _supportsTargetHumidity(state) {
        const attrs = state?.attributes || {};
        return parseFiniteNumericValue(attrs.humidity) !== null || parseFiniteNumericValue(attrs.target_humidity) !== null || parseFiniteNumericValue(attrs.min_humidity) !== null && parseFiniteNumericValue(attrs.max_humidity) !== null;
      }
      _getHumidityRange(state) {
        const min = parseFiniteNumericValue(state?.attributes?.min_humidity);
        const max = parseFiniteNumericValue(state?.attributes?.max_humidity);
        if (min !== null && max !== null && min < max) {
          return {
            min,
            max
          };
        }
        return {
          min: 30,
          max: 80
        };
      }
      _getTargetHumidity(state) {
        const entityId = this._config?.entity;
        if (entityId && this._draftHumidity.has(entityId)) {
          return clamp(Number(this._draftHumidity.get(entityId)), this._getHumidityRange(state).min, this._getHumidityRange(state).max);
        }
        const rawHumidity = parseFiniteNumericValue(state?.attributes?.humidity);
        if (rawHumidity !== null) {
          const range2 = this._getHumidityRange(state);
          return clamp(rawHumidity, range2.min, range2.max);
        }
        const rawTargetHumidity = parseFiniteNumericValue(state?.attributes?.target_humidity);
        if (rawTargetHumidity !== null) {
          const range2 = this._getHumidityRange(state);
          return clamp(rawTargetHumidity, range2.min, range2.max);
        }
        const range = this._getHumidityRange(state);
        return clamp(Math.round((range.min + range.max) / 2), range.min, range.max);
      }
      _syncDraftWithState() {
        const state = this._getActualState();
        const entityId = this._config?.entity;
        if (!entityId || !state || !this._draftHumidity.has(entityId)) {
          return;
        }
        const rawHumidity = parseFiniteNumericValue(state.attributes?.humidity);
        const rawTargetHumidity = parseFiniteNumericValue(state.attributes?.target_humidity);
        const actualHumidity = rawHumidity ?? rawTargetHumidity;
        const draftHumidity = Number(this._draftHumidity.get(entityId));
        const tolerance = Math.max(1, 1 / 2);
        if (actualHumidity !== null && Number.isFinite(draftHumidity) && Math.abs(actualHumidity - draftHumidity) <= tolerance) {
          this._draftHumidity.delete(entityId);
        }
      }
      _getHumidifierName(state) {
        return this._config?.name || state?.attributes?.friendly_name || this._config?.entity || "Humidifier";
      }
      _getHumidifierIcon(state) {
        if (this._config?.icon) {
          return this._config.icon;
        }
        const deviceClass = normalizeTextKey(state?.attributes?.device_class);
        if (deviceClass === "dehumidifier") {
          return this._isOn(state) ? "mdi:air-humidifier" : "mdi:air-humidifier-off";
        }
        return String(state?.attributes?.icon || "mdi:air-humidifier");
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
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const langCfg = this._config?.language ?? "auto";
        if (window.NodaliaI18n?.translateHumidifierDeviceState) {
          return window.NodaliaI18n.translateHumidifierDeviceState(hass, langCfg, state?.state);
        }
        const normalized = normalizeTextKey(state?.state);
        switch (normalized) {
          case "on":
            return "On";
          case "off":
            return "Off";
          case "humidifying":
            return "Humidifying";
          case "dehumidifying":
            return "Dehumidifying";
          case "drying":
            return "Drying";
          case "idle":
            return "Idle";
          default:
            return state?.state ? String(state.state) : "";
        }
      }
      _getModeOptions(state) {
        const modeEntity = this._getExternalEntityState(this._config?.mode_entity);
        if (Array.isArray(modeEntity?.attributes?.options)) {
          return modeEntity.attributes.options.map((item) => String(item || "").trim()).filter(Boolean).filter((option) => !this._isModeHidden("hidden_modes", option));
        }
        if (Array.isArray(state?.attributes?.available_modes)) {
          return state.attributes.available_modes.map((item) => String(item || "").trim()).filter(Boolean).filter((option) => !this._isModeHidden("hidden_modes", option));
        }
        return [];
      }
      _getCurrentMode(state) {
        const modeEntity = this._getExternalEntityState(this._config?.mode_entity);
        if (modeEntity?.state && !["unknown", "unavailable"].includes(modeEntity.state)) {
          return String(modeEntity.state);
        }
        if (state?.attributes?.mode) {
          return String(state.attributes.mode);
        }
        return "";
      }
      _getFanModeOptions() {
        const fanModeEntity = this._getExternalEntityState(this._config?.fan_mode_entity);
        return Array.isArray(fanModeEntity?.attributes?.options) ? fanModeEntity.attributes.options.map((item) => String(item || "").trim()).filter(Boolean).filter((option) => !this._isModeHidden("hidden_fan_modes", option)) : [];
      }
      _isModeHidden(field, value) {
        const hiddenModes = Array.isArray(this._config?.[field]) ? this._config[field] : [];
        const expectedKey = normalizeTextKey(value);
        return hiddenModes.some((item) => normalizeTextKey(item) === expectedKey);
      }
      _getCurrentFanMode() {
        const fanModeEntity = this._getExternalEntityState(this._config?.fan_mode_entity);
        if (fanModeEntity?.state && !["unknown", "unavailable"].includes(fanModeEntity.state)) {
          return String(fanModeEntity.state);
        }
        return "";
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
          panelDuration: clamp(Number(configuredAnimations.panel_duration) || DEFAULT_CONFIG.animations.panel_duration, 120, 2400),
          buttonBounceDuration: clamp(Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration, 120, 1200)
        };
      }
      _isTransitionAnimationActive(now = Date.now()) {
        return Boolean(
          (this._powerTransition?.endsAt ?? 0) > now || (this._controlsTransition?.endsAt ?? 0) > now || (this._panelTransition?.endsAt ?? 0) > now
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
            this._powerTransition || this._controlsTransition || this._panelTransition
          );
          this._powerTransition = null;
          this._controlsTransition = null;
          this._panelTransition = null;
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
        const frame = window.requestAnimationFrame(() => {
          this._bounceFrames.delete(frame);
          if (!this.isConnected) return;
          const button = this.shadowRoot?.querySelector(selector);
          if (!(button instanceof HTMLElement)) {
            return;
          }
          this._triggerButtonBounce(button);
        });
        this._bounceFrames.add(frame);
      }
      _setHumidifierService(service, data = {}) {
        if (!this._hass || !this._config?.entity) {
          return;
        }
        invokeHassService(this, this._hass, "humidifier", service, {
          entity_id: this._config.entity,
          ...data
        });
      }
      _callOptionService(entityId, option) {
        if (!this._hass || !entityId || !option) {
          return;
        }
        const [domain] = entityId.split(".");
        if (domain === "select") {
          invokeHassService(this, this._hass, "select", "select_option", {
            entity_id: entityId,
            option
          });
          return;
        }
        if (domain === "input_select") {
          invokeHassService(this, this._hass, "input_select", "select_option", {
            entity_id: entityId,
            option
          });
        }
      }
      _toggleHumidifier(state) {
        const actualState = this._getActualState();
        const effectiveState = state || this._getState();
        const turnOff = this._isOn(effectiveState);
        this._startOptimisticToggle(turnOff ? "off" : "on", actualState);
        if (turnOff) {
          this._setHumidifierService("turn_off");
          this._render();
          return;
        }
        this._setHumidifierService("turn_on");
        this._render();
      }
      _isHumidifierToggleableState(state) {
        const key = String(state?.state || "").trim().toLowerCase();
        return key === "on" || key === "off";
      }
      _resolveHumidifierTapEffect(zone) {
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
          return this._isHumidifierToggleableState(state) ? "toggle" : "more-info";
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
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Humidifier Card", serviceValue);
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
      _executeHumidifierTapEffect(zone, effect) {
        const isIcon = zone === "icon";
        switch (effect) {
          case "toggle":
            this._toggleHumidifier(this._getState());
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
      _resolveHumidifierHoldEffect(zone) {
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
          return this._isHumidifierToggleableState(state) ? "toggle" : "more-info";
        }
        return effect;
      }
      _executeHumidifierHoldEffect(zone, effect) {
        const isIcon = zone === "icon";
        switch (effect) {
          case "toggle":
            this._toggleHumidifier(this._getState());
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
      _commitHumidity(value) {
        const state = this._getState();
        const range = this._getHumidityRange(state);
        const nextValue = clamp(Math.round(Number(value)), range.min, range.max);
        if (!Number.isFinite(nextValue)) {
          return;
        }
        this._setHumidifierService("set_humidity", {
          humidity: nextValue
        });
      }
      _changeHumidityBy(direction, state = this._getState()) {
        if (!state || !this._supportsTargetHumidity(state)) {
          return;
        }
        const step = 1;
        const range = this._getHumidityRange(state);
        const nextValue = clamp(this._getTargetHumidity(state) + Number(direction) * step, range.min, range.max);
        this._draftHumidity.set(this._config.entity, nextValue);
        this._updateHumidityPreview(nextValue);
        this._commitHumidity(nextValue);
      }
      _commitMode(mode) {
        if (!mode) {
          return;
        }
        if (this._config?.mode_entity) {
          this._callOptionService(this._config.mode_entity, mode);
          return;
        }
        this._setHumidifierService("set_mode", {
          mode
        });
      }
      _commitFanMode(mode) {
        if (!mode || !this._config?.fan_mode_entity) {
          return;
        }
        this._callOptionService(this._config.fan_mode_entity, mode);
      }
      _getPanelMarkup(panelKey, state = this._getState()) {
        if (panelKey === "mode") {
          const modeOptions = this._config?.show_mode_button !== false ? this._getModeOptions(state) : [];
          const currentMode = this._getCurrentMode(state);
          if (!modeOptions.length) {
            return "";
          }
          return `
        <div class="humidifier-card__panel">
          ${modeOptions.map((mode) => `
              <button
                type="button"
                class="humidifier-card__option ${normalizeTextKey(mode) === normalizeTextKey(currentMode) ? "is-active" : ""}"
                data-humidifier-action="mode"
                data-mode="${escapeHtml(mode)}"
              >
                ${escapeHtml(translateModeLabel(mode, this._hass, this._config?.language ?? "auto"))}
              </button>
            `).join("")}
        </div>
      `;
        }
        if (panelKey === "fan") {
          const fanModeOptions = this._config?.show_fan_mode_button !== false ? this._getFanModeOptions() : [];
          const currentFanMode = this._getCurrentFanMode();
          if (!fanModeOptions.length) {
            return "";
          }
          return `
        <div class="humidifier-card__panel">
          ${fanModeOptions.map((mode) => `
              <button
                type="button"
                class="humidifier-card__option ${normalizeTextKey(mode) === normalizeTextKey(currentFanMode) ? "is-active" : ""}"
                data-humidifier-action="fan-mode"
                data-mode="${escapeHtml(mode)}"
              >
                ${escapeHtml(translateModeLabel(mode, this._hass, this._config?.language ?? "auto"))}
              </button>
            `).join("")}
        </div>
      `;
        }
        return "";
      }
      _setPanelToggleButtonsState(panelKey) {
        this.shadowRoot?.querySelectorAll('[data-humidifier-action="toggle-mode-panel"]').forEach((button) => {
          if (button instanceof HTMLElement) {
            button.classList.toggle("humidifier-card__control--active", panelKey === "mode");
          }
        });
        this.shadowRoot?.querySelectorAll('[data-humidifier-action="toggle-fan-mode-panel"]').forEach((button) => {
          if (button instanceof HTMLElement) {
            button.classList.toggle("humidifier-card__control--active", panelKey === "fan");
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
        releaseViewAnimationWork(this._panelWork);
        this._bounceFrames.forEach((frame) => window.cancelAnimationFrame(frame));
        this._bounceFrames.clear();
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      _waitForPanelAnimation(panel, callback, delay) {
        waitForViewPanelAnimation(this._panelWork, panel, callback, delay);
      }
      _setVisiblePanelKey(panelKey, state = this._getState()) {
        this._cancelPanelAnimations();
        const generation = this._panelWork.generation;
        const nextPanelKey = panelKey === "mode" || panelKey === "fan" ? panelKey : "";
        this._modePanelOpen = nextPanelKey === "mode";
        this._fanModePanelOpen = nextPanelKey === "fan";
        this._lastRenderedPanelKey = nextPanelKey;
        this._setPanelToggleButtonsState(nextPanelKey);
        const controlsInner = this.shadowRoot?.querySelector(".humidifier-card__controls-inner");
        const animations = this._getAnimationSettings();
        const panelMarkup = nextPanelKey ? this._getPanelMarkup(nextPanelKey, state) : "";
        if (panelMarkup) {
          this._lastPanelMarkup = panelMarkup;
        }
        if (!controlsInner || !(controlsInner instanceof HTMLElement) || !state || !this._isOn(state)) {
          this._render();
          return;
        }
        const existingPanel = controlsInner.querySelector(".humidifier-card__panel-shell");
        if (!animations.enabled) {
          if (existingPanel instanceof HTMLElement) {
            existingPanel.remove();
          }
          if (panelMarkup) {
            const panelNode = createMarkupElement(`
          <div class="humidifier-card__panel-shell" data-panel-key="${nextPanelKey}">
            <div class="humidifier-card__panel-inner">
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
        const removePanel = (panel, onDone = null) => {
          if (!(panel instanceof HTMLElement)) {
            if (typeof onDone === "function") {
              onDone();
            }
            return;
          }
          panel.classList.remove("humidifier-card__panel-shell--entering");
          panel.classList.add("humidifier-card__panel-shell--leaving");
          const finalizeRemoval = () => {
            if (generation !== this._panelWork.generation || !this.isConnected) return;
            if (panel.isConnected) {
              panel.remove();
            }
            if (typeof onDone === "function") {
              onDone();
            }
          };
          this._waitForPanelAnimation(panel, finalizeRemoval, animations.panelDuration + 80);
        };
        const appendPanel = () => {
          if (generation !== this._panelWork.generation || !this.isConnected) return;
          if (!panelMarkup) {
            return;
          }
          const panelNode = createMarkupElement(`
        <div class="humidifier-card__panel-shell humidifier-card__panel-shell--entering" data-panel-key="${nextPanelKey}">
          <div class="humidifier-card__panel-inner">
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
            if (generation !== this._panelWork.generation || !this.isConnected) return;
            if (panelNode.isConnected) {
              panelNode.classList.remove("humidifier-card__panel-shell--entering");
            }
          };
          this._waitForPanelAnimation(panelNode, finalizeEnter, animations.panelDuration + 80);
        };
        if (!nextPanelKey) {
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
        const existingPanelKey = existingPanel instanceof HTMLElement ? existingPanel.dataset.panelKey || "" : "";
        if (existingPanel instanceof HTMLElement && existingPanelKey === nextPanelKey) {
          if (existingPanel.classList.contains("humidifier-card__panel-shell--leaving")) {
            existingPanel.remove();
          } else {
            const panelInner = existingPanel.querySelector(".humidifier-card__panel-inner");
            if (panelInner instanceof HTMLElement) {
              panelInner.innerHTML = panelMarkup;
            }
            if (existingPanel.classList.contains("humidifier-card__panel-shell--entering")) {
              this._waitForPanelAnimation(existingPanel, () => {
                if (generation === this._panelWork.generation) existingPanel.classList.remove("humidifier-card__panel-shell--entering");
              }, animations.panelDuration + 80);
            }
            return;
          }
        }
        if (existingPanel instanceof HTMLElement) {
          removePanel(existingPanel, appendPanel);
          return;
        }
        appendPanel();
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
          navigator.vibrate(patterns[style] || HAPTIC_PATTERNS.selection);
        }
      }
      _updateHumidityPreview(value) {
        const slider = this.shadowRoot?.querySelector('.humidifier-card__slider[data-humidifier-control="humidity"]');
        const state = this._getState();
        const range = this._getHumidityRange(state);
        const nextValue = clamp(Number(value), range.min, range.max);
        const progress = (nextValue - range.min) / Math.max(range.max - range.min, 1) * 100;
        if (slider instanceof HTMLInputElement) {
          slider.style.setProperty("--humidity", String(clamp(progress, 0, 100)));
          slider.closest(".humidifier-card__slider-shell")?.style.setProperty("--humidity", String(clamp(progress, 0, 100)));
        }
        const dial = this.shadowRoot?.querySelector(".humidifier-card__circular-dial");
        if (dial instanceof HTMLElement) {
          const model = getCircularLayoutDialModel(nextValue, range.min, range.max);
          dial.style.setProperty("--circular-progress", String(model.progress));
          dial.style.setProperty("--circular-marker-left", `${model.markerLeft}%`);
          dial.style.setProperty("--circular-marker-top", `${model.markerTop}%`);
        }
        const chip = this.shadowRoot?.querySelector('[data-humidifier-chip="humidity"]');
        if (chip instanceof HTMLElement) {
          chip.textContent = `${Math.round(nextValue)}%`;
        }
      }
      _hapticOnSliderStep(steppedValue, { commit = false } = {}) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
        if (scrolls.humidity === false) {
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
        const state = this._getState();
        const range = this._getHumidityRange(state);
        const nextValue = clamp(Number(value), range.min, range.max);
        const stepped = Math.round(nextValue);
        this._draftHumidity.set(this._config.entity, nextValue);
        this._updateHumidityPreview(nextValue);
        this._hapticOnSliderStep(stepped, { commit });
        if (commit) {
          this._commitHumidity(nextValue);
        }
      }
      _getCircularDialStep() {
        return 1;
      }
      _applyCircularDialValue(value, options = {}) {
        const commit = options.commit === true;
        const state = this._getState();
        const range = this._getHumidityRange(state);
        const nextValue = clamp(Number(value), range.min, range.max);
        const stepped = Math.round(nextValue);
        this._draftHumidity.set(this._config.entity, nextValue);
        this._updateHumidityPreview(nextValue);
        this._hapticOnSliderStep(stepped, { commit });
        if (commit) {
          this._commitHumidity(nextValue);
        }
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        this._suppressNextHumidifierTap = false;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.humidifierControl)
        );
        if (!this._activeSliderDrag && slider && (typeof event.button !== "number" || event.button === 0)) {
          this._startSliderDrag(slider, event.clientX, event, event.pointerId);
          return;
        }
        if (this._activeSliderDrag || typeof event.button === "number" && event.button !== 0) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.humidifierAction && node.dataset.humidifierAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("humidifier-card__circular-dial"));
        if (!dial || !this._supportsTargetHumidity(this._getState())) {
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
        if (!state || !this._supportsTargetHumidity(state)) {
          return;
        }
        const step = this._getCircularDialStep();
        const range = this._getHumidityRange(state);
        const seedValue = this._getTargetHumidity(state);
        this._activeSliderDrag = {
          kind: "circular",
          dial,
          geometry: dial.getBoundingClientRect(),
          range,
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
        slider.closest(".humidifier-card__slider-shell")?.classList.add("is-dragging");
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
          this._suppressNextHumidifierTap = true;
          if (this._pendingRenderAfterDrag) {
            this._pendingRenderAfterDrag = false;
            this._render();
          }
          return;
        }
        const nextValue = getRangeValueFromGeometry(drag.geometry, drag.slider.value, clientX);
        drag.slider.closest(".humidifier-card__slider-shell")?.classList.remove("is-dragging");
        drag.slider.value = String(nextValue);
        this._skipNextSliderChange = drag.slider;
        this._applySliderValue(drag.slider, nextValue, { commit: true });
        this._activeSliderDrag = null;
        this._detachWindowDragListeners();
        this._suppressNextHumidifierTap = true;
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
      _onShadowMouseDown(event) {
        if (!(event instanceof MouseEvent)) return;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.humidifierControl)
        );
        if (!this._activeSliderDrag && slider && event.button === 0) {
          this._startSliderDrag(slider, event.clientX, event);
          return;
        }
        if (this._activeSliderDrag || event.button !== 0) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.humidifierAction && node.dataset.humidifierAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("humidifier-card__circular-dial"));
        if (!dial || !this._supportsTargetHumidity(this._getState())) {
          return;
        }
        this._startCircularDialDrag(dial, event.clientX, event.clientY, event);
      }
      _onShadowTouchStart(event) {
        if (!(event instanceof TouchEvent)) return;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.humidifierControl)
        );
        if (!this._activeSliderDrag && slider && event.touches?.length) {
          this._startSliderDrag(slider, event.touches[0]?.clientX ?? 0, event);
          return;
        }
        if (this._activeSliderDrag || !event.touches?.length) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.humidifierAction && node.dataset.humidifierAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("humidifier-card__circular-dial"));
        if (!dial || !this._supportsTargetHumidity(this._getState())) {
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
        else if (drag?.kind === "linear") drag.slider.closest(".humidifier-card__slider-shell")?.classList.remove("is-dragging");
        this._activeSliderDrag = null;
        this._detachWindowDragListeners();
        this._draftHumidity.delete(this._config.entity);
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
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.humidifierControl));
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
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.humidifierControl));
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
        this._suppressNextHumidifierTap = false;
        const target = event.composedPath()[0];
        if (target instanceof HTMLElement && !(target instanceof HTMLButtonElement) && target.dataset.humidifierAction === "body") this._onShadowClick(event);
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const suppressTap = this._suppressNextHumidifierTap;
        this._suppressNextHumidifierTap = false;
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && Boolean(node.dataset.humidifierControl)
        );
        if (slider) {
          return;
        }
        const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.humidifierAction));
        if (!actionButton) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const state = this._getState();
        const humidifierAction = actionButton.dataset.humidifierAction;
        if (humidifierAction === "body" || humidifierAction === "icon") {
          const zone = humidifierAction;
          if (zone === "body" && window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
            return;
          }
          if (suppressTap) {
            return;
          }
          const effect = this._resolveHumidifierTapEffect(zone);
          if (effect === "none") {
            return;
          }
          this._triggerHaptic();
          this._executeHumidifierTapEffect(zone, effect);
          return;
        }
        this._triggerHaptic();
        switch (humidifierAction) {
          case "decrease-humidity":
            this._triggerButtonBounce(actionButton);
            this._changeHumidityBy(-1, state);
            break;
          case "increase-humidity":
            this._triggerButtonBounce(actionButton);
            this._changeHumidityBy(1, state);
            break;
          case "toggle-mode-panel":
            this._triggerButtonBounce(actionButton);
            this._setVisiblePanelKey(this._modePanelOpen ? "" : "mode", state);
            break;
          case "toggle-fan-mode-panel":
            this._triggerButtonBounce(actionButton);
            this._setVisiblePanelKey(this._fanModePanelOpen ? "" : "fan", state);
            break;
          case "mode":
            this._triggerButtonBounce(actionButton);
            if (actionButton.dataset.mode) {
              this._commitMode(actionButton.dataset.mode);
            }
            break;
          case "fan-mode":
            this._triggerButtonBounce(actionButton);
            if (actionButton.dataset.mode) {
              this._commitFanMode(actionButton.dataset.mode);
            }
            break;
          default:
            break;
        }
      }
      _humidifierCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.humidifierCard;
        const enPack = window.NodaliaI18n?.strings?.("en")?.humidifierCard;
        const raw = (isObject(pack) ? pack[key] : void 0) ?? (isObject(enPack) ? enPack[key] : void 0);
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _humidifierAria(key, fallback = "") {
        return window.NodaliaI18n?.translateHumidifierAria?.(this._hass, this._config?.language ?? "auto", key, fallback) || fallback;
      }
      _renderEmptyState() {
        const title = escapeHtml(this._humidifierCardUi("emptyTitle", "Nodalia Humidifier Card"));
        const body = escapeHtml(
          this._humidifierCardUi("emptyBody", "Set `entity` to a `humidifier.*` entity to show this card.")
        );
        return `
      <ha-card class="humidifier-card humidifier-card--empty">
        <div class="humidifier-card__empty-title">${title}</div>
        <div class="humidifier-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _render() {
        this._cancelPanelAnimations();
        if (!this.shadowRoot) {
          return;
        }
        const focused = this.shadowRoot.activeElement;
        const focusSelector = focused instanceof HTMLElement ? focused.localName + [...focused.attributes].filter((attribute) => attribute.name.startsWith("data-") || attribute.name === "type").map((attribute) => `[${attribute.name}="${CSS.escape(attribute.value)}"]`).join("") : "";
        const config = this._config || normalizeConfig({});
        const styles = config.styles;
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          config.entity,
          { cardClass: "humidifier-card" }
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
        const title = this._getHumidifierName(state);
        const icon = this._getHumidifierIcon(state);
        const entityPicture = this._getEntityPicture(state);
        const accentColor = this._getAccentColor(state);
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const darkenBubbleIconGlyph = isOn && Boolean(window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor));
        const showUnavailableBadge = isUnavailableState(state);
        const canSetHumidity = this._supportsTargetHumidity(state);
        const supportsHumidity = config.show_slider !== false && canSetHumidity;
        const humidityRange = this._getHumidityRange(state);
        const currentHumidity = this._getTargetHumidity(state);
        const humidityProgress = (currentHumidity - humidityRange.min) / Math.max(humidityRange.max - humidityRange.min, 1) * 100;
        const modeOptions = config.show_mode_button !== false ? this._getModeOptions(state) : [];
        const currentMode = this._getCurrentMode(state);
        const fanModeOptions = config.show_fan_mode_button !== false ? this._getFanModeOptions() : [];
        const currentFanMode = this._getCurrentFanMode();
        const isCompactLayout = this._isCompactLayout;
        const chips = [];
        if (config.show_state === true) {
          chips.push(`<div class="humidifier-card__chip humidifier-card__chip--state">${escapeHtml(this._getStateLabel(state))}</div>`);
        }
        if (config.show_target_humidity_chip !== false && canSetHumidity) {
          chips.push(`<div class="humidifier-card__chip" data-humidifier-chip="humidity">${escapeHtml(`${Math.round(currentHumidity)}%`)}</div>`);
        }
        if (config.show_mode_chip !== false && currentMode) {
          chips.push(`<div class="humidifier-card__chip">${escapeHtml(translateModeLabel(currentMode, this._hass, config.language ?? "auto"))}</div>`);
        }
        if (config.show_fan_mode_chip !== false && currentFanMode) {
          chips.push(`<div class="humidifier-card__chip">${escapeHtml(translateModeLabel(currentFanMode, this._hass, config.language ?? "auto"))}</div>`);
        }
        const showTitle = true;
        const showCopyBlock = showTitle || chips.length > 0;
        const hasSecondaryControls = modeOptions.length > 0 || fanModeOptions.length > 0;
        const showCompactSecondary = hasSecondaryControls;
        if (!modeOptions.length) {
          this._modePanelOpen = false;
        }
        if (!fanModeOptions.length) {
          this._fanModePanelOpen = false;
        }
        const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 54%, transparent 100%), ${styles.card.background}`;
        const onCardShadow = `0 12px 28px rgba(0, 0, 0, 0.14)`;
        const animations = this._getAnimationSettings();
        const now = Date.now();
        const wasOn = this._lastRenderedIsOn;
        const currentPanelKey = isOn ? this._modePanelOpen && modeOptions.length ? "mode" : this._fanModePanelOpen && fanModeOptions.length ? "fan" : "" : "";
        let powerAnimationState = "";
        let controlsAnimationState = "";
        let panelAnimationState = "";
        if (!animations.enabled) {
          this._powerTransition = null;
          this._controlsTransition = null;
          this._panelTransition = null;
        } else if (wasOn !== null && wasOn !== isOn) {
          powerAnimationState = isOn ? "powering-up" : "powering-down";
          this._powerTransition = {
            endsAt: now + animations.powerDuration,
            startedAt: now,
            state: powerAnimationState
          };
          if (supportsHumidity || hasSecondaryControls || this._lastControlsMarkup) {
            controlsAnimationState = isOn ? "entering" : "leaving";
            this._controlsTransition = {
              endsAt: now + animations.controlsDuration,
              startedAt: now,
              state: controlsAnimationState
            };
          } else {
            this._controlsTransition = null;
          }
          this._panelTransition = null;
        } else {
          if ((this._powerTransition?.endsAt ?? 0) > now) {
            powerAnimationState = this._powerTransition?.state || "";
          } else {
            this._powerTransition = null;
          }
          if ((this._controlsTransition?.endsAt ?? 0) > now) {
            controlsAnimationState = this._controlsTransition?.state || "";
          } else {
            this._controlsTransition = null;
          }
          if (isOn && this._lastRenderedPanelKey !== currentPanelKey) {
            panelAnimationState = currentPanelKey ? "entering" : "leaving";
            this._panelTransition = {
              endsAt: now + animations.panelDuration,
              startedAt: now,
              state: panelAnimationState
            };
          } else if ((this._panelTransition?.endsAt ?? 0) > now) {
            panelAnimationState = this._panelTransition?.state || "";
          } else {
            this._panelTransition = null;
          }
          if (!isOn) {
            this._panelTransition = null;
          }
        }
        const shouldAnimateHumidityFill = animations.enabled && powerAnimationState === "powering-up" && isOn && supportsHumidity;
        const humidityFillDuration = shouldAnimateHumidityFill ? clamp(Math.round(animations.controlsDuration * 0.82), 220, 1100) : 0;
        let humidityFillDelay = 0;
        if (shouldAnimateHumidityFill && this._powerTransition?.startedAt != null) {
          const fillElapsed = now - Number(this._powerTransition.startedAt);
          if (fillElapsed > 0) {
            humidityFillDelay = -clamp(fillElapsed, 0, humidityFillDuration);
          }
        }
        const humiditySliderShellClass = shouldAnimateHumidityFill ? " humidifier-card__slider-shell--humidity-fill" : "";
        const shouldAnimateHumidityEmpty = animations.enabled && controlsAnimationState === "leaving";
        const humidityEmptyDuration = shouldAnimateHumidityEmpty ? clamp(Math.round(animations.controlsDuration * 0.72), 180, 900) : 0;
        let humidityEmptyDelay = 0;
        if (shouldAnimateHumidityEmpty && this._controlsTransition?.startedAt != null) {
          humidityEmptyDelay = -clamp(now - Number(this._controlsTransition.startedAt), 0, humidityEmptyDuration);
        }
        const mainControlsMarkup = isOn && supportsHumidity ? `
        <div class="humidifier-card__slider-row ${showCompactSecondary ? "" : "humidifier-card__slider-row--solo"}">
          <div class="humidifier-card__slider-wrap">
            <div class="humidifier-card__slider-shell${humiditySliderShellClass}" style="--humidity:${clamp(humidityProgress, 0, 100)}; --humidity-target:${clamp(humidityProgress, 0, 100)};">
              <div class="humidifier-card__slider-track"></div>
              <input
                type="range"
                class="humidifier-card__slider"
                data-humidifier-control="humidity"
                min="${humidityRange.min}"
                max="${humidityRange.max}"
                step="any"
                value="${currentHumidity}"
                style="--humidity:${clamp(humidityProgress, 0, 100)};"
                aria-label="${escapeHtml(this._humidifierAria("targetHumidity", "Target humidity"))}"
              />
              <div class="humidifier-card__slider-thumb" aria-hidden="true"></div>
            </div>
          </div>
          ${showCompactSecondary ? `
                <div class="humidifier-card__slider-actions">
                  ${modeOptions.length ? `
                        <button
                          type="button"
                          class="humidifier-card__control ${this._modePanelOpen ? "humidifier-card__control--active" : ""}"
                          data-humidifier-action="toggle-mode-panel"
                          aria-label="${escapeHtml(this._humidifierAria("showModes", "Show modes"))}"
                        >
                          <ha-icon icon="mdi:tune-variant"></ha-icon>
                        </button>
                      ` : ""}
                  ${fanModeOptions.length ? `
                        <button
                          type="button"
                          class="humidifier-card__control ${this._fanModePanelOpen ? "humidifier-card__control--active" : ""}"
                          data-humidifier-action="toggle-fan-mode-panel"
                          aria-label="${escapeHtml(this._humidifierAria("showSpeeds", "Show speeds"))}"
                        >
                          <ha-icon icon="mdi:fan"></ha-icon>
                        </button>
                      ` : ""}
                </div>
              ` : ""}
        </div>
      ` : !supportsHumidity && showCompactSecondary && isOn ? `
          <div class="humidifier-card__controls">
            ${modeOptions.length ? `
                  <button
                    type="button"
                    class="humidifier-card__control ${this._modePanelOpen ? "humidifier-card__control--active" : ""}"
                    data-humidifier-action="toggle-mode-panel"
                    aria-label="${escapeHtml(this._humidifierAria("showModes", "Show modes"))}"
                  >
                    <ha-icon icon="mdi:tune-variant"></ha-icon>
                  </button>
                ` : ""}
            ${fanModeOptions.length ? `
                  <button
                    type="button"
                    class="humidifier-card__control ${this._fanModePanelOpen ? "humidifier-card__control--active" : ""}"
                    data-humidifier-action="toggle-fan-mode-panel"
                    aria-label="${escapeHtml(this._humidifierAria("showSpeeds", "Show speeds"))}"
                  >
                    <ha-icon icon="mdi:fan"></ha-icon>
                  </button>
                ` : ""}
          </div>
        ` : "";
        const currentPanelMarkup = currentPanelKey === "mode" ? `
        <div class="humidifier-card__panel">
          ${modeOptions.map((mode) => `
              <button
                type="button"
                class="humidifier-card__option ${normalizeTextKey(mode) === normalizeTextKey(currentMode) ? "is-active" : ""}"
                data-humidifier-action="mode"
                data-mode="${escapeHtml(mode)}"
              >
                ${escapeHtml(translateModeLabel(mode, this._hass, config.language ?? "auto"))}
              </button>
            `).join("")}
        </div>
      ` : currentPanelKey === "fan" ? `
          <div class="humidifier-card__panel">
            ${fanModeOptions.map((mode) => `
                <button
                  type="button"
                  class="humidifier-card__option ${normalizeTextKey(mode) === normalizeTextKey(currentFanMode) ? "is-active" : ""}"
                  data-humidifier-action="fan-mode"
                  data-mode="${escapeHtml(mode)}"
                >
                  ${escapeHtml(translateModeLabel(mode, this._hass, config.language ?? "auto"))}
                </button>
              `).join("")}
          </div>
        ` : "";
        const panelContentMarkup = currentPanelMarkup || (panelAnimationState === "leaving" ? this._lastPanelMarkup : "");
        const panelShellMarkup = panelContentMarkup ? `
        <div class="humidifier-card__panel-shell ${panelAnimationState ? `humidifier-card__panel-shell--${panelAnimationState}` : ""}" data-panel-key="${currentPanelKey || "hidden"}">
          <div class="humidifier-card__panel-inner">
            ${panelContentMarkup}
          </div>
        </div>
      ` : "";
        const currentControlsAnimatedMarkup = [
          mainControlsMarkup,
          panelShellMarkup
        ].filter(Boolean).join("");
        const currentControlsStaticMarkup = [
          mainControlsMarkup,
          currentPanelMarkup ? `
          <div class="humidifier-card__panel-shell" data-panel-key="${currentPanelKey || "hidden"}">
            <div class="humidifier-card__panel-inner">
              ${currentPanelMarkup}
            </div>
          </div>
        ` : ""
        ].filter(Boolean).join("");
        const controlsContentMarkup = isOn ? currentControlsAnimatedMarkup : controlsAnimationState === "leaving" ? this._lastControlsMarkup : "";
        const controlsShellMarkup = controlsContentMarkup ? `
        <div class="humidifier-card__controls-shell ${controlsAnimationState ? `humidifier-card__controls-shell--${controlsAnimationState}` : ""}" data-nodalia-tap-shield="true">
          <div class="humidifier-card__controls-inner">
            ${controlsContentMarkup}
          </div>
        </div>
      ` : "";
        const circularDial = getCircularLayoutDialModel(currentHumidity, humidityRange.min, humidityRange.max);
        const circularControlsMarkup = `
      <div class="humidifier-card__circular-layout">
        <div class="humidifier-card__circular-dial" data-nodalia-tap-shield="true" style="--circular-progress:${circularDial.progress};--circular-marker-left:${circularDial.markerLeft}%;--circular-marker-top:${circularDial.markerTop}%;">
          <svg viewBox="0 0 240 240" aria-hidden="true">
            <circle class="humidifier-card__circular-track" cx="120" cy="120" r="86" pathLength="100"></circle>
            <circle class="humidifier-card__circular-hit" cx="120" cy="120" r="86" pathLength="100" data-humidifier-control="circular-dial"></circle>
            <circle class="humidifier-card__circular-progress" cx="120" cy="120" r="86" pathLength="100"></circle>
          </svg>
          <span class="humidifier-card__circular-thumb" data-humidifier-control="circular-dial" aria-hidden="true"></span>
          <div class="humidifier-card__circular-center">
            <strong data-humidifier-chip="humidity">${escapeHtml(`${Math.round(currentHumidity)}%`)}</strong>
            <span class="humidifier-card__circular-divider" aria-hidden="true"></span>
            <span>${escapeHtml(this._humidifierAria("targetHumidity", "Target humidity"))}</span>
            <div class="humidifier-card__circular-actions">
              ${modeOptions.length ? `<button type="button" class="humidifier-card__control ${this._modePanelOpen ? "humidifier-card__control--active" : ""}" data-humidifier-action="toggle-mode-panel" aria-label="${escapeHtml(this._humidifierAria("showModes", "Show modes"))}"><ha-icon icon="mdi:tune-variant"></ha-icon></button>` : ""}
              ${fanModeOptions.length ? `<button type="button" class="humidifier-card__control ${this._fanModePanelOpen ? "humidifier-card__control--active" : ""}" data-humidifier-action="toggle-fan-mode-panel" aria-label="${escapeHtml(this._humidifierAria("showSpeeds", "Show speeds"))}"><ha-icon icon="mdi:fan"></ha-icon></button>` : ""}
            </div>
          </div>
        </div>
        <div class="humidifier-card__circular-steps">
          <button type="button" class="humidifier-card__circular-step" data-nodalia-tap-shield="true" data-humidifier-action="decrease-humidity" ${supportsHumidity ? "" : "disabled"} aria-label="${escapeHtml(this._humidifierAria("decreaseHumidity", "Decrease humidity"))}">&minus;</button>
          <button type="button" class="humidifier-card__circular-power ${isOn ? "is-active" : ""}" data-humidifier-action="icon" aria-label="${escapeHtml(window.NodaliaI18n?.translateCommonAria?.(this._hass, config.language ?? "auto", "togglePower", "Turn on or off") || "Turn on or off")}"><ha-icon icon="mdi:power"></ha-icon></button>
          <button type="button" class="humidifier-card__circular-step" data-nodalia-tap-shield="true" data-humidifier-action="increase-humidity" ${supportsHumidity ? "" : "disabled"} aria-label="${escapeHtml(this._humidifierAria("increaseHumidity", "Increase humidity"))}">+</button>
        </div>
        <div class="humidifier-card__controls-inner">${panelShellMarkup}</div>
      </div>
    `;
        const powerAnimationRemaining = powerAnimationState && this._powerTransition ? Math.max(0, this._powerTransition.endsAt - now) : 0;
        const powerAnimationDelay = powerAnimationState && this._powerTransition ? -clamp(now - Number(this._powerTransition.startedAt || now), 0, animations.powerDuration) : 0;
        const controlsAnimationRemaining = controlsAnimationState && this._controlsTransition ? Math.max(0, this._controlsTransition.endsAt - now) : 0;
        const controlsAnimationDelay = controlsAnimationState && this._controlsTransition ? -clamp(now - Number(this._controlsTransition.startedAt || now), 0, animations.controlsDuration) : 0;
        const panelAnimationRemaining = panelAnimationState && this._panelTransition ? Math.max(0, this._panelTransition.endsAt - now) : 0;
        const panelAnimationDelay = panelAnimationState && this._panelTransition ? -clamp(now - Number(this._panelTransition.startedAt || now), 0, animations.panelDuration) : 0;
        const humidityFillAnimationRemaining = shouldAnimateHumidityFill && this._powerTransition ? Math.max(0, Number(this._powerTransition.startedAt) + humidityFillDuration - now) : 0;
        const humidityEmptyAnimationRemaining = shouldAnimateHumidityEmpty && this._controlsTransition ? Math.max(0, Number(this._controlsTransition.startedAt) + humidityEmptyDuration - now) : 0;
        const shouldCleanupAfterAnimation = Boolean(
          powerAnimationRemaining || controlsAnimationRemaining || panelAnimationRemaining || humidityFillAnimationRemaining || humidityEmptyAnimationRemaining
        );
        const cleanupDelay = shouldCleanupAfterAnimation ? Math.max(
          powerAnimationRemaining,
          controlsAnimationRemaining,
          panelAnimationRemaining,
          humidityFillAnimationRemaining,
          humidityEmptyAnimationRemaining
        ) + 40 : 0;
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const contentEntranceDuration = clamp(Math.round(animations.controlsDuration * 0.9), 180, 900);
        if (currentPanelMarkup) {
          this._lastPanelMarkup = currentPanelMarkup;
        }
        if (isOn && currentControlsStaticMarkup && panelAnimationState !== "leaving") {
          this._lastControlsMarkup = currentControlsStaticMarkup;
        }
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --humidifier-card-content-duration: ${animations.enabled ? contentEntranceDuration : 0}ms;
          display: block;
        }

        * {
          box-sizing: border-box;
        }

        ha-card.humidifier-card {
          --humidifier-card-controls-max-height: 360px;
          --humidifier-card-controls-gap: calc(${styles.card.gap} + 4px);
          --humidifier-card-controls-duration: ${animations.controlsDuration}ms;
          --humidifier-card-controls-delay: ${controlsAnimationDelay}ms;
          --humidifier-card-panel-duration: ${animations.panelDuration}ms;
          --humidifier-card-panel-delay: ${panelAnimationDelay}ms;
          --humidifier-card-power-duration: ${animations.powerDuration}ms;
          --humidifier-card-power-delay: ${powerAnimationDelay}ms;
          --humidifier-card-humidity-fill-delay: ${humidityFillDelay}ms;
          --humidifier-card-humidity-fill-duration: ${humidityFillDuration}ms;
          --humidifier-card-humidity-empty-delay: ${humidityEmptyDelay}ms;
          --humidifier-card-humidity-empty-duration: ${humidityEmptyDuration}ms;
          --humidifier-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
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

        .humidifier-card.is-off {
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

        .humidifier-card--powering-up {
          animation: humidifier-card-power-up var(--humidifier-card-power-duration) cubic-bezier(0.24, 0.82, 0.25, 1) var(--humidifier-card-power-delay, 0ms) both;
        }

        .humidifier-card--powering-down {
          animation: humidifier-card-power-down var(--humidifier-card-power-duration) cubic-bezier(0.32, 0, 0.24, 1) var(--humidifier-card-power-delay, 0ms) both;
        }

        .humidifier-card--powering-up::after {
          animation: humidifier-card-power-glow-in var(--humidifier-card-power-duration) cubic-bezier(0.24, 0.82, 0.25, 1) var(--humidifier-card-power-delay, 0ms) both;
        }

        .humidifier-card--powering-down::after {
          animation: humidifier-card-power-glow-out var(--humidifier-card-power-duration) cubic-bezier(0.32, 0, 0.24, 1) var(--humidifier-card-power-delay, 0ms) both;
        }

        .humidifier-card {
          color: var(--primary-text-color);
          display: grid;
          min-width: 0;
          position: relative;
          z-index: 1;
        }

        .humidifier-card__content {
          display: grid;
          gap: 0;
        }

        .humidifier-card__content--entering {
          animation: humidifier-card-fade-up var(--humidifier-card-content-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .humidifier-card__hero {
          align-items: center;
          display: grid;
          gap: ${styles.card.gap};
          grid-template-columns: ${styles.icon.size} minmax(0, 1fr);
        }

        .humidifier-card--compact .humidifier-card__hero {
          grid-template-columns: ${styles.icon.size} minmax(0, 1fr);
        }

        .humidifier-card--compact {
          /* Same containment as an inline-size container, but not a query container:
             WebKit scroll anchoring treats a re-rendered query container's interim
             layout as content growth and scrolls the dashboard (#320). */
          contain: inline-size layout style;
        }

        .humidifier-card--compact .humidifier-card__controls {
          display: flex;
          flex-wrap: nowrap;
          gap: 10px;
          justify-content: center;
          padding-block: 0;
          width: 100%;
        }

        .humidifier-card--compact .humidifier-card__control {
          flex: 0 0 auto;
          height: 36px;
          min-width: 36px;
          width: 36px;
        }

        .humidifier-card--compact .humidifier-card__control ha-icon {
          --mdc-icon-size: 16px;
        }

        .humidifier-card--compact .humidifier-card__title {
          font-size: 12px;
        }

        .humidifier-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${isOn ? `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))` : "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"};
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.16);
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

        .humidifier-card__icon > ha-icon {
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

        .humidifier-card__icon--active-motion > ha-icon {
          animation: humidifier-card-icon-breathe 2.4s ease-in-out infinite;
          transform: translate3d(-50%, -50%, 0);
        }

        .humidifier-card__icon--active-motion::before,
        .humidifier-card__icon--active-motion::after {
          background: radial-gradient(circle, currentColor 0 42%, transparent 72%);
          border-radius: 999px;
          content: "";
          height: 7px;
          left: 50%;
          opacity: 0;
          pointer-events: none;
          position: absolute;
          top: 28%;
          transform: translate3d(-50%, 6px, 0) scale(0.65);
          width: 7px;
        }

        .humidifier-card__icon--active-motion::before {
          animation: humidifier-card-icon-mist 2.1s ease-out infinite;
          margin-left: -7px;
        }

        .humidifier-card__icon--active-motion::after {
          animation: humidifier-card-icon-mist 2.1s ease-out infinite;
          animation-delay: 1.05s;
          margin-left: 6px;
        }

        .humidifier-card__icon--inward::before,
        .humidifier-card__icon--inward::after {
          animation-direction: reverse;
        }

        .humidifier-card__picture {
          border-radius: inherit;
          height: 100%;
          inset: 0;
          object-fit: cover;
          pointer-events: none;
          position: absolute;
          width: 100%;
        }

        .humidifier-card__unavailable-badge {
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

        .humidifier-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .humidifier-card__copy {
          display: grid;
          gap: 10px;
          min-width: 0;
        }

        .humidifier-card__headline {
          align-items: flex-start;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          min-width: 0;
        }

        .humidifier-card--compact .humidifier-card__copy {
          justify-items: stretch;
          min-width: 0;
          text-align: start;
          width: 100%;
        }

        .humidifier-card--compact .humidifier-card__headline {
          width: 100%;
        }

        .humidifier-card__title {
          flex: 1 1 100px;
          color: var(--primary-text-color);
          display: -webkit-box;
          font-size: ${styles.title_size};
          font-weight: 700;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          line-height: 1.2;
          min-width: 0;
          overflow: hidden;
          overflow-wrap: anywhere;
        }

        .humidifier-card__chips {
          align-items: center;
          display: flex;
          flex: 0 1 auto;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: flex-end;
          min-width: 0;
          max-width: 100%;
        }

        .humidifier-card--compact .humidifier-card__chips {
          justify-content: flex-start;
        }

        .humidifier-card--compact .humidifier-card__title {
          -webkit-line-clamp: 1;
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .humidifier-card__chip {
          align-items: center;
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: ${styles.chip_font_size};
          font-weight: 700;
          height: ${styles.chip_height};
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          padding: ${styles.chip_padding};
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .humidifier-card__chip--state {
          color: var(--primary-text-color);
        }

        .humidifier-card--circular .humidifier-card__content {
          gap: 14px;
        }

        ha-card.humidifier-card--circular {
          border-radius: 30px;
          padding: 16px;
        }

        .humidifier-card--circular .humidifier-card__hero {
          gap: 16px;
          grid-template-columns: 58px minmax(0, 1fr);
        }

        .humidifier-card--circular .humidifier-card__icon {
          height: 58px;
          width: 58px;
        }

        .humidifier-card--circular .humidifier-card__icon > ha-icon {
          --mdc-icon-size: 25.52px;
          height: 25.52px;
          width: 25.52px;
        }

        .humidifier-card--circular .humidifier-card__title {
          font-size: 16px;
        }

        .humidifier-card__circular-layout {
          display: grid;
          gap: 14px;
          justify-items: center;
          min-width: 0;
        }

        .humidifier-card__circular-dial {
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
          .humidifier-card__circular-dial { width: min(280px, 100%, 94cqw); }
        }

        .humidifier-card__circular-dial svg {
          display: block;
          height: 100%;
          overflow: visible;
          width: 100%;
        }

        .humidifier-card__circular-track,
        .humidifier-card__circular-hit,
        .humidifier-card__circular-progress {
          fill: none;
          stroke-dasharray: 75 25;
          stroke-linecap: round;
          stroke-width: 18;
          transform: rotate(135deg);
          transform-origin: 120px 120px;
        }

        .humidifier-card__circular-track {
          stroke: color-mix(in srgb, color-mix(in srgb, var(--primary-text-color) 32%, var(--divider-color)) 52%, var(--primary-text-color) 48%);
        }

        .humidifier-card__circular-hit {
          pointer-events: stroke;
          stroke: transparent;
          stroke-width: 28;
        }

        .humidifier-card__circular-progress {
          filter: drop-shadow(0 0 0 transparent);
          opacity: 0.94;
          pointer-events: none;
          stroke: ${accentColor};
          stroke-dasharray: var(--circular-progress, 0) 100;
          transition: stroke-dasharray 240ms ease-out;
        }

        .humidifier-card__circular-thumb {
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

        .humidifier-card__circular-dial.is-dragging .humidifier-card__circular-progress,
        .humidifier-card__circular-dial.is-dragging .humidifier-card__circular-thumb {
          transition: none;
        }

        .humidifier-card__circular-dial.is-dragging {
          border-color: color-mix(in srgb, ${accentColor} 18%, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 24px 44px rgba(0, 0, 0, 0.2);
          transform: translateZ(0) scale(1.03);
        }

        .humidifier-card__circular-dial.is-dragging .humidifier-card__circular-progress {
          filter: drop-shadow(0 0 10px color-mix(in srgb, ${accentColor} 24%, transparent));
          opacity: 1;
        }

        .humidifier-card__circular-dial.is-dragging .humidifier-card__circular-thumb {
          animation: humidifier-card-circular-dial-thumb-pop 260ms cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 0 0 7px color-mix(in srgb, ${accentColor} 12%, color-mix(in srgb, var(--primary-text-color) 4%, transparent)),
            0 0 22px color-mix(in srgb, ${accentColor} 18%, transparent),
            0 18px 34px rgba(0, 0, 0, 0.24);
          transform: translate(-50%, -50%) scale(1.15);
        }

        .humidifier-card__circular-thumb::before {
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

        .humidifier-card__circular-thumb::after {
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

        .humidifier-card__circular-center {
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

        .humidifier-card__circular-dial.is-dragging .humidifier-card__circular-center {
          transform: scale(1.02);
        }

        .humidifier-card__circular-center strong {
          font-size: clamp(42px, 12vw, 50px);
          font-weight: 500;
          letter-spacing: -0.055em;
          line-height: 1;
        }

        .humidifier-card__circular-divider {
          background: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
          border-radius: 999px;
          height: 1px;
          width: clamp(84px, 72%, 148px);
        }

        .humidifier-card__circular-center > span:not(.humidifier-card__circular-divider) {
          color: var(--secondary-text-color);
          font-size: 16px;
          font-weight: 500;
        }

        .humidifier-card__circular-actions,
        .humidifier-card__circular-steps {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: center;
        }

        .humidifier-card__circular-actions {
          pointer-events: auto;
        }

        .humidifier-card__circular-actions .humidifier-card__control {
          height: 34px;
          min-width: 34px;
          width: 34px;
        }

        .humidifier-card__circular-step,
        .humidifier-card__circular-power {
          -webkit-backdrop-filter: blur(18px);
          align-items: center;
          appearance: none;
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 0;
          border-radius: 50%;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 8px 18px rgba(0, 0, 0, 0.14);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: 24px;
          height: 50px;
          justify-content: center;
          padding: 0;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: 50px;
        }

        .humidifier-card__circular-power.is-active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
        }

        .humidifier-card__circular-power ha-icon {
          --mdc-icon-size: 22px;
        }

        .humidifier-card__circular-step:disabled {
          cursor: default;
          opacity: 0.4;
        }

        .humidifier-card__controls-shell {
          backface-visibility: hidden;
          display: grid;
          grid-template-rows: 1fr;
          margin-top: var(--humidifier-card-controls-gap);
          max-height: 320px;
          overflow: visible;
        }

        .humidifier-card__controls-inner {
          backface-visibility: hidden;
          display: grid;
          gap: 10px;
          min-height: 0;
          overflow: visible;
        }

        .humidifier-card__controls-shell--entering,
        .humidifier-card__controls-shell--leaving {
          will-change: grid-template-rows, max-height, margin-top, opacity;
        }

        .humidifier-card__controls-shell--entering {
          animation: humidifier-card-controls-expand var(--humidifier-card-controls-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--humidifier-card-controls-delay, 0ms) both;
          overflow: hidden;
          transform-origin: top;
        }

        .humidifier-card__controls-shell--entering .humidifier-card__controls-inner {
          animation: humidifier-card-controls-content-in var(--humidifier-card-controls-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--humidifier-card-controls-delay, 0ms) both;
          overflow: hidden;
          transform-origin: top;
        }

        .humidifier-card__controls-shell--leaving {
          animation: humidifier-card-controls-collapse var(--humidifier-card-controls-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--humidifier-card-controls-delay, 0ms) both;
          overflow: hidden;
          pointer-events: none;
          transform-origin: top;
        }

        .humidifier-card__controls-shell--leaving .humidifier-card__controls-inner {
          animation: humidifier-card-controls-content-out var(--humidifier-card-controls-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--humidifier-card-controls-delay, 0ms) both;
          overflow: hidden;
          transform-origin: top;
        }

        .humidifier-card__slider-row {
          align-items: center;
          display: grid;
          gap: 14px;
          grid-template-columns: minmax(0, 1fr) auto;
          overflow: visible;
          padding-inline: 4px;
        }

        .humidifier-card__slider-row--solo {
          grid-template-columns: minmax(0, 1fr);
        }

        .humidifier-card__slider-wrap {
          --humidifier-card-slider-track-h: max(28px, ${styles.slider_height});
          --humidifier-card-slider-input-height: max(44px, var(--humidifier-card-slider-thumb-size));
          --humidifier-card-slider-thumb-size: calc(${styles.slider_thumb_size} + 12px);
          align-items: center;
          background: transparent;
          border: 0;
          border-radius: 999px;
          box-shadow: none;
          display: flex;
          min-height: ${styles.slider_wrap_height};
          padding: 0;
        }

        .humidifier-card__slider-shell {
          flex: 1;
          min-width: 0;
          overflow: visible;
          position: relative;
        }

        .humidifier-card__slider-track {
          background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.14);
          height: var(--humidifier-card-slider-track-h);
          left: 0;
          overflow: hidden;
          pointer-events: none;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
        }

        .humidifier-card__slider-track::before {
          background: ${styles.slider_color};
          border-radius: inherit;
          content: "";
          inset: 0 auto 0 0;
          position: absolute;
          transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: calc(
            var(--humidifier-card-slider-track-h) +
            ((100% - var(--humidifier-card-slider-track-h)) * (var(--humidity, ${clamp(humidityProgress, 0, 100)}) / 100))
          );
        }

        .humidifier-card__slider-shell.is-dragging .humidifier-card__slider-track::before {
          animation: none;
          transition: none;
        }

        .humidifier-card__slider-thumb {
          background: linear-gradient(180deg, #ffffff 0%, #f3f5f8 100%);
          border: 0;
          border-radius: 999px;
          box-shadow:
            0 2px 8px rgba(0, 0, 0, 0.28),
            0 0 0 1px rgba(0, 0, 0, 0.08);
          display: block;
          height: calc(var(--humidifier-card-slider-track-h) - 6px);
          left: calc(
            (var(--humidifier-card-slider-track-h) / 2) +
            ((100% - var(--humidifier-card-slider-track-h)) * (var(--humidity, ${clamp(humidityProgress, 0, 100)}) / 100))
          );
          pointer-events: none;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%) scale(1);
          transition: left 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
          width: calc(var(--humidifier-card-slider-track-h) - 6px);
          z-index: 2;
        }

        .humidifier-card__slider-shell.is-dragging .humidifier-card__slider-thumb {
          animation: none;
          transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 140ms ease;
        }

        .humidifier-card__slider-shell:hover .humidifier-card__slider-thumb,
        .humidifier-card__slider-shell.is-dragging .humidifier-card__slider-thumb {
          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.32),
            0 0 0 2px rgba(255, 255, 255, 0.22);
          transform: translate(-50%, -50%) scale(1.1);
        }

        .humidifier-card__slider-shell--humidity-fill .humidifier-card__slider-track::before {
          width: var(--humidifier-card-slider-track-h);
          animation: humidifier-card-humidity-fill var(--humidifier-card-humidity-fill-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--humidifier-card-humidity-fill-delay, 0ms) both;
        }

        .humidifier-card__slider-shell--humidity-fill .humidifier-card__slider-thumb {
          left: calc(var(--humidifier-card-slider-track-h) / 2);
          animation: humidifier-card-humidity-thumb-fill var(--humidifier-card-humidity-fill-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--humidifier-card-humidity-fill-delay, 0ms) both;
        }

        ${shouldAnimateHumidityEmpty ? `
        .humidifier-card__controls-shell--leaving .humidifier-card__slider-track::before {
          animation: humidifier-card-humidity-empty var(--humidifier-card-humidity-empty-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--humidifier-card-humidity-empty-delay, 0ms) both;
        }
        .humidifier-card__controls-shell--leaving .humidifier-card__slider-thumb {
          animation: humidifier-card-humidity-thumb-empty var(--humidifier-card-humidity-empty-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--humidifier-card-humidity-empty-delay, 0ms) both;
        }
        ` : ""}

        .humidifier-card__slider-actions {
          display: inline-flex;
          flex: 0 0 auto;
          gap: 12px;
          justify-content: flex-end;
          padding-block: 10px;
        }

        .humidifier-card__slider {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          box-sizing: border-box;
          cursor: pointer;
          flex: 1;
          height: var(--humidifier-card-slider-input-height);
          margin: 0;
          padding: 0;
          position: relative;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
          width: 100%;
          z-index: 1;
        }

        .humidifier-card__slider::-webkit-slider-runnable-track {
          background: transparent;
          border-radius: 999px;
          height: ${styles.slider_height};
        }

        .humidifier-card__slider::-moz-range-progress {
          background: transparent;
          border: 0;
          height: ${styles.slider_height};
        }

        .humidifier-card__slider::-moz-range-track {
          background: transparent;
          border-radius: 999px;
          border: 0;
          height: ${styles.slider_height};
        }

        .humidifier-card__slider::-webkit-slider-thumb {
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

        .humidifier-card__slider::-moz-range-thumb {
          background: transparent;
          border: 0;
          border-radius: 50%;
          box-shadow: none;
          box-sizing: border-box;
          height: ${styles.slider_thumb_size};
          width: ${styles.slider_thumb_size};
        }

        .humidifier-card__controls {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          padding-inline: 4px;
        }

        .humidifier-card__control {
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

        .humidifier-card__control:hover {
          transform: translateY(-1px);
        }

        .humidifier-card__control--active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color: ${styles.control.accent_color};
        }

        .humidifier-card__control ha-icon {
          --mdc-icon-size: calc(${styles.control.size} * 0.46);
          display: inline-flex;
          height: calc(${styles.control.size} * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${styles.control.size} * 0.46);
        }

        .humidifier-card__panel {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          min-width: 0;
        }

        .humidifier-card__panel-shell {
          backface-visibility: hidden;
          overflow: hidden;
        }

        .humidifier-card__panel-inner {
          backface-visibility: hidden;
          display: grid;
          padding: 4px;
        }

        .humidifier-card__panel-shell--entering {
          animation: humidifier-card-panel-expand var(--humidifier-card-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--humidifier-card-panel-delay, 0ms) both;
          transform-origin: top;
        }

        .humidifier-card__panel-shell--entering .humidifier-card__panel-inner {
          animation: humidifier-card-panel-content-in var(--humidifier-card-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--humidifier-card-panel-delay, 0ms) both;
          transform-origin: top;
        }

        .humidifier-card__panel-shell--leaving {
          animation: humidifier-card-panel-collapse var(--humidifier-card-panel-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--humidifier-card-panel-delay, 0ms) both;
          pointer-events: none;
          transform-origin: top;
        }

        .humidifier-card__panel-shell--leaving .humidifier-card__panel-inner {
          animation: humidifier-card-panel-content-out var(--humidifier-card-panel-duration) cubic-bezier(0.38, 0, 0.24, 1) var(--humidifier-card-panel-delay, 0ms) both;
          transform-origin: top;
        }

        .humidifier-card__option {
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
            0 6px 16px rgba(0, 0, 0, 0.13);
          color: var(--primary-text-color);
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
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background 160ms ease, box-shadow 160ms ease;
          white-space: nowrap;
        }

        .humidifier-card__option.is-active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color: ${styles.control.accent_color};
        }

        :is(.humidifier-card__icon, .humidifier-card__control, .humidifier-card__option):active:not(:disabled),
        :is(.humidifier-card__icon, .humidifier-card__control, .humidifier-card__option).is-pressing:not(:disabled) {
          animation: humidifier-card-button-bounce var(--humidifier-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        @keyframes humidifier-card-power-up {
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

        @keyframes humidifier-card-power-down {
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

        @keyframes humidifier-card-power-glow-in {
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

        @keyframes humidifier-card-power-glow-out {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes humidifier-card-controls-expand {
          0% {
            grid-template-rows: 0fr;
            max-height: 0;
            margin-top: 0;
            opacity: 0;
          }
          100% {
            grid-template-rows: 1fr;
            max-height: 320px;
            margin-top: var(--humidifier-card-controls-gap);
            opacity: 1;
          }
        }

        @keyframes humidifier-card-humidity-fill {
          0% {
            width: var(--humidifier-card-slider-track-h);
          }
          100% {
            width: calc(
              var(--humidifier-card-slider-track-h) +
              ((100% - var(--humidifier-card-slider-track-h)) * (var(--humidity-target, var(--humidity, ${clamp(humidityProgress, 0, 100)})) / 100))
            );
          }
        }

        @keyframes humidifier-card-humidity-empty {
          0% {
            width: calc(
              var(--humidifier-card-slider-track-h) +
              ((100% - var(--humidifier-card-slider-track-h)) * (var(--humidity-target, var(--humidity, 0)) / 100))
            );
          }
          100% {
            width: var(--humidifier-card-slider-track-h);
          }
        }

        @keyframes humidifier-card-humidity-thumb-fill {
          0% {
            left: calc(var(--humidifier-card-slider-track-h) / 2);
          }
          100% {
            left: calc(
              (var(--humidifier-card-slider-track-h) / 2) +
              ((100% - var(--humidifier-card-slider-track-h)) * (var(--humidity-target, var(--humidity, ${clamp(humidityProgress, 0, 100)})) / 100))
            );
          }
        }

        @keyframes humidifier-card-humidity-thumb-empty {
          0% {
            left: calc(
              (var(--humidifier-card-slider-track-h) / 2) +
              ((100% - var(--humidifier-card-slider-track-h)) * (var(--humidity-target, var(--humidity, 0)) / 100))
            );
          }
          100% {
            left: calc(var(--humidifier-card-slider-track-h) / 2);
          }
        }

        @keyframes humidifier-card-controls-collapse {
          0% {
            grid-template-rows: 1fr;
            max-height: 320px;
            margin-top: var(--humidifier-card-controls-gap);
            opacity: 1;
          }
          100% {
            grid-template-rows: 0fr;
            max-height: 0;
            margin-top: 0;
            opacity: 0;
          }
        }

        @keyframes humidifier-card-controls-content-in {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes humidifier-card-controls-content-out {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -5px, 0) scale(0.985);
          }
        }

        @keyframes humidifier-card-panel-expand {
          0% {
            max-height: 0;
            opacity: 0;
          }
          100% {
            max-height: 180px;
            opacity: 1;
          }
        }

        @keyframes humidifier-card-panel-collapse {
          0% {
            max-height: 180px;
            opacity: 1;
          }
          100% {
            max-height: 0;
            opacity: 0;
          }
        }

        @keyframes humidifier-card-panel-content-in {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes humidifier-card-panel-content-out {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -5px, 0) scale(0.985);
          }
        }

        @keyframes humidifier-card-button-bounce {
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

        @keyframes humidifier-card-icon-breathe {
          0%, 100% {
            transform: translate3d(-50%, -50%, 0) scale(1);
          }
          50% {
            transform: translate3d(-50%, -52%, 0) scale(1.035);
          }
        }

        @keyframes humidifier-card-icon-mist {
          0% {
            opacity: 0;
            transform: translate3d(-50%, 8px, 0) scale(0.6);
          }
          24% {
            opacity: 0.42;
          }
          72% {
            opacity: 0.24;
          }
          100% {
            opacity: 0;
            transform: translate3d(-50%, -15px, 0) scale(1.38);
          }
        }

        @keyframes humidifier-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes humidifier-card-circular-dial-thumb-pop {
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
        .humidifier-card,
        .humidifier-card::after,
        .humidifier-card__controls-shell,
        .humidifier-card__controls-inner,
        .humidifier-card__panel-shell,
        .humidifier-card__panel-inner,
        .humidifier-card__icon,
        .humidifier-card__option,
        .humidifier-card__control,
        .humidifier-card * {
          animation: none !important;
          transition: none !important;
        }
        `}

        .humidifier-card--compact:not(.humidifier-card--with-copy) .humidifier-card__hero {
          justify-items: start;
        }

        @media (prefers-reduced-motion: reduce) {
          .humidifier-card,
          .humidifier-card::after,
          .humidifier-card__controls-shell,
          .humidifier-card__controls-inner,
          .humidifier-card__panel-shell,
          .humidifier-card__panel-inner,
          .humidifier-card__icon,
          .humidifier-card__control,
          .humidifier-card__option {
            animation: none !important;
            transition: none !important;
          }

          .humidifier-card__icon--active-motion > ha-icon,
          .humidifier-card__icon--active-motion::before,
          .humidifier-card__icon--active-motion::after {
            animation: none !important;
          }
        }

        @media (max-width: 620px) {
          .humidifier-card:not(.humidifier-card--compact) .humidifier-card__chips {
            justify-content: flex-start;
          }
        }

        @media (max-width: 420px) {
          .humidifier-card__hero {
            grid-template-columns: 50px minmax(0, 1fr);
          }

          .humidifier-card--compact .humidifier-card__hero {
            grid-template-columns: 50px minmax(0, 1fr);
            justify-items: start;
          }

          .humidifier-card__icon {
            height: 50px;
            width: 50px;
          }

          .humidifier-card__slider-row {
            gap: 10px;
            grid-template-columns: minmax(0, 1fr) auto;
          }

          .humidifier-card__slider-actions {
            gap: 10px;
            justify-content: flex-end;
          }
        }
      ${card_focus_default}
      </style>
      <ha-card
        data-humidifier-action="body" role="button" tabindex="0"
        class="humidifier-card ${isOn ? "is-on" : "is-off"} ${isCircularLayout ? "humidifier-card--circular" : ""} ${!isCircularLayout && isCompactLayout ? "humidifier-card--compact" : ""} ${showCopyBlock ? "humidifier-card--with-copy" : ""} ${powerAnimationState ? `humidifier-card--${powerAnimationState}` : ""}"
        style="--accent-color:${escapeHtml(accentColor)};"
      >
        <div class="humidifier-card__content ${shouldAnimateEntrance ? "humidifier-card__content--entering" : ""}">
          <div class="humidifier-card__hero">
            <button
              type="button"
              class="humidifier-card__icon ${animations.enabled && animations.iconAnimation && isOn ? `humidifier-card__icon--active-motion humidifier-card__icon--${getHumidityParticleDirection(state, currentMode)}` : ""}"
              data-humidifier-action="icon"
              aria-label="${escapeHtml(window.NodaliaI18n?.translateCommonAria?.(this._hass, config.language ?? "auto", "togglePower", "Turn on or off") || "Turn on or off")}"
            >
              ${entityPicture ? `<img class="humidifier-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="humidifier-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            ${showCopyBlock ? `
                <div class="humidifier-card__copy">
                  <div class="humidifier-card__headline">
                    ${showTitle ? `<div class="humidifier-card__title">${escapeHtml(title)}</div>` : ""}
                    ${chips.length ? `<div class="humidifier-card__chips">${chips.join("")}</div>` : ""}
                  </div>
                </div>
              ` : ""}
          </div>
          ${isCircularLayout ? circularControlsMarkup : controlsShellMarkup}
        </div>
      </ha-card>
    `;
        this._lastRenderedIsOn = isOn;
        this._lastRenderedPanelKey = currentPanelKey;
        if (focusSelector) this.shadowRoot.querySelector(focusSelector)?.focus({ preventScroll: true });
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
    _lazyNodaliaHumidifierCard = NodaliaHumidifierCard;
    return NodaliaHumidifierCard;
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

  // src/cards/humidifier/humidifier-editor.ts
  var _lazyNodaliaHumidifierCardEditor;
  function loadNodaliaHumidifierCardEditor() {
    if (_lazyNodaliaHumidifierCardEditor) {
      return _lazyNodaliaHumidifierCardEditor;
    }
    class NodaliaHumidifierCardEditor extends HTMLElement {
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
          (id) => id.startsWith("humidifier.") || id.startsWith("select.") || id.startsWith("input_select.")
        ) ?? "";
      }
      _getHumidifierEntityOptions() {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => entityId.startsWith("humidifier.")).map(([entityId, state]) => {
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
      _getSelectEntityOptions(path) {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => entityId.startsWith("select.") || entityId.startsWith("input_select.")).map(([entityId, state]) => {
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
            this._setModeVisibility(input.dataset.modeListField, input.dataset.modeValue, input instanceof HTMLInputElement && input.checked);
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
        if (toggleButton.dataset.editorToggle === "tap_actions") {
          this._showTapActionsSection = !this._showTapActionsSection;
          this._render();
          return;
        }
        if (toggleButton.dataset.editorToggle === "styles") {
          this._showStyleSection = !this._showStyleSection;
          this._render();
          return;
        }
        if (toggleButton.dataset.editorToggle === "animations") {
          this._showAnimationSection = !this._showAnimationSection;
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
      _getHumidifierState() {
        return this._config?.entity ? this._hass?.states?.[this._config.entity] || null : null;
      }
      _getModeEntityState() {
        return this._config?.mode_entity ? this._hass?.states?.[this._config.mode_entity] || null : null;
      }
      _getFanModeEntityState() {
        return this._config?.fan_mode_entity ? this._hass?.states?.[this._config.fan_mode_entity] || null : null;
      }
      _getModeVisibilityOptions() {
        const modeEntity = this._getModeEntityState();
        const humidifierState = this._getHumidifierState();
        if (Array.isArray(modeEntity?.attributes?.options)) {
          return modeEntity.attributes.options.map((item) => String(item || "").trim()).filter(Boolean);
        }
        if (Array.isArray(humidifierState?.attributes?.available_modes)) {
          return humidifierState.attributes.available_modes.map((item) => String(item || "").trim()).filter(Boolean);
        }
        return [];
      }
      _getFanModeVisibilityOptions() {
        const fanModeEntity = this._getFanModeEntityState();
        return Array.isArray(fanModeEntity?.attributes?.options) ? fanModeEntity.attributes.options.map((item) => String(item || "").trim()).filter(Boolean) : [];
      }
      _getHiddenModeList(field) {
        return Array.isArray(this._config?.[field]) ? this._config[field].map((item) => String(item || "").trim()).filter(Boolean) : [];
      }
      _isModeVisible(field, value) {
        const expectedKey = normalizeTextKey(value);
        return !this._getHiddenModeList(field).some((item) => normalizeTextKey(item) === expectedKey);
      }
      _setModeVisibility(field, value, visible) {
        const rawValue = String(value || "").trim();
        if (!rawValue) {
          return;
        }
        const nextValues = this._getHiddenModeList(field).filter((item) => normalizeTextKey(item) !== normalizeTextKey(rawValue));
        if (!visible) {
          nextValues.push(rawValue);
        }
        if (nextValues.length) {
          setByPath(this._config, field, nextValues);
          return;
        }
        deleteByPath(this._config, field);
      }
      _renderModeVisibilityField(field, modeValue) {
        const hass = this._hass ?? this.hass;
        const translatedLabel = translateModeLabel(modeValue, hass, this._config?.language ?? "auto");
        const showRawValue = normalizeTextKey(translatedLabel) !== normalizeTextKey(modeValue);
        const label = showRawValue ? `${translatedLabel} (${modeValue})` : translatedLabel;
        return `
      <label class="editor-toggle">
        <input
          type="checkbox"
          data-mode-list-field="${escapeHtml(field)}"
          data-mode-value="${escapeHtml(modeValue)}"
          ${this._isModeVisible(field, modeValue) ? "checked" : ""}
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
      _renderHumidifierEntityField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="humidifier-entity"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
        ></div>
      </div>
    `;
      }
      _renderSelectEntityField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="select-entity"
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
      _mountHumidifierEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, {
            includeDomains: ["humidifier"],
            allowCustomEntity: true,
            entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("humidifier.")
          });
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { entity: { domain: "humidifier" } } });
        } else {
          control = document.createElement("select");
          this._getHumidifierEntityOptions().forEach((option) => {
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
      _mountSelectEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "mode_entity";
        const nextValue = host.dataset.value || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, {
            includeDomains: ["select", "input_select"],
            allowCustomEntity: true,
            entityFilter: (stateObj) => {
              const entityId = String(stateObj?.entity_id || "");
              return entityId.startsWith("select.") || entityId.startsWith("input_select.");
            }
          });
        } else {
          control = document.createElement("select");
          this._getSelectEntityOptions(field).forEach((option) => {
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
        const modeVisibilityOptions = this._getModeVisibilityOptions();
        const fanModeVisibilityOptions = this._getFanModeVisibilityOptions();
        const phHumName = this._editorLabel("ed.humidifier.name_placeholder");
        const tapAction = config.tap_action || "toggle";
        const iconTapActionRaw = String(config.icon_tap_action ?? "").trim();
        const iconTapSelectValue = iconTapActionRaw;
        const showIconTapService = iconTapSelectValue === "service";
        const showCardTapService = tapAction === "service";
        const holdAction = config.hold_action || "none";
        const iconHoldActionRaw = String(config.icon_hold_action ?? "").trim();
        const iconHoldSelectValue = iconHoldActionRaw;
        const showIconHoldService = iconHoldSelectValue === "service";
        const showCardHoldService = holdAction === "service";
        const showHoldServiceSecurity = showIconHoldService || showCardHoldService || showIconTapService || showCardTapService;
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
            ${this._renderHumidifierEntityField("ed.entity.entity_main", "entity", config.entity, {
          placeholder: "humidifier.deshumidificador",
          fullWidth: true
        })}
            ${this._renderSelectField("ed.entity.layout", "layout", config.layout || "compact", [
          { value: "compact", label: "ed.shared.layout_compact" },
          { value: "circular", label: "ed.shared.layout_circular" }
        ])}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:air-humidifier",
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: phHumName,
          fullWidth: true
        })}
            ${this._renderCheckboxField("ed.entity.show_entity_picture", "show_entity_picture", config.show_entity_picture === true)}
            ${this._renderTextField("ed.entity.entity_picture", "entity_picture", config.entity_picture, {
          placeholder: "/local/humidifier.png",
          fullWidth: true
        })}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.light.tap_actions_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.humidifier.tap_actions_section_hint"))}</div>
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
            ${showHoldServiceSecurity ? `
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
          iconHoldSelectValue,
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
            ${iconHoldSelectValue === "url" ? `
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
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.aux_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.humidifier.aux_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderSelectEntityField("ed.humidifier.mode_select", "mode_entity", config.mode_entity, {
          placeholder: "select.deshumidificador_modo",
          fullWidth: true
        })}
            ${this._renderSelectEntityField("ed.humidifier.fan_mode_select", "fan_mode_entity", config.fan_mode_entity, {
          placeholder: "select.deshumidificador_ventilador",
          fullWidth: true
        })}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.humidifier.visibility_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.entity.compact_mode",
          "compact_layout_mode",
          config.compact_layout_mode || "auto",
          [
            { value: "auto", label: "ed.entity.compact_auto" },
            { value: "always", label: "ed.entity.compact_always" },
            { value: "never", label: "ed.entity.compact_never" }
          ]
        )}
            ${this._renderCheckboxField("ed.humidifier.show_state", "show_state", config.show_state === true)}
            ${this._renderCheckboxField("ed.humidifier.target_humidity_chip", "show_target_humidity_chip", config.show_target_humidity_chip !== false)}
            ${this._renderCheckboxField("ed.fan.mode_chip", "show_mode_chip", config.show_mode_chip !== false)}
            ${this._renderCheckboxField("ed.humidifier.fan_mode_chip", "show_fan_mode_chip", config.show_fan_mode_chip !== false)}
            ${this._renderCheckboxField("ed.humidifier.show_slider", "show_slider", config.show_slider !== false)}
            ${this._renderCheckboxField("ed.humidifier.mode_button", "show_mode_button", config.show_mode_button !== false)}
            ${this._renderCheckboxField("ed.humidifier.fan_mode_button", "show_fan_mode_button", config.show_fan_mode_button !== false)}
            ${modeVisibilityOptions.length ? `
                  <div class="editor-subsection editor-field--full">
                    <div class="editor-subsection__title">${escapeHtml(this._editorLabel("ed.humidifier.modes_title"))}</div>
                    <div class="editor-subsection__hint">${escapeHtml(this._editorLabel("ed.humidifier.modes_hint"))}</div>
                    <div class="editor-grid editor-grid--stacked">
                      ${modeVisibilityOptions.map((mode) => this._renderModeVisibilityField("hidden_modes", mode)).join("")}
                    </div>
                  </div>
                ` : ""}
            ${fanModeVisibilityOptions.length ? `
                  <div class="editor-subsection editor-field--full">
                    <div class="editor-subsection__title">${escapeHtml(this._editorLabel("ed.humidifier.fan_speeds_title"))}</div>
                    <div class="editor-subsection__hint">${escapeHtml(this._editorLabel("ed.humidifier.fan_speeds_hint"))}</div>
                    <div class="editor-grid editor-grid--stacked">
                      ${fanModeVisibilityOptions.map((mode) => this._renderModeVisibilityField("hidden_fan_modes", mode)).join("")}
                    </div>
                  </div>
                ` : ""}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.person.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.humidifier.haptics_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.person.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.person.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderCheckboxField("ed.haptics.slider_humidity", "haptics.scrolls.humidity", scrolls.humidity !== false)}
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.humidifier.animations_section_hint"))}</div>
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
                  ${this._renderTextField("ed.humidifier.anim_panel_ms", "animations.panel_duration", animations.panel_duration, {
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.humidifier.styles_section_hint"))}</div>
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
                  ${this._renderColorField("ed.entity.style_icon_on", "styles.icon.on_color", config.styles.icon.on_color)}
                  ${this._renderColorField("ed.entity.style_icon_off", "styles.icon.off_color", config.styles.icon.off_color)}
                  ${this._renderTextField("ed.entity.style_aux_button_size", "styles.control.size", config.styles.control.size)}
                  ${this._renderColorField("ed.entity.style_accent_bg", "styles.control.accent_background", config.styles.control.accent_background)}
                  ${this._renderColorField("ed.entity.style_accent_color", "styles.control.accent_color", config.styles.control.accent_color)}
                  ${this._renderTextField("ed.person.style_chip_height", "styles.chip_height", config.styles.chip_height)}
                  ${this._renderTextField("ed.person.style_chip_font", "styles.chip_font_size", config.styles.chip_font_size)}
                  ${this._renderTextField("ed.person.style_chip_padding", "styles.chip_padding", config.styles.chip_padding)}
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
                  ${this._renderTextField("ed.person.style_title_size", "styles.title_size", config.styles.title_size)}
                  ${this._renderTextField("ed.light.slider_wrap_height", "styles.slider_wrap_height", config.styles.slider_wrap_height)}
                  ${this._renderTextField("ed.light.slider_height", "styles.slider_height", config.styles.slider_height)}
                  ${this._renderColorField("ed.light.slider_color", "styles.slider_color", config.styles.slider_color)}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="humidifier-entity"]').forEach((host) => this._mountHumidifierEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="select-entity"]').forEach((host) => this._mountSelectEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
          control.addEventListener("value-changed", this._onShadowValueChanged);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaHumidifierCardEditor = NodaliaHumidifierCardEditor;
    return NodaliaHumidifierCardEditor;
  }

  // src/cards/humidifier/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaHumidifierCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaHumidifierCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Humidifier Card",
    description: "Tarjeta de humidificador o deshumidificador con control visual de humedad y modos.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_HUMIDIFIER__ = publicApi;
})();
