/* Generated from src/cards/cover. Do not edit. */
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

  // src/cards/cover/cover-constants.ts
  var CARD_TAG = "nodalia-cover-card";
  var EDITOR_TAG = "nodalia-cover-card-editor";
  var COVER_CONTROLS_TOGGLE_LANE_MAX_COLUMNS = 6;
  var COVER_CONTROLS_TOGGLE_LANE_MAX_WIDTH = 620;
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var COVER_FEATURES = {
    OPEN: 1,
    CLOSE: 2,
    SET_POSITION: 4,
    STOP: 8,
    OPEN_TILT: 16,
    CLOSE_TILT: 32,
    STOP_TILT: 64,
    SET_TILT_POSITION: 128
  };

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/cover/cover-runtime.ts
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

  // src/cards/cover/cover-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    layout: "compact",
    icon: "",
    show_state: false,
    show_position_chip: true,
    show_tilt_chip: true,
    show_position_slider: true,
    show_tilt_slider: true,
    show_stop: true,
    compact_layout_mode: "auto",
    open_close_icons: "auto",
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
        position: true,
        tilt: true
      }
    },
    animations: {
      enabled: true,
      icon_animation: true,
      power_duration: 600,
      controls_duration: 600,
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
        on_color: "var(--warning-color, #fec700)",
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
      slider_color: "var(--warning-color, #fec700)"
    }
  };
  var STUB_CONFIG = {
    entity: "cover.salon",
    name: "Salon"
  };
  function normalizeList(value) {
    if (Array.isArray(value)) {
      return value.map((item) => String(item).trim()).filter(Boolean);
    }
    return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
  }
  function normalizeConfig(rawConfig = {}) {
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, rawConfig);
    const source = isObject(rawConfig) ? rawConfig : {};
    config.layout = normalizeTextKey(config.layout) === "circular" ? "circular" : "compact";
    config.compact_layout_mode = typeof config.compact_layout_mode === "string" && ["auto", "always", "never"].includes(config.compact_layout_mode) ? config.compact_layout_mode : "auto";
    const openCloseIcons = normalizeTextKey(config.open_close_icons) || "auto";
    config.open_close_icons = ["auto", "vertical", "horizontal"].includes(openCloseIcons) ? openCloseIcons : "auto";
    const security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    security.allowed_services = normalizeList(security.allowed_services);
    security.allowed_service_domains = normalizeList(security.allowed_service_domains);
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
      }, source.tap_action ?? config.tap_action, "toggle");
      applyTap(config, {
        actionKey: "icon_tap_action",
        serviceKey: "icon_tap_service",
        serviceDataKey: "icon_tap_service_data",
        serviceTargetKey: "icon_tap_service_target",
        urlKey: "icon_tap_url",
        navigationKey: "icon_navigation_path",
        newTabKey: "icon_tap_new_tab"
      }, source.icon_tap_action ?? config.icon_tap_action, "");
      applyTap(config, {
        actionKey: "hold_action",
        serviceKey: "hold_service",
        serviceDataKey: "hold_service_data",
        serviceTargetKey: "hold_service_target",
        urlKey: "hold_url",
        navigationKey: "hold_navigation_path",
        newTabKey: "hold_new_tab"
      }, source.hold_action ?? config.hold_action, "more-info");
      applyTap(config, {
        actionKey: "icon_hold_action",
        serviceKey: "icon_hold_service",
        serviceDataKey: "icon_hold_service_data",
        serviceTargetKey: "icon_hold_service_target",
        urlKey: "icon_hold_url",
        navigationKey: "icon_hold_navigation_path",
        newTabKey: "icon_hold_new_tab"
      }, source.icon_hold_action ?? config.icon_hold_action, "");
    }
    if (String(config.icon_tap_action || "").trim() === "") {
      config.icon_tap_action = "";
    }
    if (String(config.icon_hold_action || "").trim() === "") {
      config.icon_hold_action = "";
    }
    config.navigation_path = String(config.navigation_path ?? "").trim();
    config.hold_navigation_path = String(config.hold_navigation_path ?? "").trim();
    config.icon_navigation_path = String(config.icon_navigation_path ?? "").trim();
    config.icon_hold_navigation_path = String(config.icon_hold_navigation_path ?? "").trim();
    if (config.tap_action === "navigate" && !config.navigation_path && config.tap_url) {
      config.navigation_path = config.tap_url;
    }
    if (config.hold_action === "navigate" && !config.hold_navigation_path && config.hold_url) {
      config.hold_navigation_path = config.hold_url;
    }
    const fields = { entity: typeof config.entity === "string" ? config.entity : "", security, styles: normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles) };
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
  function supportsFeature(state, bit) {
    const features = Number(state?.attributes?.supported_features);
    return Number.isFinite(features) && Boolean(features & bit);
  }
  function coverSupportsPosition(state) {
    return supportsFeature(state, 4);
  }
  function coverHasPositionSlider(state) {
    const position = Number(state?.attributes?.current_position);
    return coverSupportsPosition(state) && Number.isFinite(position);
  }
  function coverHasTiltSlider(state) {
    const tilt = Number(state?.attributes?.current_tilt_position);
    return supportsFeature(state, 128) && Number.isFinite(tilt);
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

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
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

  // src/cards/cover/cover-helpers.ts
  function coverDeviceClassPrefersHorizontalOpenClose(deviceClass) {
    const key = normalizeTextKey(deviceClass);
    return key === "door" || key === "gate" || key === "garage";
  }
  function resolveOpenCloseControlIcons(mode, deviceClass) {
    const vertical = { open: "mdi:arrow-up", close: "mdi:arrow-down" };
    const horizontal = { open: "mdi:arrow-right", close: "mdi:arrow-left" };
    const layout = normalizeTextKey(mode) || "auto";
    if (layout === "vertical") {
      return vertical;
    }
    if (layout === "horizontal") {
      return horizontal;
    }
    return coverDeviceClassPrefersHorizontalOpenClose(deviceClass) ? horizontal : vertical;
  }
  function parseNumber(value) {
    if (value === null || value === void 0 || value === "") {
      return null;
    }
    const numeric = Number(String(value).replace(",", "."));
    return Number.isFinite(numeric) ? numeric : null;
  }
  function isUnavailableState(state) {
    const key = normalizeTextKey(state?.state);
    return key === "unavailable" || key === "unknown";
  }
  function parseServiceData(value) {
    if (isObject(value)) {
      return cloneConfigValue(value);
    }
    const raw = String(value || "").trim();
    if (!raw) {
      return {};
    }
    try {
      const parsed = JSON.parse(raw);
      return isObject(parsed) ? parsed : {};
    } catch (_error) {
      return {};
    }
  }
  function getEditorColorFallbackValue(field) {
    const normalized = String(field || "");
    if (normalized.endsWith("icon.on_color") || normalized.endsWith("slider_color")) {
      return DEFAULT_CONFIG.styles.icon.on_color;
    }
    if (normalized.endsWith("icon.off_color") || normalized.endsWith("control.accent_color") || normalized.endsWith("icon.color")) {
      return DEFAULT_CONFIG.styles.icon.off_color;
    }
    if (normalized.endsWith("control.accent_background")) {
      return DEFAULT_CONFIG.styles.control.accent_background;
    }
    if (normalized.endsWith("background")) {
      return DEFAULT_CONFIG.styles.card.background;
    }
    return DEFAULT_CONFIG.styles.icon.on_color;
  }
  function coverDeviceIcon(state) {
    const deviceClass = normalizeTextKey(state?.attributes?.device_class || "");
    const isOpen = ["open", "opening"].includes(normalizeTextKey(state?.state || ""));
    switch (deviceClass) {
      case "awning":
        return isOpen ? "mdi:awning" : "mdi:awning-outline";
      case "blind":
      case "shade":
        return isOpen ? "mdi:blinds-open" : "mdi:blinds";
      case "curtain":
        return isOpen ? "mdi:curtains" : "mdi:curtains-closed";
      case "door":
        return isOpen ? "mdi:door-open" : "mdi:door-closed";
      case "garage":
        return isOpen ? "mdi:garage-open-variant" : "mdi:garage-variant";
      case "gate":
        return isOpen ? "mdi:gate-open" : "mdi:gate";
      case "shutter":
        return isOpen ? "mdi:window-shutter-open" : "mdi:window-shutter";
      case "window":
        return isOpen ? "mdi:window-open-variant" : "mdi:window-closed-variant";
      default:
        return isOpen ? "mdi:window-open" : "mdi:window-closed";
    }
  }

  // src/cards/cover/cover-card.ts
  var _lazyNodaliaCoverCard;
  function loadNodaliaCoverCard() {
    if (_lazyNodaliaCoverCard) {
      return _lazyNodaliaCoverCard;
    }
    class NodaliaCoverCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["cover"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        const state = suggestionState(hass, entityId);
        const position = coverHasPositionSlider(state);
        const tilt = coverHasTiltSlider(state);
        const suggestions = [
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["cover"],
            label: "Cover — Buttons",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "compact",
              show_position_slider: false,
              show_tilt_slider: false
            })
          })
        ];
        if (position || tilt) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["cover"],
            label: tilt && !position ? "Cover — Tilt" : "Cover — Position",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "compact",
              show_position_slider: position,
              show_tilt_slider: tilt
            })
          }));
        }
        if (coverSupportsPosition(state)) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["cover"],
            label: "Cover — Circular",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              layout: "circular",
              show_position_slider: true,
              show_tilt_slider: tilt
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
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._hassContext = null;
        this._lastRenderSignature = "";
        this._activeSliderDrag = null;
        this._skipNextSliderChange = null;
        this._dragWindowListenersAttached = false;
        this._pendingRenderAfterDrag = false;
        this._suppressNextCoverTap = false;
        this._cardWidth = 0;
        this._fallbackAnimationTimers = /* @__PURE__ */ new Set();
        this._resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver((entries) => {
          const entry = entries[0];
          (this._cardLayoutNotifier ?? (this._cardLayoutNotifier = createCardLayoutNotifier(this))).observe(entry);
          if (!entry) {
            return;
          }
          const nextWidth = Math.round(entry.contentRect?.width || this.clientWidth || 0);
          if (nextWidth < 48) {
            return;
          }
          if (nextWidth === this._cardWidth) {
            return;
          }
          this._cardWidth = nextWidth;
          if (this._activeSliderDrag) {
            this._pendingRenderAfterDrag = true;
            return;
          }
          const signature = this._getRenderSignature(this._hass);
          if (signature === this._lastRenderSignature) {
            this._syncCoverControlsToggleLaneDom();
            return;
          }
          this._lastRenderSignature = signature;
          this._render();
        }) : null;
        this._coverControlsViewMode = "slider";
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowChange = this._onShadowChange.bind(this);
        this._onPointerDown = this._onPointerDown.bind(this);
        this._onMouseDown = this._onMouseDown.bind(this);
        this._onTouchStart = this._onTouchStart.bind(this);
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
        this.shadowRoot?.addEventListener("pointerdown", this._onPointerDown);
        this.shadowRoot?.addEventListener("mousedown", this._onMouseDown);
        if (!this._hasPointerEvents()) {
          this.shadowRoot?.addEventListener("touchstart", this._onTouchStart, { passive: false });
        }
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const path = event.composedPath();
            if (path.some((node) => node instanceof HTMLInputElement && node.dataset?.coverControl)) {
              return null;
            }
            if (window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
              return null;
            }
            const actionButton = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.coverAction));
            const zone = actionButton?.dataset?.coverAction;
            return zone === "body" || zone === "icon" ? zone : null;
          },
          shouldBeginHold: (zone) => this._resolveHoldAction(zone) !== "none",
          onHold: (zone) => {
            const action = this._resolveHoldAction(zone);
            if (action === "none") {
              return;
            }
            this._triggerHaptic();
            this._runAction(zone, "hold", action);
          },
          markHoldConsumedClick: () => {
            this._suppressNextCoverTap = true;
          }
        }) : () => {
        };
      }
      connectedCallback() {
        this._detachHostHold?.reconnect?.();
        this._resizeObserver?.observe(this);
        this._cardWidth = Math.round(this.clientWidth || 0);
        this._render();
      }
      disconnectedCallback() {
        this._cardLayoutNotifier?.cancel();
        this._resizeObserver?.disconnect();
        this._detachHostHold?.();
        this._cancelSliderDrag(false);
        this._suppressNextCoverTap = false;
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._fallbackAnimationTimers.forEach((timer) => window.clearTimeout(timer));
        this._fallbackAnimationTimers.clear();
      }
      setConfig(config) {
        this._cancelSliderDrag(false);
        this._suppressNextCoverTap = false;
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._coverControlsViewMode = "slider";
        this._lastRenderSignature = "";
        this._render();
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        if (this._hassContext && !sameHassContext(this._hassContext, context)) {
          this._cancelSliderDrag(false);
          this._suppressNextCoverTap = false;
          this._skipNextSliderChange = null;
          this._fallbackAnimationTimers.forEach((timer) => window.clearTimeout(timer));
          this._fallbackAnimationTimers.clear();
          window.NodaliaUtils?.clearDeferTimers?.(this);
          window.NodaliaUtils?.cancelCardZoneTap?.(this);
          this._detachHostHold?.();
          if (this.isConnected) this._detachHostHold?.reconnect?.();
          this._lastRenderSignature = "";
        }
        this._hassContext = context;
        const signature = this._getRenderSignature(hass);
        this._hass = hass;
        if (this._activeSliderDrag) {
          this._lastRenderSignature = signature;
          this._pendingRenderAfterDrag = true;
          return;
        }
        if (this.shadowRoot?.firstChild && signature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = signature;
        this._render();
      }
      getCardSize() {
        return this._config?.layout === "circular" ? 5 : 3;
      }
      getGridOptions() {
        if (this._config?.layout === "circular") {
          return {
            rows: "auto",
            columns: "full",
            min_rows: 5,
            min_columns: 7
          };
        }
        return {
          rows: "auto",
          columns: "full",
          min_rows: 2,
          min_columns: 6
        };
      }
      _getConfiguredGridColumns() {
        const grid = this._config.grid_options;
        const numericColumns = parseFiniteNumericValue(isObject(grid) ? grid.columns : void 0);
        return numericColumns !== null && numericColumns > 0 ? numericColumns : null;
      }
      _shouldReserveCoverToggleLane(width = Math.round(this._cardWidth || this.clientWidth || 0)) {
        const gridColumns = this._getConfiguredGridColumns();
        return gridColumns !== null && gridColumns <= COVER_CONTROLS_TOGGLE_LANE_MAX_COLUMNS || width > 0 && width <= COVER_CONTROLS_TOGGLE_LANE_MAX_WIDTH;
      }
      _getState(hass = this._hass) {
        return hass?.states?.[this._config.entity] || null;
      }
      _getRenderSignature(hass = this._hass) {
        const state = this._getState(hass);
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          this._config?.entity || "",
          this._coverControlsViewMode,
          state?.state || "",
          attrs.friendly_name || "",
          attrs.icon || "",
          attrs.device_class || "",
          attrs.current_position ?? "",
          attrs.current_tilt_position ?? "",
          attrs.supported_features ?? "",
          String(this._config?.layout || "compact"),
          this._config?.show_state === true ? 1 : 0,
          this._config?.show_name !== false ? 1 : 0,
          String(this._config?.name || ""),
          String(this._config?.tap_action || ""),
          String(this._config?.hold_action || "")
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "cover:", values }]);
        }
        return values.join("::");
      }
      _features(state = this._getState()) {
        return Number(state?.attributes?.supported_features) || 0;
      }
      _supports(feature, state = this._getState()) {
        return Boolean(this._features(state) & feature);
      }
      _isActive(state = this._getState()) {
        const key = normalizeTextKey(state?.state);
        return ["open", "opening", "closing"].includes(key);
      }
      _getSettledPositionFallback(state = this._getState()) {
        const key = normalizeTextKey(state?.state);
        if (key === "open") {
          return 100;
        }
        if (key === "closed") {
          return 0;
        }
        return null;
      }
      _getCommandablePosition(state = this._getState()) {
        const position = parseNumber(state?.attributes?.current_position);
        if (position !== null) {
          return position;
        }
        return this._getSettledPositionFallback(state);
      }
      _coverCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, String(this._config.language || "auto")) ?? "en";
        const local = window.NodaliaI18n?.strings?.(lang)?.coverCard;
        const english = window.NodaliaI18n?.strings?.("en")?.coverCard;
        const pack = isObject(local) ? local : {};
        const enPack = isObject(english) ? english : {};
        const raw = pack?.[key] ?? enPack?.[key];
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _coverTiltChipText(tiltValue) {
        const tpl = this._coverCardUi("tiltChip", "Tilt {value}%");
        return tpl.replace(/\{value\}/g, String(Math.round(Number(tiltValue) || 0)));
      }
      _stateLabel(state = this._getState()) {
        const key = normalizeTextKey(state?.state);
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = String(this._config.language || "auto");
        const translated = window.NodaliaI18n?.translateEntityStateChip?.(hass, lang, key);
        if (translated) {
          return translated;
        }
        return String(state?.state || window.NodaliaI18n?.translateEntityStateChip?.(hass, lang, "unknown") || "Unknown");
      }
      _getName(state = this._getState()) {
        return this._config?.name || state?.attributes?.friendly_name || this._config?.entity || "Cover";
      }
      _getIcon(state = this._getState()) {
        return this._config?.icon || state?.attributes?.icon || coverDeviceIcon(state);
      }
      _getAccentColor(state = this._getState()) {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        return this._isActive(state) ? styles.icon.on_color || DEFAULT_CONFIG.styles.icon.on_color : styles.icon.off_color || DEFAULT_CONFIG.styles.icon.off_color;
      }
      _getAnimationSettings() {
        const animations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: animations.enabled !== false,
          iconAnimation: animations.icon_animation !== false,
          powerDuration: clamp(Number(animations.power_duration) || DEFAULT_CONFIG.animations.power_duration, 120, 4e3),
          controlsDuration: clamp(Number(animations.controls_duration) || DEFAULT_CONFIG.animations.controls_duration, 120, 2400),
          buttonBounceDuration: clamp(Number(animations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration, 120, 1200)
        };
      }
      _isCompactLayout() {
        return window.NodaliaUtils.shouldUseCompactCardLayout({
          mode: this._config?.compact_layout_mode,
          width: Math.round(this._cardWidth || this.clientWidth || 0),
          gridColumns: this._getConfiguredGridColumns(),
          parentWidth: () => window.NodaliaUtils.resolveCompactLayoutParentWidth?.(this) || 0
        });
      }
      _shouldShowCompactTitle() {
        return window.NodaliaUtils.shouldShowCompactCardTitle({
          width: Math.round(this._cardWidth || this.clientWidth || 0)
        });
      }
      _renderEmptyState() {
        const title = escapeHtml(this._coverCardUi("emptyTitle", "Nodalia Cover Card"));
        const body = escapeHtml(this._coverCardUi("emptyBody", "Set `entity` to a `cover.*` entity to show this card."));
        return `
      <ha-card class="cover-card cover-card--empty">
        <div class="cover-card__empty-title">${title}</div>
        <div class="cover-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _triggerHaptic(styleOverride = null) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        if (haptics.enabled !== true) return;
        const style = styleOverride || String(haptics.style || "medium");
        fireEvent(this, "haptic", style);
        if (haptics.fallback_vibrate === true && typeof navigator?.vibrate === "function") {
          try {
            navigator.vibrate(Object.entries(HAPTIC_PATTERNS).find(([key]) => key === style)?.[1] || HAPTIC_PATTERNS.selection);
          } catch {
          }
        }
      }
      _triggerButtonBounce(element) {
        if (!(element instanceof HTMLElement)) return;
        const animations = this._getAnimationSettings();
        if (!animations.enabled) return;
        element.classList.remove("is-pressing");
        element.getBoundingClientRect();
        element.classList.add("is-pressing");
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        const done = () => {
          if (!element.isConnected) {
            return;
          }
          element.classList.remove("is-pressing");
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
        return services.includes(normalizedService) || domains.includes(domain || "");
      }
      _invokeService(domain, service, data, target = null) {
        invokeHassService(this, this._hass, domain, service, data, target);
      }
      _callNamedService(service, data = {}, target = null) {
        if (!this._hass || !service) return;
        if (!this._isServiceAllowed(service)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Cover Card", service);
          return;
        }
        const [domain, serviceName] = String(service || "").split(".");
        if (!domain || !serviceName) return;
        this._invokeService(domain, serviceName, data, target);
      }
      _callCover(service, data = {}) {
        if (!this._hass || !this._config?.entity) return;
        this._invokeService("cover", service, { entity_id: this._config.entity, ...data });
      }
      _openMoreInfo(entityId = this._config?.entity) {
        if (entityId) fireEvent(this, "hass-more-info", { entityId });
      }
      _navigate(url, newTab = false) {
        const safeUrl = window.NodaliaUtils?.sanitizeActionUrl?.(url, { allowRelative: true }) || "";
        if (!safeUrl) return;
        if (newTab) {
          window.open(safeUrl, "_blank", "noopener,noreferrer");
          return;
        }
        if (/^(?:https?:)?\/\//i.test(safeUrl)) {
          window.open(safeUrl, "_self", "noopener,noreferrer");
          return;
        }
        window.history.pushState(null, "", safeUrl);
        window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
      }
      _toggleCover(state = this._getState()) {
        const key = normalizeTextKey(state?.state);
        if (["open", "opening"].includes(key)) {
          this._callCover("close_cover");
          return;
        }
        this._callCover("open_cover");
      }
      _resolveTapAction(zone) {
        const bodyRaw = this._config?.tap_action ?? "toggle";
        const iconRaw = this._config?.icon_tap_action;
        const raw = zone === "icon" && String(iconRaw ?? "").trim() ? iconRaw : bodyRaw;
        let action = String(raw || "toggle").trim().toLowerCase();
        const allowed = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "url", "navigate", "none"]);
        if (!allowed.has(action)) {
          action = "toggle";
        }
        if (action === "auto") {
          const isIcon = zone === "icon";
          const service = isIcon ? this._config?.icon_tap_service : this._config?.tap_service;
          const navigationPath = isIcon ? this._config?.icon_navigation_path : this._config?.navigation_path;
          const url = isIcon ? this._config?.icon_tap_url : this._config?.tap_url;
          if (String(service || "").trim()) {
            return "service";
          }
          if (String(navigationPath || "").trim()) {
            return "navigate";
          }
          if (String(url || "").trim()) {
            return "url";
          }
          return "toggle";
        }
        return action;
      }
      _resolveHoldAction(zone) {
        const bodyRaw = this._config?.hold_action ?? "none";
        const iconRaw = this._config?.icon_hold_action;
        const raw = zone === "icon" && String(iconRaw ?? "").trim() ? iconRaw : bodyRaw;
        let action = String(raw || "none").trim().toLowerCase();
        const allowed = /* @__PURE__ */ new Set(["auto", "toggle", "more-info", "service", "url", "navigate", "none"]);
        if (!allowed.has(action)) {
          action = "none";
        }
        if (action === "auto") {
          const isIcon = zone === "icon";
          const service = isIcon ? this._config?.icon_hold_service : this._config?.hold_service;
          const navigationPath = isIcon ? this._config?.icon_hold_navigation_path : this._config?.hold_navigation_path;
          const url = isIcon ? this._config?.icon_hold_url : this._config?.hold_url;
          if (String(service || "").trim()) {
            return "service";
          }
          if (String(navigationPath || "").trim()) {
            return "navigate";
          }
          if (String(url || "").trim()) {
            return "url";
          }
          return "more-info";
        }
        return action;
      }
      _runAction(zone, interaction = "tap", resolvedAction = null) {
        const isHold = interaction === "hold";
        const iconAction = isHold ? this._config.icon_hold_action : this._config.icon_tap_action;
        const isIcon = zone === "icon" && String(iconAction || "").trim() !== "";
        const action = resolvedAction || (isHold ? this._resolveHoldAction(zone) : this._resolveTapAction(zone));
        if (action === "none") return;
        if (action === "more_info" || action === "more-info") {
          this._openMoreInfo();
          return;
        }
        if (action === "url") {
          let url = isHold ? isIcon ? this._config?.icon_hold_url : this._config?.hold_url : isIcon ? this._config?.icon_tap_url : this._config?.tap_url;
          let newTab = isHold ? isIcon ? this._config?.icon_hold_new_tab === true : this._config?.hold_new_tab === true : isIcon ? this._config?.icon_tap_new_tab === true : this._config?.tap_new_tab === true;
          if (isHold && isIcon && !String(url || "").trim()) {
            url = this._config?.hold_url;
            newTab = this._config?.hold_new_tab === true;
          }
          this._navigate(url, newTab);
          return;
        }
        if (action === "navigate") {
          let path = isHold ? isIcon ? this._config?.icon_hold_navigation_path : this._config?.hold_navigation_path : isIcon ? this._config?.icon_navigation_path : this._config?.navigation_path;
          if (isHold && isIcon && !String(path || "").trim()) {
            path = this._config?.hold_navigation_path;
          }
          this._navigate(path, false);
          return;
        }
        if (action === "service") {
          let service = isHold ? isIcon ? this._config?.icon_hold_service : this._config?.hold_service : isIcon ? this._config?.icon_tap_service : this._config?.tap_service;
          let dataRaw = isHold ? isIcon ? this._config?.icon_hold_service_data : this._config?.hold_service_data : isIcon ? this._config?.icon_tap_service_data : this._config?.tap_service_data;
          let targetRaw = isHold ? isIcon ? this._config?.icon_hold_service_target : this._config?.hold_service_target : isIcon ? this._config?.icon_tap_service_target : this._config?.tap_service_target;
          if (isHold && isIcon && !String(service || "").trim()) {
            service = this._config?.hold_service;
            dataRaw = this._config?.hold_service_data;
            targetRaw = this._config?.hold_service_target;
          }
          const data = parseServiceData(dataRaw);
          const target = parseServiceData(targetRaw);
          const hasExplicitTarget = Object.keys(target).length > 0;
          if (this._config?.entity && data.entity_id === void 0 && !hasExplicitTarget) {
            data.entity_id = this._config.entity;
          }
          this._callNamedService(service, data, hasExplicitTarget ? target : null);
          return;
        }
        this._toggleCover();
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const suppressTap = this._suppressNextCoverTap;
        this._suppressNextCoverTap = false;
        const slider = path.find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.coverControl));
        if (slider) return;
        const button = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.coverAction));
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        const coverAction = button.dataset.coverAction;
        if (this._isCardTapAction(coverAction)) {
          if (coverAction === "body" || coverAction === "icon") {
            if (coverAction === "body" && window.NodaliaUtils?.isNodaliaSliderChromeHit?.(event)) {
              return;
            }
            if (suppressTap) {
              return;
            }
            this._triggerHaptic();
            this._runAction(coverAction);
          }
          return;
        }
        this._triggerHaptic();
        this._triggerButtonBounce(button);
        switch (coverAction) {
          case "toggle_controls_view":
            this._coverControlsViewMode = this._coverControlsViewMode === "arrows" ? "slider" : "arrows";
            this._syncCoverControlsViewDom();
            break;
          case "open":
            this._callCover("open_cover");
            break;
          case "close":
            this._callCover("close_cover");
            break;
          case "stop":
            this._callCover("stop_cover");
            break;
          default:
            break;
        }
      }
      _isCardTapAction(action) {
        return action === "body" || action === "icon";
      }
      _syncCoverControlsViewDom() {
        const root = this.shadowRoot;
        if (!root) {
          return;
        }
        const card = root.querySelector("ha-card.fan-card");
        const toggleButton = root.querySelector('[data-cover-action="toggle_controls_view"]');
        if (!card || !toggleButton) {
          return;
        }
        const isArrows = this._coverControlsViewMode === "arrows";
        card.classList.remove("fan-card--cover-ui-arrows", "fan-card--cover-ui-slider");
        card.classList.add(isArrows ? "fan-card--cover-ui-arrows" : "fan-card--cover-ui-slider");
        const slidersView = root.querySelector(".fan-card__view--sliders");
        const arrowsView = root.querySelector(".fan-card__view--arrows");
        if (slidersView) {
          if (isArrows) {
            slidersView.setAttribute("aria-hidden", "true");
          } else {
            slidersView.removeAttribute("aria-hidden");
          }
        }
        if (arrowsView) {
          if (isArrows) {
            arrowsView.removeAttribute("aria-hidden");
          } else {
            arrowsView.setAttribute("aria-hidden", "true");
          }
        }
        const tToggleToArrows = this._coverCardUi("toggleShowButtons", "Show open, stop, and close");
        const tToggleToSliders = this._coverCardUi("toggleShowSliders", "Show sliders");
        const toggleLabel = isArrows ? tToggleToSliders : tToggleToArrows;
        toggleButton.classList.toggle("fan-card__control--active", isArrows);
        toggleButton.setAttribute("aria-label", toggleLabel);
        toggleButton.setAttribute("title", toggleLabel);
        const toggleIcon = toggleButton.querySelector("ha-icon");
        if (toggleIcon) {
          toggleIcon.setAttribute("icon", isArrows ? "mdi:pan-horizontal" : "mdi:tune-variant");
        }
        this._syncCoverControlsToggleLaneDom();
      }
      _syncCoverControlsToggleLaneDom() {
        const root = this.shadowRoot;
        if (!root) {
          return;
        }
        const card = root.querySelector("ha-card.fan-card");
        if (!card) {
          return;
        }
        const reserveToggleLane = this._shouldReserveCoverToggleLane();
        card.classList.toggle(
          "fan-card--cover-ui-toggle-lane",
          this._coverControlsViewMode === "arrows" && reserveToggleLane
        );
      }
      _onPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        this._suppressNextCoverTap = false;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.coverControl)
        );
        if (!this._activeSliderDrag && slider && (typeof event.button !== "number" || event.button === 0)) {
          this._startSliderDrag(slider, event.clientX, event, event.pointerId);
          return;
        }
        if (this._activeSliderDrag || typeof event.button === "number" && event.button !== 0) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.coverAction && node.dataset.coverAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("fan-card__circular-dial"));
        if (!dial || !this._canSetPosition(this._getState())) {
          return;
        }
        this._startCircularDialDrag(dial, event.clientX, event.clientY, event, event.pointerId);
      }
      _onMouseDown(event) {
        if (!(event instanceof MouseEvent)) return;
        const path = event.composedPath();
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.coverControl)
        );
        if (!this._activeSliderDrag && slider && event.button === 0) {
          this._startSliderDrag(slider, event.clientX, event);
          return;
        }
        if (this._activeSliderDrag || event.button !== 0) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.coverAction && node.dataset.coverAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("fan-card__circular-dial"));
        if (!dial || !this._canSetPosition(this._getState())) {
          return;
        }
        this._startCircularDialDrag(dial, event.clientX, event.clientY, event);
      }
      _onTouchStart(event) {
        if (!(event instanceof TouchEvent)) return;
        const path = event.composedPath();
        const touch = event.touches[0];
        if (!touch) return;
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.coverControl)
        );
        if (!this._activeSliderDrag && slider && event.touches?.length) {
          this._startSliderDrag(slider, touch.clientX, event);
          return;
        }
        if (this._activeSliderDrag || !event.touches?.length) {
          return;
        }
        const controlAction = path.find(
          (node) => node instanceof HTMLElement && node.dataset?.coverAction && node.dataset.coverAction !== "body"
        );
        if (controlAction) {
          return;
        }
        const dial = path.find((node) => node instanceof HTMLElement && node.classList.contains("fan-card__circular-dial"));
        if (!dial || !this._canSetPosition(this._getState())) {
          return;
        }
        this._startCircularDialDrag(dial, touch.clientX, touch.clientY, event);
      }
      _canSetPosition(state = this._getState()) {
        return this._config?.show_position_slider !== false && this._supports(COVER_FEATURES.SET_POSITION, state);
      }
      _updatePositionPreview(value) {
        const numericValue = parseFiniteNumericValue(value);
        if (numericValue === null) return;
        const nextValue = clamp(Math.round(numericValue), 0, 100);
        if (!Number.isFinite(nextValue)) {
          return;
        }
        const slider = this.shadowRoot?.querySelector('.fan-card__slider[data-cover-control="position"]');
        if (slider instanceof HTMLInputElement) {
          slider.value = String(nextValue);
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
        this.shadowRoot?.querySelectorAll('[data-cover-chip="position"]').forEach((chip) => {
          if (chip instanceof HTMLElement) {
            chip.textContent = `${nextValue}%`;
          }
        });
      }
      _getCircularDialStep() {
        return 5;
      }
      _hapticOnPositionStep(steppedValue, { commit = false } = {}) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
        if (scrolls.position === false) {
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
        }
      }
      _applyCircularDialValue(value, options = {}) {
        const commit = options.commit === true;
        const numericValue = parseFiniteNumericValue(value);
        if (numericValue === null) return;
        const nextValue = clamp(Math.round(numericValue), 0, 100);
        if (!Number.isFinite(nextValue)) {
          return;
        }
        this._updatePositionPreview(nextValue);
        this._hapticOnPositionStep(nextValue, { commit });
        if (commit) {
          this._callCover("set_cover_position", { position: nextValue });
        }
      }
      _startCircularDialDrag(dial, clientX, clientY, event = null, pointerId = null) {
        if (!(dial instanceof HTMLElement)) {
          return;
        }
        const state = this._getState();
        if (!state || !this._canSetPosition(state)) {
          return;
        }
        const seedValue = this._getCommandablePosition(state);
        if (seedValue === null) {
          return;
        }
        const step = this._getCircularDialStep();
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
        if (!slider) return;
        this._activeSliderDrag = {
          kind: "linear",
          pointerId,
          slider,
          geometry: getSliderDragGeometry(slider)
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
      _queueSliderDragUpdate(clientX, clientY = null) {
        const drag = this._activeSliderDrag;
        if (!drag) return;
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
          drag.lastValue = nextValue2;
          drag.lastClientY = clientY ?? drag.lastClientY;
          this._applyCircularDialValue(nextValue2, { commit: false });
          return;
        }
        const slider = drag.slider;
        const nextValue = getRangeValueFromGeometry(drag.geometry, slider.value, clientX);
        slider.value = String(nextValue);
        this._applySliderValue(slider, nextValue, { commit: false });
      }
      _cancelSliderDrag(refresh = true) {
        const drag = this._activeSliderDrag;
        if (drag?.kind === "circular") drag.dial.classList.remove("is-dragging");
        else if (drag?.kind === "linear") drag.slider.closest(".fan-card__slider-shell")?.classList.remove("is-dragging");
        this._activeSliderDrag = null;
        this._skipNextSliderChange = null;
        this._pendingRenderAfterDrag = false;
        this._detachWindowDragListeners();
        if (refresh && this.isConnected) this._render();
      }
      _commitSliderDrag(clientX, event = null, pointerId = null, clientY = null) {
        const drag = this._activeSliderDrag;
        if (!drag || pointerId !== null && drag.pointerId !== pointerId) return;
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
          this._suppressNextCoverTap = true;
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
        this._suppressNextCoverTap = true;
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
      _onWindowPointerMove(event) {
        const drag = this._activeSliderDrag;
        if (!drag || !Object.is(drag.pointerId, event.pointerId)) return;
        event.preventDefault();
        this._queueSliderDragUpdate(event.clientX, event.clientY);
      }
      _onWindowPointerUp(event) {
        const drag = this._activeSliderDrag;
        if (!drag || !Object.is(drag.pointerId, event.pointerId)) return;
        if (event.type === "pointercancel") {
          this._cancelSliderDrag();
          return;
        }
        this._commitSliderDrag(event.clientX, event, event.pointerId, event.clientY);
      }
      _onWindowMouseMove(event) {
        if (!this._activeSliderDrag || typeof event.buttons === "number" && (event.buttons & 1) === 0) return;
        event.preventDefault();
        this._queueSliderDragUpdate(event.clientX, event.clientY);
      }
      _onWindowMouseUp(event) {
        if (!this._activeSliderDrag) return;
        this._commitSliderDrag(event.clientX, event, null, event.clientY);
      }
      _onWindowTouchMove(event) {
        if (!this._activeSliderDrag || !event.touches?.length) return;
        event.preventDefault();
        const touch = event.touches[0];
        if (!touch) return;
        this._queueSliderDragUpdate(touch.clientX, touch.clientY);
      }
      _onWindowTouchStartCapture(event) {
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
        if (!this._activeSliderDrag) return;
        if (event.type === "touchcancel") {
          this._cancelSliderDrag();
          return;
        }
        const touch = event.changedTouches[0];
        if (!touch || !Number.isFinite(touch.clientX)) {
          this._cancelSliderDrag();
          return;
        }
        this._commitSliderDrag(touch.clientX, event, null, touch.clientY);
      }
      _hasPointerEvents() {
        return typeof window.PointerEvent === "function";
      }
      _attachWindowDragListeners() {
        if (this._dragWindowListenersAttached) return;
        this._dragWindowListenersAttached = true;
        window.addEventListener("pointermove", this._onWindowPointerMove);
        window.addEventListener("pointerup", this._onWindowPointerUp);
        window.addEventListener("pointercancel", this._onWindowPointerUp);
        if (!this._hasPointerEvents()) {
          window.addEventListener("mousemove", this._onWindowMouseMove);
          window.addEventListener("mouseup", this._onWindowMouseUp);
          window.addEventListener("touchstart", this._onWindowTouchStartCapture, { passive: true, capture: true });
          window.addEventListener("touchmove", this._onWindowTouchMove, { passive: false });
          window.addEventListener("touchend", this._onWindowTouchEnd, { passive: false });
          window.addEventListener("touchcancel", this._onWindowTouchEnd, { passive: false });
        }
      }
      _detachWindowDragListeners() {
        if (!this._dragWindowListenersAttached) return;
        this._dragWindowListenersAttached = false;
        window.removeEventListener("pointermove", this._onWindowPointerMove);
        window.removeEventListener("pointerup", this._onWindowPointerUp);
        window.removeEventListener("pointercancel", this._onWindowPointerUp);
        if (!this._hasPointerEvents()) {
          window.removeEventListener("mousemove", this._onWindowMouseMove);
          window.removeEventListener("mouseup", this._onWindowMouseUp);
          window.removeEventListener("touchstart", this._onWindowTouchStartCapture, true);
          window.removeEventListener("touchmove", this._onWindowTouchMove);
          window.removeEventListener("touchend", this._onWindowTouchEnd);
          window.removeEventListener("touchcancel", this._onWindowTouchEnd);
        }
      }
      _onShadowInput(event) {
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.coverControl));
        if (!slider) return;
        event.stopPropagation();
        if (this._activeSliderDrag?.kind === "linear" && this._activeSliderDrag.slider === slider) {
          return;
        }
        this._applySliderValue(slider, slider.value, { commit: false });
      }
      _onShadowChange(event) {
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.coverControl));
        if (!slider) return;
        event.stopPropagation();
        if (this._skipNextSliderChange === slider) {
          this._skipNextSliderChange = null;
          return;
        }
        this._applySliderValue(slider, slider.value, { commit: true });
        this._activeSliderDrag = null;
        this._detachWindowDragListeners?.();
      }
      _applySliderValue(slider, rawValue, options = {}) {
        const numericValue = parseFiniteNumericValue(rawValue);
        if (numericValue === null) return;
        const nextValue = clamp(Math.round(numericValue), 0, 100);
        if (!Number.isFinite(nextValue)) return;
        const sliderKind = String(slider.dataset.coverControl || "").trim();
        slider.style.setProperty("--percentage", String(nextValue));
        slider.closest(".fan-card__slider-shell")?.style.setProperty("--percentage", String(nextValue));
        const chip = this.shadowRoot?.querySelector(`[data-cover-chip="${escapeSelectorValue(sliderKind)}"]`);
        if (chip instanceof HTMLElement) {
          chip.textContent = sliderKind === "tilt" ? this._coverTiltChipText(nextValue) : `${nextValue}%`;
        }
        if (options.commit !== true) return;
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
        if (scrolls[sliderKind] !== false) {
          this._triggerHaptic("selection");
        }
        if (sliderKind === "position") {
          this._callCover("set_cover_position", { position: nextValue });
        } else if (sliderKind === "tilt") {
          this._callCover("set_cover_tilt_position", { tilt_position: nextValue });
        }
      }
      _renderSlider(kind, label, value, options = {}) {
        const percentage = clamp(Math.round(Number(value) || 0), 0, 100);
        const rowClass = options.variant === "stack" ? "fan-card__slider-row fan-card__slider-row--stack" : "fan-card__slider-row fan-card__slider-row--solo";
        return `
      <div class="${rowClass}">
        <div class="fan-card__slider-wrap">
          <div class="fan-card__slider-shell" style="--percentage:${percentage};">
            <div class="fan-card__slider-track"></div>
            <input
              type="range"
              class="fan-card__slider"
              data-cover-control="${escapeHtml(kind)}"
              min="0"
              max="100"
              step="1"
              value="${percentage}"
              style="--percentage:${percentage};"
              aria-label="${escapeHtml(label)}"
            />
            <div class="fan-card__slider-thumb" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    `;
      }
      _render() {
        if (!this.shadowRoot) return;
        const config = this._config || normalizeConfig({});
        const styles = config.styles;
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          config.entity,
          { cardClass: "cover-card" }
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
        const isActive = this._isActive(state);
        const isCircularLayout = config.layout === "circular";
        const isMoving = ["opening", "closing"].includes(normalizeTextKey(state.state));
        const title = this._getName(state);
        const icon = this._getIcon(state);
        const accentColor = this._getAccentColor(state);
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const animations = this._getAnimationSettings();
        const position = parseNumber(state.attributes?.current_position);
        const tilt = parseNumber(state.attributes?.current_tilt_position);
        const canSetPosition = this._canSetPosition(state);
        const supportsPosition = canSetPosition && position !== null;
        const supportsTilt = config.show_tilt_slider !== false && this._supports(COVER_FEATURES.SET_TILT_POSITION, state) && tilt !== null;
        const supportsStop = config.show_stop !== false && this._supports(COVER_FEATURES.STOP, state);
        const showTitle = isCircularLayout || !this._isCompactLayout() || this._shouldShowCompactTitle();
        const showCopyBlock = showTitle || config.show_state === true || config.show_position_chip !== false || config.show_tilt_chip !== false;
        const tOpen = this._coverCardUi("open", "Open");
        const tClose = this._coverCardUi("close", "Close");
        const tStop = this._coverCardUi("stop", "Stop");
        const tPosSlider = this._coverCardUi("positionSlider", "Position");
        const tTiltSlider = this._coverCardUi("tiltSlider", "Tilt");
        const tToggleCover = this._coverCardUi("toggleCover", "Toggle cover");
        const openCloseIcons = resolveOpenCloseControlIcons(config.open_close_icons, state.attributes?.device_class);
        const chips = [];
        if (config.show_state === true) chips.push(`<span class="fan-card__chip fan-card__chip--state">${escapeHtml(this._stateLabel(state))}</span>`);
        if (config.show_position_chip !== false && position !== null) chips.push(`<span class="fan-card__chip" data-cover-chip="position">${Math.round(position)}%</span>`);
        if (config.show_tilt_chip !== false && tilt !== null) chips.push(`<span class="fan-card__chip" data-cover-chip="tilt">${escapeHtml(this._coverTiltChipText(tilt))}</span>`);
        const coverUiMode = this._coverControlsViewMode === "arrows" ? "arrows" : "slider";
        const tToggleToArrows = this._coverCardUi("toggleShowButtons", "Show open, stop, and close");
        const tToggleToSliders = this._coverCardUi("toggleShowSliders", "Show sliders");
        const toggleIcon = coverUiMode === "slider" ? "mdi:tune-variant" : "mdi:pan-horizontal";
        const toggleAria = coverUiMode === "slider" ? tToggleToArrows : tToggleToSliders;
        const hasSliders = supportsPosition || supportsTilt;
        const coverUiClass = hasSliders ? coverUiMode === "arrows" ? "fan-card--cover-ui-arrows" : "fan-card--cover-ui-slider" : "";
        const coverToggleLaneClass = hasSliders && coverUiMode === "arrows" && this._shouldReserveCoverToggleLane() ? " fan-card--cover-ui-toggle-lane" : "";
        const arrowButtonsHtml = `
        <button type="button" class="fan-card__control fan-card__control--in-transport" data-cover-action="open" aria-label="${escapeHtml(tOpen)}"><ha-icon icon="${escapeHtml(openCloseIcons.open)}"></ha-icon></button>
        ${supportsStop ? `<button type="button" class="fan-card__control fan-card__control--in-transport" data-cover-action="stop" aria-label="${escapeHtml(tStop)}"><ha-icon icon="mdi:stop"></ha-icon></button>` : ""}
        <button type="button" class="fan-card__control fan-card__control--in-transport" data-cover-action="close" aria-label="${escapeHtml(tClose)}"><ha-icon icon="${escapeHtml(openCloseIcons.close)}"></ha-icon></button>
      `;
        const arrowTransportHtml = `<div class="fan-card__transport">${arrowButtonsHtml}</div>`;
        const circularCommandButtonsHtml = `
      <button type="button" class="fan-card__circular-command" data-nodalia-tap-shield="true" data-cover-action="open" aria-label="${escapeHtml(tOpen)}"><ha-icon icon="${escapeHtml(openCloseIcons.open)}"></ha-icon></button>
      ${supportsStop ? `<button type="button" class="fan-card__circular-command fan-card__circular-command--stop${isMoving ? " is-active" : ""}" data-nodalia-tap-shield="true" data-cover-action="stop" aria-label="${escapeHtml(tStop)}"><ha-icon icon="mdi:stop"></ha-icon></button>` : ""}
      <button type="button" class="fan-card__circular-command" data-nodalia-tap-shield="true" data-cover-action="close" aria-label="${escapeHtml(tClose)}"><ha-icon icon="${escapeHtml(openCloseIcons.close)}"></ha-icon></button>
    `;
        const controlsMarkup = hasSliders ? `
        <div class="fan-card__slider-row">
          <div class="fan-card__cover-controls-pane">
            <div class="fan-card__view fan-card__view--sliders"${coverUiMode === "arrows" ? ' aria-hidden="true"' : ""}>
              ${supportsPosition ? this._renderSlider("position", tPosSlider, position, { variant: "stack" }) : ""}
              ${supportsTilt ? this._renderSlider("tilt", tTiltSlider, tilt, { variant: "stack" }) : ""}
            </div>
            <div class="fan-card__view fan-card__view--arrows"${coverUiMode === "slider" ? ' aria-hidden="true"' : ""}>
              <div class="fan-card__controls fan-card__controls--embedded">${arrowTransportHtml}</div>
            </div>
          </div>
          <div class="fan-card__slider-actions">
            <button type="button" class="fan-card__control${coverUiMode === "arrows" ? " fan-card__control--active" : ""}" data-cover-action="toggle_controls_view" aria-label="${escapeHtml(toggleAria)}" title="${escapeHtml(toggleAria)}"><ha-icon icon="${escapeHtml(toggleIcon)}"></ha-icon></button>
          </div>
        </div>
      ` : `<div class="fan-card__controls">${arrowTransportHtml}</div>`;
        const circularPosition = position ?? this._getSettledPositionFallback(state);
        const circularDial = getCircularLayoutDialModel(circularPosition ?? 0, 0, 100);
        const circularControlsMarkup = `
      <div class="fan-card__circular-layout">
        <div class="fan-card__circular-dial" data-nodalia-tap-shield="true" style="--circular-progress:${circularDial.progress};--circular-marker-left:${circularDial.markerLeft}%;--circular-marker-top:${circularDial.markerTop}%;">
          <svg viewBox="0 0 240 240" aria-hidden="true">
            <circle class="fan-card__circular-track" cx="120" cy="120" r="86" pathLength="100"></circle>
            <circle class="fan-card__circular-hit" cx="120" cy="120" r="86" pathLength="100" data-cover-control="circular-dial"></circle>
            <circle class="fan-card__circular-progress" cx="120" cy="120" r="86" pathLength="100"></circle>
          </svg>
          <span class="fan-card__circular-thumb" data-cover-control="circular-dial" aria-hidden="true"></span>
          <div class="fan-card__circular-center">
            <strong data-cover-chip="position">${position === null ? "—" : `${Math.round(position)}%`}</strong>
            <span class="fan-card__circular-divider" aria-hidden="true"></span>
            <span>${escapeHtml(tPosSlider)}</span>
          </div>
        </div>
        <div class="fan-card__circular-commands">${circularCommandButtonsHtml}</div>
        ${supportsTilt ? `<div class="fan-card__circular-secondary">${this._renderSlider("tilt", tTiltSlider, tilt, { variant: "stack" })}</div>` : ""}
      </div>
    `;
        const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 54%, transparent 100%), ${styles.card.background}`;
        const onCardShadow = `0 12px 28px rgba(0, 0, 0, 0.14)`;
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          /* Not a query container: WebKit scroll anchoring treats the re-rendered
             subtree's interim layout as content growth and scrolls (#320). The
             narrow toggle lane is a measured class instead. */
          contain: inline-size layout style;
          display: block;
        }
        * { box-sizing: border-box; }
        ha-card.fan-card {
          --fan-card-controls-gap: calc(${styles.card.gap} + 4px);
          --fan-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          background: ${isActive ? onCardBackground : styles.card.background};
          border: ${styles.card.border};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${isActive ? `${styles.card.box_shadow}, ${onCardShadow}` : styles.card.box_shadow};
          color: var(--primary-text-color);
          min-width: 0;
          overflow: hidden;
          overflow-anchor: none;
          padding: ${styles.card.padding};
          position: relative;
          touch-action: manipulation;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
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
            linear-gradient(145deg, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, color-mix(in srgb, ${accentColor} 5%, transparent) 48%, transparent 82%);
          border-radius: inherit;
          content: "";
          inset: 0;
          opacity: ${isActive ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          transition: opacity 180ms ease;
          z-index: 0;
        }
        .fan-card { display: grid; min-width: 0; position: relative; z-index: 1; }
        .fan-card__content { display: grid; gap: 0; }
        .fan-card__hero {
          align-items: center;
          display: grid;
          gap: ${styles.card.gap};
          grid-template-columns: auto minmax(0, 1fr);
          min-width: 0;
        }
        .fan-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${isActive ? `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))` : "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"};
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          color: ${isActive ? styles.icon.on_color : styles.icon.off_color};
          cursor: pointer;
          display: inline-flex;
          height: ${styles.icon.size};
          justify-content: center;
          line-height: 0;
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          width: ${styles.icon.size};
        }
        .fan-card__icon > ha-icon {
          --mdc-icon-size: calc(${styles.icon.size} * 0.46);
          color: ${isActive ? styles.icon.on_color : styles.icon.off_color};
        }
        .fan-card__icon--active-motion > ha-icon { animation: cover-card-icon-breathe 1.15s ease-in-out infinite; }
        .fan-card__unavailable-badge {
          overflow: hidden;
          align-items: center;
          background: #ff9b4a;
          border: 2px solid ${styles.card.background};
          border-radius: 999px;
          display: inline-flex;
          height: 18px;
          justify-content: center;
          position: absolute;
          right: -2px;
          top: -2px;
          width: 18px;
        }
        .fan-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          position: static;
          transform: none;
          width: 11px;
        }
        .fan-card__copy { display: grid; gap: 10px; min-width: 0; }
        .fan-card__headline {
          align-items: flex-start;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          min-width: 0;
        }
        .fan-card__title {
          flex: 1 1 100px;
          font-size: ${styles.title_size};
          font-weight: 700;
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
        .fan-card__chip {
          align-items: center;
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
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
        .fan-card__chip--state { color: var(--primary-text-color); }
        .fan-card--circular .fan-card__content { gap: 18px; }
        ha-card.fan-card--circular { border-radius: 30px; padding: 16px; }
        .fan-card--circular .fan-card__hero {
          align-items: center;
          gap: 16px;
          grid-template-columns: 58px minmax(0, 1fr);
        }
        .fan-card--circular .fan-card__icon { height: 58px; width: 58px; }
        .fan-card--circular .fan-card__icon > ha-icon {
          --mdc-icon-size: 25.52px;
          height: 25.52px;
          width: 25.52px;
        }
        .fan-card--circular .fan-card__title { font-size: 16px; }
        .fan-card__circular-layout {
          align-items: center;
          display: grid;
          gap: 16px;
          justify-items: center;
          margin-top: 4px;
          min-width: 0;
        }
        .fan-card__circular-dial {
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
          aspect-ratio: 1;
          background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--primary-text-color) 4%, transparent), transparent 72%);
          border: 0;
          border-radius: 50%;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 18px 38px rgba(0, 0, 0, 0.16);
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
          stroke: ${styles.slider_color};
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
        .fan-card__circular-center > strong {
          color: var(--primary-text-color);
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
        .fan-card__circular-commands {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: center;
        }
        .fan-card__circular-command {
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
          height: 50px;
          justify-content: center;
          padding: 0;
          width: 50px;
        }
        .fan-card__circular-command ha-icon { --mdc-icon-size: 22px; }
        .fan-card__circular-command--stop.is-active {
          background: color-mix(in srgb, ${accentColor} 22%, ${styles.control.accent_background});
          border-color: color-mix(in srgb, ${accentColor} 50%, transparent);
        }
        .fan-card__circular-secondary { min-width: 0; width: 100%; }
        .fan-card__circular-secondary .fan-card__slider-row { padding-inline: 0; }
        .fan-card__controls-shell {
          margin-top: var(--fan-card-controls-gap);
          overflow: visible;
        }
        .fan-card__controls-inner { display: grid; gap: 10px; }
        .fan-card__controls-inner--cover-combined { gap: 0; }
        .fan-card__cover-controls-pane {
          align-items: center;
          display: grid;
          grid-template: auto / minmax(0, 1fr);
          min-width: 0;
        }
        .fan-card__slider-actions {
          display: inline-flex;
          flex: 0 0 auto;
          gap: 12px;
          justify-content: flex-end;
          padding-block: 10px;
        }
        .fan-card__view--sliders,
        .fan-card__view--arrows {
          grid-area: 1 / 1;
          min-width: 0;
        }
        .fan-card__view--sliders {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .fan-card__view--arrows {
          align-items: center;
          display: flex;
          justify-content: center;
        }
        .fan-card__controls--embedded {
          display: flex;
          justify-content: center;
          margin: 0;
          padding: 0;
          width: 100%;
        }
        .fan-card__transport {
          align-items: center;
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.14);
          display: inline-flex;
          gap: 6px;
          padding: 8px 10px;
        }
        .fan-card__transport .fan-card__control--in-transport {
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent);
        }
        .fan-card__controls > .fan-card__transport {
          margin-inline: auto;
        }
        .fan-card--cover-ui-arrows .fan-card__view--sliders { display: none; }
        .fan-card--cover-ui-slider .fan-card__view--arrows { display: none; }
        .fan-card--cover-ui-arrows .fan-card__slider-row {
          grid-template-columns: minmax(0, 1fr);
          position: relative;
        }
        .fan-card--cover-ui-arrows .fan-card__slider-actions {
          align-items: center;
          inset-block: 0;
          justify-content: flex-end;
          position: absolute;
          right: 4px;
          z-index: 1;
        }
        .fan-card--cover-ui-arrows.fan-card--cover-ui-toggle-lane .fan-card__slider-row {
          grid-template-columns: minmax(0, 1fr) auto;
          position: static;
        }
        .fan-card--cover-ui-arrows.fan-card--cover-ui-toggle-lane .fan-card__slider-actions {
          inset: auto;
          position: static;
        }
        .fan-card--cover-ui-arrows.fan-card--cover-ui-toggle-lane .fan-card__view--arrows {
          justify-content: center;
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
        .fan-card__slider-row--stack {
          gap: 8px;
          grid-template-columns: minmax(0, 1fr);
          padding-inline: 0;
        }
        .fan-card__controls {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          padding-inline: 4px;
        }
        .fan-card__control,
        .fan-card__preset {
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
          font: inherit;
          font-size: ${styles.chip_font_size};
          font-weight: 700;
          height: ${styles.control.size};
          justify-content: center;
          line-height: 0;
          margin: 0;
          min-width: ${styles.control.size};
          outline: none;
          padding: 0 14px;
          transform-origin: center;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
          white-space: nowrap;
        }
        .fan-card__control:hover,
        .fan-card__preset:hover { transform: translateY(-1px); }
        .fan-card__control { padding: 0; width: ${styles.control.size}; }
        .fan-card__control ha-icon { --mdc-icon-size: calc(${styles.control.size} * 0.46); }
        .fan-card__preset.is-active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color: ${styles.control.accent_color};
        }
        .fan-card__slider-row {
          align-items: center;
          display: grid;
          gap: 14px;
          grid-template-columns: minmax(0, 1fr) auto;
          overflow: visible;
          padding-inline: 4px;
        }
        .fan-card__slider-row--solo,
        .fan-card__slider-row--stack {
          grid-template-columns: minmax(0, 1fr);
        }
        .fan-card__slider-wrap {
          --fan-card-slider-track-h: max(28px, ${styles.slider_height});
          --fan-card-slider-input-height: max(44px, calc(${styles.slider_thumb_size} + 12px));
          align-items: center;
          background: transparent;
          border: 0;
          border-radius: 999px;
          display: flex;
          min-height: ${styles.slider_wrap_height};
          padding: 0;
        }
        .fan-card__slider-shell { flex: 1; min-width: 0; overflow: visible; position: relative; }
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
            ((100% - var(--fan-card-slider-track-h)) * (var(--percentage, 0) / 100))
          );
        }
        .fan-card__slider-shell.is-dragging .fan-card__slider-track::before { transition: none; }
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
            ((100% - var(--fan-card-slider-track-h)) * (var(--percentage, 0) / 100))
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
          transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 140ms ease;
        }
        .fan-card__slider-shell:hover .fan-card__slider-thumb,
        .fan-card__slider-shell.is-dragging .fan-card__slider-thumb {
          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.32),
            0 0 0 2px rgba(255, 255, 255, 0.22);
          transform: translate(-50%, -50%) scale(1.1);
        }
        .fan-card__slider {
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
          appearance: none;
          background: transparent;
          border: 0;
          cursor: pointer;
          height: var(--fan-card-slider-input-height);
          margin: 0;
          opacity: 0;
          outline: none;
          padding: 0;
          position: relative;
          touch-action: pan-y;
          width: 100%;
          z-index: 1;
        }
        .fan-card__slider::-webkit-slider-runnable-track { background: transparent; height: ${styles.slider_height}; }
        .fan-card__slider::-moz-range-track { background: transparent; border: 0; height: ${styles.slider_height}; }
        .fan-card__slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          height: ${styles.slider_thumb_size};
          margin-top: calc((${styles.slider_height} - ${styles.slider_thumb_size}) / 2);
          width: ${styles.slider_thumb_size};
        }
        .fan-card__slider::-moz-range-thumb {
          background: transparent;
          border: 0;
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
        :is(.fan-card__icon, .fan-card__control, .fan-card__preset):active:not(:disabled),
        :is(.fan-card__icon, .fan-card__control, .fan-card__preset).is-pressing:not(:disabled) {
          animation: fan-card-button-bounce var(--fan-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }
        @keyframes fan-card-button-bounce {
          0% { transform: scale(1); }
          36% { transform: scale(0.935); }
          72% { transform: scale(1.022); }
          100% { transform: scale(1); }
        }
        @keyframes cover-card-icon-breathe {
          0%, 100% { transform: translate3d(0, 0, 0); opacity: .88; }
          50% { transform: translate3d(0, -1.5px, 0); opacity: 1; }
        }
        @keyframes fan-card-circular-dial-thumb-pop {
          0% { transform: translate(-50%, -50%) scale(1); }
          48% { transform: translate(-50%, -50%) scale(1.16); }
          76% { transform: translate(-50%, -50%) scale(1.1); }
          100% { transform: translate(-50%, -50%) scale(1.12); }
        }
        ${animations.enabled ? "" : `.fan-card, .fan-card * { animation: none !important; transition: none !important; }`}
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card
        data-cover-action="body"
        class="fan-card ${isActive ? "is-on" : "is-off"} ${isCircularLayout ? "fan-card--circular" : ""} ${!isCircularLayout && this._isCompactLayout() ? "fan-card--compact" : ""} ${showCopyBlock ? "fan-card--with-copy" : ""}${coverUiClass ? ` ${coverUiClass}` : ""}${coverToggleLaneClass}"
      >
        <div class="fan-card__content">
          <div class="fan-card__hero">
            <button type="button" class="fan-card__icon ${animations.enabled && animations.iconAnimation && isMoving ? "fan-card__icon--active-motion" : ""}" data-cover-action="icon" aria-label="${escapeHtml(tToggleCover)}">
              <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
              ${isUnavailableState(state) ? `<span class="fan-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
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
          ${isCircularLayout ? circularControlsMarkup : `
            <div class="fan-card__controls-shell" data-nodalia-tap-shield="true">
              <div class="fan-card__controls-inner${hasSliders ? " fan-card__controls-inner--cover-combined" : ""}">
                ${controlsMarkup}
              </div>
            </div>
          `}
        </div>
      </ha-card>
    `;
      }
    }
    _lazyNodaliaCoverCard = NodaliaCoverCard;
    return NodaliaCoverCard;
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

  // src/cards/cover/cover-editor.ts
  var _lazyNodaliaCoverCardEditor;
  function loadNodaliaCoverCardEditor() {
    if (_lazyNodaliaCoverCardEditor) {
      return _lazyNodaliaCoverCardEditor;
    }
    class NodaliaCoverCardEditor extends HTMLElement {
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
        if (!shouldRender) return;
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
        if (!tagName || this._pendingEditorControlTags.has(tagName)) return;
        if (typeof customElements?.whenDefined !== "function" || customElements.get(tagName)) return;
        this._pendingEditorControlTags.add(tagName);
        customElements.whenDefined(tagName).then(() => {
          this._pendingEditorControlTags.delete(tagName);
          if (!this.isConnected || !this._hass || !this.shadowRoot) return;
          const focusState = this._captureFocusState();
          this._render();
          this._restoreFocusState(focusState);
        }).catch(() => this._pendingEditorControlTags.delete(tagName));
      }
      _ensureEditorControlsReady() {
        this._watchEditorControlTag("ha-entity-picker");
        this._watchEditorControlTag("ha-selector");
        this._watchEditorControlTag("ha-icon-picker");
      }
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorFilteredStatesSignature?.(hass, String(this._config.language || "auto"), (id) => id.startsWith("cover.")) || "";
      }
      _getCoverEntityOptions() {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, String(this._config.language || "auto")) ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => entityId.startsWith("cover.")).map(([entityId, state]) => {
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
        switch (input.dataset.valueType || "string") {
          case "boolean":
            return input instanceof HTMLInputElement && input.checked;
          case "number": {
            if (input.value === "") {
              return "";
            }
            const numericValue = Number(input.value);
            return Number.isFinite(numericValue) ? numericValue : "";
          }
          case "csv":
            return normalizeList(input.value);
          case "color":
            return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
          default:
            return input.value;
        }
      }
      _onShadowInput(event) {
        const input = event.composedPath().find(isNativeEditorInput);
        if (!input?.dataset?.field) return;
        event.stopPropagation();
        this._setFieldValue(input.dataset.field, this._readFieldValue(input));
        this._setEditorConfig();
        if (event.type === "change") this._emitConfig();
      }
      _onShadowValueChanged(event) {
        const control = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.field));
        if (!control?.dataset?.field) return;
        event.stopPropagation();
        const field = control.dataset.field;
        const nextValue = editorControlValue(event, control);
        if (typeof control.dataset?.value === "string") control.dataset.value = String(nextValue || "");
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
        if (!toggleButton) return;
        event.preventDefault();
        event.stopPropagation();
        if (toggleButton.dataset.editorToggle === "tap_actions") this._showTapActionsSection = !this._showTapActionsSection;
        if (toggleButton.dataset.editorToggle === "styles") this._showStyleSection = !this._showStyleSection;
        if (toggleButton.dataset.editorToggle === "animations") this._showAnimationSection = !this._showAnimationSection;
        this._render();
      }
      _editorLabel(value) {
        if (typeof value !== "string" || !window.NodaliaI18n?.editorStr) return value;
        return window.NodaliaI18n.editorStr(this._hass, String(this._config.language || "auto"), value);
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const min = options.min !== void 0 ? `min="${escapeHtml(String(options.min))}"` : "";
        const max = options.max !== void 0 ? `max="${escapeHtml(String(options.max))}"` : "";
        const step = options.step !== void 0 ? `step="${escapeHtml(String(options.step))}"` : "";
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <input
          type="${escapeHtml(options.type || "text")}"
          data-field="${escapeHtml(field)}"
          data-value-type="${escapeHtml(options.valueType || "string")}"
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
        return `
      <label class="editor-field editor-field--full">
        <span>${escapeHtml(this._editorLabel(label))}</span>
        <textarea data-field="${escapeHtml(field)}" ${options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : ""}>${escapeHtml(value || "")}</textarea>
      </label>
    `;
      }
      _renderSelectField(label, field, value, options, fieldOptions = {}) {
        return `
      <label class="editor-field ${fieldOptions.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(this._editorLabel(label))}</span>
        <select data-field="${escapeHtml(field)}">
          ${(options || []).map((option) => `<option value="${escapeHtml(option.value)}" ${String(value) === String(option.value) ? "selected" : ""}>${escapeHtml(this._editorLabel(option.label))}</option>`).join("")}
        </select>
      </label>
    `;
      }
      _renderCheckboxField(label, field, checked) {
        return `
      <label class="editor-toggle">
        <input type="checkbox" data-field="${escapeHtml(field)}" data-value-type="boolean" ${checked ? "checked" : ""} />
        <span class="editor-toggle__switch" aria-hidden="true"></span>
        <span class="editor-toggle__label">${escapeHtml(this._editorLabel(label))}</span>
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
      _renderCoverEntityField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="cover-entity"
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
      _mountCoverEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, { includeDomains: ["cover"], allowCustomEntity: true, entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("cover.") });
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: { entity: { domain: "cover" } } });
        } else {
          control = document.createElement("select");
          this._getCoverEntityOptions().forEach((option) => {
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
        if (!this.shadowRoot) return;
        const config = normalizeConfig(this._config);
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const scrolls = isObject(haptics.scrolls) ? haptics.scrolls : {};
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        const iconTap = String(config.icon_tap_action || "");
        const tapAction = String(config.tap_action || "toggle");
        const iconHold = String(config.icon_hold_action || "");
        const holdAction = String(config.hold_action || "none");
        const hapticStyle = haptics.style || "medium";
        const showTapServiceSecurity = iconTap === "service" || tapAction === "service" || iconHold === "service" || holdAction === "service";
        const showIconHoldService = iconHold === "service" || iconHold === "" && holdAction === "service";
        const showIconHoldUrl = iconHold === "url" || iconHold === "" && holdAction === "url";
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_radius_default}
        ${editor_color_default}
        ${editor_section_action_default}
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div>
              <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.general_section_title"))}</div>
              <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.general_section_hint"))}</div>
            </div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderCoverEntityField("ed.cover.entity", "entity", config.entity, { placeholder: "cover.salon", fullWidth: true })}
            ${this._renderSelectField("ed.entity.layout", "layout", config.layout || "compact", [
          { value: "compact", label: "ed.shared.layout_compact" },
          { value: "circular", label: "ed.shared.layout_circular" }
        ])}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, { placeholder: "mdi:blinds", fullWidth: true })}
            ${this._renderTextField("ed.entity.name", "name", config.name, { placeholder: "Salon", fullWidth: true })}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div>
              <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.light.tap_actions_section_title"))}</div>
              <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.tap_actions_section_hint"))}</div>
            </div>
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
            ${this._renderSelectField("ed.light.icon_tap_action", "icon_tap_action", iconTap, [
          { value: "", label: "ed.entity.icon_tap_inherit" },
          { value: "auto", label: "ed.entity.tap_auto" },
          { value: "toggle", label: "ed.entity.tap_toggle" },
          { value: "more-info", label: "ed.entity.tap_more_info" },
          { value: "url", label: "ed.entity.tap_open_url" },
          { value: "service", label: "ed.entity.tap_service" },
          { value: "none", label: "ed.entity.tap_none" }
        ], { fullWidth: true })}
            ${this._renderSelectField("ed.light.card_tap_action", "tap_action", tapAction, [
          { value: "auto", label: "ed.entity.tap_auto" },
          { value: "toggle", label: "ed.entity.tap_toggle" },
          { value: "more-info", label: "ed.entity.tap_more_info" },
          { value: "url", label: "ed.entity.tap_open_url" },
          { value: "service", label: "ed.entity.tap_service" },
          { value: "none", label: "ed.entity.tap_none" }
        ], { fullWidth: true })}
            ${showTapServiceSecurity ? this._renderCheckboxField("ed.entity.security_strict", "security.strict_service_actions", config.security?.strict_service_actions !== false) : ""}
            ${config.security?.strict_service_actions !== false && showTapServiceSecurity ? this._renderTextField("ed.entity.allowed_services_csv", "security.allowed_services", Array.isArray(config.security?.allowed_services) ? config.security.allowed_services.join(", ") : "", { placeholder: "cover.open_cover, cover.close_cover", valueType: "csv", fullWidth: true }) : ""}
            ${iconTap === "service" ? this._renderTextField("ed.entity.tap_service_field", "icon_tap_service", config.icon_tap_service, { placeholder: "cover.open_cover", fullWidth: true }) + this._renderTextareaField("ed.entity.tap_service_data_json", "icon_tap_service_data", config.icon_tap_service_data, { placeholder: '{"entity_id":"cover.salon"}' }) : ""}
            ${tapAction === "service" ? this._renderTextField("ed.entity.tap_service_field", "tap_service", config.tap_service, { placeholder: "cover.open_cover", fullWidth: true }) + this._renderTextareaField("ed.entity.tap_service_data_json", "tap_service_data", config.tap_service_data, { placeholder: '{"entity_id":"cover.salon"}' }) : ""}
            ${iconTap === "url" ? this._renderTextField("ed.entity.tap_url_field", "icon_tap_url", config.icon_tap_url, { placeholder: "https://example.com", fullWidth: true }) + this._renderCheckboxField("ed.entity.tap_new_tab", "icon_tap_new_tab", config.icon_tap_new_tab === true) : ""}
            ${tapAction === "url" ? this._renderTextField("ed.entity.tap_url_field", "tap_url", config.tap_url, { placeholder: "https://example.com", fullWidth: true }) + this._renderCheckboxField("ed.entity.tap_new_tab", "tap_new_tab", config.tap_new_tab === true) : ""}
            <div class="editor-section__hint editor-field--full">${escapeHtml(this._editorLabel("ed.light.hold_actions_section_hint"))}</div>
            ${this._renderSelectField("ed.light.icon_hold_action", "icon_hold_action", iconHold, [
          { value: "", label: "ed.entity.icon_hold_inherit" },
          { value: "auto", label: "ed.entity.tap_auto" },
          { value: "toggle", label: "ed.entity.tap_toggle" },
          { value: "more-info", label: "ed.entity.tap_more_info" },
          { value: "url", label: "ed.entity.tap_open_url" },
          { value: "service", label: "ed.entity.tap_service" },
          { value: "none", label: "ed.entity.tap_none" }
        ], { fullWidth: true })}
            ${this._renderSelectField("ed.light.card_hold_action", "hold_action", holdAction, [
          { value: "auto", label: "ed.entity.tap_auto" },
          { value: "toggle", label: "ed.entity.tap_toggle" },
          { value: "more-info", label: "ed.entity.tap_more_info" },
          { value: "url", label: "ed.entity.tap_open_url" },
          { value: "service", label: "ed.entity.tap_service" },
          { value: "none", label: "ed.entity.tap_none" }
        ], { fullWidth: true })}
            ${showIconHoldService ? this._renderTextField("ed.entity.hold_service_field", "icon_hold_service", config.icon_hold_service, { placeholder: "cover.stop_cover", fullWidth: true }) + this._renderTextareaField("ed.entity.hold_service_data_json", "icon_hold_service_data", config.icon_hold_service_data, { placeholder: '{"entity_id":"cover.salon"}' }) : ""}
            ${holdAction === "service" ? this._renderTextField("ed.entity.hold_service_field", "hold_service", config.hold_service, { placeholder: "cover.stop_cover", fullWidth: true }) + this._renderTextareaField("ed.entity.hold_service_data_json", "hold_service_data", config.hold_service_data, { placeholder: '{"entity_id":"cover.salon"}' }) : ""}
            ${showIconHoldUrl ? this._renderTextField("ed.entity.hold_url_field", "icon_hold_url", config.icon_hold_url, { placeholder: "https://example.com", fullWidth: true }) + this._renderCheckboxField("ed.entity.hold_new_tab", "icon_hold_new_tab", config.icon_hold_new_tab === true) : ""}
            ${holdAction === "url" ? this._renderTextField("ed.entity.hold_url_field", "hold_url", config.hold_url, { placeholder: "https://example.com", fullWidth: true }) + this._renderCheckboxField("ed.entity.hold_new_tab", "hold_new_tab", config.hold_new_tab === true) : ""}
          </div>

              ` : ""}        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div>
              <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_title"))}</div>
              <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.light.visibility_section_hint"))}</div>
            </div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField("ed.vacuum.layout_narrow", "compact_layout_mode", config.compact_layout_mode || "auto", [
          { value: "auto", label: "ed.vacuum.layout_auto" },
          { value: "always", label: "ed.vacuum.layout_always" },
          { value: "never", label: "ed.vacuum.layout_never" }
        ])}
            ${this._renderSelectField("ed.cover.open_close_icons", "open_close_icons", config.open_close_icons || "auto", [
          { value: "auto", label: "ed.cover.open_close_icons_auto" },
          { value: "vertical", label: "ed.cover.open_close_icons_vertical" },
          { value: "horizontal", label: "ed.cover.open_close_icons_horizontal" }
        ])}
            ${this._renderCheckboxField("ed.fan.show_state_bubble", "show_state", config.show_state === true)}
            ${this._renderCheckboxField("ed.cover.show_position_chip", "show_position_chip", config.show_position_chip !== false)}
            ${this._renderCheckboxField("ed.cover.show_tilt_chip", "show_tilt_chip", config.show_tilt_chip !== false)}
            ${this._renderCheckboxField("ed.cover.show_position_slider", "show_position_slider", config.show_position_slider !== false)}
            ${this._renderCheckboxField("ed.cover.show_tilt_slider", "show_tilt_slider", config.show_tilt_slider !== false)}
            ${this._renderCheckboxField("ed.cover.show_stop_button", "show_stop", config.show_stop !== false)}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div>
              <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.haptics_section_title"))}</div>
              <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.haptics_section_hint"))}</div>
            </div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.vacuum.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.vacuum.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderCheckboxField("ed.haptics.slider_position", "haptics.scrolls.position", scrolls.position !== false)}
            ${this._renderCheckboxField("ed.haptics.slider_tilt", "haptics.scrolls.tilt", scrolls.tilt !== false)}
            ${this._renderSelectField("ed.vacuum.haptic_style", "haptics.style", hapticStyle, [
          { value: "selection", label: "ed.weather.haptic_selection" },
          { value: "light", label: "ed.weather.haptic_light" },
          { value: "medium", label: "ed.weather.haptic_medium" },
          { value: "heavy", label: "ed.weather.haptic_heavy" },
          { value: "success", label: "ed.weather.haptic_success" },
          { value: "warning", label: "ed.weather.haptic_warning" },
          { value: "failure", label: "ed.weather.haptic_failure" }
        ])}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.animations_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.fan.animations_section_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" class="editor-section__toggle-button" data-editor-toggle="animations" aria-expanded="${this._showAnimationSection ? "true" : "false"}">
                <ha-icon icon="${this._showAnimationSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showAnimationSection ? this._editorLabel("ed.weather.hide_animation_settings") : this._editorLabel("ed.weather.show_animation_settings"))}</span>
              </button>
            </div>
          </div>
          ${this._showAnimationSection ? `
            <div class="editor-grid">
              ${this._renderCheckboxField("ed.vacuum.enable_animations", "animations.enabled", animations.enabled !== false)}
              ${this._renderCheckboxField("ed.vacuum.icon_animation_active", "animations.icon_animation", animations.icon_animation !== false)}
              ${this._renderTextField("ed.light.anim_power_ms", "animations.power_duration", animations.power_duration, { type: "number", valueType: "number", min: 120, max: 4e3, step: 10 })}
              ${this._renderTextField("ed.light.anim_controls_ms", "animations.controls_duration", animations.controls_duration, { type: "number", valueType: "number", min: 120, max: 2400, step: 10 })}
              ${this._renderTextField("ed.vacuum.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, { type: "number", valueType: "number", min: 120, max: 1200, step: 10 })}
            </div>
          ` : ""}
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.styles_section_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" class="editor-section__toggle-button" data-editor-toggle="styles" aria-expanded="${this._showStyleSection ? "true" : "false"}">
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
              ${this._renderTextField("ed.fan.style_slider_wrap_height", "styles.slider_wrap_height", config.styles.slider_wrap_height)}
              ${this._renderTextField("ed.fan.style_slider_height", "styles.slider_height", config.styles.slider_height)}
              ${this._renderColorField("ed.fan.style_slider_color", "styles.slider_color", config.styles.slider_color)}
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
            </div>
          ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="cover-entity"]').forEach((host) => this._mountCoverEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
          control.addEventListener("value-changed", this._onShadowValueChanged);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaCoverCardEditor = NodaliaCoverCardEditor;
    return NodaliaCoverCardEditor;
  }

  // src/cards/cover/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaCoverCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaCoverCardEditor);
  (function registerNodaliaCoverCardPicker() {
    const hass = window.NodaliaI18n?.resolveHass?.(null);
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, "auto") ?? "en";
    const pack = window.NodaliaI18n?.strings?.(lang)?.coverCard ?? window.NodaliaI18n?.strings?.("en")?.coverCard;
    const description = String(pack?.cardDescription || "Fan-style controls for Home Assistant cover entities.");
    window.NodaliaUtils.registerCustomCard({
      type: CARD_TAG,
      name: "Nodalia Cover Card",
      description,
      preview: true
    });
  })();
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_COVER__ = publicApi;
})();
