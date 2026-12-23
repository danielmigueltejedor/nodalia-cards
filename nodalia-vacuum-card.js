/* Generated from src/cards/vacuum. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/vacuum/vacuum-constants.ts
  var CARD_TAG = "nodalia-vacuum-card";
  var EDITOR_TAG = "nodalia-vacuum-card-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var SUCTION_MODE_PATTERNS = [
    "quiet",
    "silent",
    "balanced",
    "standard",
    "normal",
    "turbo",
    "max",
    "strong",
    "gentle",
    "suction",
    "vacuum",
    "carpet"
  ];
  var MOP_MODE_PATTERNS = [
    "mop",
    "water",
    "scrub",
    "wet",
    "off",
    "deep",
    "soak",
    "rinse"
  ];
  var SHARED_SMART_MODE_PATTERNS = [
    "smart",
    "intelligent",
    "inteligente"
  ];
  var MODE_LABELS = {
    quiet: "Quiet",
    silent: "Quiet",
    balanced: "Balanced",
    standard: "Standard",
    normal: "Normal",
    turbo: "Turbo",
    max: "Max",
    maxplus: "Max+",
    max_plus: "Max+",
    gentle: "Gentle",
    strong: "Strong",
    smart: "Smart",
    smartmode: "Smart",
    smart_mode: "Smart",
    intelligent: "Smart",
    custom: "Custom",
    custommode: "Custom",
    custom_mode: "Custom",
    custom_water_flow: "Custom water flow",
    custom_watter_flow: "Custom water flow",
    off: "Mop off",
    low: "Low",
    medium: "Medium",
    high: "High",
    intense: "Intense",
    deep: "Deep"
  };

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/vacuum/vacuum-runtime.ts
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

  // src/cards/vacuum/vacuum-config.ts
  var DEFAULT_CONFIG = {
    language: "auto",
    entity: "",
    name: "",
    icon: "",
    entity_picture: "",
    show_entity_picture: false,
    tap_action: "default",
    tap_navigation_path: "",
    icon_tap_action: "",
    hold_action: "more-info",
    icon_hold_action: "",
    hold_navigation_path: "",
    icon_hold_navigation_path: "",
    compact_layout_mode: "auto",
    show_state_chip: true,
    show_battery_chip: true,
    show_fan_speed_chip: true,
    show_mode_controls: true,
    show_fan_presets: true,
    show_return_to_base: true,
    show_stop: true,
    show_locate: true,
    fan_presets: [],
    hidden_suction_modes: [],
    hidden_mop_modes: [],
    state_entity: "",
    error_entity: "",
    battery_entity: "",
    room_mapping_entity: "",
    suction_select_entity: "",
    mop_select_entity: "",
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      icon_animation: true,
      panel_duration: 800,
      button_bounce_duration: 320
    },
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: []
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
        size: "50px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)",
        active_color: "#61c97a",
        washing_color: "#5aa7ff",
        drying_color: "#f1c24c",
        emptying_color: "#9b6b4a",
        returning_color: "#f6b73c",
        error_color: "var(--error-color, #ff6b6b)",
        docked_color: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))"
      },
      control: {
        size: "40px",
        accent_color: "var(--primary-text-color)",
        accent_background: "rgba(var(--rgb-primary-color), 0.18)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      title_size: "12px"
    }
  };
  var STUB_CONFIG = {
    entity: "vacuum.salon",
    name: "Robot salon"
  };
  var sanitizeCssValue = window.NodaliaUtils.sanitizeCssValue.bind(window.NodaliaUtils);
  function getSafeStyles(styles = DEFAULT_CONFIG.styles) {
    return normalizeControlStyles(styles, DEFAULT_CONFIG.styles);
  }
  function normalizeConfig(rawConfig = {}) {
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, rawConfig);
    const fanPresets = Array.isArray(config.fan_presets) ? normalizeControlList(config.fan_presets) : [];
    const hiddenSuctionModes = normalizeControlList(config.hidden_suction_modes);
    const hiddenMopModes = normalizeControlList(config.hidden_mop_modes);
    const VACUUM_CARD_ACTION_KEYS = /* @__PURE__ */ new Set(["default", "more_info", "navigate", "none"]);
    const normVacuumCardActionKey = (raw) => {
      const key = normalizeTextKey(String(raw ?? "").trim());
      return VACUUM_CARD_ACTION_KEYS.has(key) ? key : null;
    };
    const holdKey = normVacuumCardActionKey(config.hold_action);
    config.hold_action = holdKey || "none";
    const iconHoldRaw = String(config.icon_hold_action ?? "").trim();
    if (!iconHoldRaw) {
      config.icon_hold_action = "";
    } else {
      const iconHoldKey = normVacuumCardActionKey(iconHoldRaw);
      config.icon_hold_action = iconHoldKey || "";
    }
    config.hold_navigation_path = String(config.hold_navigation_path ?? "").trim();
    config.icon_hold_navigation_path = String(config.icon_hold_navigation_path ?? "").trim();
    config.entity_picture = String(config.entity_picture ?? "").trim();
    config.show_entity_picture = config.show_entity_picture === true;
    const security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    security.strict_service_actions = security.strict_service_actions === true;
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      suction_select_entity: typeof config.suction_select_entity === "string" ? config.suction_select_entity : "",
      mop_select_entity: typeof config.mop_select_entity === "string" ? config.mop_select_entity : "",
      state_entity: typeof config.state_entity === "string" ? config.state_entity : "",
      battery_entity: typeof config.battery_entity === "string" ? config.battery_entity : "",
      room_mapping_entity: typeof config.room_mapping_entity === "string" ? config.room_mapping_entity : "",
      error_entity: typeof config.error_entity === "string" ? config.error_entity : "",
      fan_presets: fanPresets,
      hidden_suction_modes: hiddenSuctionModes,
      hidden_mop_modes: hiddenMopModes,
      hold_action: holdKey || "none",
      icon_hold_action: String(config.icon_hold_action),
      hold_navigation_path: String(config.hold_navigation_path),
      icon_hold_navigation_path: String(config.icon_hold_navigation_path),
      entity_picture: String(config.entity_picture),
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

  // src/shared/entity-catalog-stamp.ts
  var FIELDS2 = 5;
  function record(value) {
    return value !== null && typeof value === "object" ? value : {};
  }
  var EntityCatalogStamp = class {
    constructor() {
      /** Increases whenever a discovery-relevant field of any entity changed. */
      this.version = 0;
      this.snapshotRef = null;
      this.catalog = [];
    }
    /**
     * Returns the current version for the HA object, advancing it if the catalog changed.
     * `trusted` lets a caller that already compared this exact HA object during the current
     * synchronous pass skip the comparison. Otherwise every call compares, so dictionaries that
     * HA or a wrapper mutates in place are still noticed.
     */
    update(hass, trusted = false) {
      if (trusted && hass && hass === this.snapshotRef) return this.version;
      const states = record(hass?.states);
      const registry = record(hass?.entities);
      const ids = Object.keys(states);
      const catalog = this.catalog;
      let same = catalog.length === ids.length * FIELDS2;
      for (let index = 0; same && index < ids.length; index += 1) {
        const id = ids[index];
        const attributes = record(record(states[id]).attributes);
        const entry = record(registry[id]);
        const offset = index * FIELDS2;
        same = catalog[offset] === id && catalog[offset + 1] === attributes.friendly_name && catalog[offset + 2] === entry.device_id && catalog[offset + 3] === entry.original_name && catalog[offset + 4] === entry.translation_key;
      }
      if (!same) {
        const next = [];
        for (const id of ids) {
          const attributes = record(record(states[id]).attributes);
          const entry = record(registry[id]);
          next.push(id, attributes.friendly_name, entry.device_id, entry.original_name, entry.translation_key);
        }
        this.catalog = next;
        this.version += 1;
      }
      this.snapshotRef = hass ?? null;
      return this.version;
    }
    /** Forget the previous catalog, e.g. when the HA connection or user changed. */
    reset() {
      this.snapshotRef = null;
      this.catalog = [];
      this.version += 1;
    }
  };

  // src/shared/entity-suggestion-presets.ts
  function suggestionState(hass, entityId) {
    const id = String(entityId || "").trim();
    const state = hass?.states?.[id];
    return state || null;
  }
  function vacuumHasFanSpeeds(state) {
    const speeds = state?.attributes?.fan_speed_list;
    return Array.isArray(speeds) && speeds.some((speed) => String(speed || "").trim());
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

  // src/cards/vacuum/vacuum-helpers.ts
  function arrayFromCsv(value) {
    return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("off_color") || normalizedField.endsWith("docked_color")) {
      return "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))";
    }
    if (normalizedField.endsWith("accent_background")) {
      return "rgba(var(--rgb-primary-color), 0.18)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    if (normalizedField.endsWith("error_color")) {
      return "var(--error-color, #ff6b6b)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function listVacuumObjectIds(states = {}) {
    return Object.keys(states || {}).filter((id) => id.startsWith("vacuum.")).map((id) => normalizeTextKey(id.split(".").slice(1).join("_"))).filter(Boolean);
  }
  function isHelperRelatedToConfiguredVacuum({
    candidateId,
    searchable = "",
    isSameDevice = false,
    objectId,
    vacuumObjectIds
  }) {
    if (isSameDevice) {
      return true;
    }
    if (!objectId) {
      return false;
    }
    const haystack = `${normalizeTextKey(candidateId)} ${normalizeTextKey(searchable)}`;
    if (!haystack.includes(objectId)) {
      return false;
    }
    const claimedByLongerSibling = (vacuumObjectIds || []).some((siblingId) => siblingId && siblingId !== objectId && siblingId.length > objectId.length && siblingId.includes(objectId) && haystack.includes(siblingId));
    return !claimedByLongerSibling;
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function humanizeModeLabel(value, kind = "generic", hass = null, configLang = null) {
    const raw = String(value || "").trim();
    if (!raw) {
      return "";
    }
    const key = normalizeTextKey(raw);
    const h = hass ?? (typeof window !== "undefined" ? window.NodaliaI18n?.resolveHass?.(null) : null);
    if (window.NodaliaI18n?.translateAdvanceVacuumVacuumMode) {
      return window.NodaliaI18n.translateAdvanceVacuumVacuumMode(h, configLang ?? "auto", raw, kind);
    }
    if (key === "off" && kind === "suction") {
      return "Off";
    }
    const labels = MODE_LABELS;
    if (labels[key]) {
      return labels[key];
    }
    return raw.replaceAll("_", " ").replace(/\b\w/g, (match) => match.toUpperCase());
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

  // src/cards/vacuum/vacuum-card.ts
  var modeKinds = ["suction", "mop"];
  var isModeKind = (value) => value === "suction" || value === "mop";
  var _lazyNodaliaVacuumCard;
  function loadNodaliaVacuumCard() {
    if (_lazyNodaliaVacuumCard) {
      return _lazyNodaliaVacuumCard;
    }
    class NodaliaVacuumCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, ["vacuum"], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        const state = suggestionState(hass, entityId);
        const suggestions = [
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["vacuum"],
            label: "Vacuum — Controls",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              compact_layout_mode: "always",
              show_mode_controls: false,
              show_fan_presets: false
            })
          })
        ];
        if (vacuumHasFanSpeeds(state)) {
          suggestions.push(window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            domains: ["vacuum"],
            label: "Vacuum — Modes",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              compact_layout_mode: "never",
              show_mode_controls: true,
              show_fan_presets: true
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
        this._fallbackTimers = this._panelWork.timers;
        this._panelAnimationCancels = this._panelWork.cancels;
        this._cardWidth = 0;
        this._isCompactLayout = false;
        this._activeModePanel = null;
        this._roomPanelOpen = false;
        this._selectedCleaningAreas = [];
        this._lastNonSmartModeSelection = {
          suction: "",
          mop: ""
        };
        this._pendingModeSelection = {
          suction: "",
          mop: ""
        };
        this._pendingModeSelectionTimers = {
          suction: 0,
          mop: 0
        };
        this._relatedEntityCache = null;
        this._catalogStamp = new EntityCatalogStamp();
        this._catalogTrusted = false;
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._entranceAnimationResetTimer = 0;
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._suppressNextVacuumTap = false;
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
            const compactChanged = nextCompact !== this._isCompactLayout;
            if (nextWidth === this._cardWidth && !compactChanged) {
              return;
            }
            this._cardWidth = nextWidth;
            this._isCompactLayout = nextCompact;
            if (compactChanged) {
              this._notifyLayoutChange();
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
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const node = event.composedPath().find((n) => n instanceof HTMLElement && Boolean(n.dataset.vacuumAction));
            const action = node?.dataset?.vacuumAction;
            if (action === "body_tap") {
              return "body";
            }
            if (action === "icon_tap") {
              return "icon";
            }
            return null;
          },
          shouldBeginHold: (zone) => this._canRunConfiguredCardHoldAction(zone),
          onHold: (zone) => {
            const state = this._getState();
            this._syncRememberedModeSelections(state);
            this._triggerHaptic();
            this._runConfiguredCardHoldAction(state, zone);
          },
          markHoldConsumedClick: () => {
            this._suppressNextVacuumTap = true;
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextVacuumTap = false;
          }
        }) : () => {
        };
      }
      connectedCallback() {
        this._detachHostHold?.reconnect?.();
        this._resizeObserver?.observe(this);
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
        this._suppressNextVacuumTap = false;
        this._pendingModeSelection = { suction: "", mop: "" };
        if (this._entranceAnimationResetTimer) {
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        modeKinds.forEach((kind) => {
          if (this._pendingModeSelectionTimers[kind]) {
            window.clearTimeout(this._pendingModeSelectionTimers[kind]);
            this._pendingModeSelectionTimers[kind] = 0;
          }
        });
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
      }
      setConfig(config) {
        const next = normalizeConfig(config || {});
        if (next.entity !== this._config.entity) {
          this._releaseViewWork();
          modeKinds.forEach((kind) => this._clearPendingModeSelection(kind));
          this._lastNonSmartModeSelection = { suction: "", mop: "" };
          this._selectedCleaningAreas = [];
          this._activeModePanel = null;
          this._roomPanelOpen = false;
        }
        this._suppressNextVacuumTap = false;
        this._config = next;
        this._relatedEntityCache = null;
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._isCompactLayout = this._shouldUseCompactLayout(
          Math.round(this._cardWidth || this.clientWidth || 0)
        );
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._render();
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        if (this._hassContext && !sameHassContext(this._hassContext, context)) {
          this._releaseViewWork();
          this._detachHostHold?.();
          if (this.isConnected) this._detachHostHold?.reconnect?.();
          modeKinds.forEach((kind) => this._clearPendingModeSelection(kind));
          this._lastNonSmartModeSelection = { suction: "", mop: "" };
          this._selectedCleaningAreas = [];
          this._activeModePanel = null;
          this._roomPanelOpen = false;
          this._relatedEntityCache = null;
          this._suppressNextVacuumTap = false;
          this._lastRenderSignature = "";
        }
        this._hassContext = context;
        this._hass = hass;
        this._catalogStamp.update(hass);
        this._catalogTrusted = true;
        try {
          const nextSignature = this._getRenderSignature(hass);
          const pendingChanged = this._syncPendingModeSelections();
          if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature && !pendingChanged) {
            return;
          }
          this._lastRenderSignature = nextSignature;
          this._render();
        } finally {
          this._catalogTrusted = false;
        }
      }
      getCardSize() {
        return this._getEstimatedCardSize();
      }
      getGridOptions() {
        const rows = this._getSectionMinRows();
        return {
          rows: "auto",
          columns: "full",
          min_rows: rows,
          min_columns: 2
        };
      }
      _getSectionMinRows(state = this._getState()) {
        const columns = this._getConfiguredGridColumns();
        const halfWidthTile = columns !== null && columns <= 6;
        if (this._isCompactLayout || halfWidthTile) {
          return 2;
        }
        return this._getEstimatedCardSize(state);
      }
      _notifyLayoutChange() {
        if (!this.isConnected) {
          return;
        }
        fireEvent(this, "iron-resize", {});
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
          this._scheduleFallback(done, safeDelay);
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
      _getEstimatedCardSize(state = this._getState()) {
        if (this._isCompactLayout) {
          return 2;
        }
        let size = 2;
        const availableModeDescriptors = this._getVisibleModeDescriptors(state);
        const activeModeDescriptor = availableModeDescriptors.find((mode) => mode.kind === this._activeModePanel) || null;
        const roomMappings = this._getRoomMappings(state);
        const modePanelVisible = Boolean(this._activeModePanel);
        const roomPanelVisible = Boolean(this._roomPanelOpen && roomMappings.length);
        if (modePanelVisible && activeModeDescriptor?.options?.length) {
          size += Math.min(3, Math.max(1, Math.ceil(activeModeDescriptor.options.length / 4)));
        }
        if (roomPanelVisible) {
          size += Math.min(3, Math.max(1, Math.ceil(roomMappings.length / 4)));
        }
        return size;
      }
      _getRoomPanelMaxHeight(roomMappings) {
        const roomCount = Array.isArray(roomMappings) ? roomMappings.length : 0;
        return clamp(84 + roomCount * 52, 220, 720);
      }
      _getRenderSignature(hass = this._hass) {
        const entityId = this._config?.entity || "";
        const state = entityId ? hass?.states?.[entityId] || null : null;
        const errorEntityId = this._config?.error_entity || this._guessRelatedErrorEntity();
        const errorState = errorEntityId ? hass?.states?.[errorEntityId] || null : null;
        const auxiliaryState = this._getAuxiliaryState();
        const batteryState = this._getAuxiliaryBatteryState();
        const mappingState = this._getRoomMappingSourceState();
        const suctionSelectEntity = this._config?.suction_select_entity || this._guessRelatedSelectEntity("suction");
        const suctionSelectState = suctionSelectEntity ? hass?.states?.[suctionSelectEntity] || null : null;
        const mopSelectEntity = this._config?.mop_select_entity || this._guessRelatedSelectEntity("mop");
        const mopSelectState = mopSelectEntity ? hass?.states?.[mopSelectEntity] || null : null;
        const attrs = state?.attributes || {};
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          entityId,
          state?.state || "",
          state?.last_updated || "",
          attrs.friendly_name || "",
          attrs.icon || "",
          this._config?.show_entity_picture === true,
          this._config?.entity_picture || attrs.entity_picture_local || attrs.entity_picture || "",
          attrs.battery_level ?? -1,
          attrs.status || "",
          attrs.fan_speed || "",
          attrs.water_grade || attrs.water_box_mode || "",
          attrs.current_room || attrs.current_segment || "",
          errorEntityId,
          errorState?.state || "",
          errorState?.last_updated || "",
          auxiliaryState?.entity_id || this._config?.state_entity || "",
          auxiliaryState?.state || "",
          auxiliaryState?.last_updated || "",
          batteryState?.entity_id || this._config?.battery_entity || "",
          batteryState?.state || "",
          batteryState?.last_updated || "",
          mappingState?.entity_id || this._config?.room_mapping_entity || "",
          mappingState?.state || "",
          mappingState?.last_updated || "",
          suctionSelectEntity,
          suctionSelectState?.state || "",
          suctionSelectState?.last_updated || "",
          mopSelectEntity,
          mopSelectState?.state || "",
          mopSelectState?.last_updated || "",
          window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") || "en",
          this._isCompactLayout,
          this._activeModePanel || "",
          this._roomPanelOpen === true,
          this._config?.tap_action || "",
          this._config?.icon_tap_action ?? "",
          this._config?.tap_navigation_path || "",
          this._config?.hold_action || "",
          this._config?.icon_hold_action ?? "",
          this._config?.hold_navigation_path || "",
          this._config?.icon_hold_navigation_path || ""
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "vacuum:", values }]);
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
      _getAnimationSettings() {
        const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          iconAnimation: configuredAnimations.icon_animation !== false,
          panelDuration: clamp(
            Number(configuredAnimations.panel_duration) || DEFAULT_CONFIG.animations.panel_duration,
            120,
            2400
          ),
          buttonBounceDuration: clamp(
            Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration,
            120,
            1200
          )
        };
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
      _openMoreInfo(entityId = this._config?.entity) {
        if (!entityId) {
          return;
        }
        fireEvent(this, "hass-more-info", {
          entityId
        });
      }
      _navigate(path) {
        const navigationPath = window.NodaliaUtils?.sanitizeActionUrl?.(path, {
          allowRelative: true,
          allowHash: true
        }) || "";
        if (!navigationPath || navigationPath.includes("://") || /^(?:https?:)?\/\//i.test(navigationPath)) {
          return;
        }
        if (this._hass?.navigate) {
          this._hass.navigate(navigationPath);
          return;
        }
        if (window?.history?.pushState) {
          window.history.pushState(null, "", navigationPath);
          window.dispatchEvent(new CustomEvent("location-changed", {
            detail: { replace: false }
          }));
          return;
        }
        fireEvent(this, "hass-navigate", { path: navigationPath });
      }
      _effectiveVacuumTapAction(zone = "body") {
        const body = normalizeTextKey(this._config?.tap_action || "default");
        if (zone === "icon") {
          const raw = String(this._config?.icon_tap_action ?? "").trim();
          if (!raw) {
            return body;
          }
          return normalizeTextKey(raw);
        }
        return body;
      }
      _runConfiguredCardTapAction(state = this._getState(), zone = "body") {
        const action = this._effectiveVacuumTapAction(zone);
        switch (action) {
          case "none":
            break;
          case "more_info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "navigate":
            this._navigate(this._config?.tap_navigation_path);
            break;
          case "default":
          default:
            this._runPrimaryAction(state);
            break;
        }
      }
      _canRunConfiguredCardTapAction(zone = "body") {
        const action = this._effectiveVacuumTapAction(zone);
        if (action === "none") {
          return false;
        }
        if (action === "navigate") {
          return Boolean(String(this._config?.tap_navigation_path || "").trim());
        }
        if (action === "more_info") {
          return Boolean(this._config?.entity);
        }
        return true;
      }
      _effectiveVacuumHoldAction(zone = "body") {
        const body = normalizeTextKey(this._config?.hold_action || "none");
        if (zone === "icon") {
          const raw = String(this._config?.icon_hold_action ?? "").trim();
          if (!raw) {
            return body;
          }
          return normalizeTextKey(raw);
        }
        return body;
      }
      _resolveVacuumHoldNavigationPath(zone = "body") {
        const tapPath = String(this._config?.tap_navigation_path ?? "").trim();
        const holdPath = String(this._config?.hold_navigation_path ?? "").trim();
        const iconHoldPath = String(this._config?.icon_hold_navigation_path ?? "").trim();
        if (zone === "icon") {
          return iconHoldPath || holdPath || tapPath;
        }
        return holdPath || tapPath;
      }
      _runConfiguredCardHoldAction(state = this._getState(), zone = "body") {
        const action = this._effectiveVacuumHoldAction(zone);
        switch (action) {
          case "none":
            break;
          case "more_info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "navigate":
            this._navigate(this._resolveVacuumHoldNavigationPath(zone));
            break;
          case "default":
          default:
            this._runPrimaryAction(state);
            break;
        }
      }
      _canRunConfiguredCardHoldAction(zone = "body") {
        const action = this._effectiveVacuumHoldAction(zone);
        if (action === "none") {
          return false;
        }
        if (action === "navigate") {
          return Boolean(this._resolveVacuumHoldNavigationPath(zone));
        }
        if (action === "more_info") {
          return Boolean(this._config?.entity);
        }
        return true;
      }
      _getState() {
        if (!this._config?.entity || !this._hass?.states) {
          return null;
        }
        return this._hass.states[this._config.entity] || null;
      }
      _getRelatedEntityCache() {
        if (!this._hass?.states || !this._config?.entity) {
          return null;
        }
        const objectId = normalizeTextKey(String(this._config.entity).split(".").slice(1).join("_"));
        if (!objectId) {
          return null;
        }
        const catalogVersion = this._catalogStamp.update(this._hass, this._catalogTrusted);
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        if (this._relatedEntityCache?.objectId === objectId && this._relatedEntityCache?.generation === catalogVersion && this._relatedEntityCache?.sortLoc === sortLoc) {
          return this._relatedEntityCache;
        }
        const candidates = {
          state: [],
          error: [],
          battery: [],
          roomMapping: [],
          suctionSelect: [],
          mopSelect: []
        };
        const suctionPatterns = ["fan_speed", "fan_power", "suction", "cleaning_mode"];
        const mopPatterns = ["mop", "water", "water_level", "water_volume", "scrub"];
        const states = this._hass.states;
        const registry = isObject(this._hass.entities) ? this._hass.entities : {};
        const vacuumObjectIds = listVacuumObjectIds(states);
        const vacuumRegistry = registry[this._config.entity];
        const vacuumDeviceId = isObject(vacuumRegistry) ? vacuumRegistry.device_id : void 0;
        const allowUnscopedRoborock = vacuumObjectIds.length <= 1;
        Object.keys(states).forEach((entityId) => {
          const candidate = registry[entityId];
          const isSameDevice = Boolean(vacuumDeviceId && isObject(candidate) && candidate.device_id === vacuumDeviceId);
          const related = isHelperRelatedToConfiguredVacuum({
            candidateId: entityId,
            searchable: states[entityId]?.attributes?.friendly_name || "",
            isSameDevice,
            objectId,
            vacuumObjectIds
          });
          if (entityId.startsWith("sensor.")) {
            if (related && ["estado", "status", "state"].some((pattern) => entityId.includes(pattern))) {
              candidates.state.push(entityId);
            }
            if ((related || allowUnscopedRoborock && entityId.includes("roborock")) && ["error", "fault", "fallo", "erro"].some((pattern) => entityId.includes(pattern))) {
              candidates.error.push(entityId);
            }
            if (related && ["battery", "bateria"].some((pattern) => entityId.includes(pattern))) {
              candidates.battery.push(entityId);
            }
            if (related && ["room_mapping", "rooms", "segments", "habitaciones"].some((pattern) => entityId.includes(pattern))) {
              candidates.roomMapping.push(entityId);
            }
            return;
          }
          if (!entityId.startsWith("select.") || !related) {
            return;
          }
          if (suctionPatterns.some((pattern) => entityId.includes(pattern))) {
            candidates.suctionSelect.push(entityId);
          }
          if (mopPatterns.some((pattern) => entityId.includes(pattern))) {
            candidates.mopSelect.push(entityId);
          }
        });
        Object.values(candidates).forEach((items) => items.sort((left, right) => left.localeCompare(right, sortLoc)));
        this._relatedEntityCache = {
          objectId,
          generation: catalogVersion,
          sortLoc,
          state: candidates.state[0] || "",
          error: candidates.error[0] || "",
          battery: candidates.battery[0] || "",
          roomMapping: candidates.roomMapping[0] || "",
          suctionSelect: candidates.suctionSelect[0] || "",
          mopSelect: candidates.mopSelect[0] || ""
        };
        return this._relatedEntityCache;
      }
      _guessRelatedStateEntity() {
        return this._getRelatedEntityCache()?.state || "";
      }
      _getAuxiliaryState() {
        const entityId = this._config?.state_entity || this._guessRelatedStateEntity();
        return entityId ? this._hass?.states?.[entityId] || null : null;
      }
      _guessRelatedErrorEntity() {
        return this._getRelatedEntityCache()?.error || "";
      }
      _getErrorState() {
        const entityId = this._config?.error_entity || this._guessRelatedErrorEntity();
        return entityId ? this._hass?.states?.[entityId] || null : null;
      }
      _getErrorLabel() {
        const raw = String(this._getErrorState()?.state || "").trim();
        if (!raw || !window.NodaliaI18n?.isVacuumErrorState?.(raw)) {
          return "";
        }
        return window.NodaliaI18n?.translateVacuumErrorState ? window.NodaliaI18n.translateVacuumErrorState(this._hass, this._config?.language ?? "auto", raw, raw) : raw;
      }
      _hasVacuumError() {
        return Boolean(this._getErrorLabel());
      }
      _guessRelatedBatteryEntity() {
        return this._getRelatedEntityCache()?.battery || "";
      }
      _getAuxiliaryBatteryState() {
        const entityId = this._config?.battery_entity || this._guessRelatedBatteryEntity();
        return entityId ? this._hass?.states?.[entityId] || null : null;
      }
      _guessRelatedRoomMappingEntity() {
        return this._getRelatedEntityCache()?.roomMapping || "";
      }
      _getRoomMappingSourceState() {
        const explicitEntityId = this._config?.room_mapping_entity;
        if (explicitEntityId && this._hass?.states?.[explicitEntityId]) {
          return this._hass.states[explicitEntityId];
        }
        const auxiliaryState = this._getAuxiliaryState();
        if (auxiliaryState && (auxiliaryState.attributes?.room_mapping !== void 0 || auxiliaryState.attributes?.rooms !== void 0 || String(auxiliaryState.state || "").includes("cleaning_area_id:"))) {
          return auxiliaryState;
        }
        const state = this._getState();
        if (state && (state.attributes?.room_mapping !== void 0 || state.attributes?.rooms !== void 0 || String(state.state || "").includes("cleaning_area_id:"))) {
          return state;
        }
        const guessedEntityId = this._guessRelatedRoomMappingEntity();
        return guessedEntityId ? this._hass?.states?.[guessedEntityId] || null : null;
      }
      _extractRoomsFromString(rawValue) {
        const text = String(rawValue || "").trim();
        if (!text) {
          return [];
        }
        try {
          const parsed = JSON.parse(text);
          return this._normalizeRoomCollection(parsed);
        } catch (_error) {
        }
        const yamlField = (block, key) => {
          const prefix = `${key.toLowerCase()}:`;
          for (const line of block.split("\n")) {
            let field = line.trim();
            if (field.startsWith("-")) field = field.slice(1).trim();
            if (field.toLowerCase().startsWith(prefix)) return field.slice(prefix.length).trim();
          }
          return "";
        };
        const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
        const roomBlocks = [];
        let current = [];
        for (const line of lines) {
          if (yamlField(line, "id") && current.length) {
            roomBlocks.push(current.join("\n"));
            current = [];
          }
          current.push(line);
        }
        if (current.length) roomBlocks.push(current.join("\n"));
        const rooms = roomBlocks.map((block) => {
          const id = yamlField(block, "id");
          const name = yamlField(block, "name");
          const cleaningAreaId = yamlField(block, "cleaning_area_id");
          if (!id && !name && !cleaningAreaId) {
            return null;
          }
          return {
            id,
            name,
            cleaning_area_id: cleaningAreaId
          };
        }).filter(Boolean);
        return this._normalizeRoomCollection(rooms);
      }
      _normalizeRoomCollection(rawValue) {
        const collection = rawValue;
        if (typeof collection === "string") {
          return this._extractRoomsFromString(collection);
        }
        if (Array.isArray(collection)) {
          return collection;
        }
        if (isObject(collection)) {
          if (Array.isArray(collection.room_mapping)) {
            return collection.room_mapping;
          }
          if (Array.isArray(collection.rooms)) {
            return collection.rooms;
          }
          return Object.values(collection);
        }
        return [];
      }
      _getReportedStateValue(state) {
        const error = this._getErrorLabel();
        if (error) {
          return error;
        }
        const auxiliaryState = this._getAuxiliaryState();
        if (auxiliaryState?.state && !["unknown", "unavailable"].includes(String(auxiliaryState.state).toLowerCase())) {
          return String(auxiliaryState.state);
        }
        return state?.state ? String(state.state) : "";
      }
      _getReportedStateKey(state) {
        return normalizeTextKey(this._getReportedStateValue(state));
      }
      _getVacuumName(state) {
        if (this._config?.name) {
          return this._config.name;
        }
        if (state?.attributes?.friendly_name) {
          return state.attributes.friendly_name;
        }
        return this._config?.entity || "Vacuum";
      }
      _getVacuumIcon(state) {
        if (this._config?.icon) {
          return this._config.icon;
        }
        if (this._hasVacuumError()) {
          return "mdi:alert-circle-outline";
        }
        if (state?.attributes?.icon) {
          return state.attributes.icon;
        }
        switch (state?.state) {
          case "cleaning":
            return "mdi:robot-vacuum";
          case "returning":
            return "mdi:home-map-marker";
          case "paused":
            return "mdi:pause-circle-outline";
          case "error":
            return "mdi:alert-circle-outline";
          default:
            return "mdi:robot-vacuum";
        }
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
        const trState = (stateKey, rawFallback = state?.state) => window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(hass, langCfg, stateKey, rawFallback) : rawFallback;
        const errorLabel = this._getErrorLabel();
        if (errorLabel) {
          return errorLabel;
        }
        if (this._isGoingToWashMops(state)) {
          return this._humanizeStateLabel("going_to_wash_mop", hass, langCfg);
        }
        if (this._isWashingMops(state)) {
          return trState("washing_mop", "Washing mops");
        }
        if (this._isDryingMops(state)) {
          return trState("drying_mop", "Drying");
        }
        if (this._isAutoEmptying(state)) {
          return trState("emptying", "Auto-emptying");
        }
        const roomMappings = this._getRoomMappings(state);
        const cleaningAreaLabel = this._getCleaningAreaLabel(state, roomMappings);
        if (cleaningAreaLabel) {
          return `${trState("cleaning", "Cleaning")}: ${cleaningAreaLabel}`;
        }
        const reportedKey = normalizeTextKey(this._getReportedStateValue(state));
        switch (reportedKey) {
          case "cleaning":
          case "segment_cleaning":
          case "room_cleaning":
          case "zone_cleaning":
          case "segment_clean":
          case "room_clean":
          case "zone_clean":
          case "clean_area":
          case "vacuuming":
          case "limpiando":
            return trState("cleaning", "Cleaning");
          case "going_to_wash_the_mop":
          case "going_to_wash_mop":
          case "go_to_wash_mop":
          case "go_wash_mop":
          case "returning_to_wash_mop":
            return this._humanizeStateLabel("going_to_wash_mop", hass, langCfg);
          case "paused":
          case "pause":
          case "pausado":
            return trState("paused", "Paused");
          case "returning":
          case "return_to_base":
          case "returning_home":
          case "volviendo":
            return trState("returning", "Returning to dock");
          case "docked":
          case "charging":
          case "charging_completed":
          case "en_base":
          case "base":
            return trState("docked", "Docked");
          case "idle":
          case "standby":
          case "en_espera":
            return trState("fallback", "Idle");
          case "error":
          case "fallo":
            return trState("error", "Error");
          case "unavailable":
            return trState("unavailable", "Unavailable");
          case "unknown":
            return trState("unknown", "Unknown");
          default:
            return trState(reportedKey, this._humanizeStateLabel(this._getReportedStateValue(state), hass, langCfg)) || "No state";
        }
      }
      _humanizeStateLabel(value, hass = null, configLang = null) {
        const raw = String(value ?? "").trim();
        if (!raw) {
          return "";
        }
        const normalized = normalizeTextKey(raw);
        if (!normalized) {
          return raw;
        }
        if (normalized.includes("go") && normalized.includes("wash") && normalized.includes("mop")) {
          return window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(hass, configLang ?? "auto", "washing_mop", "Going to wash mops") : "Going to wash mops";
        }
        if (normalized.includes("wash") && normalized.includes("mop")) {
          return window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(hass, configLang ?? "auto", "washing_mop", "Washing mops") : "Washing mops";
        }
        if (normalized.includes("dry") && normalized.includes("mop")) {
          return window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(hass, configLang ?? "auto", "drying_mop", "Drying mops") : "Drying mops";
        }
        if (normalized.includes("empty")) {
          return window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(hass, configLang ?? "auto", "emptying", "Auto-emptying") : "Auto-emptying";
        }
        if (normalized.includes("zone") && normalized.includes("clean")) {
          return window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(hass, configLang ?? "auto", "cleaning", "Cleaning zone") : "Cleaning zone";
        }
        if ((normalized.includes("room") || normalized.includes("segment")) && normalized.includes("clean")) {
          return window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(hass, configLang ?? "auto", "cleaning", "Cleaning room") : "Cleaning room";
        }
        return raw.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim().replace(/\b\w/g, (match) => match.toUpperCase());
      }
      _getActivityTextBlob(state) {
        const attributes = state?.attributes || {};
        const auxiliaryState = this._getAuxiliaryState();
        const auxiliaryAttributes = auxiliaryState?.attributes || {};
        return [
          auxiliaryState?.state,
          auxiliaryAttributes.status,
          auxiliaryAttributes.state,
          auxiliaryAttributes.activity,
          auxiliaryAttributes.phase,
          auxiliaryAttributes.job,
          auxiliaryAttributes.job_state,
          auxiliaryAttributes.task_status,
          auxiliaryAttributes.current_task,
          auxiliaryAttributes.vacuum_state,
          auxiliaryAttributes.robot_status,
          auxiliaryAttributes.cleaning_state,
          auxiliaryAttributes.cleaning_progress,
          auxiliaryAttributes.operation,
          state?.state,
          attributes.status,
          attributes.state,
          attributes.activity,
          attributes.phase,
          attributes.job,
          attributes.job_state,
          attributes.task_status,
          attributes.current_task,
          attributes.vacuum_state,
          attributes.robot_status,
          attributes.cleaning_state,
          attributes.cleaning_progress,
          attributes.operation
        ].filter(Boolean).map((value) => normalizeTextKey(value)).join(" ");
      }
      _getActiveTaskTokens(state) {
        const attributes = state?.attributes || {};
        const auxiliaryState = this._getAuxiliaryState();
        const auxiliaryAttributes = auxiliaryState?.attributes || {};
        return [
          auxiliaryState?.state,
          auxiliaryAttributes.activity,
          auxiliaryAttributes.phase,
          auxiliaryAttributes.job,
          auxiliaryAttributes.job_state,
          auxiliaryAttributes.task_status,
          auxiliaryAttributes.current_task,
          auxiliaryAttributes.cleaning_state,
          auxiliaryAttributes.operation,
          state?.state,
          attributes.activity,
          attributes.phase,
          attributes.job,
          attributes.job_state,
          attributes.task_status,
          attributes.current_task,
          attributes.cleaning_state,
          attributes.operation
        ].filter(Boolean).map((value) => normalizeTextKey(value));
      }
      _matchesActivity(state, keywords) {
        const activityBlob = this._getActivityTextBlob(state);
        return keywords.some((keyword) => activityBlob.includes(normalizeTextKey(keyword)));
      }
      _getBatteryLevel(state) {
        const directValue = parseFiniteNumericValue(state?.attributes?.battery_level);
        if (directValue !== null) {
          return clamp(Math.round(directValue), 0, 100);
        }
        const auxiliaryState = this._getAuxiliaryState();
        const auxiliaryBatteryLevel = parseFiniteNumericValue(
          auxiliaryState?.attributes?.battery_level ?? auxiliaryState?.attributes?.battery ?? auxiliaryState?.attributes?.battery_remaining
        );
        if (auxiliaryBatteryLevel !== null) {
          return clamp(Math.round(auxiliaryBatteryLevel), 0, 100);
        }
        const batterySensorState = this._getAuxiliaryBatteryState();
        const batterySensorValue = parseFiniteNumericValue(
          batterySensorState?.state ?? batterySensorState?.attributes?.battery_level ?? batterySensorState?.attributes?.battery ?? batterySensorState?.attributes?.battery_remaining
        );
        if (batterySensorValue !== null) {
          return clamp(Math.round(batterySensorValue), 0, 100);
        }
        return null;
      }
      _getBatteryColor(level) {
        if (level === null || !Number.isFinite(level)) {
          return "var(--secondary-text-color)";
        }
        if (level <= 15) {
          return "var(--error-color, #ff6b6b)";
        }
        if (level <= 35) {
          return "#f59e0b";
        }
        if (level <= 60) {
          return "#f1c24c";
        }
        return "#61c97a";
      }
      _getRoomMappings(state) {
        const mappingSource = this._getRoomMappingSourceState();
        const rawRooms = [
          mappingSource?.attributes?.room_mapping,
          mappingSource?.attributes?.rooms,
          mappingSource?.state,
          state?.attributes?.room_mapping,
          state?.attributes?.rooms
        ].map((value) => this._normalizeRoomCollection(value)).find((value) => Array.isArray(value) && value.length) || [];
        if (!Array.isArray(rawRooms)) {
          return [];
        }
        const seen = /* @__PURE__ */ new Set();
        return rawRooms.map((room) => {
          if (!isObject(room)) {
            return null;
          }
          const cleaningAreaId = this._normalizeCleaningAreaId(
            room.cleaning_area_id ?? room.cleaningAreaId ?? room.area_id ?? room.areaId
          );
          const fallbackId = room.id !== void 0 && room.id !== null ? String(room.id) : "";
          const uniqueId = cleaningAreaId || fallbackId;
          if (!uniqueId || seen.has(uniqueId)) {
            return null;
          }
          seen.add(uniqueId);
          const rawName = room.name ? String(room.name) : "";
          const normalizedName = this._humanizeRoomLabel(rawName || uniqueId);
          return {
            cleaningAreaId: uniqueId,
            id: fallbackId,
            name: normalizedName
          };
        }).filter((room) => room !== null);
      }
      _normalizeCleaningAreaId(value) {
        const raw = String(value ?? "").trim();
        if (!raw) {
          return "";
        }
        const cleaned = raw.replace(/[[\]()"']/g, " ").replace(/cleaning_area_id[:=]/gi, " ").replace(/,+/g, " ").replace(/\s+/g, " ").trim();
        if (!cleaned) {
          return "";
        }
        return cleaned.split(" ")[0] || cleaned;
      }
      _humanizeRoomLabel(value) {
        const raw = String(value ?? "").trim();
        if (!raw) {
          return "";
        }
        const normalized = raw.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
        if (!normalized) {
          return raw;
        }
        if (/^\d+$/.test(normalized)) {
          return `Area ${normalized}`;
        }
        return normalized.split(" ").map((token) => token ? token.charAt(0).toUpperCase() + token.slice(1) : token).join(" ");
      }
      _getCleaningAreaIdFromState(state) {
        const reported = this._getReportedStateValue(state);
        const match = String(reported || "").match(/cleaning_area_id:\s*([^\s,]+)/i);
        return match ? this._normalizeCleaningAreaId(match[1]) : "";
      }
      _getCleaningAreaLabel(state, roomMappings) {
        const id = this._getCleaningAreaIdFromState(state);
        if (!id) {
          return "";
        }
        const room = roomMappings.find((item) => item.cleaningAreaId === id || item.id === id);
        return room?.name || "";
      }
      _sanitizeSelectedCleaningAreas(roomMappings) {
        const validIds = new Set(roomMappings.map((room) => room.cleaningAreaId));
        this._selectedCleaningAreas = this._selectedCleaningAreas.filter((areaId) => validIds.has(areaId));
      }
      _toggleCleaningAreaSelection(areaId) {
        if (!areaId) {
          return;
        }
        if (this._selectedCleaningAreas.includes(areaId)) {
          this._selectedCleaningAreas = this._selectedCleaningAreas.filter((value) => value !== areaId);
          return;
        }
        this._selectedCleaningAreas = [...this._selectedCleaningAreas, areaId];
      }
      _canSelectRooms(state, roomMappings = this._getRoomMappings(state)) {
        return this._isDocked(state) && roomMappings.length > 0;
      }
      _runAreaCleaning(roomMappings) {
        if (!roomMappings.length) {
          return false;
        }
        const selectedIds = this._selectedCleaningAreas.length ? this._selectedCleaningAreas : roomMappings.map((room) => room.cleaningAreaId);
        if (!selectedIds.length) {
          return false;
        }
        this._callService("clean_area", {
          cleaning_area_id: selectedIds
        });
        return true;
      }
      _getCurrentFanSpeed(state) {
        const current = state?.attributes?.fan_speed;
        return current ? String(current) : "";
      }
      _getModeVisibilityField(kind) {
        return kind === "mop" ? "hidden_mop_modes" : "hidden_suction_modes";
      }
      _isModeHidden(kind, value) {
        const field = this._getModeVisibilityField(kind);
        const hiddenModes = Array.isArray(this._config?.[field]) ? this._config[field] : [];
        const expectedKey = normalizeTextKey(value);
        return hiddenModes.some((item) => normalizeTextKey(item) === expectedKey);
      }
      _getSelectOptions(entityId) {
        const selectState = entityId ? this._hass?.states?.[entityId] : null;
        const options = Array.isArray(selectState?.attributes?.options) ? selectState.attributes.options.map((item) => String(item || "").trim()).filter(Boolean) : [];
        return {
          entityId,
          options,
          state: selectState,
          value: selectState?.state ? String(selectState.state) : ""
        };
      }
      _getModeDescriptorLabel(kind) {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.advanceVacuum;
        const enPack = window.NodaliaI18n?.strings?.("en")?.advanceVacuum;
        const localized = isObject(pack) ? pack.descriptorLabels : void 0;
        const fallback = isObject(enPack) ? enPack.descriptorLabels : void 0;
        const labels = isObject(localized) ? localized : isObject(fallback) ? fallback : {};
        return String(kind === "mop" ? labels.mop || "Mop" : labels.suction || "Vacuum");
      }
      _guessRelatedSelectEntity(kind) {
        const cache = this._getRelatedEntityCache();
        return kind === "mop" ? cache?.mopSelect || "" : cache?.suctionSelect || "";
      }
      _categorizeModeOption(value) {
        const key = normalizeTextKey(value);
        if (MOP_MODE_PATTERNS.some((pattern) => key.includes(pattern))) {
          return "mop";
        }
        if (SUCTION_MODE_PATTERNS.some((pattern) => key.includes(pattern))) {
          return "suction";
        }
        return "unknown";
      }
      _isSharedSmartMode(value) {
        const key = normalizeTextKey(value);
        return SHARED_SMART_MODE_PATTERNS.some((pattern) => key.includes(pattern));
      }
      _getFanPresets(state) {
        const configuredPresets = Array.isArray(this._config?.fan_presets) ? this._config.fan_presets : [];
        if (configuredPresets.length) {
          return configuredPresets;
        }
        if (Array.isArray(state?.attributes?.fan_speed_list)) {
          return state.attributes.fan_speed_list.map((item) => String(item || "").trim()).filter(Boolean);
        }
        return [];
      }
      _getModeDescriptor(kind, state) {
        const explicitEntity = kind === "mop" ? this._config?.mop_select_entity : this._config?.suction_select_entity;
        const selectEntity = explicitEntity || this._guessRelatedSelectEntity(kind);
        const selectDescriptor = this._getSelectOptions(selectEntity);
        if (selectDescriptor.entityId && selectDescriptor.options.length) {
          const visibleOptions = selectDescriptor.options.filter((option) => !this._isModeHidden(kind, option));
          if (!visibleOptions.length) {
            return null;
          }
          return {
            current: selectDescriptor.value,
            kind,
            label: this._getModeDescriptorLabel(kind),
            options: visibleOptions,
            service: "select",
            target: selectDescriptor.entityId
          };
        }
        const rawPresets = this._getFanPresets(state);
        if (!rawPresets.length) {
          return null;
        }
        const options = rawPresets.filter((option) => {
          const optionKind = this._categorizeModeOption(option);
          const isSharedSmartMode = this._isSharedSmartMode(option);
          if (kind === "mop") {
            return optionKind === "mop" || isSharedSmartMode;
          }
          return optionKind !== "mop" || isSharedSmartMode;
        }).filter((option) => !this._isModeHidden(kind, option));
        if (!options.length) {
          return null;
        }
        return {
          current: this._getCurrentFanSpeed(state),
          kind,
          label: this._getModeDescriptorLabel(kind),
          options,
          service: "fan",
          target: this._config.entity
        };
      }
      _getVisibleModeDescriptors(state) {
        const modeControlsEnabled = this._config?.show_mode_controls !== false && this._config?.show_fan_presets !== false;
        if (!modeControlsEnabled) {
          return [];
        }
        return [
          this._getModeDescriptor("suction", state),
          this._getModeDescriptor("mop", state)
        ].filter((mode) => mode !== null);
      }
      _getActiveModeDescriptor(state, panelKind = this._activeModePanel) {
        return this._getVisibleModeDescriptors(state).find((mode) => mode.kind === panelKind) || null;
      }
      _getModePanelMaxHeight(descriptors) {
        const maxOptions = Array.isArray(descriptors) ? descriptors.reduce((maxValue, descriptor) => Math.max(maxValue, descriptor?.options?.length || 0), 0) : 0;
        return clamp(84 + maxOptions * 52, 220, 560);
      }
      _getModePanelMarkup(panelKind, state = this._getState()) {
        const descriptor = this._getActiveModeDescriptor(state, panelKind);
        if (!descriptor) {
          return "";
        }
        const activeModeDisplayValue = this._getOptimisticModeValue(
          descriptor.kind,
          descriptor.current,
          descriptor.options
        );
        return `
      <div class="vacuum-card__presets vacuum-card__mode-panel">
        ${descriptor.options.map((option) => `
            <button
              class="vacuum-card__preset ${normalizeTextKey(option) === normalizeTextKey(activeModeDisplayValue) ? "vacuum-card__preset--active" : ""}"
              type="button"
              data-vacuum-action="${descriptor.service === "select" ? "select" : "fan"}"
              ${descriptor.service === "select" ? `data-target-entity="${escapeHtml(descriptor.target)}"` : ""}
              data-mode-kind="${escapeHtml(descriptor.kind)}"
              data-value="${escapeHtml(option)}"
            >
              ${escapeHtml(humanizeModeLabel(option, descriptor.kind, this._hass, this._config?.language ?? "auto"))}
            </button>
          `).join("")}
      </div>
    `;
      }
      _getRoomPanelMarkup(state = this._getState()) {
        const roomMappings = this._getRoomMappings(state);
        if (!(this._roomPanelOpen && roomMappings.length)) {
          return "";
        }
        return `
      <div class="vacuum-card__room-panel">
        ${roomMappings.map((room) => `
            <button
              class="vacuum-card__preset ${this._selectedCleaningAreas.includes(room.cleaningAreaId) ? "vacuum-card__preset--active" : ""}"
              type="button"
              data-vacuum-action="toggle-room"
              data-cleaning-area-id="${escapeHtml(room.cleaningAreaId)}"
            >
              ${escapeHtml(room.name)}
            </button>
          `).join("")}
      </div>
    `;
      }
      _getPanelMarkup(panelKey, state = this._getState()) {
        if (panelKey === "room") {
          return this._getRoomPanelMarkup(state);
        }
        if (panelKey === "suction" || panelKey === "mop") {
          return this._getModePanelMarkup(panelKey, state);
        }
        return "";
      }
      _setPanelToggleButtonsState(panelKey) {
        this.shadowRoot?.querySelectorAll('[data-vacuum-action="toggle-mode-panel"]').forEach((button) => {
          if (!(button instanceof HTMLElement)) {
            return;
          }
          const isActive = (button.dataset.modeKind || "") === panelKey;
          button.classList.toggle("vacuum-card__mode-toggle--active", isActive);
          button.classList.toggle("vacuum-card__control--active", isActive);
        });
        this.shadowRoot?.querySelectorAll('[data-vacuum-action="toggle-room-panel"]').forEach((button) => {
          if (!(button instanceof HTMLElement)) {
            return;
          }
          const isActive = panelKey === "room";
          button.classList.toggle("vacuum-card__control--active", isActive);
        });
      }
      _setModePanelActiveSelection(modeKind, value) {
        const panelShell = this.shadowRoot?.querySelector(".vacuum-card__panel-shell");
        if (!(panelShell instanceof HTMLElement) || panelShell.dataset.panelKey !== String(modeKind || "")) {
          return;
        }
        panelShell.querySelectorAll(".vacuum-card__preset").forEach((button) => {
          if (!(button instanceof HTMLElement)) {
            return;
          }
          const isActive = normalizeTextKey(button.dataset.value || "") === normalizeTextKey(value);
          button.classList.toggle("vacuum-card__preset--active", isActive);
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
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      _waitForPanelAnimation(panel, callback, delay) {
        waitForViewPanelAnimation(this._panelWork, panel, callback, delay);
      }
      _setVisiblePanelKey(panelKey, state = this._getState()) {
        this._cancelPanelAnimations();
        const generation = this._panelWork.generation;
        const nextPanelKey = panelKey === "room" ? this._canSelectRooms(state) ? "room" : "" : this._getActiveModeDescriptor(state, panelKey)?.kind || "";
        this._activeModePanel = nextPanelKey === "suction" || nextPanelKey === "mop" ? nextPanelKey : null;
        this._roomPanelOpen = nextPanelKey === "room";
        const animations = this._getAnimationSettings();
        const panelsHost = this.shadowRoot?.querySelector(".vacuum-card__panels");
        const panelMarkup = nextPanelKey ? this._getPanelMarkup(nextPanelKey, state) : "";
        this._setPanelToggleButtonsState(nextPanelKey);
        if (!panelsHost || !(panelsHost instanceof HTMLElement) || !state) {
          this._render();
          this._notifyLayoutChange();
          return;
        }
        const existingPanel = panelsHost.querySelector(".vacuum-card__panel-shell");
        if (!animations.enabled) {
          if (existingPanel instanceof HTMLElement) {
            existingPanel.remove();
          }
          if (panelMarkup) {
            const panelNode = createMarkupElement(`
          <div class="vacuum-card__panel-shell" data-panel-key="${nextPanelKey}">
            <div class="vacuum-card__panel-inner">
              ${panelMarkup}
            </div>
          </div>
        `);
            if (panelNode instanceof HTMLElement) {
              panelsHost.replaceChildren(panelNode);
              this._notifyLayoutChange();
              return;
            }
          }
          panelsHost.replaceChildren();
          this._notifyLayoutChange();
          return;
        }
        const removePanel = (panel, onDone = null) => {
          if (!(panel instanceof HTMLElement)) {
            if (typeof onDone === "function") {
              onDone();
            }
            return;
          }
          panel.classList.remove("vacuum-card__panel-shell--entering");
          panel.classList.add("vacuum-card__panel-shell--leaving");
          const finalizeRemoval = () => {
            if (generation !== this._panelWork.generation || !this.isConnected || !panelsHost.isConnected) return;
            if (panel.isConnected) {
              panel.remove();
            }
            this._notifyLayoutChange();
            if (typeof onDone === "function") {
              onDone();
            }
          };
          this._waitForPanelAnimation(panel, finalizeRemoval, animations.panelDuration + 80);
        };
        const appendPanel = () => {
          if (generation !== this._panelWork.generation || !this.isConnected || !panelsHost.isConnected) return;
          if (!panelMarkup) {
            panelsHost.replaceChildren();
            this._notifyLayoutChange();
            return;
          }
          const panelNode = createMarkupElement(`
        <div class="vacuum-card__panel-shell vacuum-card__panel-shell--entering" data-panel-key="${nextPanelKey}">
          <div class="vacuum-card__panel-inner">
            ${panelMarkup}
          </div>
        </div>
      `);
          if (!(panelNode instanceof HTMLElement)) {
            this._render();
            return;
          }
          panelsHost.replaceChildren(panelNode);
          this._notifyLayoutChange();
          this._scheduleLayoutRefresh(animations.panelDuration + 120);
          const finalizeEnter = () => {
            if (panelNode.isConnected) {
              panelNode.classList.remove("vacuum-card__panel-shell--entering");
            }
          };
          this._waitForPanelAnimation(panelNode, finalizeEnter, animations.panelDuration + 80);
        };
        if (!nextPanelKey) {
          if (existingPanel instanceof HTMLElement) {
            removePanel(existingPanel, () => {
              panelsHost.replaceChildren();
            });
          } else {
            panelsHost.replaceChildren();
            this._notifyLayoutChange();
          }
          return;
        }
        if (!panelMarkup) {
          if (existingPanel instanceof HTMLElement) {
            removePanel(existingPanel, () => {
              panelsHost.replaceChildren();
            });
          } else {
            panelsHost.replaceChildren();
            this._notifyLayoutChange();
          }
          return;
        }
        const existingPanelKey = existingPanel instanceof HTMLElement ? existingPanel.dataset.panelKey || "" : "";
        if (existingPanel instanceof HTMLElement && existingPanelKey === nextPanelKey) {
          if (existingPanel.classList.contains("vacuum-card__panel-shell--leaving")) {
            existingPanel.remove();
          } else {
            const panelInner = existingPanel.querySelector(".vacuum-card__panel-inner");
            if (panelInner instanceof HTMLElement) {
              panelInner.innerHTML = panelMarkup;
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
      _isCleaning(state) {
        return this._matchesActivity(state, [
          "cleaning",
          "segment_cleaning",
          "segment_clean",
          "room_cleaning",
          "room_clean",
          "zone_cleaning",
          "zone_clean",
          "clean_area",
          "clean_zone",
          "clean_room",
          "spot_cleaning",
          "vacuuming",
          "limpiando"
        ]);
      }
      _isGoingToWashMops(state) {
        return this._matchesActivity(state, [
          "going_to_wash_the_mop",
          "going_to_wash_mop",
          "go_to_wash_mop",
          "go_wash_mop",
          "returning_to_wash_mop",
          "heading_to_wash_mop"
        ]);
      }
      _isWashingMops(state) {
        return this._matchesActivity(state, [
          "washing",
          "wash_mop",
          "washmop",
          "mop_wash",
          "mopwash",
          "washing_mop",
          "clean_mop",
          "mop_clean",
          "lavando_mopas",
          "lavando_mopa",
          "lavado_mopa",
          "washing_pads",
          "rinse_mop",
          "wash_the_mop",
          "washing_the_mop",
          "mop_rinsing",
          "rinsing_mop"
        ]);
      }
      _isDryingMops(state) {
        return this._matchesActivity(state, [
          "drying",
          "dry_mop",
          "mop_dry",
          "drying_mop",
          "drying_the_mop",
          "air_dry",
          "secando",
          "secado_mopa",
          "secando_mopas"
        ]);
      }
      _isAutoEmptying(state) {
        const keywords = [
          "emptying",
          "self_emptying",
          "selfemptying",
          "auto_empty",
          "autoempty",
          "dust_empty",
          "collecting_dust",
          "dock_empty",
          "autovaciando",
          "auto_vaciado",
          "vaciando"
        ];
        const reportedKey = this._getReportedStateKey(state);
        if (keywords.some((keyword) => reportedKey.includes(normalizeTextKey(keyword)))) {
          return true;
        }
        const activeTokens = this._getActiveTaskTokens(state);
        return keywords.some((keyword) => activeTokens.includes(normalizeTextKey(keyword)));
      }
      _isPaused(state) {
        return this._matchesActivity(state, [
          "paused",
          "pause",
          "pausado"
        ]);
      }
      _isReturning(state) {
        return this._matchesActivity(state, [
          "returning",
          "return_to_base",
          "returning_home",
          "volviendo"
        ]);
      }
      _isDocked(state) {
        return this._matchesActivity(state, [
          "docked",
          "charging",
          "charging_completed",
          "en_base",
          "base"
        ]);
      }
      _isActive(state) {
        return this._isCleaning(state) || this._isPaused(state) || this._isReturning(state) || this._isWashingMops(state) || this._isDryingMops(state) || this._isAutoEmptying(state);
      }
      _shouldTintCard(state) {
        const reportedStateKey = this._getReportedStateKey(state);
        if (this._hasVacuumError()) {
          return true;
        }
        if (!reportedStateKey || ["unknown", "unavailable"].includes(reportedStateKey)) {
          return false;
        }
        if (this._isDocked(state)) {
          return false;
        }
        return true;
      }
      _getAccentColor(state) {
        const styles = getSafeStyles(this._config?.styles);
        if (state?.state === "error" || this._hasVacuumError()) {
          return styles.icon.error_color;
        }
        if (this._isWashingMops(state)) {
          return styles.icon.washing_color || "#5aa7ff";
        }
        if (this._isDryingMops(state)) {
          return styles.icon.drying_color || "#f1c24c";
        }
        if (this._isAutoEmptying(state)) {
          return styles.icon.emptying_color || "#9b6b4a";
        }
        if (this._isReturning(state)) {
          return styles.icon.returning_color;
        }
        if (this._isCleaning(state) || this._isPaused(state)) {
          return styles.icon.active_color;
        }
        return styles.icon.docked_color;
      }
      _callService(service, data = {}) {
        if (!this._hass || !this._config?.entity) {
          return;
        }
        invokeHassService(this, this._hass, "vacuum", service, {
          entity_id: this._config.entity,
          ...data
        });
      }
      _callSelectOption(entityId, option) {
        if (!this._hass || !entityId || !option) {
          return;
        }
        invokeHassService(this, this._hass, "select", "select_option", {
          entity_id: entityId,
          option
        });
      }
      _findMatchingModeOption(options, value) {
        const expectedKey = normalizeTextKey(value);
        if (!expectedKey || !Array.isArray(options)) {
          return "";
        }
        return options.find((option) => normalizeTextKey(option) === expectedKey) || "";
      }
      _findSharedSmartOption(options) {
        return Array.isArray(options) ? options.find((option) => this._isSharedSmartMode(option)) || "" : "";
      }
      _getModeFallbackCandidates(kind) {
        return kind === "mop" ? ["off", "low", "medium", "high", "deep", "standard", "normal", "custom"] : ["balanced", "standard", "normal", "quiet", "silent", "gentle", "turbo", "max", "strong", "custom"];
      }
      _getModeFallbackOption(kind, descriptor) {
        if (!descriptor?.options?.length) {
          return "";
        }
        const remembered = this._findMatchingModeOption(
          descriptor.options,
          this._lastNonSmartModeSelection[kind]
        );
        if (remembered && !this._isSharedSmartMode(remembered)) {
          return remembered;
        }
        const normalizedOptions = descriptor.options.map((option) => ({
          key: normalizeTextKey(option),
          value: option
        }));
        for (const candidate of this._getModeFallbackCandidates(kind)) {
          const exactMatch = normalizedOptions.find((option) => option.key === candidate);
          if (exactMatch && !this._isSharedSmartMode(exactMatch.value)) {
            return exactMatch.value;
          }
        }
        const firstNonSmart = descriptor.options.find((option) => !this._isSharedSmartMode(option));
        return firstNonSmart || "";
      }
      _clearPendingModeSelection(kind) {
        if (!isModeKind(kind)) {
          return false;
        }
        if (this._pendingModeSelectionTimers[kind]) {
          window.clearTimeout(this._pendingModeSelectionTimers[kind]);
          this._pendingModeSelectionTimers[kind] = 0;
        }
        if (!this._pendingModeSelection[kind]) {
          return false;
        }
        this._pendingModeSelection[kind] = "";
        return true;
      }
      _setPendingModeSelection(kind, value) {
        if (!isModeKind(kind)) {
          return;
        }
        this._clearPendingModeSelection(kind);
        this._pendingModeSelection[kind] = String(value || "").trim();
        if (!this._pendingModeSelection[kind]) {
          return;
        }
        const done = () => {
          this._pendingModeSelectionTimers[kind] = 0;
          if (!this.isConnected || !this._pendingModeSelection[kind]) {
            return;
          }
          this._pendingModeSelection[kind] = "";
          this._render();
        };
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        if (typeof schedule === "function") {
          this._pendingModeSelectionTimers[kind] = schedule(this, done, 2500);
        } else {
          this._pendingModeSelectionTimers[kind] = window.setTimeout(done, 2500);
        }
      }
      _syncPendingModeSelections(state = this._getState()) {
        let didChange = false;
        modeKinds.forEach((kind) => {
          const pendingValue = this._pendingModeSelection[kind];
          if (!pendingValue) {
            return;
          }
          const descriptor = this._getModeDescriptor(kind, state);
          if (!descriptor?.current) {
            return;
          }
          if (normalizeTextKey(descriptor.current) === normalizeTextKey(pendingValue)) {
            didChange = this._clearPendingModeSelection(kind) || didChange;
          }
        });
        return didChange;
      }
      _getOptimisticModeValue(kind, currentValue, options = []) {
        const pendingValue = this._pendingModeSelection?.[kind];
        if (!pendingValue) {
          return currentValue;
        }
        const matchedOption = Array.isArray(options) ? options.find((option) => normalizeTextKey(option) === normalizeTextKey(pendingValue)) : "";
        return matchedOption || currentValue;
      }
      _rememberNonSmartModeSelection(kind, value) {
        if (!isModeKind(kind) || !value || this._isSharedSmartMode(value)) {
          return;
        }
        this._lastNonSmartModeSelection[kind] = value;
      }
      _syncRememberedModeSelections(state) {
        modeKinds.forEach((kind) => {
          const descriptor = this._getModeDescriptor(kind, state);
          if (descriptor?.current && !this._isSharedSmartMode(descriptor.current)) {
            this._rememberNonSmartModeSelection(kind, descriptor.current);
          }
        });
      }
      _applyLinkedSmartModeSelection(kind, value, state) {
        if (!isModeKind(kind)) return;
        const descriptor = this._getModeDescriptor(kind, state);
        const otherKind = kind === "mop" ? "suction" : "mop";
        const otherDescriptor = this._getModeDescriptor(otherKind, state);
        if (descriptor?.service === "select" && descriptor.target && value) {
          this._callSelectOption(descriptor.target, value);
        } else if (descriptor?.service === "fan" && value) {
          this._callService("set_fan_speed", {
            fan_speed: value
          });
          return;
        }
        if (!descriptor || !otherDescriptor || otherDescriptor.service !== "select" || !otherDescriptor.target) {
          return;
        }
        if (otherDescriptor.target === descriptor.target) {
          return;
        }
        if (this._isSharedSmartMode(value)) {
          const sharedSmartOption = this._findSharedSmartOption(otherDescriptor.options);
          if (sharedSmartOption && normalizeTextKey(sharedSmartOption) !== normalizeTextKey(otherDescriptor.current)) {
            this._callSelectOption(otherDescriptor.target, sharedSmartOption);
          }
          return;
        }
        if (!this._isSharedSmartMode(otherDescriptor.current)) {
          return;
        }
        const fallbackOption = this._getModeFallbackOption(otherKind, otherDescriptor);
        if (fallbackOption && normalizeTextKey(fallbackOption) !== normalizeTextKey(otherDescriptor.current)) {
          this._callSelectOption(otherDescriptor.target, fallbackOption);
        }
      }
      _runPrimaryAction(state) {
        const roomMappings = this._getRoomMappings(state);
        if (this._roomPanelOpen && this._canSelectRooms(state, roomMappings) && this._runAreaCleaning(roomMappings)) {
          this._roomPanelOpen = false;
          return;
        }
        if (this._shouldUsePausePrimary(state)) {
          this._callService("pause");
          return;
        }
        this._callService("start");
      }
      _shouldUsePausePrimary(state) {
        const reportedStateKey = this._getReportedStateKey(state);
        if (this._hasVacuumError() || !reportedStateKey || ["unknown", "unavailable", "error"].includes(reportedStateKey)) {
          return false;
        }
        if (this._isDocked(state) || this._isPaused(state)) {
          return false;
        }
        return true;
      }
      _getControls(state) {
        const controls = [];
        const usePausePrimary = this._shouldUsePausePrimary(state);
        const roomMappings = this._getRoomMappings(state);
        controls.push({
          action: "primary",
          icon: usePausePrimary ? "mdi:pause" : "mdi:play",
          label: usePausePrimary ? "Pause" : "Start",
          active: usePausePrimary
        });
        if (this._config?.show_return_to_base !== false && state?.state !== "unavailable" && !this._isDocked(state)) {
          controls.push({
            action: "return_to_base",
            icon: "mdi:home-import-outline",
            label: "Base",
            active: this._isReturning(state)
          });
        }
        if (this._config?.show_stop !== false && (this._isCleaning(state) || this._isPaused(state) || this._isReturning(state))) {
          controls.push({
            action: "stop",
            icon: "mdi:stop",
            label: "Parar",
            active: false
          });
        }
        if (this._config?.show_locate !== false && state?.state !== "unavailable") {
          controls.push({
            action: "locate",
            icon: "mdi:crosshairs-gps",
            label: "Buscar",
            active: false
          });
        }
        if (this._canSelectRooms(state, roomMappings)) {
          controls.push({
            action: "toggle-room-panel",
            icon: "mdi:floor-plan",
            label: "Habitaciones",
            active: this._roomPanelOpen
          });
        }
        return controls.slice(0, 4);
      }
      _vacuumCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.vacuumCard;
        const enPack = window.NodaliaI18n?.strings?.("en")?.vacuumCard;
        const raw = (isObject(pack) ? pack[key] : void 0) ?? (isObject(enPack) ? enPack[key] : void 0);
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _renderEmptyState() {
        const title = escapeHtml(this._vacuumCardUi("emptyTitle", "Nodalia Vacuum Card"));
        const body = escapeHtml(
          this._vacuumCardUi("emptyBody", "Set `entity` to a `vacuum.*` entity to show this card.")
        );
        return `
      <ha-card class="vacuum-card vacuum-card--empty">
        <div class="vacuum-card__empty-title">${title}</div>
        <div class="vacuum-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _onShadowKeyDown(event) {
        if (!(event instanceof KeyboardEvent) || !["Enter", " "].includes(event.key)) return;
        const target = event.composedPath()[0];
        if (!(target instanceof HTMLElement) || target instanceof HTMLButtonElement) return;
        if (target.dataset.vacuumAction === "body_tap" || target.dataset.vacuumAction === "icon_tap") this._onShadowClick(event);
      }
      _onShadowClick(event) {
        const button = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.vacuumAction));
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const vacuumAction = button.dataset.vacuumAction;
        if ((vacuumAction === "body_tap" || vacuumAction === "icon_tap") && this._suppressNextVacuumTap) {
          this._suppressNextVacuumTap = false;
          return;
        }
        this._triggerHaptic();
        if (button instanceof HTMLButtonElement) {
          this._triggerButtonBounce(button);
        }
        const state = this._getState();
        this._syncRememberedModeSelections(state);
        switch (vacuumAction) {
          case "body_tap":
            this._runConfiguredCardTapAction(state, "body");
            break;
          case "icon_tap":
            this._runConfiguredCardTapAction(state, "icon");
            break;
          case "primary":
            this._runPrimaryAction(state);
            break;
          case "start":
            this._callService("start");
            break;
          case "pause":
            this._callService("pause");
            break;
          case "stop":
            this._callService("stop");
            break;
          case "return_to_base":
            this._callService("return_to_base");
            break;
          case "locate":
            this._callService("locate");
            break;
          case "toggle-mode-panel": {
            const modeKind = button.dataset.modeKind || "";
            const nextModeKind = this._activeModePanel === modeKind ? "" : modeKind;
            this._setVisiblePanelKey(nextModeKind, state);
            break;
          }
          case "toggle-room-panel":
            this._setVisiblePanelKey(this._roomPanelOpen ? "" : "room", state);
            break;
          case "toggle-room":
            if (button.dataset.cleaningAreaId) {
              this._toggleCleaningAreaSelection(button.dataset.cleaningAreaId);
            }
            this._render();
            break;
          case "fan":
            if (button.dataset.value) {
              this._setPendingModeSelection(button.dataset.modeKind || "suction", button.dataset.value);
              this._rememberNonSmartModeSelection(button.dataset.modeKind || "suction", button.dataset.value);
              this._setModePanelActiveSelection(button.dataset.modeKind || "suction", button.dataset.value);
              this._callService("set_fan_speed", {
                fan_speed: button.dataset.value
              });
            }
            break;
          case "select":
            if (button.dataset.targetEntity && button.dataset.value) {
              this._setPendingModeSelection(button.dataset.modeKind || "", button.dataset.value);
              this._rememberNonSmartModeSelection(button.dataset.modeKind || "", button.dataset.value);
              this._setModePanelActiveSelection(button.dataset.modeKind || "", button.dataset.value);
              this._applyLinkedSmartModeSelection(button.dataset.modeKind || "", button.dataset.value, state);
            }
            break;
          default:
            break;
        }
      }
      _render() {
        this._cancelPanelAnimations();
        if (!this.shadowRoot) {
          return;
        }
        if (!this._config) {
          this.shadowRoot.innerHTML = "";
          return;
        }
        const config = this._config;
        const styles = config.styles;
        const state = this._getState();
        if (!state) {
          this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
          }

          * {
            box-sizing: border-box;
          }

          .vacuum-card--empty {
            background: ${styles.card.background};
            border: ${styles.card.border};
            border-radius: ${styles.card.border_radius};
            box-shadow: ${styles.card.box_shadow};
            display: grid;
            gap: 6px;
            padding: ${styles.card.padding};
          }

          .vacuum-card__empty-title {
            color: var(--primary-text-color);
            font-size: 15px;
            font-weight: 700;
          }

          .vacuum-card__empty-text {
            color: var(--secondary-text-color);
            font-size: 13px;
            line-height: 1.5;
          }
        ${card_focus_default}
      </style>
        ${this._renderEmptyState()}
      `;
          return;
        }
        const title = this._getVacuumName(state);
        const icon = this._getVacuumIcon(state);
        const entityPicture = this._getEntityPicture(state);
        const stateLabel = this._getStateLabel(state);
        const showUnavailableBadge = isUnavailableState(state);
        const batteryLevel = this._getBatteryLevel(state);
        const availableModeDescriptors = this._getVisibleModeDescriptors(state);
        const isCompactLayout = this._isCompactLayout;
        const accentColor = this._getAccentColor(state);
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const animations = this._getAnimationSettings();
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const shouldAnimateActiveIcon = animations.enabled && animations.iconAnimation && this._isCleaning(state);
        const controls = this._getControls(state);
        const denseCompact = isCompactLayout;
        const visibleControls = denseCompact ? controls.filter((control) => ["primary", "locate", "return_to_base"].includes(control.action)).slice(0, 3) : controls;
        const visibleModeDescriptors = denseCompact ? [] : availableModeDescriptors;
        if (denseCompact) {
          this._activeModePanel = null;
          this._roomPanelOpen = false;
        }
        const isTintedState = this._shouldTintCard(state);
        const shouldDarkenBubbleIconGlyph = isTintedState && Boolean(window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor));
        const iconGlyphColor = isTintedState ? window.NodaliaBubbleContrast?.resolveBubbleIconGlyphColor?.(state, accentColor) || `color-mix(in srgb, ${accentColor} ${shouldDarkenBubbleIconGlyph ? 42 : 72}%, var(--primary-text-color))` : styles.icon.color;
        const roomMappings = this._getRoomMappings(state);
        const chips = [];
        const batteryChipColor = this._getBatteryColor(batteryLevel);
        const modePanelMaxHeight = this._getModePanelMaxHeight(availableModeDescriptors);
        const roomPanelMaxHeight = this._getRoomPanelMaxHeight(roomMappings);
        const batteryChipMarkup = config.show_battery_chip !== false && batteryLevel !== null ? `
        <span class="vacuum-card__chip vacuum-card__chip--battery">
          <ha-icon icon="mdi:battery"></ha-icon>
          <span>${batteryLevel}%</span>
        </span>
      ` : "";
        const cardBackground = isTintedState ? `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 52%, transparent 100%), ${styles.card.background}` : styles.card.background;
        const cardBorder = styles.card.border;
        const cardShadow = isTintedState ? `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)` : styles.card.box_shadow;
        if (config.show_state_chip !== false) {
          chips.push(`<span class="vacuum-card__chip vacuum-card__chip--state" title="${escapeHtml(stateLabel)}"><span class="vacuum-card__chip-label">${escapeHtml(stateLabel)}</span></span>`);
        }
        if (denseCompact && batteryChipMarkup) {
          chips.push(batteryChipMarkup);
        }
        if (this._activeModePanel && !availableModeDescriptors.some((mode) => mode.kind === this._activeModePanel)) {
          this._activeModePanel = null;
        }
        if (this._roomPanelOpen && !this._canSelectRooms(state, roomMappings)) {
          this._roomPanelOpen = false;
        }
        this._sanitizeSelectedCleaningAreas(roomMappings);
        const activeModeDescriptor = availableModeDescriptors.find((mode) => mode.kind === this._activeModePanel) || null;
        const currentPanelKey = this._roomPanelOpen && roomMappings.length ? "room" : activeModeDescriptor?.kind || "";
        const currentPanelMarkup = currentPanelKey ? this._getPanelMarkup(currentPanelKey, state) : "";
        const panelShellMarkup = currentPanelMarkup ? `
        <div class="vacuum-card__panel-shell" data-panel-key="${escapeHtml(currentPanelKey)}">
          <div class="vacuum-card__panel-inner">
            ${currentPanelMarkup}
          </div>
        </div>
      ` : "";
        const showTitle = true;
        const headerBatteryMarkup = denseCompact ? "" : batteryChipMarkup;
        const showCopyBlock = showTitle || chips.length > 0 || Boolean(headerBatteryMarkup);
        const canRunBodyCardTap = this._canRunConfiguredCardTapAction("body") || this._canRunConfiguredCardHoldAction("body");
        const canRunIconCardTap = this._canRunConfiguredCardTapAction("icon") || this._canRunConfiguredCardHoldAction("icon");
        const iconTapEffective = this._effectiveVacuumTapAction("icon");
        const iconButtonLabel = iconTapEffective === "navigate" ? "Open robot view" : iconTapEffective === "more_info" ? "Show more information" : this._isCleaning(state) ? "Pause cleaning" : "Start cleaning";
        this.shadowRoot.innerHTML = `
        <style>
          :host {
          --vacuum-card-content-duration: ${animations.enabled ? clamp(Math.round(animations.panelDuration * 0.9), 180, 900) : 0}ms;
          align-self: start !important;
          display: block;
          height: fit-content !important;
          max-height: max-content;
          max-width: 100%;
          width: 100%;
        }

        * {
          box-sizing: border-box;
        }

        ha-card {
          --vacuum-card-panel-duration: ${animations.enabled ? animations.panelDuration : 0}ms;
          --vacuum-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --vacuum-card-panel-max-height: ${Math.max(modePanelMaxHeight, roomPanelMaxHeight)}px;
          align-content: start;
          background: ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          container-type: inline-size;
          display: grid;
          gap: ${styles.card.gap};
          height: fit-content !important;
          min-width: 0;
          overflow: hidden;
          padding: ${styles.card.padding};
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        ha-card::before {
          background: ${isTintedState ? "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)" : "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)"};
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
          opacity: ${isTintedState ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          transition: opacity 180ms ease;
          z-index: 0;
        }

        .vacuum-card {
          color: var(--primary-text-color);
          display: grid;
          gap: ${styles.card.gap};
          min-width: 0;
          position: relative;
          z-index: 1;
        }

        .vacuum-card--entering {
          animation: vacuum-card-fade-up var(--vacuum-card-content-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .vacuum-card__icon-button,
        .vacuum-card__control,
        .vacuum-card__preset {
          transform: translateZ(0);
          transform-origin: center;
        }

        :is(.vacuum-card__icon-button, .vacuum-card__control, .vacuum-card__preset):active:not(:disabled),
        :is(.vacuum-card__icon-button, .vacuum-card__control, .vacuum-card__preset).is-pressing:not(:disabled) {
          animation: vacuum-card-button-bounce var(--vacuum-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .vacuum-card__header {
          align-items: start;
          display: grid;
          gap: ${styles.card.gap};
          grid-template-columns: auto minmax(0, 1fr);
          min-width: 0;
          position: relative;
        }

        .vacuum-card--compact .vacuum-card__header {
          grid-template-columns: auto minmax(0, 1fr);
          text-align: start;
        }

        .vacuum-card--compact .vacuum-card__copy {
          justify-items: start;
          min-width: 0;
        }

        .vacuum-card--compact .vacuum-card__chips {
          justify-content: flex-start;
        }

        .vacuum-card__icon-button {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${isTintedState ? `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))` : "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"};
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          color: ${iconGlyphColor};
          cursor: pointer;
          display: inline-flex;
          height: ${styles.icon.size};
          justify-content: center;
          line-height: 0;
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease, color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
          width: ${styles.icon.size};
        }

        .vacuum-card__icon-button > ha-icon {
          --mdc-icon-size: calc(${styles.icon.size} * 0.46);
          color: ${iconGlyphColor};
          display: inline-flex;
          height: calc(${styles.icon.size} * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          backface-visibility: hidden;
          transform: translate3d(-50%, -50%, 0);
          transform-origin: 50% 70%;
          width: calc(${styles.icon.size} * 0.46);
        }

        .vacuum-card__icon-button--active-motion > ha-icon {
          animation: vacuum-card-icon-sweep 1.45s ease-in-out infinite;
          transform-origin: 50% 70%;
        }

        .vacuum-card__picture {
          border-radius: inherit;
          height: 100%;
          inset: 0;
          object-fit: cover;
          pointer-events: none;
          position: absolute;
          width: 100%;
        }

        .vacuum-card__unavailable-badge {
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

        .vacuum-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .vacuum-card__copy {
          display: grid;
          gap: 8px;
          min-width: 0;
        }

        .vacuum-card__headline {
          align-items: center;
          display: grid;
          gap: 8px;
          grid-template-columns: minmax(0, 1fr) auto;
          min-width: 0;
        }

        .vacuum-card__headline-fill {
          min-width: 0;
        }

        .vacuum-card__header-meta {
          align-items: center;
          display: flex;
          flex-shrink: 0;
          justify-content: flex-end;
        }

        .vacuum-card__title {
          font-size: ${styles.title_size};
          font-weight: 700;
          letter-spacing: -0.015em;
          line-height: 1.18;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        @container (max-width: 225px) {
          .vacuum-card {
            gap: 9px;
            padding: 11px 12px;
          }
          .vacuum-card__hero {
            gap: 9px;
            grid-template-columns: 34px minmax(0, 1fr);
          }
          .vacuum-card__icon {
            height: 34px;
            width: 34px;
          }
          .vacuum-card__title {
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            display: -webkit-box;
            font-size: clamp(11px, 5.8cqi, 12.5px);
            font-weight: 650;
            line-height: 1.18;
            white-space: normal;
          }
        }

        .vacuum-card__chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          max-width: 100%;
          min-width: 0;
        }

        .vacuum-card__chip {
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

        .vacuum-card__chip-label {
          display: block;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .vacuum-card__chip--state {
          color: var(--primary-text-color);
        }

        .vacuum-card__chip--battery {
          background: color-mix(in srgb, ${batteryChipColor} 16%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, ${batteryChipColor} 38%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          color: ${batteryChipColor};
          flex-shrink: 0;
          gap: 6px;
        }

        .vacuum-card__chip--battery ha-icon {
          --mdc-icon-size: 13px;
          display: inline-flex;
          height: 13px;
          width: 13px;
        }

        .vacuum-card__controls-group {
          display: grid;
          gap: 0;
          min-width: 0;
        }

        .vacuum-card__controls-inner {
          display: grid;
          gap: 0;
          min-width: 0;
        }

        .vacuum-card__controls {
          align-items: center;
          background: transparent;
          border-radius: 999px;
          display: inline-flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          justify-self: center;
          margin: 0 auto;
          padding: 0;
          width: fit-content;
        }

        .vacuum-card--compact .vacuum-card__controls {
          justify-content: center;
        }

        .vacuum-card--dense {
          gap: 8px;
        }

        .vacuum-card--dense .vacuum-card__header {
          align-items: center;
          gap: 10px;
        }

        .vacuum-card--dense .vacuum-card__icon-button {
          height: 40px;
          width: 40px;
        }

        .vacuum-card--dense .vacuum-card__icon-button > ha-icon {
          --mdc-icon-size: 18px;
          height: 18px;
          width: 18px;
        }

        .vacuum-card--dense .vacuum-card__headline {
          grid-template-columns: minmax(0, 1fr);
        }

        .vacuum-card--dense .vacuum-card__title {
          font-size: 13px;
          letter-spacing: -0.015em;
        }

        .vacuum-card--dense .vacuum-card__chips {
          gap: 6px;
        }

        .vacuum-card--dense .vacuum-card__controls-group,
        .vacuum-card--dense .vacuum-card__controls-inner {
          min-height: 0;
        }

        .vacuum-card--dense .vacuum-card__controls {
          background: transparent;
          display: inline-flex;
          flex-wrap: nowrap;
          gap: 10px;
          justify-content: center;
          padding: 0;
          width: fit-content;
        }

        .vacuum-card--dense .vacuum-card__control {
          flex: 0 0 auto;
          height: 36px;
          min-width: 36px;
          width: 36px;
        }

        .vacuum-card--dense .vacuum-card__control ha-icon {
          --mdc-icon-size: 16px;
          height: 16px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 16px;
        }

        .vacuum-card--dense .vacuum-card__chip {
          font-size: 10px;
          height: 20px;
          padding: 0 7px;
        }

        ha-card:has(.vacuum-card--dense) {
          gap: 8px;
          padding: 12px;
        }

        .vacuum-card__control {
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
          place-content: center;
          place-items: center;
          position: relative;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: ${styles.control.size};
        }

        .vacuum-card__control:hover {
          transform: translateY(-1px);
        }

        .vacuum-card__control--active {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color: ${styles.control.accent_color};
        }

        .vacuum-card__control ha-icon {
          --mdc-icon-size: calc(${styles.control.size} * 0.46);
          align-items: center;
          display: inline-flex;
          flex: 0 0 auto;
          height: calc(${styles.control.size} * 0.46);
          justify-content: center;
          line-height: 0;
          margin: 0;
          padding: 0;
          pointer-events: none;
          width: calc(${styles.control.size} * 0.46);
        }

        .vacuum-card__control ha-svg-icon {
          align-items: center;
          display: inline-flex;
          height: 100%;
          justify-content: center;
          line-height: 0;
          width: 100%;
        }

        .vacuum-card__control ha-icon svg,
        .vacuum-card__control ha-svg-icon svg {
          display: block;
          margin: 0 auto;
        }

        .vacuum-card__presets {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          min-width: 0;
        }

        .vacuum-card__room-panel {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-top: 8px;
          min-width: 0;
        }

        .vacuum-card__mode-toggle {
          color: var(--primary-text-color);
        }

        .vacuum-card__mode-toggle--active {
          background: color-mix(in srgb, ${accentColor} 18%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, ${accentColor} 42%, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
          color: var(--primary-text-color);
        }

        .vacuum-card__mode-toggle ha-icon {
          --mdc-icon-size: calc(${styles.control.size} * 0.42);
        }

        .vacuum-card__preset {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          color: var(--secondary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: ${styles.chip_font_size};
          font-weight: 700;
          height: ${styles.chip_height};
          justify-content: center;
          margin: 0;
          max-width: 100%;
          min-width: 0;
          padding: ${styles.chip_padding};
          white-space: nowrap;
        }

        .vacuum-card__preset--active {
          background: color-mix(in srgb, ${accentColor} 18%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, ${accentColor} 42%, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
          color: var(--primary-text-color);
        }

        .vacuum-card__mode-panel {
          margin-top: 8px;
        }

        .vacuum-card__panels {
          display: grid;
          min-width: 0;
        }

        .vacuum-card__panel-shell {
          backface-visibility: hidden;
          min-width: 0;
          overflow: hidden;
          transform-origin: top center;
          width: 100%;
        }

        .vacuum-card__panel-inner {
          backface-visibility: hidden;
          display: grid;
          min-width: 0;
          padding: 4px;
        }

        .vacuum-card__panel-shell--entering {
          animation: vacuum-card-panel-shell-in var(--vacuum-card-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .vacuum-card__panel-shell--entering .vacuum-card__panel-inner {
          animation: vacuum-card-panel-content-in var(--vacuum-card-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .vacuum-card__panel-shell--leaving {
          animation: vacuum-card-panel-shell-out var(--vacuum-card-panel-duration) cubic-bezier(0.36, 0, 0.2, 1) both;
          pointer-events: none;
        }

        .vacuum-card__panel-shell--leaving .vacuum-card__panel-inner {
          animation: vacuum-card-panel-content-out var(--vacuum-card-panel-duration) cubic-bezier(0.36, 0, 0.2, 1) both;
        }

        @keyframes vacuum-card-button-bounce {
          0% { transform: scale(1); }
          36% { transform: scale(0.935); }
          72% { transform: scale(1.022); }
          100% { transform: scale(1); }
        }

        @keyframes vacuum-card-icon-sweep {
          0%, 100% {
            transform: translate(-50%, -50%) rotate(-5.5deg) translateX(-1.5px);
          }
          50% {
            transform: translate(-50%, -50%) rotate(5.5deg) translateX(1.5px);
          }
        }

        @keyframes vacuum-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes vacuum-card-panel-shell-in {
          0% {
            max-height: 0;
            opacity: 0;
          }
          100% {
            max-height: var(--vacuum-card-panel-max-height);
            opacity: 1;
          }
        }

        @keyframes vacuum-card-panel-shell-out {
          0% {
            max-height: var(--vacuum-card-panel-max-height);
            opacity: 1;
          }
          100% {
            max-height: 0;
            opacity: 0;
          }
        }

        @keyframes vacuum-card-panel-content-in {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes vacuum-card-panel-content-out {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -5px, 0) scale(0.985);
          }
        }

        ${animations.enabled ? "" : `
        ha-card,
        ha-card::before,
        .vacuum-card,
        .vacuum-card * {
          animation: none !important;
          transition: none !important;
        }
        `}

        @media (prefers-reduced-motion: reduce) {
          .vacuum-card__icon-button--active-motion > ha-icon {
            animation: none !important;
          }
        }

        .vacuum-card--compact .vacuum-card__presets {
          justify-content: center;
        }

        @media (max-width: 480px) {
          .vacuum-card__controls {
            gap: 8px;
          }

          .vacuum-card__header {
            gap: 10px;
            grid-template-columns: auto minmax(0, 1fr);
          }

          .vacuum-card__header-meta {
            justify-content: flex-end;
          }

          .vacuum-card__chip--battery {
            font-size: max(10px, calc(${styles.chip_font_size} - 1px));
            gap: 5px;
            height: max(22px, calc(${styles.chip_height} - 2px));
            padding: 0 8px;
          }

          .vacuum-card__chip--battery ha-icon {
            --mdc-icon-size: 12px;
            height: 12px;
            width: 12px;
          }
        }
      ${card_focus_default}
      </style>

      <ha-card ${canRunBodyCardTap ? 'data-vacuum-action="body_tap" data-nodalia-focus="card" role="button" tabindex="0"' : ""}>
        <div class="vacuum-card ${isCompactLayout ? "vacuum-card--compact" : ""} ${denseCompact ? "vacuum-card--dense" : ""} ${shouldAnimateEntrance ? "vacuum-card--entering" : ""}">
          <div class="vacuum-card__header">
            <button
              class="vacuum-card__icon-button ${shouldAnimateActiveIcon ? "vacuum-card__icon-button--active-motion" : ""}"
              type="button"
              ${canRunIconCardTap ? 'data-vacuum-action="icon_tap"' : ""}
              aria-label="${escapeHtml(iconButtonLabel)}"
            >
              ${entityPicture ? `<img class="vacuum-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="vacuum-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            ${showCopyBlock ? `
                  <div class="vacuum-card__copy">
                    <div class="vacuum-card__headline">
                      ${showTitle ? `<div class="vacuum-card__title">${escapeHtml(title)}</div>` : `<span class="vacuum-card__headline-fill"></span>`}
                      ${headerBatteryMarkup ? `<div class="vacuum-card__header-meta">${headerBatteryMarkup}</div>` : ""}
                    </div>
                    ${chips.length ? `<div class="vacuum-card__chips">${chips.join("")}</div>` : ""}
                  </div>
                ` : ""}
          </div>

          ${visibleControls.length || visibleModeDescriptors.length ? `
                <div class="vacuum-card__controls-group">
                  <div class="vacuum-card__controls-inner">
                    <div class="vacuum-card__controls">
                      ${visibleControls.map((control) => `
                          <button
                              class="vacuum-card__control ${control.active ? "vacuum-card__control--active" : ""}"
                              type="button"
                              data-vacuum-action="${escapeHtml(control.action)}"
                              aria-label="${escapeHtml(control.label)}"
                            >
                              <ha-icon icon="${escapeHtml(control.icon)}"></ha-icon>
                            </button>
                          `).join("")}
                      ${visibleModeDescriptors.map((mode) => `
                          <button
                            class="vacuum-card__control vacuum-card__mode-toggle ${activeModeDescriptor?.kind === mode.kind ? "vacuum-card__mode-toggle--active vacuum-card__control--active" : ""}"
                            type="button"
                            data-vacuum-action="toggle-mode-panel"
                            data-mode-kind="${escapeHtml(mode.kind)}"
                            aria-label="${escapeHtml(mode.label)}"
                          >
                            <ha-icon icon="${mode.kind === "mop" ? "mdi:waves" : "mdi:fan"}"></ha-icon>
                          </button>
                        `).join("")}
                    </div>
                  </div>
                </div>
              ` : ""}

          <div class="vacuum-card__panels">
            ${panelShellMarkup}
          </div>

        </div>
      </ha-card>
    `;
        if (shouldAnimateEntrance) {
          this._scheduleEntranceAnimationReset(clamp(Math.round(animations.panelDuration * 0.9), 180, 900) + 120);
        }
      }
    }
    _lazyNodaliaVacuumCard = NodaliaVacuumCard;
    return NodaliaVacuumCard;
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

  // src/cards/vacuum/vacuum-editor.ts
  var _lazyNodaliaVacuumCardEditor;
  function loadNodaliaVacuumCardEditor() {
    if (_lazyNodaliaVacuumCardEditor) {
      return _lazyNodaliaVacuumCardEditor;
    }
    class NodaliaVacuumCardEditor extends HTMLElement {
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
          (id) => id.startsWith("vacuum.") || id.startsWith("select.") || id.startsWith("sensor.")
        ) ?? "";
      }
      _buildEntityOptions(filterFn, currentValue = "") {
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).filter(([entityId, state]) => filterFn(entityId, state)).map(([entityId, state]) => {
          const friendlyName = String(state?.attributes?.friendly_name || "").trim();
          return {
            value: entityId,
            label: friendlyName || entityId,
            displayLabel: friendlyName && friendlyName !== entityId ? `${friendlyName} (${entityId})` : entityId
          };
        }).sort((left, right) => left.label.localeCompare(right.label, sortLoc, { sensitivity: "base" }) || left.value.localeCompare(right.value, sortLoc, { sensitivity: "base" }));
        if (currentValue && !options.some((option) => option.value === currentValue)) {
          options.unshift({
            value: currentValue,
            label: currentValue,
            displayLabel: currentValue
          });
        }
        return options;
      }
      _getVacuumEntityOptions() {
        return this._buildEntityOptions(
          (entityId) => entityId.startsWith("vacuum."),
          String(this._config?.entity || "").trim()
        );
      }
      _getSelectEntityOptions(field) {
        return this._buildEntityOptions(
          (entityId) => entityId.startsWith("select."),
          String(this._config?.[field] || "").trim()
        );
      }
      _getSensorEntityOptions(field) {
        return this._buildEntityOptions(
          (entityId) => entityId.startsWith("sensor."),
          String(this._config?.[field] || "").trim()
        );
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
          case "csv":
            return arrayFromCsv(input.value);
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
        const hass = this._hass;
        return window.NodaliaI18n.editorStr(hass, this._config?.language ?? "auto", s);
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
      _renderColorField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tColorCustom = this._editorLabel("ed.vacuum.custom_color");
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
      _getVacuumState() {
        return this._config?.entity ? this._hass?.states?.[this._config.entity] || null : null;
      }
      _getEditorSelectOptionsForMode(kind) {
        const explicitEntity = kind === "mop" ? this._config?.mop_select_entity : this._config?.suction_select_entity;
        const entityId = explicitEntity || this._guessRelatedSelectEntity(kind);
        const state = entityId ? this._hass?.states?.[entityId] || null : null;
        return Array.isArray(state?.attributes?.options) ? state.attributes.options.map((item) => String(item || "").trim()).filter(Boolean) : [];
      }
      _guessRelatedSelectEntity(kind) {
        if (!this._hass?.states || !this._config?.entity) {
          return "";
        }
        const objectId = normalizeTextKey(String(this._config.entity).split(".").slice(1).join("_"));
        if (!objectId) {
          return "";
        }
        const patterns = kind === "mop" ? ["mop", "water", "water_level", "water_volume", "scrub"] : ["fan_speed", "fan_power", "suction", "cleaning_mode"];
        const states = this._hass.states;
        const registry = isObject(this._hass.entities) ? this._hass.entities : {};
        const vacuumObjectIds = listVacuumObjectIds(states);
        const vacuumEntry = registry[this._config.entity];
        const vacuumDeviceId = isObject(vacuumEntry) && typeof vacuumEntry.device_id === "string" ? vacuumEntry.device_id : "";
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const candidates = Object.keys(states).filter((entityId) => entityId.startsWith("select.")).filter((entityId) => isHelperRelatedToConfiguredVacuum({
          candidateId: entityId,
          searchable: states[entityId]?.attributes?.friendly_name || "",
          isSameDevice: Boolean(vacuumDeviceId && isObject(registry[entityId]) && registry[entityId].device_id === vacuumDeviceId),
          objectId,
          vacuumObjectIds
        })).filter((entityId) => patterns.some((pattern) => entityId.includes(pattern))).sort((left, right) => left.localeCompare(right, sortLoc));
        return candidates[0] || "";
      }
      _categorizeModeOption(value) {
        const key = normalizeTextKey(value);
        if (MOP_MODE_PATTERNS.some((pattern) => key.includes(pattern))) {
          return "mop";
        }
        if (SUCTION_MODE_PATTERNS.some((pattern) => key.includes(pattern))) {
          return "suction";
        }
        return "unknown";
      }
      _isSharedSmartMode(value) {
        const key = normalizeTextKey(value);
        return SHARED_SMART_MODE_PATTERNS.some((pattern) => key.includes(pattern));
      }
      _getEditorFanPresets() {
        const configuredPresets = Array.isArray(this._config?.fan_presets) ? this._config.fan_presets : [];
        if (configuredPresets.length) {
          return configuredPresets;
        }
        const vacuumState = this._getVacuumState();
        return Array.isArray(vacuumState?.attributes?.fan_speed_list) ? vacuumState.attributes.fan_speed_list.map((item) => String(item || "").trim()).filter(Boolean) : [];
      }
      _getModeVisibilityOptions(kind) {
        const selectOptions = this._getEditorSelectOptionsForMode(kind);
        if (selectOptions.length) {
          return selectOptions;
        }
        const rawPresets = this._getEditorFanPresets();
        return rawPresets.filter((option) => {
          const optionKind = this._categorizeModeOption(option);
          const isSharedSmartMode = this._isSharedSmartMode(option);
          if (kind === "mop") {
            return optionKind === "mop" || isSharedSmartMode;
          }
          return optionKind !== "mop" || isSharedSmartMode;
        });
      }
      _getHiddenModeList(field) {
        const values = this._config[field];
        return Array.isArray(values) ? values.map((item) => String(item || "").trim()).filter(Boolean) : [];
      }
      _isModeVisible(field, value) {
        const expectedKey = normalizeTextKey(value);
        return !this._getHiddenModeList(field).some((item) => normalizeTextKey(item) === expectedKey);
      }
      _setModeVisibility(field, value, visible) {
        if (!["hidden_suction_modes", "hidden_mop_modes"].includes(field)) return;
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
      _renderModeVisibilityField(field, modeValue, kind) {
        const translatedLabel = humanizeModeLabel(modeValue, kind, this._hass, this._config?.language ?? "auto");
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
        const placeholderAttr = options.placeholder ? `data-placeholder="${escapeHtml(options.placeholder)}"` : "";
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="${escapeHtml(options.controlType || "entity")}"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          ${placeholderAttr}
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
      _mountEntityPicker(host, pickerOptions) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || pickerOptions.field || "entity";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || pickerOptions.placeholder || "";
        const domains = pickerOptions.includeDomains || [];
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          if (domains.length) {
            Object.assign(control, { includeDomains: domains });
            Object.assign(control, { entityFilter: pickerOptions.entityFilter || ((stateObj) => domains.some((d) => String(stateObj.entity_id || "").startsWith(`${d}.`))) });
          }
          Object.assign(control, { allowCustomEntity: true });
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          const entitySelector = domains.length === 1 ? { domain: domains[0] } : domains.length > 1 ? { domain: domains } : {};
          Object.assign(control, { selector: { entity: entitySelector } });
          if (placeholder) {
            control.setAttribute("label", placeholder);
          }
        } else {
          control = document.createElement("select");
          const emptyOption = document.createElement("option");
          emptyOption.value = "";
          emptyOption.textContent = placeholder || this._editorLabel("ed.vacuum.select_entity");
          control.appendChild(emptyOption);
          pickerOptions.getOptions(field).forEach((option) => {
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
      _mountVacuumEntityPicker(host) {
        this._mountEntityPicker(host, {
          includeDomains: ["vacuum"],
          entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("vacuum."),
          getOptions: () => this._getVacuumEntityOptions()
        });
      }
      _mountSelectEntityPicker(host) {
        this._mountEntityPicker(host, {
          includeDomains: ["select"],
          entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("select."),
          getOptions: (field) => this._getSelectEntityOptions(field)
        });
      }
      _mountSensorEntityPicker(host) {
        this._mountEntityPicker(host, {
          includeDomains: ["sensor"],
          entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("sensor."),
          getOptions: (field) => this._getSensorEntityOptions(field)
        });
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        const hapticStyle = haptics.style || "medium";
        const suctionModeVisibilityOptions = this._getModeVisibilityOptions("suction");
        const mopModeVisibilityOptions = this._getModeVisibilityOptions("mop");
        const phVacName = this._editorLabel("ed.vacuum.name_placeholder");
        const phFanPresets = this._editorLabel("ed.vacuum.fan_presets_placeholder");
        const tapActionVal = config.tap_action || "default";
        const iconTapSelectValue = String(config.icon_tap_action ?? "").trim();
        const showVacuumNavigatePath = normalizeTextKey(tapActionVal) === "navigate" || Boolean(iconTapSelectValue) && normalizeTextKey(iconTapSelectValue) === "navigate";
        const holdActionVal = config.hold_action || "none";
        const iconHoldSelectValue = String(config.icon_hold_action ?? "").trim();
        const holdBodyKey = normalizeTextKey(holdActionVal);
        const holdIconEffectiveRaw = iconHoldSelectValue || holdActionVal;
        const holdIconKey = normalizeTextKey(holdIconEffectiveRaw);
        const showVacuumHoldNavigateFields = holdBodyKey === "navigate" || holdIconKey === "navigate";
        const showVacuumIconHoldNavField = Boolean(iconHoldSelectValue) && holdIconKey === "navigate";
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
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.general_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderEntityPickerField("ed.vacuum.robot_entity", "entity", config.entity, {
          controlType: "vacuum-entity",
          fullWidth: true,
          placeholder: "vacuum.robot"
        })}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:robot-vacuum",
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: phVacName,
          fullWidth: true
        })}
            ${this._renderCheckboxField("ed.entity.show_entity_picture", "show_entity_picture", config.show_entity_picture === true)}
            ${this._renderTextField("ed.entity.entity_picture", "entity_picture", config.entity_picture, {
          placeholder: "/local/vacuum.png",
          fullWidth: true
        })}
            ${this._renderTextField(
          "ed.vacuum.fan_presets",
          "fan_presets",
          Array.isArray(config.fan_presets) ? config.fan_presets.join(", ") : "",
          {
            valueType: "csv",
            placeholder: phFanPresets,
            fullWidth: true
          }
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.light.tap_actions_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.tap_actions_section_hint"))}</div>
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
            { value: "default", label: "ed.vacuum.tap_default" },
            { value: "more-info", label: "ed.vacuum.tap_more_info" },
            { value: "navigate", label: "ed.vacuum.tap_navigate" },
            { value: "none", label: "ed.vacuum.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.light.card_tap_action",
          "tap_action",
          config.tap_action || "default",
          [
            { value: "default", label: "ed.vacuum.tap_default" },
            { value: "more-info", label: "ed.vacuum.tap_more_info" },
            { value: "navigate", label: "ed.vacuum.tap_navigate" },
            { value: "none", label: "ed.vacuum.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${showVacuumNavigatePath ? this._renderTextField("ed.vacuum.navigation_path", "tap_navigation_path", config.tap_navigation_path, {
          placeholder: "/lovelace/robot",
          fullWidth: true
        }) : ""}
            <div class="editor-section__hint editor-field--full" style="margin-top: 8px;">${escapeHtml(this._editorLabel("ed.vacuum.hold_actions_section_hint"))}</div>
            ${this._renderSelectField(
          "ed.light.icon_hold_action",
          "icon_hold_action",
          iconHoldSelectValue,
          [
            { value: "", label: "ed.entity.icon_hold_inherit" },
            { value: "default", label: "ed.vacuum.tap_default" },
            { value: "more-info", label: "ed.vacuum.tap_more_info" },
            { value: "navigate", label: "ed.vacuum.tap_navigate" },
            { value: "none", label: "ed.vacuum.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.light.card_hold_action",
          "hold_action",
          holdActionVal,
          [
            { value: "default", label: "ed.vacuum.tap_default" },
            { value: "more-info", label: "ed.vacuum.tap_more_info" },
            { value: "navigate", label: "ed.vacuum.tap_navigate" },
            { value: "none", label: "ed.vacuum.tap_none" }
          ],
          { fullWidth: true }
        )}
            ${showVacuumHoldNavigateFields ? `
                  ${this._renderTextField("ed.vacuum.hold_navigation_path", "hold_navigation_path", config.hold_navigation_path, {
          placeholder: "/lovelace/robot",
          fullWidth: true
        })}
                  ${showVacuumIconHoldNavField ? this._renderTextField(
          "ed.vacuum.icon_hold_navigation_path",
          "icon_hold_navigation_path",
          config.icon_hold_navigation_path,
          {
            placeholder: "/lovelace/robot",
            fullWidth: true
          }
        ) : ""}
                ` : ""}
          </div>

              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.aux_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.aux_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderEntityPickerField("ed.vacuum.state_sensor", "state_entity", config.state_entity, {
          controlType: "sensor-entity",
          placeholder: "sensor.robot_estado"
        })}
            ${this._renderEntityPickerField("ed.vacuum.error_sensor", "error_entity", config.error_entity, {
          controlType: "sensor-entity",
          placeholder: "sensor.robot_error"
        })}
            ${this._renderEntityPickerField("ed.vacuum.battery_sensor", "battery_entity", config.battery_entity, {
          controlType: "sensor-entity",
          placeholder: "sensor.robot_bateria"
        })}
            ${this._renderEntityPickerField("ed.vacuum.room_mapping_sensor", "room_mapping_entity", config.room_mapping_entity, {
          controlType: "sensor-entity",
          placeholder: "sensor.room_mapping"
        })}
            ${this._renderEntityPickerField("ed.vacuum.suction_select", "suction_select_entity", config.suction_select_entity, {
          controlType: "select-entity",
          placeholder: "select.robot_fan_speed"
        })}
            ${this._renderEntityPickerField("ed.vacuum.mop_select", "mop_select_entity", config.mop_select_entity, {
          controlType: "select-entity",
          placeholder: "select.robot_mop_mode"
        })}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.visibility_section_hint"))}</div>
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
            ${this._renderCheckboxField("ed.vacuum.show_state_chip", "show_state_chip", config.show_state_chip !== false)}
            ${this._renderCheckboxField("ed.vacuum.show_battery_chip", "show_battery_chip", config.show_battery_chip !== false)}
            ${this._renderCheckboxField("ed.vacuum.show_mode_controls", "show_mode_controls", config.show_mode_controls !== false)}
            ${this._renderCheckboxField("ed.vacuum.show_fan_presets", "show_fan_presets", config.show_fan_presets !== false)}
            ${this._renderCheckboxField("ed.vacuum.show_return_base", "show_return_to_base", config.show_return_to_base !== false)}
            ${this._renderCheckboxField("ed.vacuum.show_stop", "show_stop", config.show_stop !== false)}
            ${this._renderCheckboxField("ed.vacuum.show_locate", "show_locate", config.show_locate !== false)}
            ${suctionModeVisibilityOptions.length ? `
                  <div class="editor-subsection editor-field--full">
                    <div class="editor-subsection__title">${escapeHtml(this._editorLabel("ed.vacuum.suction_modes_title"))}</div>
                    <div class="editor-subsection__hint">${escapeHtml(this._editorLabel("ed.vacuum.suction_modes_hint"))}</div>
                    <div class="editor-grid editor-grid--stacked">
                      ${suctionModeVisibilityOptions.map((mode) => this._renderModeVisibilityField("hidden_suction_modes", mode, "suction")).join("")}
                    </div>
                  </div>
                ` : ""}
            ${mopModeVisibilityOptions.length ? `
                  <div class="editor-subsection editor-field--full">
                    <div class="editor-subsection__title">${escapeHtml(this._editorLabel("ed.vacuum.mop_modes_title"))}</div>
                    <div class="editor-subsection__hint">${escapeHtml(this._editorLabel("ed.vacuum.mop_modes_hint"))}</div>
                    <div class="editor-grid editor-grid--stacked">
                      ${mopModeVisibilityOptions.map((mode) => this._renderModeVisibilityField("hidden_mop_modes", mode, "mop")).join("")}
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.vacuum.animations_section_hint"))}</div>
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
                  ${this._renderTextField("ed.vacuum.panel_duration_ms", "animations.panel_duration", animations.panel_duration, {
          type: "number"
        })}
                  ${this._renderTextField("ed.vacuum.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, {
          type: "number"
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
                  ${this._renderColorField("ed.vacuum.style_bg", "styles.card.background", config.styles.card.background)}
                  ${this._renderTextField("ed.vacuum.style_border", "styles.card.border", config.styles.card.border)}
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
                  ${this._renderTextField("ed.vacuum.style_shadow", "styles.card.box_shadow", config.styles.card.box_shadow)}
                  ${this._renderTextField("ed.vacuum.style_padding", "styles.card.padding", config.styles.card.padding)}
                  ${this._renderTextField("ed.vacuum.style_gap", "styles.card.gap", config.styles.card.gap)}
                  ${this._renderTextField("ed.vacuum.style_main_bubble_size", "styles.icon.size", config.styles.icon.size)}
                  ${this._renderColorField("ed.vacuum.style_main_bubble_bg", "styles.icon.background", config.styles.icon.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_base", "styles.icon.color", config.styles.icon.color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_cleaning", "styles.icon.active_color", config.styles.icon.active_color, {
          fallbackValue: "#61c97a"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_washing", "styles.icon.washing_color", config.styles.icon.washing_color, {
          fallbackValue: "#5aa7ff"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_drying", "styles.icon.drying_color", config.styles.icon.drying_color, {
          fallbackValue: "#f1c24c"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_emptying", "styles.icon.emptying_color", config.styles.icon.emptying_color, {
          fallbackValue: "#9b6b4a"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_returning", "styles.icon.returning_color", config.styles.icon.returning_color, {
          fallbackValue: "#f6b73c"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_docked", "styles.icon.docked_color", config.styles.icon.docked_color, {
          fallbackValue: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))"
        })}
                  ${this._renderColorField("ed.vacuum.style_icon_error", "styles.icon.error_color", config.styles.icon.error_color, {
          fallbackValue: "var(--error-color, #ff6b6b)"
        })}
                  ${this._renderTextField("ed.vacuum.style_button_size", "styles.control.size", config.styles.control.size)}
                  ${this._renderColorField("ed.vacuum.style_accent_bg", "styles.control.accent_background", config.styles.control.accent_background, {
          fallbackValue: "rgba(var(--rgb-primary-color), 0.18)"
        })}
                  ${this._renderColorField("ed.vacuum.style_accent_color", "styles.control.accent_color", config.styles.control.accent_color, {
          fallbackValue: "var(--primary-text-color)"
        })}
                  ${this._renderTextField("ed.vacuum.style_chip_height", "styles.chip_height", config.styles.chip_height)}
                  ${this._renderTextField("ed.vacuum.style_chip_font", "styles.chip_font_size", config.styles.chip_font_size)}
                  ${this._renderTextField("ed.vacuum.style_chip_padding", "styles.chip_padding", config.styles.chip_padding)}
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
                  ${this._renderTextField("ed.vacuum.style_title_size", "styles.title_size", config.styles.title_size)}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="vacuum-entity"]').forEach((host) => this._mountVacuumEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="select-entity"]').forEach((host) => this._mountSelectEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="sensor-entity"]').forEach((host) => this._mountSensorEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
          control.addEventListener("value-changed", this._onShadowValueChanged);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaVacuumCardEditor = NodaliaVacuumCardEditor;
    return NodaliaVacuumCardEditor;
  }

  // src/cards/vacuum/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaVacuumCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaVacuumCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Vacuum Card",
    description: "Vacuum card with the Nodalia look, quick actions, and visual editor.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_VACUUM__ = publicApi;
})();
