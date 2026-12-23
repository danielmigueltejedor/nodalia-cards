/* Generated from src/cards/fav. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/fav/fav-constants.ts
  var CARD_TAG = "nodalia-fav-card";
  var EDITOR_TAG = "nodalia-fav-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var MINI_LAYOUT_THRESHOLD = 126;
  var INLINE_LAYOUT_THRESHOLD = 340;
  var OPTIMISTIC_TOGGLE_TIMEOUT = 3200;
  var FEATURE_ARM_HOME = 1;
  var FEATURE_ARM_AWAY = 2;
  var FEATURE_ARM_NIGHT = 4;
  var FEATURE_ARM_CUSTOM_BYPASS = 16;
  var FEATURE_ARM_VACATION = 32;
  var COVER_SET_POSITION = 4;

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

  // src/cards/fav/fav-runtime.ts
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

  // src/cards/fav/fav-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    icon: "",
    use_entity_icon: true,
    entity_mode: "auto",
    tap_action: "auto",
    tap_service: "",
    tap_service_data: "",
    tap_service_target: "",
    tap_url: "",
    tap_new_tab: false,
    alarm_code: "",
    alarm_code_entity: "",
    alarm_show_code_input: true,
    alarm_show_disarm: true,
    alarm_show_arm_home: true,
    alarm_show_arm_away: true,
    alarm_show_arm_night: true,
    alarm_show_arm_vacation: false,
    alarm_show_custom_bypass: false,
    show_name: true,
    show_state: true,
    state_attribute: "",
    layout_mode: "auto",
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
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "10px 12px",
        gap: "10px"
      },
      icon: {
        size: "38px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        on_color: "var(--info-color, #71c0ff)",
        off_color: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))"
      },
      chip_height: "22px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      title_size: "13px"
    }
  };
  var STUB_CONFIG = {
    entity: "light.sofa",
    name: "Sofa",
    tap_action: "auto",
    show_state: false,
    layout_mode: "auto"
  };
  function normalizeConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, raw);
    const styles = normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles);
    styles.icon.background = window.NodaliaBubbleContrast?.normalizeNeutralBubbleBackground?.(
      styles.icon.background,
      DEFAULT_CONFIG.styles.icon.background
    ) || styles.icon.background;
    config.security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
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
      }, raw.tap_action ?? config.tap_action, "auto");
    }
    const serializeActionObject = (value) => isObject(value) ? JSON.stringify(value) : String(value ?? "").trim();
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      alarm_code_entity: typeof config.alarm_code_entity === "string" ? config.alarm_code_entity : "",
      state_attribute: typeof config.state_attribute === "string" ? config.state_attribute : "",
      security: isObject(config.security) ? config.security : {},
      styles,
      tap_action: String(config.tap_action ?? "auto").trim() || "auto",
      tap_service: String(config.tap_service ?? "").trim(),
      tap_service_data: serializeActionObject(config.tap_service_data),
      tap_service_target: serializeActionObject(config.tap_service_target),
      tap_url: String(config.tap_url ?? "").trim(),
      tap_new_tab: config.tap_new_tab === true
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

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/shared/device-state-memory.ts
  var isRecord2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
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
  function snapshotLightVisualState(state) {
    const attrs = state.attributes || {};
    return { ...state, attributes: {
      ...attrs,
      rgb_color: Array.isArray(attrs.rgb_color) ? [...attrs.rgb_color] : attrs.rgb_color,
      hs_color: Array.isArray(attrs.hs_color) ? [...attrs.hs_color] : attrs.hs_color
    } };
  }
  function readLightVisualState(entityId) {
    return readDeviceStateSnapshot(LIGHT_MEMORY_STORAGE_KEY, entityId);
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
  async function requestHassService(host, hass, domain, service, data = {}, target = null) {
    if (hass?.callService) return target !== null ? hass.callService(domain, service, data, target) : hass.callService(domain, service, data);
    const utils2 = window.NodaliaUtils;
    return utils2?.invokeHomeAssistantService?.call(utils2, host, hass, domain, service, data, target);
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

  // src/cards/fav/fav-helpers.ts
  function shouldDarkenFavBubbleIconGlyph(state, accentColor) {
    return Boolean(window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor));
  }
  function resolveFavBubbleIconGlyphColor(accentColor, state) {
    const accent = String(accentColor || "").trim() || "var(--primary-color)";
    let accentWeight = 72;
    try {
      const resolver = window.NodaliaBubbleContrast?.resolveBubbleIconGlyphColor;
      if (typeof resolver === "function") {
        return resolver(state, accent);
      }
      accentWeight = shouldDarkenFavBubbleIconGlyph(state, accent) ? 42 : 72;
    } catch (_error) {
    }
    return `color-mix(in srgb, ${accent} ${accentWeight}%, var(--primary-text-color))`;
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("off_color")) {
      return "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function miredToKelvin(mired) {
    const numeric = Number(mired);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      return 0;
    }
    return Math.round(1e6 / numeric);
  }
  function parseNumericValue(value) {
    if (value === null || value === void 0 || value === "") {
      return null;
    }
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }
  function entitySupportedFeatures(state) {
    return Number(state?.attributes?.supported_features) || 0;
  }
  function entitySupportsFeature(state, flag) {
    return (entitySupportedFeatures(state) & flag) !== 0;
  }
  function coverEntityIsOpen(state) {
    const stateKey = normalizeTextKey(state?.state);
    if (["open", "opening"].includes(stateKey)) {
      return true;
    }
    if (["closed", "closing"].includes(stateKey)) {
      return false;
    }
    const position = parseNumericValue(state?.attributes?.current_position);
    return position !== null && position > 0;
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
        case "garage_door":
          return stateKey === "on" ? "mdi:garage-open" : "mdi:garage";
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
        case "moisture":
          return stateKey === "on" ? "mdi:water-alert" : "mdi:water-check";
        case "gas":
          return stateKey === "on" ? "mdi:gas-cylinder" : "mdi:check-circle-outline";
        case "tamper":
        case "safety":
        case "problem":
          return stateKey === "on" ? "mdi:alert-circle" : "mdi:check-circle-outline";
        case "plug":
        case "power":
          return stateKey === "on" ? "mdi:power-plug" : "mdi:power-plug-off";
        case "sound":
          return stateKey === "on" ? "mdi:volume-high" : "mdi:volume-mute";
        case "vibration":
          return stateKey === "on" ? "mdi:vibrate" : "mdi:vibrate-off";
        case "heat":
          return stateKey === "on" ? "mdi:fire" : "mdi:fire-off";
        case "cold":
          return stateKey === "on" ? "mdi:snowflake-alert" : "mdi:snowflake";
        case "light":
          return stateKey === "on" ? "mdi:brightness-7" : "mdi:brightness-5";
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
    if (domain === "lock") {
      switch (stateKey) {
        case "unlocked":
        case "open":
          return "mdi:lock-open-variant";
        case "jammed":
          return "mdi:lock-alert";
        case "locking":
        case "unlocking":
          return "mdi:lock-clock";
        default:
          return "mdi:lock";
      }
    }
    if (domain === "cover") {
      if (deviceClass === "garage") {
        return stateKey === "open" ? "mdi:garage-open" : "mdi:garage";
      }
      if (deviceClass === "door") {
        return stateKey === "open" ? "mdi:door-open" : "mdi:door-closed";
      }
      if (deviceClass === "window") {
        return stateKey === "open" ? "mdi:window-open-variant" : "mdi:window-closed-variant";
      }
    }
    if (domain === "person") {
      switch (stateKey) {
        case "home":
        case "casa":
        case "en_casa":
          return "mdi:home-account";
        case "not_home":
        case "away":
        case "fuera":
          return "mdi:account-arrow-right";
        default:
          return "mdi:account";
      }
    }
    if (domain === "camera") {
      return "mdi:video";
    }
    if (domain === "climate") {
      if (stateKey === "off") {
        return "mdi:thermostat-off";
      }
      return "mdi:thermostat";
    }
    if (domain === "media_player") {
      if (["off", "idle", "standby"].includes(stateKey)) {
        return "mdi:speaker-off";
      }
      return "mdi:speaker";
    }
    if (domain === "humidifier") {
      return stateKey === "on" ? "mdi:air-humidifier" : "mdi:air-humidifier-off";
    }
    if (domain === "vacuum") {
      return "mdi:robot-vacuum";
    }
    if (domain === "alarm_control_panel") {
      switch (stateKey) {
        case "disarmed":
          return "mdi:shield-off-outline";
        case "armed_home":
          return "mdi:home-lock";
        case "armed_away":
          return "mdi:shield-lock";
        case "armed_night":
          return "mdi:weather-night";
        case "armed_vacation":
          return "mdi:palm-tree";
        case "armed_custom_bypass":
          return "mdi:tune-variant";
        case "triggered":
          return "mdi:alarm-light";
        default:
          return "mdi:shield-outline";
      }
    }
    if (domain === "automation") {
      return stateKey === "on" ? "mdi:robot" : "mdi:robot-off";
    }
    if (domain === "script") {
      return "mdi:script-text-outline";
    }
    if (domain === "scene") {
      return "mdi:palette-outline";
    }
    if (domain === "input_boolean") {
      return stateKey === "on" ? "mdi:check-circle" : "mdi:circle-off-outline";
    }
    if (domain === "sensor") {
      switch (deviceClass) {
        case "temperature":
          return "mdi:thermometer";
        case "humidity":
          return "mdi:water-percent";
        case "power":
          return "mdi:flash";
        case "current":
          return "mdi:current-ac";
        case "voltage":
          return "mdi:sine-wave";
        case "energy":
          return "mdi:lightning-bolt";
        case "battery":
          return "mdi:battery";
        case "signal_strength":
          return "mdi:wifi";
        case "pressure":
          return "mdi:gauge";
        case "illuminance":
          return "mdi:brightness-6";
        case "moisture":
          return "mdi:water";
        case "aqi":
          return "mdi:air-filter";
        case "speed":
          return "mdi:speedometer";
        case "distance":
          return "mdi:map-marker-distance";
        case "gas":
          return "mdi:meter-gas";
        case "water":
          return "mdi:water";
        default:
          return "";
      }
    }
    return "";
  }

  // src/cards/fav/fav-card.ts
  var _lazyNodaliaFavCard;
  function loadNodaliaFavCard() {
    if (_lazyNodaliaFavCard) {
      return _lazyNodaliaFavCard;
    }
    class NodaliaFavCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["light", "switch"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
          domains: ["light", "switch"]
        });
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = null;
        this._hass = null;
        this._hassContext = null;
        this._cardWidth = 0;
        this._layout = "inline";
        this._alarmMenuOpen = false;
        this._alarmCodeInput = "";
        this._fallbackLayoutTimers = /* @__PURE__ */ new Set();
        this._layoutFrame = 0;
        this._optimisticToggle = null;
        this._optimisticToggleTimer = 0;
        this._lastKnownLightState = /* @__PURE__ */ new Map();
        this._lightVisualMemorySignature = "";
        this._lightVisualSettle = null;
        this._lightVisualSettleTimer = 0;
        this._lastAlarmPanelRenderedOpen = null;
        this._lastRenderSignature = "";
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
          const nextLayout = this._getResolvedLayout(nextWidth);
          if (nextWidth === this._cardWidth && nextLayout === this._layout) {
            return;
          }
          this._cardWidth = nextWidth;
          this._layout = nextLayout;
          const signature = this._getRenderSignature();
          if (signature === this._lastRenderSignature) {
            return;
          }
          this._lastRenderSignature = signature;
          this._render();
        });
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowInput = this._onShadowInput.bind(this);
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("input", this._onShadowInput);
      }
      connectedCallback() {
        this._resizeObserver?.observe(this);
        this._lastRenderSignature = "";
        this._render();
      }
      disconnectedCallback() {
        this._clearOptimisticToggle();
        this._clearLightVisualSettle();
        this._cardLayoutNotifier?.cancel();
        this._resizeObserver?.disconnect();
        this._alarmMenuOpen = false;
        this._applyHostGridSpan(false);
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._fallbackLayoutTimers.forEach((timer) => window.clearTimeout(timer));
        this._fallbackLayoutTimers.clear();
        if (this._layoutFrame) cancelAnimationFrame(this._layoutFrame);
        this._layoutFrame = 0;
        this._alarmCodeInput = "";
        this._lastAlarmPanelRenderedOpen = null;
      }
      setConfig(config) {
        this._clearOptimisticToggle();
        this._clearLightVisualSettle();
        const nextConfig = normalizeConfig(config || {});
        if (this._config?.entity !== nextConfig.entity) {
          this._lastKnownLightState.clear();
          this._lightVisualMemorySignature = "";
          this._applyHostGridSpan(false);
          this._alarmMenuOpen = false;
          this._alarmCodeInput = "";
        }
        if (this._layoutFrame) cancelAnimationFrame(this._layoutFrame);
        this._layoutFrame = 0;
        this._lastAlarmPanelRenderedOpen = null;
        this._config = nextConfig;
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._layout = this._getResolvedLayout(Math.round(this._cardWidth || this.clientWidth || 0));
        this._lastRenderSignature = "";
        this._render();
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        if (this._hassContext && !sameHassContext(this._hassContext, context)) {
          this._clearOptimisticToggle();
          this._clearLightVisualSettle();
          this._lastKnownLightState.clear();
          this._lightVisualMemorySignature = "";
          this._alarmMenuOpen = false;
          this._alarmCodeInput = "";
          this._lastAlarmPanelRenderedOpen = null;
          this._applyHostGridSpan(false);
          window.NodaliaUtils?.clearDeferTimers?.(this);
          this._fallbackLayoutTimers.forEach((timer) => window.clearTimeout(timer));
          this._fallbackLayoutTimers.clear();
          if (this._layoutFrame) cancelAnimationFrame(this._layoutFrame);
          this._layoutFrame = 0;
          this._lastRenderSignature = "";
        }
        this._hassContext = context;
        this._hass = hass;
        this._syncLightVisualMemory();
        const actual = this._getActualState();
        if (this._lightVisualSettle && (actual?.state !== "on" || hasLightColorAttributes(actual))) this._clearLightVisualSettle();
        this._syncOptimisticToggle();
        if (!this.isConnected) {
          return;
        }
        const nextSignature = this._getRenderSignature(hass);
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        if (this._alarmMenuOpen && this._isAlarmPanelMode(this._getState())) {
          return this._getAlarmGridSpan();
        }
        return 1;
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: 1,
          min_columns: 1
        };
      }
      _getRenderSignature(hass = this._hass) {
        const entityId = this._config?.entity || "";
        const helperEntityId = this._config?.alarm_code_entity || "";
        const state = entityId ? hass?.states?.[entityId] || null : null;
        const helperState = helperEntityId ? hass?.states?.[helperEntityId] || null : null;
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          entityId,
          state?.state || "",
          this._optimisticToggle?.expectedState || "",
          this._lightVisualSettle ? "settling" : "",
          attrs.friendly_name || "",
          attrs.icon || "",
          attrs.device_class || "",
          this._config?.state_attribute ? attrs[this._config.state_attribute] : "",
          JSON.stringify([attrs.rgb_color, attrs.color_temp_kelvin, attrs.color_temp, attrs.supported_features, attrs.code_format, attrs.next_state, attrs.post_pending_state, attrs.post_delay_state, attrs.arm_mode, attrs.arming_mode]),
          attrs.unit_of_measurement || attrs.native_unit_of_measurement || "",
          helperEntityId,
          helperState?.state || "",
          this._layout || "",
          this._alarmMenuOpen === true,
          String(this._config?.tap_action || ""),
          String(this._config?.tap_service || ""),
          String(this._config?.tap_url || ""),
          this._config?.security?.strict_service_actions === true ? 1 : 0,
          Array.isArray(this._config?.security?.allowed_services) ? this._config.security.allowed_services.join(",") : "",
          this._config?.show_name !== false ? 1 : 0,
          this._config?.show_state !== false ? 1 : 0,
          String(this._config?.state_attribute || ""),
          String(this._config?.name || "")
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "fav:", values }]);
        }
        return values.join("::");
      }
      _getConfiguredGridColumns() {
        const options = this._config?.grid_options;
        return parseFiniteNumericValue(isObject(options) ? options.columns : void 0);
      }
      _getConfiguredGridRows() {
        const options = this._config?.grid_options;
        return parseFiniteNumericValue(isObject(options) ? options.rows : void 0);
      }
      _getResolvedLayout(width) {
        const mode = this._config?.layout_mode || "auto";
        if (mode === "mini") {
          return "mini";
        }
        if (mode === "inline") {
          return "inline";
        }
        const columns = this._getConfiguredGridColumns();
        const rows = this._getConfiguredGridRows();
        if (columns !== null) {
          if (columns <= 2) {
            return "mini";
          }
          if (columns <= 6 || rows === 1) {
            return "inline";
          }
        }
        if (width > 0 && width <= MINI_LAYOUT_THRESHOLD) {
          return "mini";
        }
        if (width > 0 && width <= INLINE_LAYOUT_THRESHOLD) {
          return "inline";
        }
        return "inline";
      }
      _getState() {
        const actual = this._getActualState();
        const draft = this._optimisticToggle;
        const state = actual && draft && actual.entity_id === draft.entityId ? { ...actual, state: draft.expectedState } : actual;
        if (!state || this._getDomain() !== "light" || state.state !== "on") return state;
        return withLightVisualFallback(state, draft?.lightVisualState || this._lightVisualSettle);
      }
      _syncLightVisualMemory() {
        const actual = this._getActualState();
        if (this._getDomain() !== "light" || !actual || !["on", "off"].includes(actual.state) || !hasLightColorAttributes(actual)) return;
        const attrs = actual.attributes;
        const signature = JSON.stringify([actual.entity_id, attrs.rgb_color, attrs.hs_color, attrs.color_temp_kelvin, attrs.color_temp, attrs.brightness, attrs.color_mode]);
        if (signature === this._lightVisualMemorySignature) return;
        this._lightVisualMemorySignature = signature;
        const snapshot = snapshotLightVisualState(actual);
        this._lastKnownLightState.set(actual.entity_id, snapshot);
        storeLightVisualState(actual.entity_id, snapshot);
      }
      _clearLightVisualSettle() {
        if (this._lightVisualSettleTimer) window.clearTimeout(this._lightVisualSettleTimer);
        this._lightVisualSettleTimer = 0;
        this._lightVisualSettle = null;
      }
      _startLightVisualSettle(snapshot) {
        this._clearLightVisualSettle();
        if (!snapshot || !hasLightColorAttributes(snapshot)) return;
        this._lightVisualSettle = snapshot;
        this._lightVisualSettleTimer = window.setTimeout(() => {
          this._clearLightVisualSettle();
          this._lastRenderSignature = "";
          if (this.isConnected) this._render();
        }, OPTIMISTIC_VISUAL_SETTLE_MS);
      }
      _getActualState() {
        return this._hass?.states?.[this._config?.entity || ""] || null;
      }
      _clearOptimisticToggle() {
        if (this._optimisticToggleTimer) window.clearTimeout(this._optimisticToggleTimer);
        this._optimisticToggleTimer = 0;
        this._optimisticToggle = null;
      }
      _syncOptimisticToggle() {
        const draft = this._optimisticToggle;
        if (!draft) return;
        const actual = this._getActualState();
        if (!actual || actual.entity_id !== draft.entityId || !this._isBinaryOnOff(actual)) {
          this._clearOptimisticToggle();
          return;
        }
        if (actual.state !== draft.sourceState) draft.sawDifferentState = true;
        const updated = draft.sawDifferentState || actual !== draft.source || actual.state !== draft.sourceState || actual.last_updated !== draft.lastUpdated || actual.last_changed !== draft.lastChanged;
        if (normalizeTextKey(actual.state) === draft.expectedState && (draft.sourceState !== draft.expectedState || updated)) {
          if (draft.expectedState === "on" && !hasLightColorAttributes(actual)) this._startLightVisualSettle(draft.lightVisualState);
          this._clearOptimisticToggle();
        }
      }
      _startOptimisticToggle(expectedState, source) {
        this._clearOptimisticToggle();
        this._clearLightVisualSettle();
        const lightVisualState = this._getDomain() === "light" && expectedState === "on" ? snapshotLightVisualState(withLightVisualFallback(source, readLightVisualState(source.entity_id) || this._lastKnownLightState.get(source.entity_id) || null)) : null;
        const draft = {
          entityId: source.entity_id,
          expectedState,
          source,
          sourceState: source.state,
          lastUpdated: source.last_updated,
          lastChanged: source.last_changed,
          sawDifferentState: false,
          lightVisualState
        };
        this._optimisticToggle = draft;
        this._optimisticToggleTimer = window.setTimeout(() => this._rollbackOptimisticToggle(draft), OPTIMISTIC_TOGGLE_TIMEOUT);
        this._render();
        return draft;
      }
      _rollbackOptimisticToggle(draft) {
        if (this._optimisticToggle !== draft) return;
        this._clearOptimisticToggle();
        this._clearLightVisualSettle();
        this._lastRenderSignature = "";
        if (this.isConnected) this._render();
      }
      _getDomain(entityId = this._config?.entity) {
        return String(entityId || "").split(".")[0] || "";
      }
      _isAlarmPanelMode(state = this._getState()) {
        const mode = normalizeTextKey(this._config?.entity_mode || "auto");
        if (mode === "alarm_control_panel") {
          return true;
        }
        if (mode === "standard") {
          return false;
        }
        return this._getDomain(state?.entity_id || this._config?.entity) === "alarm_control_panel";
      }
      _isBinaryOnOff(state) {
        const stateKey = normalizeTextKey(state?.state);
        return stateKey === "on" || stateKey === "off";
      }
      _isHomeAssistantToggleable(state) {
        if (!state?.entity_id) {
          return false;
        }
        const stateKey = normalizeTextKey(state.state);
        if (!stateKey || stateKey === "unavailable") {
          return false;
        }
        const domain = this._getDomain(state.entity_id);
        return [
          "switch",
          "light",
          "fan",
          "cover",
          "lock",
          "input_boolean",
          "automation",
          "script",
          "valve",
          "siren",
          "remote",
          "water_heater",
          "humidifier",
          "media_player"
        ].includes(domain);
      }
      _canToggleEntity(state) {
        return this._isBinaryOnOff(state) || this._isHomeAssistantToggleable(state);
      }
      _usesDomainToggleService(state = this._getState()) {
        const domain = this._getDomain(state?.entity_id);
        return domain === "cover" || domain === "lock";
      }
      _invokeService(domain, service, data, target = null) {
        invokeHassService(this, this._hass, domain, service, data, target);
      }
      _invokeEntityService(domain, service, entityId, serviceData = {}) {
        this._invokeService(domain, service, { entity_id: entityId, ...serviceData });
      }
      _toggleCoverEntity(state, entityId) {
        if (coverEntityIsOpen(state)) {
          if (entitySupportsFeature(state, COVER_SET_POSITION)) {
            this._invokeEntityService("cover", "set_cover_position", entityId, { position: 0 });
          } else {
            this._invokeEntityService("cover", "close_cover", entityId);
          }
          return;
        }
        if (entitySupportsFeature(state, COVER_SET_POSITION)) {
          this._invokeEntityService("cover", "set_cover_position", entityId, { position: 100 });
        } else {
          this._invokeEntityService("cover", "open_cover", entityId);
        }
      }
      _toggleLockEntity(state, entityId) {
        const stateKey = normalizeTextKey(state?.state);
        if (["locking", "unlocking", "jammed", "unavailable", "unknown"].includes(stateKey)) {
          return;
        }
        if (stateKey === "locked") {
          this._invokeEntityService("lock", "unlock", entityId);
          return;
        }
        this._invokeEntityService("lock", "lock", entityId);
      }
      _toggleEntity(entityId = this._config?.entity) {
        const state = this._hass?.states?.[entityId || ""];
        if (!this._hass || !entityId || !state) {
          return;
        }
        if (this._isBinaryOnOff(state)) {
          const effective = entityId === this._config?.entity ? this._getState() : state;
          const service = normalizeTextKey(effective?.state) === "on" ? "turn_off" : "turn_on";
          if (entityId !== this._config?.entity) {
            this._invokeEntityService("homeassistant", service, entityId);
            return;
          }
          const draft = this._startOptimisticToggle(service === "turn_on" ? "on" : "off", state);
          void requestHassService(this, this._hass, "homeassistant", service, { entity_id: entityId }).then((result) => {
            if (result === false) this._rollbackOptimisticToggle(draft);
          }, (error) => {
            console.warn("Nodalia Fav Card: toggle failed", error);
            this._rollbackOptimisticToggle(draft);
          });
          return;
        }
        const domain = this._getDomain(entityId);
        if (domain === "cover") {
          this._toggleCoverEntity(state, entityId);
          return;
        }
        if (domain === "lock") {
          this._toggleLockEntity(state, entityId);
          return;
        }
        if (!this._isHomeAssistantToggleable(state)) {
          return;
        }
        this._invokeEntityService("homeassistant", "toggle", entityId);
      }
      _isActiveState(state) {
        const stateKey = normalizeTextKey(state?.state);
        if (!stateKey || ["off", "closed", "locked", "unavailable", "unknown", "none", "idle", "standby", "disarmed"].includes(stateKey)) {
          return false;
        }
        return true;
      }
      _isDomainOn(state) {
        const stateKey = normalizeTextKey(state?.state);
        const domain = this._getDomain();
        switch (domain) {
          case "light":
          case "fan":
          case "humidifier":
            return stateKey === "on";
          default:
            return this._isActiveState(state);
        }
      }
      _usesCustomOnColor() {
        const configuredColor = this._config?.styles?.icon?.on_color;
        return Boolean(configuredColor) && configuredColor !== DEFAULT_CONFIG.styles.icon.on_color;
      }
      _usesCustomOffColor() {
        const configuredColor = this._config?.styles?.icon?.off_color;
        return Boolean(configuredColor) && configuredColor !== DEFAULT_CONFIG.styles.icon.off_color;
      }
      _getLightAccentColor(state) {
        const rgbColor = Array.isArray(state?.attributes?.rgb_color) ? state.attributes.rgb_color : null;
        const channels = rgbColor?.map(parseFiniteNumericValue);
        if (this._isActiveState(state) && channels?.length === 3 && channels.every((channel) => channel !== null && channel >= 0 && channel <= 255)) {
          return `rgb(${channels.join(", ")})`;
        }
        if (this._isActiveState(state)) {
          const kelvin = typeof state?.attributes?.color_temp_kelvin === "number" && Number.isFinite(state.attributes.color_temp_kelvin) ? Math.round(state.attributes.color_temp_kelvin) : typeof state?.attributes?.color_temp === "number" ? miredToKelvin(state.attributes.color_temp) : 0;
          if (kelvin >= 5200) {
            return "#8fd3ff";
          }
          if (kelvin > 0 && kelvin <= 3e3) {
            return "#f4b55f";
          }
          if (kelvin > 0) {
            return "#ffd166";
          }
        }
        return "var(--warning-color, #f6b73c)";
      }
      _getDomainDefaultOnColor(state) {
        switch (this._getDomain()) {
          case "light":
            return this._getLightAccentColor(state);
          case "fan":
            return "var(--info-color, #71c0ff)";
          case "humidifier":
            return "var(--info-color, #71c0ff)";
          case "alarm_control_panel":
            return this._getAlarmAccentColor(state);
          case "switch":
            return "var(--primary-color)";
          case "media_player":
            return "var(--info-color, #71c0ff)";
          case "vacuum":
            return "#82d18a";
          default:
            return DEFAULT_CONFIG.styles.icon.on_color;
        }
      }
      _getAccentColor(state) {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        if (!this._isDomainOn(state)) {
          return this._usesCustomOffColor() ? styles?.icon?.off_color || DEFAULT_CONFIG.styles.icon.off_color : "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))";
        }
        if (this._usesCustomOnColor()) {
          return styles?.icon?.on_color || DEFAULT_CONFIG.styles.icon.on_color;
        }
        return this._getDomainDefaultOnColor(state);
      }
      _getAlarmAccentColor(state) {
        const key = normalizeTextKey(state?.state);
        switch (key) {
          case "armed_home":
            return "#74c0ff";
          case "armed_away":
            return "#8aa7ff";
          case "armed_night":
            return "#9488ff";
          case "armed_vacation":
            return "#5fd7cf";
          case "armed_custom_bypass":
            return "#64d4a6";
          case "arming":
            return "#71c0ff";
          case "pending":
            return "#f2c46d";
          case "triggered":
            return "#ff7474";
          default:
            return "var(--info-color, #71c0ff)";
        }
      }
      _translateStateValue(state) {
        if (!state) {
          return null;
        }
        const rawState = String(state.state ?? "").trim();
        const unit = String(state.attributes?.unit_of_measurement || "").trim();
        const key = normalizeTextKey(rawState);
        if (rawState && unit && /^-?\d+([.,]\d+)?$/.test(rawState)) {
          return `${rawState} ${unit}`;
        }
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const langCfg = String(this._config?.language || "auto");
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, langCfg) ?? "en";
        if (window.NodaliaI18n?.translateFavState) {
          const translated = window.NodaliaI18n.translateFavState(lang, key);
          if (translated) {
            return translated;
          }
        }
        if (window.NodaliaI18n?.translateEntityStateChip) {
          const chip = window.NodaliaI18n.translateEntityStateChip(hass, langCfg, key);
          if (chip) {
            return chip;
          }
        }
        return rawState || null;
      }
      _formatAttributeValue(state, attributeName) {
        if (!state || !attributeName) {
          return null;
        }
        const value = state.attributes?.[attributeName];
        if (value === void 0 || value === null || value === "") {
          return null;
        }
        const key = normalizeTextKey(attributeName);
        if (typeof value === "boolean") {
          const lang = window.NodaliaI18n?.resolveLanguage?.(this._hass, String(this._config?.language || "auto")) || "en";
          const pack = window.NodaliaI18n?.strings?.(lang)?.entityCard || window.NodaliaI18n?.strings?.("en")?.entityCard;
          const copy = isObject(pack?.boolean) ? pack.boolean : {};
          return String(value ? copy.yes || "Yes" : copy.no || "No");
        }
        if (typeof value === "number") {
          if (!Number.isFinite(value)) return null;
          if (["battery", "battery_level", "humidity", "current_humidity"].includes(key)) {
            return `${Math.round(value)}%`;
          }
          if (key === "brightness") {
            return `${Math.round(value / 255 * 100)}%`;
          }
          if (key === "volume_level") {
            return `${Math.round(value * 100)}%`;
          }
        }
        return String(value);
      }
      _getTitle(state) {
        return this._config?.name || state?.attributes?.friendly_name || this._config?.entity || "Favorito";
      }
      _getIcon(state) {
        const configuredIcon = String(this._config?.icon || "").trim();
        if (configuredIcon) {
          return configuredIcon;
        }
        if (this._config?.use_entity_icon === true) {
          const resolvedEntityIcon = String(state?.attributes?.icon || "").trim() || getDynamicEntityIcon(state);
          if (resolvedEntityIcon) {
            return resolvedEntityIcon;
          }
        }
        return String(state?.attributes?.icon || "").trim() || "mdi:star-four-points";
      }
      _canRunTapAction(state) {
        if (this._isAlarmPanelMode(state)) {
          return Boolean(this._config?.entity);
        }
        const tapAction = this._config?.tap_action || "auto";
        if (tapAction === "none") {
          return false;
        }
        if (tapAction === "service") {
          return Boolean(this._config?.tap_service);
        }
        if (tapAction === "url") {
          return Boolean(this._config?.tap_url);
        }
        if (tapAction === "toggle") {
          return this._canToggleEntity(state);
        }
        if (tapAction === "more-info") {
          return Boolean(this._config?.entity);
        }
        return Boolean(this._config?.entity);
      }
      _getAlarmSupportedFeatures(state) {
        const attrs = state?.attributes;
        if (!attrs || !Object.prototype.hasOwnProperty.call(attrs, "supported_features")) {
          return null;
        }
        const value = Number(attrs.supported_features);
        return Number.isFinite(value) ? value : 0;
      }
      _supportsAlarmMode(state, mode) {
        const features = this._getAlarmSupportedFeatures(state);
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
      _getAlarmCurrentModeKey(state) {
        switch (normalizeTextKey(state?.state)) {
          case "disarmed":
            return "disarm";
          case "armed_home":
            return "home";
          case "armed_away":
            return "away";
          case "armed_night":
            return "night";
          case "armed_vacation":
            return "vacation";
          case "armed_custom_bypass":
            return "custom_bypass";
          default:
            return "";
        }
      }
      _getAlarmActionLabel(modeKey) {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, String(this._config?.language || "auto")) ?? "en";
        const alarm = window.NodaliaI18n?.strings?.(lang)?.alarmPanel;
        const actions = isObject(alarm) && isObject(alarm.actions) ? alarm.actions : {};
        const map = { disarm: "disarm", home: "arm_home", away: "arm_away", night: "arm_night", vacation: "arm_vacation", custom_bypass: "arm_custom_bypass" };
        const actionKey = map[modeKey];
        if (actionKey && actions[actionKey]) return String(actions[actionKey]);
        const englishAlarm = window.NodaliaI18n?.strings?.("en")?.alarmPanel;
        const enActions = isObject(englishAlarm) && isObject(englishAlarm.actions) ? englishAlarm.actions : {};
        if (actionKey && enActions[actionKey]) return String(enActions[actionKey]);
        return modeKey;
      }
      _matchesAlarmMode(state, ...keys) {
        const candidates = this._getAlarmStateCandidates(state);
        return keys.some((key) => candidates.includes(normalizeTextKey(key)));
      }
      _getAlarmModeDefinitions(state) {
        const currentModeKey = this._getAlarmCurrentModeKey(state);
        const modes = [
          {
            key: "disarm",
            label: this._getAlarmActionLabel("disarm"),
            icon: "mdi:shield-off-outline",
            service: "alarm_disarm",
            enabled: this._config?.alarm_show_disarm !== false && currentModeKey !== "disarm"
          },
          {
            key: "home",
            label: this._getAlarmActionLabel("home"),
            icon: "mdi:home-lock",
            service: "alarm_arm_home",
            enabled: this._config?.alarm_show_arm_home !== false && this._supportsAlarmMode(state, "home") && currentModeKey !== "home"
          },
          {
            key: "away",
            label: this._getAlarmActionLabel("away"),
            icon: "mdi:shield-lock",
            service: "alarm_arm_away",
            enabled: this._config?.alarm_show_arm_away !== false && this._supportsAlarmMode(state, "away") && currentModeKey !== "away"
          },
          {
            key: "night",
            label: this._getAlarmActionLabel("night"),
            icon: "mdi:weather-night",
            service: "alarm_arm_night",
            enabled: this._config?.alarm_show_arm_night !== false && this._supportsAlarmMode(state, "night") && currentModeKey !== "night"
          },
          {
            key: "vacation",
            label: this._getAlarmActionLabel("vacation"),
            icon: "mdi:palm-tree",
            service: "alarm_arm_vacation",
            enabled: this._config?.alarm_show_arm_vacation === true && this._supportsAlarmMode(state, "vacation") && currentModeKey !== "vacation"
          },
          {
            key: "custom_bypass",
            label: this._getAlarmActionLabel("custom_bypass"),
            icon: "mdi:tune-variant",
            service: "alarm_arm_custom_bypass",
            enabled: this._config?.alarm_show_custom_bypass === true && this._supportsAlarmMode(state, "custom_bypass") && currentModeKey !== "custom_bypass"
          }
        ];
        return modes.filter((mode) => mode.enabled);
      }
      _getAlarmRenderedModes(state) {
        const detectedModes = this._getAlarmModeDefinitions(state);
        if (detectedModes.length) {
          return detectedModes;
        }
        const currentModeKey = this._getAlarmCurrentModeKey(state);
        const fallbackModes = [
          {
            key: "disarm",
            label: this._getAlarmActionLabel("disarm"),
            icon: "mdi:shield-off-outline",
            service: "alarm_disarm",
            enabled: this._config?.alarm_show_disarm !== false && currentModeKey !== "disarm"
          },
          {
            key: "home",
            label: this._getAlarmActionLabel("home"),
            icon: "mdi:home-lock",
            service: "alarm_arm_home",
            enabled: this._config?.alarm_show_arm_home !== false && this._supportsAlarmMode(state, "home") && currentModeKey !== "home"
          },
          {
            key: "away",
            label: this._getAlarmActionLabel("away"),
            icon: "mdi:shield-lock",
            service: "alarm_arm_away",
            enabled: this._config?.alarm_show_arm_away !== false && this._supportsAlarmMode(state, "away") && currentModeKey !== "away"
          },
          {
            key: "night",
            label: this._getAlarmActionLabel("night"),
            icon: "mdi:weather-night",
            service: "alarm_arm_night",
            enabled: this._config?.alarm_show_arm_night !== false && this._supportsAlarmMode(state, "night") && currentModeKey !== "night"
          }
        ];
        return fallbackModes.filter((mode) => mode.enabled);
      }
      _shouldShowAlarmCodeInput(state) {
        if (this._config?.alarm_show_code_input === false) {
          return false;
        }
        return Boolean(String(state?.attributes?.code_format || "").trim());
      }
      _getAlarmCodeValue(state) {
        const manualPin = String(this._alarmCodeInput || "").trim();
        if (manualPin) {
          return manualPin;
        }
        if (this._shouldShowAlarmCodeInput(state)) {
          return "";
        }
        const helperEntityId = String(this._config?.alarm_code_entity || "").trim();
        if (helperEntityId) {
          const helperState = this._hass?.states?.[helperEntityId];
          const helperValue = String(helperState?.state || "").trim();
          if (helperValue && !["unknown", "unavailable"].includes(normalizeTextKey(helperValue))) {
            return helperValue;
          }
        }
        const configuredCode = String(this._config?.alarm_code || "").trim();
        if (configuredCode) {
          return configuredCode;
        }
        return "";
      }
      _runAlarmAction(service) {
        const state = this._getState();
        if (!this._hass || !this._config?.entity || !service || !state) {
          return;
        }
        const payload = { entity_id: this._config.entity };
        const requiresManualPin = this._shouldShowAlarmCodeInput(state);
        const manualPin = String(this._alarmCodeInput || "").trim();
        if (requiresManualPin && !manualPin) {
          this._triggerHaptic("warning");
          const input = this.shadowRoot?.querySelector?.('input[data-fav-alarm-ignore="true"]');
          if (input instanceof HTMLInputElement) {
            input.focus();
          }
          return;
        }
        const code = requiresManualPin ? manualPin : this._getAlarmCodeValue(state);
        if (code) {
          payload.code = code;
        }
        this._triggerHaptic();
        this._invokeService("alarm_control_panel", service, payload);
        this._alarmMenuOpen = false;
        this._applyHostGridSpan(false);
        this._render();
        this._notifyLayoutChange();
        this._scheduleLayoutRefresh(80);
      }
      _openMoreInfo(entityId = this._config?.entity) {
        if (!entityId) {
          return;
        }
        fireEvent(this, "hass-more-info", {
          entityId
        });
      }
      _parseServiceData(rawValue) {
        if (!rawValue) {
          return {};
        }
        if (isObject(rawValue)) {
          return cloneConfigValue(rawValue);
        }
        return parseServiceData(rawValue);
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
          return normalizedService === "homeassistant.toggle" || normalizedService === "homeassistant.turn_on" || normalizedService === "homeassistant.turn_off";
        }
        return services.includes(normalizedService) || domains.includes(domain || "");
      }
      _callConfiguredService(serviceValue, entityId = this._config?.entity, rawData = "", rawTarget = "") {
        if (!this._hass || !serviceValue) {
          return;
        }
        if (!this._isServiceAllowed(serviceValue)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Fav Card", serviceValue);
          return;
        }
        const [domain, service] = String(serviceValue).split(".");
        if (!domain || !service) {
          return;
        }
        const payload = this._parseServiceData(rawData);
        const target = this._parseServiceData(rawTarget);
        const hasExplicitTarget = Object.keys(target).length > 0;
        if (entityId && payload.entity_id === void 0 && !hasExplicitTarget) {
          payload.entity_id = entityId;
        }
        this._invokeService(domain, service, payload, hasExplicitTarget ? target : null);
      }
      _openConfiguredUrl(urlValue = this._config?.tap_url, newTab = this._config?.tap_new_tab === true) {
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
      _notifyLayoutChange() {
        if (!this.isConnected) {
          return;
        }
        notifyCardLayoutChange(this);
      }
      _scheduleLayoutRefresh(delay = 0) {
        if (typeof window === "undefined") {
          return;
        }
        const safeDelay = Math.max(0, Number(delay) || 0);
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        const done = () => {
          if (!this.isConnected) {
            return;
          }
          this._notifyLayoutChange();
        };
        if (typeof schedule === "function") {
          schedule(this, done, safeDelay);
        } else {
          const timer = window.setTimeout(() => {
            this._fallbackLayoutTimers.delete(timer);
            done();
          }, safeDelay);
          this._fallbackLayoutTimers.add(timer);
        }
      }
      _getAlarmGridSpan() {
        const state = this._getState();
        const showCodeInput = this._shouldShowAlarmCodeInput(state);
        return showCodeInput ? 4 : 3;
      }
      _applyHostGridSpan(showAlarmPanel = false) {
        const hostCard = this.closest("hui-card");
        if (!(hostCard instanceof HTMLElement)) {
          return;
        }
        if (showAlarmPanel) {
          hostCard.setAttribute("data-fav-alarm-open", "true");
        } else {
          hostCard.removeAttribute("data-fav-alarm-open");
        }
      }
      _getPrimaryActionTarget(event) {
        const path = event.composedPath();
        const alarmInput = path.find((node) => node instanceof HTMLElement && node.dataset?.favAlarmIgnore === "true");
        if (alarmInput) {
          return null;
        }
        const alarmButton = path.find((node) => node instanceof HTMLButtonElement && Boolean(node.dataset.favAlarmAction));
        if (alarmButton) {
          return null;
        }
        const actionTarget = path.find((node) => node instanceof HTMLElement && node.dataset?.favAction === "primary");
        return actionTarget || null;
      }
      _activatePrimaryFromEvent(event) {
        const actionTarget = this._getPrimaryActionTarget(event);
        if (!actionTarget) {
          return false;
        }
        const state = this._getState();
        if (!this._canRunTapAction(state)) {
          return false;
        }
        event.preventDefault();
        event.stopPropagation();
        this._triggerHaptic();
        this._performPrimaryAction(state);
        return true;
      }
      _performPrimaryAction(state) {
        if (this._isAlarmPanelMode(state)) {
          this._alarmMenuOpen = !this._alarmMenuOpen;
          this._applyHostGridSpan(this._alarmMenuOpen);
          this._render();
          this._notifyLayoutChange();
          if (!this._alarmMenuOpen) {
            this._scheduleLayoutRefresh(80);
          }
          return;
        }
        const tapAction = String(this._config?.tap_action || "auto").trim().toLowerCase();
        switch (tapAction) {
          case "toggle":
            this._toggleEntity(this._config?.entity);
            break;
          case "more-info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "service":
            this._callConfiguredService(
              this._config?.tap_service,
              this._config?.entity,
              this._config?.tap_service_data,
              this._config?.tap_service_target
            );
            break;
          case "url":
            this._openConfiguredUrl(this._config?.tap_url, this._config?.tap_new_tab);
            break;
          case "auto":
          default:
            if (this._isBinaryOnOff(state) || this._usesDomainToggleService(state)) {
              this._toggleEntity(this._config?.entity);
              return;
            }
            this._openMoreInfo(this._config?.entity);
            break;
        }
      }
      _triggerHaptic(styleOverride = null) {
        const rawHaptics = this._config?.haptics;
        const haptics = isObject(rawHaptics) ? rawHaptics : {};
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
      _onShadowClick(event) {
        const alarmInput = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.favAlarmIgnore === "true");
        if (alarmInput) {
          return;
        }
        const alarmButton = event.composedPath().find((node) => node instanceof HTMLButtonElement && Boolean(node.dataset.favAlarmAction));
        if (alarmButton) {
          event.preventDefault();
          event.stopPropagation();
          this._runAlarmAction(alarmButton.dataset.favAlarmAction);
          return;
        }
        this._activatePrimaryFromEvent(event);
      }
      _onShadowInput(event) {
        const input = event.composedPath().find((node) => node instanceof HTMLInputElement && node.dataset.favAlarmField === "alarm-code");
        if (!input) {
          return;
        }
        event.stopPropagation();
        this._alarmCodeInput = input.value;
      }
      _renderChip(label) {
        if (!label) {
          return "";
        }
        return `<div class="fav-card__chip">${escapeHtml(label)}</div>`;
      }
      _isSingleRowLayout() {
        return this._getConfiguredGridRows() === 1;
      }
      _favCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, String(this._config?.language || "auto")) ?? "en";
        const rawPack = window.NodaliaI18n?.strings?.(lang)?.favCard;
        const rawEnPack = window.NodaliaI18n?.strings?.("en")?.favCard;
        const pack = isObject(rawPack) ? rawPack : {};
        const enPack = isObject(rawEnPack) ? rawEnPack : {};
        const raw = pack?.[key] ?? enPack?.[key];
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _commonAria(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, String(this._config?.language || "auto")) ?? "en";
        const common = window.NodaliaI18n?.strings?.(lang)?.common;
        const enCommon = window.NodaliaI18n?.strings?.("en")?.common;
        const pack = isObject(common) && isObject(common.aria) ? common.aria : {};
        const enPack = isObject(enCommon) && isObject(enCommon.aria) ? enCommon.aria : {};
        return String(pack?.[key] ?? enPack?.[key] ?? fallback);
      }
      _renderEmptyState() {
        const title = escapeHtml(this._favCardUi("emptyTitle", "Nodalia Fav Card"));
        const body = escapeHtml(this._favCardUi("emptyBody", "Set `entity` to show the favorite."));
        return `
      <ha-card class="fav-card fav-card--empty">
        <div class="fav-card__empty-title">${title}</div>
        <div class="fav-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _renderAlarmActionButton(mode, accentColor, state) {
        const iconColor = resolveFavBubbleIconGlyphColor(accentColor, state);
        return `
      <button
        type="button"
        class="fav-card__alarm-button"
        data-fav-alarm-action="${escapeHtml(mode.service)}"
        style="
          --fav-alarm-accent:${escapeHtml(accentColor)};
          --fav-alarm-glyph:${escapeHtml(iconColor)};
        "
        aria-label="${escapeHtml(mode.label)}"
      >
        <ha-icon icon="${escapeHtml(mode.icon)}"></ha-icon>
        <span>${escapeHtml(mode.label)}</span>
      </button>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const focused = this.shadowRoot.activeElement;
        const restorePrimaryFocus = focused instanceof HTMLElement && focused.dataset.favAction === "primary";
        const config = this._config || normalizeConfig({});
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          config.entity,
          { cardClass: "fav-card" }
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
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const layout = this._layout || "inline";
        const isMini = layout === "mini";
        const configuredColumns = this._getConfiguredGridColumns();
        const configuredRows = this._getConfiguredGridRows();
        const isSingleRow = this._isSingleRowLayout();
        const usesCompactRowMetrics = isMini || isSingleRow || configuredRows !== null && configuredRows <= 1 || configuredColumns !== null && configuredColumns <= 6;
        const isCompactInline = !isMini && usesCompactRowMetrics;
        const isTightInline = isCompactInline && (configuredColumns === null || configuredColumns >= 4);
        const singleRowHeightPx = usesCompactRowMetrics ? 68 : 0;
        const icon = this._getIcon(state);
        const title = this._getTitle(state);
        const accentColor = this._getAccentColor(state);
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const showUnavailableBadge = isUnavailableState(state);
        const displayValue = config.show_state !== false ? config.state_attribute ? this._formatAttributeValue(state, config.state_attribute) : this._translateStateValue(state) : null;
        const isAlarmPanel = this._isAlarmPanelMode(state);
        const alarmModes = isAlarmPanel ? this._getAlarmRenderedModes(state) : [];
        const showAlarmPanel = isAlarmPanel && this._alarmMenuOpen;
        const showAlarmCodeInput = showAlarmPanel && this._shouldShowAlarmCodeInput(state);
        const canRunPrimaryAction = this._canRunTapAction(state);
        const isActive = this._isDomainOn(state);
        const iconSizePx = Math.max(32, Math.min(parseSizeToPixels(styles.icon.size, 52), isMini ? 38 : isCompactInline ? 38 : 56));
        const titleSizePx = Math.max(10, Math.min(parseSizeToPixels(styles.title_size, 13), isMini ? 0 : isCompactInline ? 11 : 14));
        const chipHeightPx = Math.max(16, Math.min(parseSizeToPixels(styles.chip_height, 22), isCompactInline ? 18 : 24));
        const chipFontSizePx = Math.max(8.5, Math.min(parseSizeToPixels(styles.chip_font_size, 11), isCompactInline ? 9.5 : 12));
        const iconColor = isActive ? resolveFavBubbleIconGlyphColor(accentColor, state) : this._usesCustomOffColor() ? styles.icon.off_color : "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))";
        const cardBackground = isActive ? `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 52%, transparent 100%), ${styles.card.background}` : styles.card.background;
        const cardBorder = styles.card.border;
        const cardShadow = isActive ? `${styles.card.box_shadow}, 0 12px 26px rgba(0, 0, 0, 0.14)` : styles.card.box_shadow;
        const showTitle = config.show_name !== false && !isMini;
        const showValue = Boolean(displayValue) && !isMini;
        const showCopy = showTitle || showValue;
        this._applyHostGridSpan(showAlarmPanel);
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          overflow: visible;
          position: relative;
          isolation: isolate;
          z-index: ${showAlarmPanel ? 4 : "auto"};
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
          height: ${showAlarmPanel ? "auto" : usesCompactRowMetrics ? `${singleRowHeightPx}px` : "100%"};
          min-height: ${usesCompactRowMetrics || isAlarmPanel ? "68px" : "0"};
          overflow: hidden;
          position: relative;
          z-index: ${showAlarmPanel ? 2 : 1};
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
            linear-gradient(155deg, color-mix(in srgb, ${accentColor} 4%, transparent) 0%, transparent 72%);
          content: "";
          inset: 0;
          opacity: ${isActive ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          transition: opacity 180ms ease;
          z-index: 0;
        }

        .fav-card {
          cursor: ${canRunPrimaryAction ? "pointer" : "default"};
          min-width: 0;
          position: relative;
          touch-action: manipulation;
        }

        .fav-card--mini {
          align-items: center;
          display: flex;
          justify-content: center;
          min-height: 100%;
        }

        .fav-card__content {
          align-content: ${showAlarmPanel ? "start" : "center"};
          display: grid;
          gap: ${showAlarmPanel ? "10px" : isCompactInline ? "6px" : isMini ? "0" : styles.card.gap};
          height: ${showAlarmPanel ? "auto" : usesCompactRowMetrics ? "100%" : "auto"};
          min-width: 0;
          padding: ${showAlarmPanel ? "8px 10px 10px" : isCompactInline ? "6px 10px" : isMini ? "0" : styles.card.padding};
          position: relative;
          overflow: visible;
          z-index: 1;
        }

        .fav-card--mini .fav-card__content {
          align-content: center;
          justify-items: center;
          min-height: 100%;
          width: 100%;
        }

        .fav-card--single-row .fav-card__content {
          align-content: center;
        }

        /* The mini Fav (3 columns or less) remains centered on both axes.
           Wider collapsed alarms only need vertical centering; preserve their
           normal icon-and-copy grid just like other inline Fav Cards. */
        .fav-card--alarm-centered:not(.fav-card--alarm-open) .fav-card__content {
          align-content: center;
          justify-items: stretch;
          height: 100%;
        }

        .fav-card--alarm-centered:not(.fav-card--alarm-open) .fav-card__hero {
          align-items: center;
          height: 100%;
          min-width: 0;
          width: 100%;
        }

        .fav-card--alarm-open .fav-card__content {
          align-items: start;
          min-height: 0;
        }

        .fav-card--alarm-open {
          overflow: hidden;
          position: relative;
          z-index: 3;
        }

        .fav-card--alarm-open .fav-card__hero {
          align-items: center;
          height: auto;
        }

        .fav-card__hero {
          align-items: center;
          display: grid;
          gap: ${isMini ? "0" : isCompactInline ? "10px" : "12px"};
          grid-template-columns: ${isMini ? "1fr" : `${iconSizePx}px minmax(0, 1fr)`};
          height: ${showAlarmPanel ? "auto" : usesCompactRowMetrics ? "100%" : "auto"};
          min-width: 0;
          width: ${isCompactInline || isMini ? "100%" : "auto"};
        }

        .fav-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${isActive ? `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))` : styles.icon.background};
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.16);
          color: ${iconColor};
          cursor: ${canRunPrimaryAction ? "pointer" : "default"};
          display: inline-flex;
          height: ${iconSizePx}px;
          justify-content: center;
          line-height: 0;
          margin: 0;
          min-width: ${iconSizePx}px;
          outline: none;
          padding: 0;
          position: relative;
          width: ${iconSizePx}px;
          touch-action: manipulation;
        }

        .fav-card--mini .fav-card__hero {
          align-content: center;
          justify-items: center;
        }

        .fav-card__icon > ha-icon {
          --mdc-icon-size: calc(${iconSizePx}px * 0.46);
          color: ${iconColor};
          display: inline-flex;
          height: calc(${iconSizePx}px * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${iconSizePx}px * 0.46);
        }

        .fav-card__unavailable-badge {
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

        .fav-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .fav-card__copy {
          align-content: center;
          display: grid;
          gap: ${isCompactInline ? "4px" : "6px"};
          min-width: 0;
        }

        .fav-card__alarm-panel {
          background:
            linear-gradient(
              135deg,
              color-mix(in srgb, ${accentColor} 12%, color-mix(in srgb, var(--primary-text-color) 6%, transparent)),
              color-mix(in srgb, var(--primary-text-color) 4%, transparent)
            );
          border: 1px solid color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          border-radius: 20px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 18px 36px rgba(0, 0, 0, 0.24);
          display: grid;
          gap: 10px;
          margin-top: 2px;
          min-width: 0;
          padding: 10px;
          pointer-events: auto;
          position: static;
          width: 100%;
          z-index: 1;
        }

        .fav-card__alarm-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          min-width: 0;
        }

        .fav-card__alarm-button {
          align-items: center;
          appearance: none;
          background:
            linear-gradient(
              135deg,
              color-mix(in srgb, var(--fav-alarm-accent) 14%, color-mix(in srgb, var(--primary-text-color) 5%, transparent)),
              color-mix(in srgb, var(--primary-text-color) 5%, transparent)
            );
          border: 1px solid color-mix(in srgb, var(--fav-alarm-accent) 28%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.14);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: ${Math.max(11, chipFontSizePx)}px;
          font-weight: 700;
          gap: 6px;
          min-height: ${Math.max(28, chipHeightPx + 6)}px;
          padding: 0 11px;
          touch-action: manipulation;
        }

        .fav-card__alarm-button ha-icon {
          --mdc-icon-size: 14px;
          color: var(--fav-alarm-glyph, var(--fav-alarm-accent));
          height: 14px;
          width: 14px;
        }

        .fav-card__alarm-code {
          min-width: 0;
        }

        .fav-card__alarm-code input {
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 0;
          border-radius: 14px;
          color: var(--primary-text-color);
          font: inherit;
          min-height: 38px;
          padding: 0 12px;
          width: 100%;
        }

        .fav-card__title {
          font-size: ${titleSizePx}px;
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: ${isCompactInline ? "1.08" : "1.12"};
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .fav-card__chips {
          align-items: center;
          display: flex;
          gap: ${isCompactInline ? "6px" : "8px"};
          min-width: 0;
        }

        .fav-card__chip {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          color: var(--primary-text-color);
          display: inline-flex;
          font-size: ${chipFontSizePx}px;
          font-weight: 700;
          height: ${chipHeightPx}px;
          line-height: 1;
          max-width: 100%;
          min-width: 0;
          padding: ${styles.chip_padding};
          white-space: nowrap;
        }

        .fav-card__empty-title {
          font-size: 14px;
          font-weight: 700;
        }

        .fav-card__empty-text {
          color: var(--secondary-text-color);
          font-size: 12px;
          line-height: 1.45;
        }

        .fav-card--single-row .fav-card__chip {
          max-width: 100%;
        }

        .fav-card--tight-inline:not(.fav-card--alarm-open) .fav-card__copy {
          align-items: center;
          display: flex;
          gap: 6px;
          min-width: 0;
        }

        .fav-card--tight-inline:not(.fav-card--alarm-open) .fav-card__title {
          flex: 1 1 auto;
          min-width: 0;
        }

        .fav-card--tight-inline:not(.fav-card--alarm-open) .fav-card__chips {
          flex: 0 0 auto;
          gap: 4px;
        }

        .fav-card--tight-inline.fav-card--alarm-open .fav-card__copy {
          align-content: start;
          display: grid;
          gap: 6px;
          min-width: 0;
          width: 100%;
        }

        .fav-card--empty {
          display: grid;
          gap: 8px;
          padding: 14px;
        }

        @media (max-width: 420px) {
          .fav-card--inline .fav-card__hero {
            grid-template-columns: 50px minmax(0, 1fr);
          }

          .fav-card--inline .fav-card__icon {
            height: 50px;
            min-width: 50px;
            width: 50px;
          }
        }

        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card
        class="fav-card ${isActive ? "is-on" : "is-off"} ${isMini ? "fav-card--mini" : "fav-card--inline"} ${isCompactInline ? "fav-card--single-row" : ""} ${isTightInline ? "fav-card--tight-inline" : ""} ${isAlarmPanel && isCompactInline ? "fav-card--alarm-centered" : ""} ${showAlarmPanel ? "fav-card--alarm-open" : ""} ${canRunPrimaryAction ? "fav-card--clickable" : ""}"
        style="--fav-accent:${escapeHtml(accentColor)};"
        ${canRunPrimaryAction ? 'data-fav-action="primary" data-nodalia-focus="card"' : ""}
      >
        <div class="fav-card__content" ${canRunPrimaryAction ? 'data-fav-action="primary" data-nodalia-focus="card"' : ""}>
          <div class="fav-card__hero" ${canRunPrimaryAction ? 'data-fav-action="primary" data-nodalia-focus="card"' : ""}>
            <button
              type="button"
              class="fav-card__icon"
              ${canRunPrimaryAction ? 'data-fav-action="primary" data-nodalia-focus="card"' : ""}
              aria-label="${escapeHtml(canRunPrimaryAction ? this._commonAria("primaryAction", "Primary action") : title)}"
            >
              <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
              ${showUnavailableBadge ? `<span class="fav-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            ${showCopy ? `
                <div class="fav-card__copy">
                  ${showTitle ? `<div class="fav-card__title">${escapeHtml(title)}</div>` : ""}
                  ${showValue ? `<div class="fav-card__chips">${this._renderChip(displayValue)}</div>` : ""}
                </div>
              ` : ""}
          </div>
          ${showAlarmPanel ? `
              <div class="fav-card__alarm-panel">
                <div class="fav-card__alarm-actions">
                  ${alarmModes.map((mode) => this._renderAlarmActionButton(mode, accentColor, state)).join("")}
                </div>
                ${showAlarmCodeInput ? `
                    <label class="fav-card__alarm-code" data-fav-alarm-ignore="true">
                      <input
                        type="password"
                        inputmode="numeric"
                        autocomplete="one-time-code"
                        data-fav-alarm-ignore="true"
                        data-fav-alarm-field="alarm-code"
                        placeholder="PIN"
                        value="${escapeHtml(this._alarmCodeInput)}"
                      />
                    </label>
                  ` : ""}
              </div>
            ` : ""}
        </div>
      </ha-card>
    `;
        if (restorePrimaryFocus) {
          this.shadowRoot.querySelector('button[data-fav-action="primary"]')?.focus({ preventScroll: true });
        }
        if (isAlarmPanel && this._lastAlarmPanelRenderedOpen !== showAlarmPanel) {
          this._lastAlarmPanelRenderedOpen = showAlarmPanel;
          if (this._layoutFrame) cancelAnimationFrame(this._layoutFrame);
          this._layoutFrame = requestAnimationFrame(() => {
            this._layoutFrame = 0;
            if (!this.isConnected) {
              return;
            }
            this._applyHostGridSpan(showAlarmPanel);
            this._notifyLayoutChange();
            if (!showAlarmPanel) {
              this._scheduleLayoutRefresh(80);
            }
          });
        } else if (!isAlarmPanel) {
          this._lastAlarmPanelRenderedOpen = false;
        }
      }
    }
    _lazyNodaliaFavCard = NodaliaFavCard;
    return NodaliaFavCard;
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

  // src/cards/fav/fav-editor.ts
  var _lazyNodaliaFavCardEditor;
  function loadNodaliaFavCardEditor() {
    if (_lazyNodaliaFavCardEditor) {
      return _lazyNodaliaFavCardEditor;
    }
    class NodaliaFavCardEditor extends HTMLElement {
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
        return window.NodaliaUtils.editorStatesSignature?.(hass, String(this._config?.language || "auto")) || "";
      }
      _getEntityOptions(field = "entity", domains = []) {
        const normalizedDomains = Array.isArray(domains) ? domains.map((domain) => String(domain || "").trim()).filter(Boolean) : [];
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, String(this._config?.language || "auto")) ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId]) => !normalizedDomains.length || normalizedDomains.some((domain) => entityId.startsWith(`${domain}.`))).map(([entityId, state]) => {
          const friendlyName = String(state?.attributes?.friendly_name || "").trim();
          return {
            value: entityId,
            label: friendlyName || entityId,
            displayLabel: friendlyName && friendlyName !== entityId ? `${friendlyName} (${entityId})` : entityId
          };
        }).sort((left, right) => left.label.localeCompare(right.label, sortLoc, { sensitivity: "base" }) || left.value.localeCompare(right.value, sortLoc, { sensitivity: "base" }));
        const currentValue = String(getByPath(this._config, field) || "").trim();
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
        if (input.dataset.field === "__info_only") {
          const isInfoOnly = this._readFieldValue(input) === true;
          if (isInfoOnly) {
            this._config.tap_action = "none";
          } else if ((this._config.tap_action || "auto") === "none") {
            this._config.tap_action = "auto";
          }
          this._setEditorConfig();
          if (event.type === "change") {
            this._emitConfig();
          }
          return;
        }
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
        const domains = Array.isArray(options.domains) ? options.domains.map((domain) => String(domain || "").trim()).filter(Boolean).join(",") : "";
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity-picker"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-domains="${escapeHtml(domains)}"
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
        const allowedDomains = String(host.dataset.domains || "").split(",").map((domain) => domain.trim()).filter(Boolean);
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          if (allowedDomains.length) {
            Object.assign(control, { includeDomains: allowedDomains, entityFilter: (stateObj) => allowedDomains.some((domain) => String(stateObj?.entity_id || "").startsWith(`${domain}.`)) });
          }
          Object.assign(control, { allowCustomEntity: true });
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: {
            entity: allowedDomains.length === 1 ? { domain: allowedDomains[0] } : {}
          } });
        } else {
          control = document.createElement("select");
          this._getEntityOptions(field, allowedDomains).forEach((option) => {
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
          const input = document.createElement("input");
          input.type = "text";
          input.placeholder = placeholder;
          control = input;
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
        const config = this._config;
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const security = isObject(config.security) ? config.security : {};
        const hapticStyle = haptics.style || "medium";
        const phFavName = this._editorLabel("ed.fav.name_placeholder");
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.fav.general_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderEntityField("ed.entity.quick_entity", "entity", config.entity, {
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: phFavName,
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:lightbulb",
          fullWidth: true
        })}
            <div class="editor-grid">
              ${this._renderCheckboxField("ed.entity.use_entity_icon", "use_entity_icon", config.use_entity_icon === true)}
              ${this._renderSelectField(
          "ed.fav.card_mode_label",
          "entity_mode",
          config.entity_mode || "auto",
          [
            { value: "auto", label: "ed.fav.mode_auto" },
            { value: "standard", label: "ed.fav.mode_standard" },
            { value: "alarm_control_panel", label: "ed.fav.mode_alarm_panel" }
          ]
        )}
            </div>
          </div>
        </section>

        <section class="editor-section">
          ${window.NodaliaUtils.renderEditorCollapsibleSectionHeaderHtml({
          escapeHtml,
          editorLabel: (key) => this._editorLabel(key),
          titleKey: "ed.entity.action_block_title",
          hintKey: "ed.fav.action_section_hint",
          toggleId: "tap_actions",
          expanded: this._showTapActionsSection === true
        })}
          ${this._showTapActionsSection ? `
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.fav.primary_action_label",
          "tap_action",
          config.tap_action || "auto",
          [
            { value: "auto", label: "ed.entity.tap_auto" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" },
            { value: "none", label: "ed.fav.tap_select_none_label" }
          ]
        )}
            ${this._renderCheckboxField(
          "ed.fav.tap_info_only_checkbox",
          "__info_only",
          (config.tap_action || "auto") === "none"
        )}
            ${this._renderTextField("ed.fav.tap_service_field", "tap_service", config.tap_service, {
          placeholder: "light.turn_on"
        })}
            ${this._renderTextField("ed.fav.tap_url_field", "tap_url", config.tap_url, {
          placeholder: "https://example.com"
        })}
            ${this._renderCheckboxField("ed.entity.tap_new_tab", "tap_new_tab", config.tap_new_tab === true)}
            ${this._renderTextareaField("ed.entity.tap_service_data_json", "tap_service_data", config.tap_service_data, {
          placeholder: '{"brightness_pct": 70}'
        })}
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
          </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.fav.visibility_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.fav.layout_mode_label",
          "layout_mode",
          config.layout_mode || "auto",
          [
            { value: "auto", label: "ed.fav.layout_auto" },
            { value: "mini", label: "ed.fav.layout_mini" },
            { value: "inline", label: "ed.fav.layout_inline" }
          ]
        )}
            ${this._renderCheckboxField("ed.person.show_name", "show_name", config.show_name !== false)}
            ${this._renderCheckboxField("ed.entity.show_state", "show_state", config.show_state !== false)}
            ${this._renderTextField("ed.fav.state_attribute_label", "state_attribute", config.state_attribute, {
          placeholder: "battery_level"
        })}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.fav.alarm_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.fav.alarm_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderTextField("ed.fav.alarm_pin", "alarm_code", config.alarm_code, {
          placeholder: "1234"
        })}
            ${this._renderEntityField("ed.fav.alarm_code_helper", "alarm_code_entity", config.alarm_code_entity)}
            ${this._renderCheckboxField("ed.fav.alarm_show_pin", "alarm_show_code_input", config.alarm_show_code_input !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_disarm", "alarm_show_disarm", config.alarm_show_disarm !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_home", "alarm_show_arm_home", config.alarm_show_arm_home !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_away", "alarm_show_arm_away", config.alarm_show_arm_away !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_night", "alarm_show_arm_night", config.alarm_show_arm_night !== false)}
            ${this._renderCheckboxField("ed.fav.alarm_show_arm_vacation", "alarm_show_arm_vacation", config.alarm_show_arm_vacation === true)}
            ${this._renderCheckboxField("ed.fav.alarm_show_custom_bypass", "alarm_show_custom_bypass", config.alarm_show_custom_bypass === true)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.person.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.person.haptics_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.person.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.person.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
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
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.fav.styles_section_hint"))}</div>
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
                  ${this._renderTextField("ed.person.style_avatar_size", "styles.icon.size", config.styles.icon.size)}
                  ${this._renderColorField("ed.person.style_avatar_bg", "styles.icon.background", config.styles.icon.background, {
          fallbackValue: DEFAULT_CONFIG.styles.icon.background
        })}
                  ${this._renderColorField("ed.entity.style_icon_on", "styles.icon.on_color", config.styles.icon.on_color)}
                  ${this._renderColorField("ed.entity.style_icon_off", "styles.icon.off_color", config.styles.icon.off_color)}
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
    _lazyNodaliaFavCardEditor = NodaliaFavCardEditor;
    return NodaliaFavCardEditor;
  }

  // src/cards/fav/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaFavCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaFavCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Fav Card",
    description: "Tarjeta mini y elegante para favoritos y controles rapidos en movil.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_FAV__ = publicApi;
})();
