/* Generated from src/cards/scenes. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

  // src/cards/scenes/scenes-constants.ts
  var CARD_TAG = "nodalia-scenes-card";
  var EDITOR_TAG = "nodalia-scenes-card-editor";
  var DEFAULT_SCENE_ACCENT = "#c9a86c";
  var SCENE_LAUNCH_DURATION = 780;
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var TAP_ACTIONS = /* @__PURE__ */ new Set(["activate", "more-info", "none"]);
  var HOLD_ACTIONS = /* @__PURE__ */ new Set(["activate", "more-info", "none"]);

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/scenes/scenes-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var getByPath = utils.getByPath.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var setByPath = utils.setByPath.bind(utils);
  var deleteByPath = utils.deleteByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var normalizeTextKey = utils.normalizeTextKey.bind(utils);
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

  // src/cards/scenes/scenes-defaults.ts
  var DEFAULT_CONFIG = {
    name: "",
    language: "auto",
    scenes: [],
    layout: "grid",
    columns: 3,
    show_title: true,
    use_entity_icon: true,
    use_entity_picture: false,
    tap_action: "activate",
    hold_action: "more-info",
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      content_duration: 420,
      button_bounce_duration: 320,
      launch_duration: SCENE_LAUNCH_DURATION
    },
    styles: {
      accent: DEFAULT_SCENE_ACCENT,
      card: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "14px",
        gap: "12px"
      },
      button: {
        min_height: "88px",
        border_radius: "22px",
        gap: "8px",
        icon_size: "24px",
        label_size: "12px",
        background: "",
        border: ""
      },
      icon: {
        size: "44px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)",
        on_color: DEFAULT_SCENE_ACCENT
      },
      chip_border_radius: "999px",
      title_size: "15px"
    }
  };

  // src/cards/scenes/scenes-helpers.ts
  function mergeConfig(base, override) {
    if (window.NodaliaUtils?.mergeDeep) {
      return window.NodaliaUtils.mergeDeep(base, override || {});
    }
    if (Array.isArray(base)) {
      return Array.isArray(override) ? override.map((item) => cloneConfigValue(item)) : cloneConfigValue(base);
    }
    if (!isObject(base)) {
      return override === void 0 ? base : override;
    }
    const result = {};
    const overrides = isObject(override) ? override : {};
    const keys = /* @__PURE__ */ new Set([...Object.keys(base), ...Object.keys(overrides)]);
    keys.forEach((key) => {
      if (isUnsafeConfigPathKey(key)) {
        return;
      }
      const baseValue = base[key];
      const overrideValue = overrides[key];
      if (overrideValue === void 0) {
        result[key] = cloneConfigValue(baseValue);
        return;
      }
      if (Array.isArray(overrideValue)) {
        result[key] = cloneConfigValue(overrideValue);
        return;
      }
      if (isObject(baseValue) && isObject(overrideValue)) {
        result[key] = mergeConfig(baseValue, overrideValue);
        return;
      }
      result[key] = overrideValue;
    });
    return result;
  }
  function compactConfig(value) {
    if (window.NodaliaUtils?.compactConfig) {
      return window.NodaliaUtils.compactConfig(value);
    }
    if (Array.isArray(value)) {
      return value.map((item) => compactConfig(item)).filter((item) => item !== void 0);
    }
    if (isObject(value)) {
      const compacted = {};
      Object.entries(value).forEach(([key, item]) => {
        if (isUnsafeConfigPathKey(key)) {
          return;
        }
        const cleaned = compactConfig(item);
        const isEmptyObject = isObject(cleaned) && Object.keys(cleaned).length === 0;
        if (cleaned !== void 0 && !isEmptyObject) {
          compacted[key] = cleaned;
        }
      });
      return compacted;
    }
    if (value === "" || value === null || value === void 0) {
      return void 0;
    }
    return value;
  }
  function moveItem(list, fromIndex, toIndex) {
    if (!Array.isArray(list) || fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length) {
      return;
    }
    const items = list.splice(fromIndex, 1);
    list.splice(toIndex, 0, ...items);
  }
  function getEditorColorFallbackValue(field) {
    const normalized = String(field || "");
    if (normalized.endsWith("icon.on_color") || normalized.endsWith("styles.accent") || normalized.endsWith(".color")) {
      return DEFAULT_SCENE_ACCENT;
    }
    if (normalized.endsWith("icon.color")) {
      return DEFAULT_CONFIG.styles.icon.color;
    }
    if (normalized.endsWith("icon.background")) {
      return DEFAULT_CONFIG.styles.icon.background;
    }
    if (normalized.endsWith("button.background")) {
      return "color-mix(in srgb, var(--primary-text-color) 5%, transparent)";
    }
    if (normalized.endsWith("card.background")) {
      return DEFAULT_CONFIG.styles.card.background;
    }
    return DEFAULT_CONFIG.styles.icon.on_color;
  }
  function parseSizeToPixels(value, fallback = 0) {
    const numeric = Number.parseFloat(String(value ?? ""));
    return Number.isFinite(numeric) ? numeric : fallback;
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function collectDashboardScrollSnapshot(anchor) {
    const containers = [];
    const seen = /* @__PURE__ */ new Set();
    const remember = (el) => {
      if (!(el instanceof HTMLElement) || seen.has(el)) {
        return;
      }
      seen.add(el);
      containers.push({
        el,
        left: el.scrollLeft,
        top: el.scrollTop
      });
    };
    let node = anchor instanceof HTMLElement ? anchor : null;
    while (node) {
      const style = getComputedStyle(node);
      if (/(auto|scroll|overlay)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1 || /(auto|scroll|overlay)/.test(style.overflowX) && node.scrollWidth > node.clientWidth + 1) {
        remember(node);
      }
      node = node.parentElement;
    }
    if (typeof document !== "undefined") {
      remember(document.scrollingElement || document.documentElement);
      try {
        const homeAssistant = document.querySelector("home-assistant");
        const huiRoot = homeAssistant?.shadowRoot?.querySelector("hui-root");
        remember(huiRoot?.shadowRoot?.querySelector("#view"));
        remember(
          homeAssistant?.shadowRoot?.querySelector("partial-panel-resolver")?.shadowRoot?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-view")
        );
      } catch (_error) {
      }
    }
    return {
      containers,
      winX: typeof window !== "undefined" ? window.scrollX : 0,
      winY: typeof window !== "undefined" ? window.scrollY : 0
    };
  }
  function restoreDashboardScrollSnapshot(snapshot) {
    if (!snapshot?.containers?.length) {
      return;
    }
    snapshot.containers.forEach(({ el, left, top }) => {
      if (!(el instanceof HTMLElement) || !el.isConnected) {
        return;
      }
      if (el.scrollTop !== top) {
        el.scrollTop = top;
      }
      if (el.scrollLeft !== left) {
        el.scrollLeft = left;
      }
    });
    if (typeof window !== "undefined") {
      window.scrollTo(snapshot.winX, snapshot.winY);
    }
  }
  var dashboardScrollRestoreGeneration = 0;
  function scheduleDashboardScrollRestore(snapshot) {
    if (!snapshot?.containers?.length || typeof window === "undefined") {
      return () => {
      };
    }
    const generation = dashboardScrollRestoreGeneration + 1;
    dashboardScrollRestoreGeneration = generation;
    const restore = () => {
      if (generation !== dashboardScrollRestoreGeneration) {
        return;
      }
      restoreDashboardScrollSnapshot(snapshot);
    };
    restore();
    let rafB = 0;
    const rafA = window.requestAnimationFrame(() => {
      restore();
      rafB = window.requestAnimationFrame(restore);
    });
    const timeoutA = window.setTimeout(restore, 0);
    const timeoutB = window.setTimeout(restore, 48);
    return () => {
      if (generation === dashboardScrollRestoreGeneration) {
        dashboardScrollRestoreGeneration += 1;
      }
      window.cancelAnimationFrame(rafA);
      if (rafB) window.cancelAnimationFrame(rafB);
      window.clearTimeout(timeoutA);
      window.clearTimeout(timeoutB);
    };
  }
  function cancelDashboardScrollRestore() {
    dashboardScrollRestoreGeneration += 1;
  }
  function sanitizeCssValue(value, fallback) {
    return sanitizeCssText(value, String(fallback ?? ""));
  }
  function getDefaultSceneAccent(styles = DEFAULT_CONFIG.styles) {
    const input = isObject(styles) ? styles : {};
    return sanitizeCssValue(input.accent, DEFAULT_SCENE_ACCENT) || DEFAULT_SCENE_ACCENT;
  }
  function resolveSceneAccent(value, fallback = DEFAULT_SCENE_ACCENT) {
    const raw = String(value ?? "").trim();
    if (!raw) {
      return fallback;
    }
    return sanitizeCssValue(raw, fallback) || fallback;
  }
  function getSafeStyles(styles = DEFAULT_CONFIG.styles) {
    const input = isObject(styles) ? styles : {};
    const defaults = DEFAULT_CONFIG.styles;
    const card = isObject(input.card) ? input.card : {};
    const button = isObject(input.button) ? input.button : {};
    const icon = isObject(input.icon) ? input.icon : {};
    return {
      accent: getDefaultSceneAccent(styles),
      card: {
        background: sanitizeCssValue(card.background, defaults.card.background),
        border: sanitizeCssValue(card.border, defaults.card.border),
        border_radius: sanitizeCssValue(card.border_radius, defaults.card.border_radius),
        box_shadow: sanitizeCssValue(card.box_shadow, defaults.card.box_shadow),
        gap: sanitizeCssValue(card.gap, defaults.card.gap),
        padding: sanitizeCssValue(card.padding, defaults.card.padding)
      },
      button: {
        background: sanitizeCssValue(button.background, defaults.button.background),
        border: sanitizeCssValue(button.border, defaults.button.border),
        border_radius: sanitizeCssValue(button.border_radius, defaults.button.border_radius),
        gap: sanitizeCssValue(button.gap, defaults.button.gap),
        icon_size: sanitizeCssValue(button.icon_size, defaults.button.icon_size),
        label_size: sanitizeCssValue(button.label_size, defaults.button.label_size),
        min_height: sanitizeCssValue(button.min_height, defaults.button.min_height)
      },
      icon: {
        background: sanitizeCssValue(icon.background, defaults.icon.background),
        color: sanitizeCssValue(icon.color, defaults.icon.color),
        on_color: sanitizeCssValue(icon.on_color, defaults.icon.on_color),
        size: sanitizeCssValue(icon.size, defaults.icon.size)
      },
      chip_border_radius: sanitizeCssValue(input.chip_border_radius, defaults.chip_border_radius),
      title_size: sanitizeCssValue(input.title_size, defaults.title_size)
    };
  }
  function normalizeSceneRows(rawScenes, options = {}) {
    const keepEmpty = options.keepEmpty === true;
    if (!Array.isArray(rawScenes)) {
      return [];
    }
    const rows = rawScenes.map((item) => {
      if (typeof item === "string") {
        return { entity: String(item).trim(), name: "", icon: "", color: "" };
      }
      if (!isObject(item)) {
        return null;
      }
      return {
        entity: String(item.entity || "").trim(),
        name: String(item.name || "").trim(),
        icon: String(item.icon || "").trim(),
        color: String(item.color || "").trim()
      };
    }).filter((item) => item !== null);
    return keepEmpty ? rows : rows.filter((item) => item.entity);
  }
  function getStubSceneEntities(hass, limit = 4, entities = [], entitiesFallback = []) {
    return window.NodaliaUtils.findStubEntityIds(hass, entities, entitiesFallback, ["scene"], limit).map((entity) => ({ entity }));
  }
  function applyStubConfig(config, hass, entities = [], entitiesFallback = []) {
    const next = cloneConfigValue(config);
    const scenes = getStubSceneEntities(hass, 4, entities, entitiesFallback);
    if (scenes.length) {
      next.scenes = scenes;
    }
    if (!String(next.name || "").trim()) {
      next.name = "Scenes";
    }
    return next;
  }
  function resolveSceneEntries(config, hass) {
    const rows = Array.isArray(config?.scenes) ? config.scenes : [];
    const defaultAccent = getDefaultSceneAccent(config?.styles);
    return rows.map((raw, index) => {
      const item = isObject(raw) ? raw : {};
      const entity = String(item?.entity || "").trim();
      if (!entity.startsWith("scene.")) {
        return null;
      }
      const state = hass?.states?.[entity];
      const friendly = window.NodaliaUtils?.getEntityFriendlyName?.(hass, entity) || state?.attributes?.friendly_name || entity.split(".")[1]?.replace(/_/g, " ") || entity;
      const label = String(item?.name || "").trim() || friendly;
      let icon = String(item?.icon || "").trim();
      if (!icon && config.use_entity_icon !== false) {
        icon = String(state?.attributes?.icon || "").trim() || "mdi:palette-outline";
      }
      if (!icon) {
        icon = "mdi:palette-outline";
      }
      const picture = config.use_entity_picture === true ? String(state?.attributes?.entity_picture || "").trim() : "";
      const accent = resolveSceneAccent(item?.color, defaultAccent);
      return {
        entity,
        label,
        icon,
        picture,
        accent,
        index,
        unavailable: !state || isUnavailableState(state)
      };
    }).filter((item) => item !== null);
  }

  // src/cards/scenes/scenes-config.ts
  var STUB_CONFIG = {
    name: "Scenes",
    layout: "grid",
    columns: 2,
    scenes: []
  };
  function normalizeConfig(rawConfig = {}, options = {}) {
    const merged = mergeConfig(DEFAULT_CONFIG, rawConfig || {});
    const config = isObject(merged) ? merged : { ...DEFAULT_CONFIG };
    const layout = normalizeTextKey(config.layout);
    const tap = normalizeTextKey(config.tap_action);
    const hold = normalizeTextKey(config.hold_action);
    return {
      ...config,
      layout: layout === "list" || layout === "single" ? layout : "grid",
      columns: clamp(Math.round(Number(config.columns) || DEFAULT_CONFIG.columns), 1, 6),
      tap_action: TAP_ACTIONS.has(tap) ? tap : "activate",
      hold_action: HOLD_ACTIONS.has(hold) ? hold : "more-info",
      scenes: normalizeSceneRows(config.scenes, options)
    };
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/cards/scenes/scenes-card.ts
  var _lazyNodaliaScenesCard;
  function loadNodaliaScenesCard() {
    if (_lazyNodaliaScenesCard) {
      return _lazyNodaliaScenesCard;
    }
    class NodaliaScenesCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubConfig(cloneConfigValue(STUB_CONFIG), hass, entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
          domains: ["scene"],
          buildConfig: (_hass, selectedEntityId) => ({
            layout: "single",
            scenes: [{ entity: selectedEntityId }]
          })
        });
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        const shadow = this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._fallbackAnimationTimers = /* @__PURE__ */ new Set();
        this._cancelScrollRestore = null;
        this._suppressNextSceneTap = false;
        this._interactionScrollSnapshot = null;
        this._sceneInteractionScrollUntil = 0;
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowPointerDown = this._onShadowPointerDown.bind(this);
        this._onShadowMouseDown = this._onShadowMouseDown.bind(this);
        this._onShadowTouchStart = this._onShadowTouchStart.bind(this);
        shadow.addEventListener("click", this._onShadowClick);
        shadow.addEventListener("keydown", (event) => {
          if (this.isConnected && window.NodaliaUtils?.isKeyboardActivationEvent?.(event)) this._onShadowClick(event);
        });
        shadow.addEventListener("pointerdown", this._onShadowPointerDown, true);
        shadow.addEventListener("mousedown", this._onShadowMouseDown, true);
        shadow.addEventListener("touchstart", this._onShadowTouchStart, { passive: false, capture: true });
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const button = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.sceneEntity));
            return button?.dataset?.sceneEntity || null;
          },
          shouldBeginHold: (entityId) => this._canRunHoldAction(entityId),
          onHold: (entityId) => {
            this._triggerHaptic();
            this._performHoldAction(entityId);
          },
          markHoldConsumedClick: () => {
            this._suppressNextSceneTap = true;
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextSceneTap = false;
          }
        }) : () => {
        };
      }
      connectedCallback() {
        this._detachHostHold?.reconnect?.();
        this._animateContentOnNextRender = true;
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      disconnectedCallback() {
        this._detachHostHold?.();
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._fallbackAnimationTimers.forEach((timer) => window.clearTimeout(timer));
        this._fallbackAnimationTimers.clear();
        this._suppressNextSceneTap = false;
        this._interactionScrollSnapshot = null;
        this._sceneInteractionScrollUntil = 0;
        this._cancelScrollRestore?.();
        this._cancelScrollRestore = null;
        cancelDashboardScrollRestore();
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
      }
      setConfig(config) {
        this._detachHostHold?.();
        if (this.isConnected) this._detachHostHold?.reconnect?.();
        this._suppressNextSceneTap = false;
        this._config = normalizeConfig(config || {});
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._render();
      }
      set hass(hass) {
        this._hass = hass;
        const nextSignature = this._getRenderSignature();
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        const layout = ["list", "single"].includes(this._config?.layout) ? this._config.layout : "grid";
        const count = Math.max(1, resolveSceneEntries(this._config, this._hass).length || 1);
        if (layout === "single") {
          return 2;
        }
        if (layout === "list") {
          return Math.min(6, count + 1);
        }
        const columns = clamp(Math.round(Number(this._config?.columns) || 3), 1, 6);
        return Math.min(6, Math.ceil(count / columns) + 1);
      }
      getGridOptions() {
        return { columns: "full", min_columns: 2, min_rows: 2, rows: "auto" };
      }
      _getAnimationSettings() {
        const animations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: animations.enabled !== false,
          contentDuration: clamp(Math.round(Number(animations.content_duration) || 420), 0, 2e3),
          buttonBounceDuration: clamp(Math.round(Number(animations.button_bounce_duration) || 320), 0, 1200),
          launchDuration: clamp(Math.round(Number(animations.launch_duration) || SCENE_LAUNCH_DURATION), 240, 2400)
        };
      }
      _scenesUiCopy() {
        const NI = window.NodaliaI18n;
        if (!NI?.strings || !NI.resolveLanguage) {
          return {
            emptyTitle: "Nodalia Scenes Card",
            emptyBody: "Add scene entities in the card editor.",
            defaultName: "Scenes",
            unavailable: "Unavailable",
            subtitle: "Tap a mood to launch",
            moods: "moods"
          };
        }
        const lang = NI.resolveLanguage(this._hass, String(this._config.language || "auto"));
        const rawScenes = NI.strings(lang).scenes;
        const scenes = isObject(rawScenes) ? rawScenes : {};
        const text = (key, fallback) => typeof scenes[key] === "string" && scenes[key] ? scenes[key] : fallback;
        return {
          emptyTitle: text("emptyTitle", "Nodalia Scenes Card"),
          emptyBody: text("emptyBody", "Add scene entities in the card editor."),
          defaultName: text("defaultName", "Scenes"),
          unavailable: text("unavailable", "Unavailable"),
          subtitle: text("subtitle", "Tap a mood to launch"),
          moods: text("moods", "moods")
        };
      }
      _getRenderSignature() {
        const config = this._config;
        const entries = resolveSceneEntries(config, this._hass);
        const sceneStamp = (Array.isArray(config.scenes) ? config.scenes : []).map((item) => `${item.entity}:${item.color}`).join("|");
        const styles = isObject(config.styles) ? config.styles : {};
        const iconStyles = isObject(styles.icon) ? styles.icon : {};
        return [
          CARD_VERSION,
          config.layout || "grid",
          config.columns ?? 3,
          config.name || "",
          config.language || "auto",
          config.show_title !== false,
          styles.accent || "",
          iconStyles.size || "",
          sceneStamp,
          JSON.stringify(entries)
        ].join("::");
      }
      _canRunHoldAction(entityId) {
        const action = normalizeTextKey(this._config?.hold_action);
        return Boolean(entityId) && action !== "none";
      }
      _triggerHaptic(styleOverride) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : DEFAULT_CONFIG.haptics;
        if (haptics.enabled === false) {
          return;
        }
        const style = styleOverride || String(haptics.style || "medium");
        fireEvent(this, "haptic", style, { bubbles: true, composed: true });
        if (haptics.fallback_vibrate && typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          const pattern = Object.entries(HAPTIC_PATTERNS).find(([key]) => key === style)?.[1] ?? HAPTIC_PATTERNS.medium;
          try {
            navigator.vibrate(pattern);
          } catch (_error) {
          }
        }
      }
      _scheduleAnimation(done, delay) {
        const schedule = window.NodaliaUtils.scheduleDeferTimer;
        if (schedule) {
          schedule(this, done, delay);
          return;
        }
        const timer = window.setTimeout(() => {
          this._fallbackAnimationTimers.delete(timer);
          done();
        }, delay);
        this._fallbackAnimationTimers.add(timer);
      }
      _triggerPressAnimation(tile) {
        if (!(tile instanceof HTMLElement)) {
          return;
        }
        const animations = this._getAnimationSettings();
        tile.classList.remove("is-pressing");
        void tile.offsetWidth;
        tile.classList.add("is-pressing");
        const done = () => {
          if (!tile.isConnected) {
            return;
          }
          tile.classList.remove("is-pressing");
        };
        this._scheduleAnimation(done, animations.buttonBounceDuration);
      }
      _triggerLaunchAnimation(tile) {
        if (!(tile instanceof HTMLElement)) {
          return;
        }
        const duration = this._getAnimationSettings().launchDuration;
        tile.classList.remove("scenes-card__tile--launching");
        const icon = tile.querySelector(".scenes-card__tile-icon");
        if (icon instanceof HTMLElement) {
          icon.classList.remove("scenes-card__tile-icon--launching");
        }
        void tile.offsetWidth;
        tile.classList.add("scenes-card__tile--launching");
        if (icon instanceof HTMLElement) {
          icon.classList.add("scenes-card__tile-icon--launching");
        }
        const done = () => {
          if (!tile.isConnected) {
            return;
          }
          tile.classList.remove("scenes-card__tile--launching");
          if (icon instanceof HTMLElement) {
            icon.classList.remove("scenes-card__tile-icon--launching");
          }
        };
        this._scheduleAnimation(done, duration);
      }
      _openMoreInfo(entityId) {
        if (!entityId) {
          return;
        }
        fireEvent(this, "hass-more-info", { entityId });
      }
      _scheduleDashboardScrollRestore(snapshot = this._interactionScrollSnapshot) {
        this._cancelScrollRestore?.();
        this._cancelScrollRestore = scheduleDashboardScrollRestore(snapshot);
      }
      _rememberSceneInteractionScroll(button) {
        this._interactionScrollSnapshot = collectDashboardScrollSnapshot(button || this);
        this._sceneInteractionScrollUntil = Date.now() + 1200;
      }
      _blurSceneInteractionFocus() {
        const active = document.activeElement;
        if (active instanceof HTMLElement && this.shadowRoot?.contains(active)) {
          active.blur();
        }
      }
      _activateScene(entityId) {
        if (!this._hass?.callService || !entityId) {
          return;
        }
        this._triggerHaptic("success");
        try {
          void Promise.resolve(this._hass.callService("scene", "turn_on", { entity_id: entityId })).catch((error) => console.warn("Nodalia Scenes: scene activation failed", error));
        } catch (error) {
          console.warn("Nodalia Scenes: scene activation failed", error);
          return;
        }
        const tile = this.shadowRoot?.querySelector(`[data-scene-entity="${escapeSelectorValue(entityId)}"]`);
        this._triggerLaunchAnimation(tile);
        this._scheduleDashboardScrollRestore(this._interactionScrollSnapshot);
      }
      _performTapAction(entityId) {
        const action = normalizeTextKey(this._config?.tap_action);
        if (action === "none") {
          return;
        }
        if (action === "more-info") {
          this._triggerHaptic("selection");
          this._openMoreInfo(entityId);
          return;
        }
        this._activateScene(entityId);
      }
      _performHoldAction(entityId) {
        const action = normalizeTextKey(this._config?.hold_action);
        if (action === "none") {
          return;
        }
        const button = this.shadowRoot?.querySelector(`[data-scene-entity="${escapeSelectorValue(entityId)}"]`);
        this._triggerPressAnimation(button);
        if (action === "more-info") {
          this._openMoreInfo(entityId);
          return;
        }
        this._activateScene(entityId);
      }
      _findSceneButtonFromEvent(event) {
        const button = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.sceneEntity));
        if (!button || button.dataset.unavailable === "true" || button.getAttribute("aria-disabled") === "true") {
          return null;
        }
        return button;
      }
      _prepareSceneInteraction(event, button) {
        this._rememberSceneInteractionScroll(button);
        event.preventDefault();
        this._blurSceneInteractionFocus();
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        const button = this._findSceneButtonFromEvent(event);
        if (!button) {
          return;
        }
        if (typeof event.button === "number" && event.button !== 0) {
          return;
        }
        if (event.pointerType === "touch") {
          this._rememberSceneInteractionScroll(button);
          this._triggerPressAnimation(button);
          return;
        }
        this._prepareSceneInteraction(event, button);
        this._triggerPressAnimation(button);
      }
      _onShadowMouseDown(event) {
        if (!(event instanceof MouseEvent)) return;
        const button = this._findSceneButtonFromEvent(event);
        if (!button || event.button !== 0) {
          return;
        }
        this._prepareSceneInteraction(event, button);
      }
      _onShadowTouchStart(event) {
        if (!(event instanceof TouchEvent)) return;
        const button = this._findSceneButtonFromEvent(event);
        if (!button) {
          return;
        }
        this._rememberSceneInteractionScroll(button);
        this._triggerPressAnimation(button);
      }
      _onShadowClick(event) {
        if (this._suppressNextSceneTap) {
          this._suppressNextSceneTap = false;
          return;
        }
        const button = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.sceneEntity));
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const entityId = button.dataset.sceneEntity;
        if (!entityId || button.dataset.unavailable === "true" || button.getAttribute("aria-disabled") === "true") {
          return;
        }
        this._rememberSceneInteractionScroll(button);
        if (!(event instanceof KeyboardEvent)) this._blurSceneInteractionFocus();
        this._triggerPressAnimation(button);
        this._performTapAction(entityId);
        this._scheduleDashboardScrollRestore();
      }
      _renderEmptyState() {
        const ui = this._scenesUiCopy();
        const styles = getSafeStyles(this._config?.styles);
        return `
      <style>
        :host { display: block; }
        * { box-sizing: border-box; }
        ha-card {
          background: ${styles.card.background};
          border: ${styles.card.border};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${styles.card.box_shadow};
          color: var(--primary-text-color);
          display: grid;
          gap: 8px;
          padding: 16px;
        }
        .scenes-card__empty-title { font-size: 15px; font-weight: 700; letter-spacing: -0.02em; }
        .scenes-card__empty-text { color: var(--secondary-text-color); font-size: 13px; line-height: 1.5; }
      ${card_focus_default}
      </style>
      <ha-card class="scenes-card scenes-card--empty">
        <div class="scenes-card__empty-title">${escapeHtml(ui.emptyTitle)}</div>
        <div class="scenes-card__empty-text">${escapeHtml(ui.emptyBody)}</div>
      </ha-card>
    `;
      }
      _getSceneTilePresentation(entry, styles, layout = "grid") {
        const iconSize = parseSizeToPixels(styles.icon.size, 44);
        const listIconSize = Math.max(42, iconSize - 2);
        const bubbleSize = layout === "single" ? Math.max(56, iconSize + 12) : layout === "list" ? listIconSize : Math.max(46, iconSize + 2);
        const darkenBubbleIconGlyph = Boolean(
          window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(
            { entity_id: entry.entity || "scene.placeholder" },
            entry.accent
          )
        );
        const iconGlyphColor = darkenBubbleIconGlyph ? `color-mix(in srgb, var(--primary-text-color) 56%, ${entry.accent})` : entry.accent;
        return {
          style: `--scene-accent: ${escapeHtml(entry.accent)}; --scene-icon-glyph: ${escapeHtml(iconGlyphColor)}; --scene-bubble-size: ${bubbleSize}px;`,
          tileClass: `scenes-card__tile scenes-card__tile--${layout}`
        };
      }
      _renderSceneTileContent(entry, ui) {
        return `
      <span class="scenes-card__tile-ambient" aria-hidden="true"></span>
      <span class="scenes-card__tile-shimmer" aria-hidden="true"></span>
      <span class="scenes-card__tile-burst" aria-hidden="true"></span>
      <span class="scenes-card__tile-launch" aria-hidden="true"></span>
      <span class="scenes-card__tile-body">
        <span class="scenes-card__tile-icon">
          ${entry.picture ? `<img src="${escapeHtml(entry.picture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(entry.icon)}"></ha-icon>`}
        </span>
        <span class="scenes-card__tile-copy">
          <span class="scenes-card__tile-label">${escapeHtml(entry.label)}</span>
          ${entry.unavailable ? `<span class="scenes-card__tile-state">${escapeHtml(ui.unavailable)}</span>` : `<span class="scenes-card__tile-hint">${escapeHtml(ui.subtitle)}</span>`}
        </span>
      </span>
    `;
      }
      _renderSceneTile(entry, styles, ui, isList) {
        const presentation = this._getSceneTilePresentation(entry, styles, isList ? "list" : "grid");
        return `
      <div
        role="button"
        tabindex="${entry.unavailable ? "-1" : "0"}"
        class="${presentation.tileClass}"
        data-scene-entity="${escapeHtml(entry.entity)}"
        data-unavailable="${entry.unavailable ? "true" : "false"}"
        ${entry.unavailable ? 'aria-disabled="true"' : ""}
        aria-label="${escapeHtml(entry.label)}"
        style="${presentation.style}"
      >
        ${this._renderSceneTileContent(entry, ui)}
      </div>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const focused = this.shadowRoot.activeElement;
        const focusedEntity = focused instanceof HTMLElement ? focused.dataset.sceneEntity : void 0;
        const config = this._config;
        const entries = resolveSceneEntries(config, this._hass);
        if (!entries.length) {
          this.shadowRoot.innerHTML = this._renderEmptyState();
          return;
        }
        const ui = this._scenesUiCopy();
        const styles = getSafeStyles(config.styles);
        const animations = this._getAnimationSettings();
        const showTitle = config.show_title !== false;
        const title = String(config.name || "").trim() || ui.defaultName;
        const isList = config.layout === "list";
        const isSingle = config.layout === "single";
        const isGrid = !isList && !isSingle;
        const singleEntry = isSingle ? entries[0] : null;
        const renderedEntries = isSingle ? entries.slice(0, 1) : entries;
        const columns = clamp(Math.round(Number(config.columns) || 3), 1, 6);
        const shouldAnimate = animations.enabled && this._animateContentOnNextRender;
        const accentColor = singleEntry?.accent || styles.accent;
        const singlePresentation = singleEntry ? this._getSceneTilePresentation(singleEntry, styles, "single") : null;
        const chipBorderRadius = escapeHtml(styles.chip_border_radius);
        const cardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 14%, transparent) 0%, color-mix(in srgb, ${accentColor} 6%, transparent) 48%, transparent 100%), ${styles.card.background}`;
        const cardBorder = styles.card.border;
        const cardShadow = `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)`;
        const tileBorderRadius = styles.button.border_radius;
        const tileMinHeight = styles.button.min_height;
        if (shouldAnimate) {
          this._animateContentOnNextRender = false;
        }
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --scenes-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --scenes-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          --scenes-card-launch-duration: ${animations.enabled ? animations.launchDuration : 0}ms;
          --scenes-accent: ${accentColor};
          display: block;
          overflow-anchor: none;
        }

        * { box-sizing: border-box; }

        ha-card {
          background:
            radial-gradient(120% 80% at 0% 0%, color-mix(in srgb, var(--scenes-accent) 16%, transparent), transparent 58%),
            radial-gradient(90% 70% at 100% 0%, color-mix(in srgb, var(--scenes-accent) 10%, transparent), transparent 52%),
            ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          display: grid;
          gap: ${styles.card.gap};
          overflow: hidden;
          overflow-anchor: none;
          padding: ${styles.card.padding};
          position: relative;
          touch-action: manipulation;
        }

        ha-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px);
          border-radius: inherit;
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        ha-card::after {
          background:
            radial-gradient(circle at 16% 18%, color-mix(in srgb, var(--scenes-accent) 26%, transparent) 0%, color-mix(in srgb, var(--scenes-accent) 10%, transparent) 34%, transparent 62%);
          border-radius: inherit;
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .scenes-card__header,
        .scenes-card__grid {
          position: relative;
          z-index: 1;
        }

        .scenes-card__header {
          align-items: center;
          display: flex;
          gap: 12px;
          min-width: 0;
        }

        .scenes-card__header--entering {
          animation: scenes-card-fade-up calc(var(--scenes-card-content-duration) * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .scenes-card__brand {
          align-items: center;
          display: flex;
          flex: 1 1 auto;
          gap: 12px;
          min-width: 0;
        }

        .scenes-card__brand-icon {
          align-items: center;
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--scenes-accent) 16%, transparent) 0%, transparent 54%),
            color-mix(in srgb, var(--scenes-accent) 14%, ${styles.icon.background});
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent),
            0 8px 18px rgba(0, 0, 0, 0.12);
          color: ${styles.icon.on_color};
          display: inline-flex;
          flex: 0 0 auto;
          height: 38px;
          justify-content: center;
          width: 38px;
        }

        .scenes-card__brand-icon ha-icon {
          --mdc-icon-size: 20px;
        }

        .scenes-card__title-wrap {
          display: grid;
          gap: 2px;
          min-width: 0;
        }

        .scenes-card__title {
          font-size: ${styles.title_size};
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .scenes-card__subtitle {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.01em;
          line-height: 1.25;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .scenes-card__count-chip {
          align-items: center;
          background: color-mix(in srgb, var(--scenes-accent) 14%, color-mix(in srgb, var(--primary-text-color) 5%, transparent));
          border: 0;
          border-radius: ${chipBorderRadius};
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          color: color-mix(in srgb, var(--scenes-accent) 78%, var(--primary-text-color));
          display: inline-flex;
          flex: 0 0 auto;
          font-size: 10px;
          font-weight: 700;
          height: 24px;
          letter-spacing: 0.04em;
          padding: 0 10px;
          text-transform: uppercase;
        }

        .scenes-card__grid {
          display: grid;
          gap: ${styles.button.gap};
          grid-template-columns: ${isGrid ? `repeat(${columns}, minmax(0, 1fr))` : "minmax(0, 1fr)"};
        }

        .scenes-card__grid--entering {
          animation: scenes-card-fade-up calc(var(--scenes-card-content-duration) * 0.95) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 40ms;
        }

        .scenes-card__tile {
          -webkit-backdrop-filter: blur(18px);
          -webkit-tap-highlight-color: transparent;
          appearance: none;
          backdrop-filter: blur(18px);
          border: 0;
          border-radius: ${tileBorderRadius};
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 10px 22px rgba(0, 0, 0, 0.14);
          color: var(--primary-text-color);
          cursor: pointer;
          display: block;
          isolation: isolate;
          min-height: ${tileMinHeight};
          min-width: 0;
          overflow: hidden;
          position: relative;
          touch-action: manipulation;
          transition:
            transform 220ms cubic-bezier(0.33, 1, 0.68, 1),
            box-shadow 260ms cubic-bezier(0.33, 1, 0.68, 1),
            border-color 220ms ease,
            filter 260ms ease;
          width: 100%;
        }

        .scenes-card__tile::after {
          background:
            radial-gradient(circle at 26% 18%, rgba(255, 255, 255, 0.14), transparent 56%),
            linear-gradient(145deg,
              color-mix(in srgb, var(--scene-accent) 34%, color-mix(in srgb, var(--primary-text-color) 4%, transparent)) 0%,
              color-mix(in srgb, var(--scene-accent) 14%, transparent) 48%,
              color-mix(in srgb, var(--primary-text-color) 3%, transparent) 100%);
          border-radius: inherit;
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .scenes-card__tile-ambient {
          background:
            radial-gradient(circle at 50% 24%, color-mix(in srgb, var(--scene-accent) 30%, transparent), transparent 72%);
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 1;
        }

        .scenes-card__tile--grid .scenes-card__tile-hint {
          display: none;
        }

        .scenes-card__tile--grid .scenes-card__tile-copy {
          align-items: center;
          text-align: center;
        }

        .scenes-card__tile-shimmer {
          background: linear-gradient(115deg, transparent 36%, color-mix(in srgb, var(--primary-text-color) 10%, transparent) 50%, transparent 64%);
          inset: 0;
          opacity: 0.35;
          pointer-events: none;
          position: absolute;
          z-index: 2;
        }

        .scenes-card__tile-burst {
          background: radial-gradient(circle at 50% 46%, color-mix(in srgb, var(--scene-accent) 36%, transparent), transparent 72%);
          inset: 0;
          opacity: 0;
          pointer-events: none;
          position: absolute;
          transform: scale(0.92);
          z-index: 3;
        }

        .scenes-card__tile-launch {
          border-radius: inherit;
          box-shadow: 0 0 0 0 color-mix(in srgb, var(--scene-accent) 0%, transparent);
          inset: 0;
          opacity: 0;
          pointer-events: none;
          position: absolute;
          z-index: 4;
        }

        .scenes-card__tile-body {
          align-items: center;
          display: flex;
          flex-direction: column;
          gap: 10px;
          height: 100%;
          justify-content: center;
          min-height: inherit;
          padding: 14px 12px 12px;
          position: relative;
          z-index: 3;
        }

        .scenes-card__tile--list .scenes-card__tile-body {
          align-items: center;
          flex-direction: row;
          gap: 14px;
          justify-content: flex-start;
          min-height: 64px;
          padding: 12px 16px 12px 18px;
          text-align: left;
        }

        ha-card.scenes-card--single {
          border-radius: ${styles.card.border_radius};
          min-height: max(104px, ${tileMinHeight});
          padding: 0;
        }

        .scenes-card__tile--single .scenes-card__tile-body {
          align-items: center;
          flex-direction: row;
          gap: 16px;
          justify-content: flex-start;
          min-height: max(104px, ${tileMinHeight});
          padding: 16px 20px;
          text-align: left;
        }

        .scenes-card__tile--single .scenes-card__tile-copy {
          flex: 1 1 auto;
        }

        .scenes-card__tile--single .scenes-card__tile-label {
          font-size: max(15px, ${styles.button.label_size});
          white-space: normal;
        }

        .scenes-card__tile--single .scenes-card__tile-hint,
        .scenes-card__tile--single .scenes-card__tile-state {
          font-size: 11px;
        }

        .scenes-card__tile--list::before {
          background: linear-gradient(180deg, var(--scene-accent), color-mix(in srgb, var(--scene-accent) 42%, transparent));
          border-radius: 999px 0 0 999px;
          bottom: 10px;
          content: "";
          left: 0;
          position: absolute;
          top: 10px;
          width: 4px;
          z-index: 5;
        }

        .scenes-card__tile:hover:not([aria-disabled="true"]) {
          border-color: color-mix(in srgb, var(--scene-accent) 40%, transparent);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 10%, transparent),
            0 18px 36px color-mix(in srgb, var(--scene-accent) 20%, rgba(0, 0, 0, 0.2));
          transform: translateY(-1px);
        }

        .scenes-card__tile.is-pressing {
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 8px 18px color-mix(in srgb, var(--scene-accent) 10%, rgba(0, 0, 0, 0.12));
          filter: brightness(0.98);
          transform: scale(0.988);
        }

        .scenes-card__tile--launching {
          animation: scenes-card-tile-launch var(--scenes-card-launch-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
          z-index: 2;
        }

        .scenes-card__tile--launching .scenes-card__tile-ambient {
          animation: scenes-card-tile-ambient-launch var(--scenes-card-launch-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .scenes-card__tile--launching .scenes-card__tile-burst {
          animation: scenes-card-tile-burst var(--scenes-card-launch-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .scenes-card__tile--launching .scenes-card__tile-launch {
          animation: scenes-card-tile-launch-ring var(--scenes-card-launch-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .scenes-card__tile--launching .scenes-card__tile-shimmer {
          animation: scenes-card-tile-shimmer calc(var(--scenes-card-launch-duration) * 0.88) cubic-bezier(0.33, 1, 0.68, 1) both;
        }

        .scenes-card__tile-icon--launching {
          animation: scenes-card-tile-icon-launch calc(var(--scenes-card-launch-duration) * 0.82) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .scenes-card__tile[aria-disabled="true"] {
          cursor: default;
          filter: grayscale(0.35);
          opacity: 0.55;
          pointer-events: none;
        }

        .scenes-card__tile-icon {
          align-items: center;
          backdrop-filter: blur(10px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--scene-accent) 16%, transparent) 0%, transparent 54%),
            color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border: 1px solid color-mix(in srgb, var(--scene-accent) 32%, color-mix(in srgb, var(--primary-text-color) 10%, transparent));
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 12%, transparent),
            0 12px 24px color-mix(in srgb, var(--scene-accent) 22%, rgba(0, 0, 0, 0.18));
          color: var(--scene-icon-glyph, var(--scene-accent));
          display: inline-flex;
          flex: 0 0 auto;
          height: var(--scene-bubble-size);
          justify-content: center;
          overflow: hidden;
          width: var(--scene-bubble-size);
        }

        .scenes-card__tile-icon ha-icon {
          --mdc-icon-size: ${styles.button.icon_size};
          filter: drop-shadow(0 2px 8px color-mix(in srgb, var(--scene-accent) 28%, transparent));
        }

        .scenes-card__tile-icon img {
          border-radius: inherit;
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .scenes-card__tile-copy {
          display: grid;
          gap: 4px;
          min-width: 0;
          width: 100%;
        }

        .scenes-card__tile--list .scenes-card__tile-copy {
          flex: 1 1 auto;
        }

        .scenes-card__tile-label {
          font-size: ${styles.button.label_size};
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.2;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .scenes-card__tile--list .scenes-card__tile-label {
          font-size: calc(${styles.button.label_size} + 1px);
          white-space: normal;
        }

        .scenes-card__tile-hint,
        .scenes-card__tile-state {
          color: color-mix(in srgb, var(--scene-accent) 62%, var(--secondary-text-color));
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.03em;
          line-height: 1.25;
          opacity: 0.92;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .scenes-card__tile-state {
          color: var(--error-color, #ff4d4f);
          opacity: 1;
          text-transform: uppercase;
        }

        @keyframes scenes-card-fade-up {
          from { opacity: 0; transform: translate3d(0, 7px, 0) scale(0.988); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }

        @keyframes scenes-card-tile-launch {
          0% {
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent),
              0 12px 26px color-mix(in srgb, var(--scene-accent) 12%, rgba(0, 0, 0, 0.14));
            transform: scale(1);
          }
          24% {
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
              0 0 0 3px color-mix(in srgb, var(--scene-accent) 18%, transparent),
              0 14px 30px color-mix(in srgb, var(--scene-accent) 20%, rgba(0, 0, 0, 0.16));
            transform: scale(0.984);
          }
          58% {
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
              0 0 0 8px color-mix(in srgb, var(--scene-accent) 5%, transparent),
              0 16px 32px color-mix(in srgb, var(--scene-accent) 14%, rgba(0, 0, 0, 0.14));
            transform: scale(1.006);
          }
          100% {
            box-shadow:
              inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent),
              0 0 0 0 transparent,
              0 12px 26px color-mix(in srgb, var(--scene-accent) 12%, rgba(0, 0, 0, 0.12));
            transform: scale(1);
          }
        }

        @keyframes scenes-card-tile-ambient-launch {
          0%, 100% { opacity: 1; }
          34% { opacity: 1; }
        }

        @keyframes scenes-card-tile-burst {
          0% { opacity: 0; transform: scale(0.96); }
          30% { opacity: 0.28; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.04); }
        }

        @keyframes scenes-card-tile-launch-ring {
          0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--scene-accent) 0%, transparent); opacity: 0; }
          24% { box-shadow: 0 0 0 1px color-mix(in srgb, var(--scene-accent) 28%, transparent); opacity: 0.85; }
          100% { box-shadow: 0 0 0 10px color-mix(in srgb, var(--scene-accent) 0%, transparent); opacity: 0; }
        }

        @keyframes scenes-card-tile-shimmer {
          0% { opacity: 0; transform: translate3d(-32%, 0, 0) skewX(-5deg); }
          38% { opacity: 0.24; }
          100% { opacity: 0; transform: translate3d(32%, 0, 0) skewX(-5deg); }
        }

        @keyframes scenes-card-tile-icon-launch {
          0% { transform: scale(1); }
          32% { transform: scale(0.93); }
          68% { transform: scale(1.04); }
          100% { transform: scale(1); }
        }
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card
        class="scenes-card ${isSingle ? `scenes-card--single ${singlePresentation?.tileClass || ""}` : ""}"
        ${isSingle ? `role="button" tabindex="${singleEntry?.unavailable ? "-1" : "0"}"` : ""}
        ${singleEntry ? `data-scene-entity="${escapeHtml(singleEntry.entity)}" data-unavailable="${singleEntry.unavailable ? "true" : "false"}" aria-label="${escapeHtml(singleEntry.label)}"` : ""}
        ${singleEntry?.unavailable ? 'aria-disabled="true"' : ""}
        ${singlePresentation ? `style="${singlePresentation.style}"` : ""}
      >
        ${singleEntry ? this._renderSceneTileContent(singleEntry, ui) : `
            ${showTitle ? `<div class="scenes-card__header ${shouldAnimate ? "scenes-card__header--entering" : ""}">
                    <div class="scenes-card__brand">
                      <span class="scenes-card__brand-icon" aria-hidden="true">
                        <ha-icon icon="mdi:palette-swatch-variant"></ha-icon>
                      </span>
                      <div class="scenes-card__title-wrap">
                        <div class="scenes-card__title">${escapeHtml(title)}</div>
                        <div class="scenes-card__subtitle">${escapeHtml(ui.subtitle)}</div>
                      </div>
                    </div>
                    <span class="scenes-card__count-chip">${entries.length} ${escapeHtml(ui.moods)}</span>
                  </div>` : ""}
            <div class="scenes-card__grid ${shouldAnimate ? "scenes-card__grid--entering" : ""}">
              ${renderedEntries.map((entry) => this._renderSceneTile(entry, styles, ui, isList)).join("")}
            </div>
          `}
      </ha-card>
    `;
        if (focusedEntity) {
          [...this.shadowRoot.querySelectorAll("[data-scene-entity]")].find((node) => node.dataset.sceneEntity === focusedEntity && node.getAttribute("aria-disabled") !== "true")?.focus({ preventScroll: true });
        }
        if (Date.now() < (this._sceneInteractionScrollUntil || 0)) {
          this._scheduleDashboardScrollRestore(this._interactionScrollSnapshot);
        }
        this.style.setProperty("--scenes-accent", accentColor);
      }
    }
    _lazyNodaliaScenesCard = NodaliaScenesCard;
    return NodaliaScenesCard;
  }

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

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

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/cards/scenes/scenes-editor.ts
  var _lazyNodaliaScenesCardEditor;
  function loadNodaliaScenesCardEditor() {
    if (_lazyNodaliaScenesCardEditor) {
      return _lazyNodaliaScenesCardEditor;
    }
    class NodaliaScenesCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG, { keepEmpty: true });
        this._hass = null;
        this._entityOptionsSignature = "";
        this._pendingEditorControlTags = /* @__PURE__ */ new Set();
        this._showStyleSection = false;
        this._showActionsSection = false;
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
          this._syncMountedPickerHass();
          return;
        }
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
      }
      setConfig(config) {
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {}, { keepEmpty: true });
        this._render();
        this._restoreFocusState(focusState);
      }
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils?.editorFilteredStatesSignature?.(
          hass,
          String(this._config?.language || "auto"),
          (id) => id.startsWith("scene.")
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
      _syncMountedPickerHass() {
        if (!this._hass || !this.shadowRoot) {
          return;
        }
        this.shadowRoot.querySelectorAll("ha-entity-picker[data-field], ha-icon-picker[data-field]").forEach((control) => {
          if ("hass" in control) {
            control.hass = this._hass;
          }
        });
      }
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
      }
      _editorLabel(s) {
        if (typeof s !== "string" || !window.NodaliaI18n?.editorStr) {
          return s;
        }
        const hass = this._hass ?? this.hass;
        return window.NodaliaI18n.editorStr(hass, String(this._config?.language || "auto"), s);
      }
      _emitConfig() {
        const focusState = this._captureFocusState();
        const nextConfig = cloneConfigValue(this._config);
        this._config = normalizeConfig(nextConfig, { keepEmpty: true });
        this._render();
        this._restoreFocusState(focusState);
        const base = window.NodaliaUtils?.stripEqualToDefaults?.(nextConfig, DEFAULT_CONFIG) ?? nextConfig;
        const exportConfig = {
          ...base,
          scenes: normalizeSceneRows(nextConfig.scenes, { keepEmpty: false })
        };
        fireEvent(this, "config-changed", {
          config: compactConfig(exportConfig)
        });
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
        if (valueType === "boolean") {
          return input instanceof HTMLInputElement && input.checked;
        }
        if (valueType === "number") {
          return parseFiniteNumericValue(input.value) ?? input.value;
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
        this._setFieldValue(input.dataset.field, this._readFieldValue(input));
        this._config = normalizeConfig(this._config, { keepEmpty: true });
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
        const field = control.dataset.field;
        const nextValue = editorControlValue(event, control);
        const previousValue = getByPath(this._config, field);
        if (String(nextValue ?? "") === String(previousValue ?? "")) {
          return;
        }
        if (typeof control.dataset?.value === "string") {
          control.dataset.value = String(nextValue || "");
        }
        this._setFieldValue(field, nextValue);
        this._config = normalizeConfig(this._config, { keepEmpty: true });
        this._emitConfig();
      }
      _onShadowClick(event) {
        const toggleButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorToggle));
        if (toggleButton) {
          event.preventDefault();
          event.stopPropagation();
          const focusState = this._captureFocusState();
          if (toggleButton.dataset.editorToggle === "styles") {
            this._showStyleSection = !this._showStyleSection;
          } else if (toggleButton.dataset.editorToggle === "actions") {
            this._showActionsSection = !this._showActionsSection;
          }
          this._render();
          this._restoreFocusState(focusState);
          return;
        }
        const button = event.composedPath().find((node) => node instanceof HTMLButtonElement && Boolean(node.dataset.action));
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const action = button.dataset.action;
        const index = Number(button.dataset.index);
        this._config.scenes = Array.isArray(this._config.scenes) ? this._config.scenes : [];
        if (action === "add-scene") {
          this._config.scenes.push({ entity: "", name: "", icon: "", color: "" });
          this._emitConfig();
          return;
        }
        if (!Number.isInteger(index) || index < 0 || index >= this._config.scenes.length) {
          return;
        }
        if (action === "remove-scene") {
          this._config.scenes.splice(index, 1);
          this._emitConfig();
          return;
        }
        if (action === "move-scene-up") {
          moveItem(this._config.scenes, index, index - 1);
          this._emitConfig();
          return;
        }
        if (action === "move-scene-down") {
          moveItem(this._config.scenes, index, index + 1);
          this._emitConfig();
        }
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <input
          type="${escapeHtml(options.type || "text")}"
          data-field="${escapeHtml(field)}"
          data-value-type="${escapeHtml(options.valueType || "string")}"
          value="${escapeHtml(inputValue)}"
          ${placeholder}
        />
      </label>
    `;
      }
      _renderCheckboxField(label, field, checked) {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-toggle">
        <input type="checkbox" data-field="${escapeHtml(field)}" data-value-type="boolean" ${checked ? "checked" : ""} />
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
      _renderColorField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tColorCustom = this._editorLabel("ed.person.custom_color");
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
      _renderEntityPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <label class="editor-field editor-field--full">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="scene-entity"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(inputValue)}"
          data-placeholder="${escapeHtml(options.placeholder || "")}"
        ></div>
      </label>
    `;
      }
      _renderIconPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        return `
      <div class="editor-field editor-field--full">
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
      _mountSceneEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || "";
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          Object.assign(control, { includeDomains: ["scene"], allowCustomEntity: true, entityFilter: (stateObj) => String(stateObj?.entity_id || "").startsWith("scene.") });
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: {
            entity: {
              domain: "scene"
            }
          } });
        } else {
          const input = document.createElement("input");
          input.type = "text";
          if (placeholder) input.placeholder = placeholder;
          control = input;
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
        } else {
          control.addEventListener("change", this._onShadowInput);
        }
        host.replaceChildren(control);
      }
      _renderSceneEditorCard(item, index, total) {
        return `
      <div class="scene-editor-card">
        <div class="scene-editor-card__header">
          <div class="scene-editor-card__title">${escapeHtml(this._editorLabel("ed.scenes.scenes_section_title"))} ${index + 1}</div>
          <div class="scene-editor-card__actions">
            <button type="button" data-action="move-scene-up" data-index="${index}" ${index === 0 ? "disabled" : ""}>↑</button>
            <button type="button" data-action="move-scene-down" data-index="${index}" ${index >= total - 1 ? "disabled" : ""}>↓</button>
            <button type="button" class="danger" data-action="remove-scene" data-index="${index}">${escapeHtml(this._editorLabel("ed.scenes.remove_scene"))}</button>
          </div>
        </div>
        ${this._renderEntityPickerField("ed.scenes.scene_entity", `scenes.${index}.entity`, item.entity, { placeholder: "scene.living_room_relax" })}
        ${this._renderTextField("ed.scenes.scene_name", `scenes.${index}.name`, item.name, { fullWidth: true, placeholder: this._editorLabel("ed.scenes.scene_name") })}
        ${this._renderIconPickerField("ed.scenes.scene_icon", `scenes.${index}.icon`, item.icon, { placeholder: "mdi:palette-outline" })}
        ${this._renderColorField("ed.scenes.scene_color", `scenes.${index}.color`, item.color, { fullWidth: true })}
      </div>
    `;
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config;
        const styles = getSafeStyles(config.styles);
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const animations = isObject(config.animations) ? config.animations : {};
        const scenes = Array.isArray(config.scenes) ? config.scenes : [];
        const isSingle = config.layout === "single";
        const visibleScenes = isSingle ? scenes.slice(0, 1) : scenes;
        this.shadowRoot.innerHTML = `
      <style>
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.general_section_title"))}</div>
          <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.scenes.general_section_hint"))}</div>
          <div class="editor-grid editor-grid--stacked">
            ${!isSingle ? this._renderTextField("ed.weather.card_name", "name", config.name, {
          fullWidth: true,
          placeholder: this._editorLabel("ed.scenes.name_placeholder")
        }) : ""}
            ${!isSingle ? this._renderCheckboxField("ed.scenes.show_title", "show_title", config.show_title !== false) : ""}
            ${this._renderSelectField(
          "ed.scenes.layout",
          "layout",
          config.layout,
          [
            { value: "grid", label: "ed.scenes.layout_grid" },
            { value: "list", label: "ed.scenes.layout_list" },
            { value: "single", label: "ed.scenes.layout_single" }
          ],
          { fullWidth: true }
        )}
            ${config.layout === "grid" ? this._renderTextField("ed.scenes.columns", "columns", config.columns, { type: "number", valueType: "number" }) : ""}
            ${this._renderCheckboxField("ed.scenes.use_entity_icon", "use_entity_icon", config.use_entity_icon !== false)}
            ${this._renderCheckboxField("ed.scenes.show_entity_picture", "use_entity_picture", config.use_entity_picture === true)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.scenes.scenes_section_title"))}</div>
          <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.scenes.scenes_section_hint"))}</div>
          <div class="scene-editor-list">
            ${visibleScenes.length ? visibleScenes.map((item, index) => this._renderSceneEditorCard(item, index, visibleScenes.length)).join("") : `<div class="empty-note">${escapeHtml(this._editorLabel("ed.scenes.scenes_empty"))}</div>`}
          </div>
          <div class="editor-actions" ${isSingle && scenes.length ? "hidden" : ""}>
            <button type="button" data-action="add-scene">${escapeHtml(this._editorLabel("ed.scenes.add_scene"))}</button>
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.scenes.tap_action"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.scenes.actions_section_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" class="editor-section__toggle-button" data-editor-toggle="actions" aria-expanded="${this._showActionsSection ? "true" : "false"}">
                ${escapeHtml(this._showActionsSection ? this._editorLabel("ed.weather.hide_style_settings") : this._editorLabel("ed.weather.show_style_settings"))}
              </button>
            </div>
          </div>
          ${this._showActionsSection ? `
            <div class="editor-grid editor-grid--stacked">
              ${this._renderSelectField(
          "ed.scenes.tap_action",
          "tap_action",
          config.tap_action,
          [
            { value: "activate", label: "ed.scenes.tap_activate" },
            { value: "more-info", label: "ed.scenes.tap_more_info" },
            { value: "none", label: "ed.scenes.hold_none" }
          ],
          { fullWidth: true }
        )}
              ${this._renderSelectField(
          "ed.scenes.hold_action",
          "hold_action",
          config.hold_action,
          [
            { value: "more-info", label: "ed.scenes.hold_more_info" },
            { value: "activate", label: "ed.scenes.hold_activate" },
            { value: "none", label: "ed.scenes.hold_none" }
          ],
          { fullWidth: true }
        )}
            </div>
          ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.person.haptics_section_title"))}</div>
          <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.person.haptics_section_hint"))}</div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderCheckboxField("ed.person.enable_haptics", "haptics.enabled", haptics.enabled !== false)}
            ${this._renderCheckboxField("ed.person.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderSelectField(
          "ed.person.haptic_style",
          "haptics.style",
          haptics.style || "medium",
          [
            { value: "selection", label: "ed.person.haptic_selection" },
            { value: "light", label: "ed.person.haptic_light" },
            { value: "medium", label: "ed.person.haptic_medium" },
            { value: "heavy", label: "ed.person.haptic_heavy" },
            { value: "success", label: "ed.person.haptic_success" },
            { value: "warning", label: "ed.person.haptic_warning" },
            { value: "failure", label: "ed.person.haptic_failure" }
          ],
          { fullWidth: true }
        )}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.weather.styles_section_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" class="editor-section__toggle-button" data-editor-toggle="styles" aria-expanded="${this._showStyleSection ? "true" : "false"}">
                ${escapeHtml(this._showStyleSection ? this._editorLabel("ed.weather.hide_style_settings") : this._editorLabel("ed.weather.show_style_settings"))}
              </button>
            </div>
          </div>
          ${this._showStyleSection ? `
            <div class="editor-grid editor-grid--stacked">
              ${this._renderColorField("ed.scenes.styles_accent", "styles.accent", styles.accent || DEFAULT_CONFIG.styles.accent, { fullWidth: true })}
              <div class="editor-styles-subgroup editor-field--full">
                <div class="editor-styles-subgroup__title">${escapeHtml(this._editorLabel("ed.scenes.styles_card_section"))}</div>
                <div class="editor-styles-subgroup__hint">${escapeHtml(this._editorLabel("ed.scenes.styles_card_hint"))}</div>
                ${this._renderColorField("ed.entity.style_card_bg", "styles.card.background", styles.card?.background, { fullWidth: true })}
                ${this._renderTextField("ed.entity.style_card_border", "styles.card.border", styles.card?.border, { fullWidth: true })}
                ${this._renderTextField("ed.entity.style_card_shadow", "styles.card.box_shadow", styles.card?.box_shadow, { fullWidth: true })}
                ${this._renderTextField("ed.person.style_card_padding", "styles.card.padding", styles.card?.padding || DEFAULT_CONFIG.styles.card.padding)}
                ${this._renderTextField("ed.person.style_card_gap", "styles.card.gap", styles.card?.gap || DEFAULT_CONFIG.styles.card.gap)}
                ${window.NodaliaUtils.renderEditorCardBorderRadiusHtml({
          escapeHtml,
          field: "styles.card.border_radius",
          value: styles.card?.border_radius || DEFAULT_CONFIG.styles.card.border_radius,
          tHeading: this._editorLabel("ed.entity.style_card_radius_presets"),
          labels: {
            pill: this._editorLabel("ed.entity.chip_radius_pill"),
            soft: this._editorLabel("ed.entity.chip_radius_soft"),
            round: this._editorLabel("ed.entity.chip_radius_round"),
            square: this._editorLabel("ed.entity.chip_radius_square")
          }
        })}
              </div>

              <div class="editor-styles-subgroup editor-field--full">
                <div class="editor-styles-subgroup__title">${escapeHtml(this._editorLabel("ed.scenes.styles_icon_section"))}</div>
                <div class="editor-styles-subgroup__hint">${escapeHtml(this._editorLabel("ed.scenes.styles_icon_hint"))}</div>
                ${this._renderTextField("ed.person.style_title_size", "styles.icon.size", styles.icon?.size || DEFAULT_CONFIG.styles.icon.size)}
                ${this._renderColorField("ed.entity.style_main_bubble_bg", "styles.icon.background", styles.icon?.background, { fullWidth: true })}
                ${this._renderColorField("ed.person.style_avatar_color", "styles.icon.color", styles.icon?.color, { fullWidth: true })}
                ${this._renderColorField("ed.entity.style_icon_on", "styles.icon.on_color", styles.icon?.on_color, { fullWidth: true })}
              </div>

              <div class="editor-styles-subgroup editor-field--full">
                <div class="editor-styles-subgroup__title">${escapeHtml(this._editorLabel("ed.scenes.styles_buttons_section"))}</div>
                <div class="editor-styles-subgroup__hint">${escapeHtml(this._editorLabel("ed.scenes.styles_buttons_hint"))}</div>
                ${this._renderColorField("ed.scenes.style_button_bg", "styles.button.background", styles.button?.background, { fullWidth: true })}
                ${this._renderTextField("ed.scenes.style_button_border", "styles.button.border", styles.button?.border, { fullWidth: true })}
                ${this._renderTextField("ed.scenes.style_button_min_height", "styles.button.min_height", styles.button?.min_height || DEFAULT_CONFIG.styles.button.min_height)}
                ${this._renderTextField("ed.entity.style_main_button_size", "styles.button.icon_size", styles.button?.icon_size || DEFAULT_CONFIG.styles.button.icon_size)}
                ${this._renderTextField("ed.circular_gauge.value_size", "styles.button.label_size", styles.button?.label_size || DEFAULT_CONFIG.styles.button.label_size)}
                ${this._renderTextField("ed.person.style_title_size", "styles.title_size", styles.title_size || DEFAULT_CONFIG.styles.title_size)}
                ${window.NodaliaUtils.renderEditorChipBorderRadiusHtml({
          escapeHtml,
          field: "styles.button.border_radius",
          value: styles.button?.border_radius || DEFAULT_CONFIG.styles.button.border_radius,
          tHeading: this._editorLabel("ed.entity.style_chip_radius"),
          labels: {
            pill: this._editorLabel("ed.entity.chip_radius_pill"),
            soft: this._editorLabel("ed.entity.chip_radius_soft"),
            round: this._editorLabel("ed.entity.chip_radius_round"),
            square: this._editorLabel("ed.entity.chip_radius_square")
          }
        })}
              </div>

              <div class="editor-styles-subgroup editor-field--full">
                <div class="editor-styles-subgroup__title">${escapeHtml(this._editorLabel("ed.scenes.styles_launch_section"))}</div>
                <div class="editor-styles-subgroup__hint">${escapeHtml(this._editorLabel("ed.scenes.styles_launch_hint"))}</div>
                ${this._renderTextField("ed.scenes.launch_duration", "animations.launch_duration", animations.launch_duration || DEFAULT_CONFIG.animations.launch_duration, { type: "number", valueType: "number" })}
              </div>
            </div>
          ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="scene-entity"]').forEach((host) => this._mountSceneEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
          control.addEventListener("value-changed", this._onShadowValueChanged);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaScenesCardEditor = NodaliaScenesCardEditor;
    return NodaliaScenesCardEditor;
  }

  // src/cards/scenes/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaScenesCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaScenesCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Scenes Card",
    description: "Cinematic Home Assistant scene moods with per-scene tints and launch feedback",
    preview: true,
    documentationURL: "https://github.com/danielmigueltejedor/nodalia-cards"
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_SCENES__ = publicApi;
})();
