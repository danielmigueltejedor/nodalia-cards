/* Generated from src/cards/navigation. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/navigation/navigation-constants.ts
  var CARD_TAG = "nodalia-navigation-bar";
  var EDITOR_TAG = "nodalia-navigation-bar-editor";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };
  var MUSIC_ASSISTANT_BROWSER_EXCLUDE_PATTERNS = [
    "ai generated",
    "ai-generated",
    "image",
    "image upload",
    "generated images",
    "camera",
    "cameras",
    "dlna",
    "dlna server",
    "dlna servers",
    "frigate",
    "my media",
    "text to speech",
    "tts",
    "xbox game media",
    "xbox",
    "imagenes generadas",
    "images",
    "imagenes"
  ];
  var MUSIC_ASSISTANT_DIRECTORY_ICON_RULES = [
    {
      patterns: [
        "artists",
        "artistas",
        "artistes",
        "артисты",
        "artiști",
        "艺术家",
        "καλλιτέχνες"
      ],
      icon: "mdi:account-music"
    },
    {
      patterns: [
        "albums",
        "albumes",
        "álbumes",
        "álbums",
        "albuns",
        "альбомы",
        "专辑",
        "άλμπουμ"
      ],
      icon: "mdi:album"
    },
    {
      patterns: [
        "tracks",
        "songs",
        "canciones",
        "temas",
        "pistas",
        "faixas",
        "músicas",
        "треки",
        "曲目",
        "κομμάτια",
        "piese"
      ],
      icon: "mdi:music-note"
    },
    {
      patterns: [
        "playlists",
        "listas",
        "listas de reproduccion",
        "listas de reproducción",
        "listas de reprodução",
        "плейлисты",
        "播放列表",
        "liste de redare",
        "λίστες αναπαραγωγής"
      ],
      icon: "mdi:playlist-music"
    },
    {
      patterns: [
        "radio stations",
        "radios",
        "emisoras",
        "stations",
        "estações",
        "радио",
        "радиостанции",
        "广播电台",
        "stații radio",
        "ραδιοφωνικοί"
      ],
      icon: "mdi:radio"
    },
    { patterns: ["podcasts", "подкасты", "播客", "podcasturi"], icon: "mdi:podcast" },
    {
      patterns: ["audiobooks", "audiolibros", "audiolivros", "аудиокниги", "有声书", "cărți audio", "ακουστικά βιβλία"],
      icon: "mdi:book-music"
    },
    {
      patterns: ["genres", "generos", "géneros", "жанры", "流派", "genuri", "είδη"],
      icon: "mdi:shape"
    },
    {
      patterns: [
        "favorites",
        "favourites",
        "favoritos",
        "избранное",
        "收藏",
        "favorite",
        "αγαπημένα"
      ],
      icon: "mdi:heart"
    },
    {
      patterns: [
        "recent",
        "recently",
        "recientes",
        "recentemente",
        "недавно",
        "最近",
        "πρόσφατα",
        "redări recente"
      ],
      icon: "mdi:history"
    },
    {
      patterns: [
        "search",
        "buscar",
        "busqueda",
        "búsqueda",
        "pesquisar",
        "поиск",
        "搜索",
        "căutare",
        "αναζήτηση"
      ],
      icon: "mdi:magnify"
    }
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

  // src/cards/navigation/navigation-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var compactConfig = utils.compactConfig.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var clamp = utils.clamp.bind(utils);

  // src/cards/navigation/navigation-config.ts
  var DEFAULT_CONFIG = {
    title: "",
    show_labels: false,
    animations: {
      enabled: true,
      bar_duration: 160,
      popup_duration: 220,
      media_duration: 240,
      button_bounce_duration: 220,
      dock_entrance_duration: 420
    },
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: []
    },
    layout: {
      fixed: true,
      reserve_space: true,
      reserve_height: "calc(90px + env(safe-area-inset-bottom, 0px))",
      position: "bottom",
      stack_gap: "12px",
      show_desktop: false,
      mobile_breakpoint: 1279,
      z_index: 2,
      side_margin: "0px",
      offset: "0px",
      full_width: false
    },
    styles: {
      bar: {
        background: "var(--ha-card-background, var(--card-background-color, rgba(32, 34, 42, 0.94)))",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "12px 16px calc(12px + env(safe-area-inset-bottom, 0px)) 16px",
        min_height: "90px",
        gap: "20px",
        justify_content: "space-evenly",
        max_width: "100%",
        backdrop_filter: "none"
      },
      button: {
        size: "54px",
        border_radius: "999px",
        background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
        color: "var(--primary-text-color)",
        active_color: "var(--primary-color)",
        active_background: "color-mix(in srgb, var(--primary-color) 18%, transparent)",
        icon_size: "28px",
        icon_offset_x: "0px",
        icon_offset_y: "-1px",
        label_color: "var(--secondary-text-color)",
        active_label_color: "var(--primary-color)",
        label_size: "12px",
        label_gap: "6px"
      },
      badge: {
        background: "var(--error-color)",
        color: "var(--text-primary-color, #fff)",
        min_size: "18px",
        font_size: "11px"
      },
      popup: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "24px",
        box_shadow: "0 18px 40px rgba(0, 0, 0, 0.22)",
        layout: "auto",
        label_size: "13px",
        padding: "12px",
        min_width: "220px",
        max_width: "380px",
        item_gap: "12px",
        item_size: "48px",
        backdrop: "rgba(0, 0, 0, 0.18)"
      },
      media_player: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "14px",
        min_height: "104px",
        artwork_size: "64px",
        control_size: "40px",
        title_size: "12px",
        subtitle_size: "10px",
        progress_color: "var(--primary-color)",
        progress_background: "rgba(var(--rgb-primary-color), 0.14)",
        overlay_color: "rgba(0, 0, 0, 0.32)",
        dot_size: "8px"
      }
    },
    media_player: {
      show: void 0,
      show_desktop: false,
      album_cover_background: true,
      artwork: {
        mode: "immersive"
      },
      gap: "0px",
      reserve_height: "116px",
      players: []
    },
    routes: []
  };
  var STUB_CONFIG = {
    show_labels: false,
    layout: {
      show_desktop: true
    },
    styles: {
      bar: {
        border_radius: "32px",
        padding: "12px 16px"
      },
      button: {
        size: "60px",
        label_size: "8px"
      },
      popup: {
        max_width: "320px",
        item_size: "32px"
      },
      media_player: {
        border_radius: "24px",
        padding: "10px",
        artwork_size: "92px"
      }
    },
    routes: [
      { icon: "mdi:view-dashboard", label: "Home", path: "/lovelace/home" },
      { icon: "mdi:devices", label: "Devices", path: "/config/devices/dashboard" },
      { icon: "mdi:creation", label: "Automations", path: "/config/automation/dashboard" },
      { icon: "mdi:cog", label: "Settings", path: "/config/dashboard" },
      { icon: "mdi:account", label: "Profile", path: "/profile" },
      { icon: "mdi:dots-horizontal", label: "More", path: "/config/dashboard" }
    ]
  };
  function normalizeConfig(config = {}) {
    const baseConfig = isObject(config) ? { ...config } : {};
    if (!Array.isArray(baseConfig.routes) && Array.isArray(baseConfig.items)) {
      baseConfig.routes = baseConfig.items;
      delete baseConfig.items;
    }
    if (!Array.isArray(baseConfig.routes)) {
      throw new Error('"routes" is required and must be an array');
    }
    const mergedConfig = mergeConfig(DEFAULT_CONFIG, baseConfig);
    const media = { ...DEFAULT_CONFIG.media_player, ...isObject(mergedConfig.media_player) ? mergedConfig.media_player : {} };
    const artwork = isObject(media.artwork) ? media.artwork : {};
    const artworkMode = String(artwork.mode || "").trim().toLowerCase();
    const mediaFields = {
      players: Array.isArray(media.players) ? media.players.filter((item) => isObject(item)) : [],
      artwork: {
        mode: artworkMode === "blur" ? "blur" : "immersive"
      }
    };
    const mediaPlayer = { ...media, ...mediaFields };
    const security = window.NodaliaUtils.normalizeSecurityConfig?.(mergedConfig.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(mergedConfig.security) ? mergedConfig.security : {} };
    const rawStyles = isObject(mergedConfig.styles) ? mergedConfig.styles : {};
    const projected = normalizeControlStyles(rawStyles, DEFAULT_CONFIG.styles);
    const styles = {
      ...rawStyles,
      ...projected,
      bar: { ...isObject(rawStyles.bar) ? rawStyles.bar : {}, ...projected.bar },
      button: { ...isObject(rawStyles.button) ? rawStyles.button : {}, ...projected.button },
      badge: { ...isObject(rawStyles.badge) ? rawStyles.badge : {}, ...projected.badge },
      popup: { ...isObject(rawStyles.popup) ? rawStyles.popup : {}, ...projected.popup },
      media_player: { ...isObject(rawStyles.media_player) ? rawStyles.media_player : {}, ...projected.media_player }
    };
    const layout = { ...DEFAULT_CONFIG.layout, ...isObject(mergedConfig.layout) ? mergedConfig.layout : {} };
    const routes = (Array.isArray(mergedConfig.routes) ? mergedConfig.routes.filter((item) => isObject(item)) : []).map((route) => route.popup === void 0 ? route : { ...route, popup: Array.isArray(route.popup) ? route.popup.filter((item) => isObject(item)) : [] });
    const fields = { routes, media_player: mediaPlayer, security, styles, layout };
    const normalized = { ...mergedConfig, ...fields };
    return normalized;
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/shared/css-url.ts
  var CSS_URL_UNSAFE_CHARS = /* @__PURE__ */ new Set(['"', "'", "(", ")", "\\"]);
  function encodeCssUrl(rawUrl) {
    const value = String(rawUrl ?? "").trim();
    if (!value) {
      return "";
    }
    let encoded = "";
    for (let index = 0; index < value.length; index += 1) {
      const char = value[index] ?? "";
      const code = value.charCodeAt(index);
      if (code <= 32 || code === 127 || CSS_URL_UNSAFE_CHARS.has(char)) {
        encoded += `%${code.toString(16).toUpperCase().padStart(2, "0")}`;
      } else {
        encoded += char;
      }
    }
    return encoded;
  }

  // src/shared/url-query.ts
  function appendUrlQueryParam(url, key, value, replaceExisting = false) {
    const rawUrl = String(url || "").trim();
    if (!rawUrl || value === null || value === void 0 || value === "") {
      return rawUrl;
    }
    const fragmentIndex = rawUrl.indexOf("#");
    const base = fragmentIndex < 0 ? rawUrl : rawUrl.slice(0, fragmentIndex);
    const fragment = fragmentIndex < 0 ? "" : rawUrl.slice(fragmentIndex);
    const encodedKey = encodeURIComponent(String(key));
    const encodedValue = encodeURIComponent(String(value));
    const escapedKey = encodedKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const existingPattern = new RegExp(`([?&])${escapedKey}=[^&]*`);
    if (replaceExisting && existingPattern.test(base)) {
      return base.replace(existingPattern, `$1${encodedKey}=${encodedValue}`) + fragment;
    }
    return `${base}${base.includes("?") ? "&" : "?"}${encodedKey}=${encodedValue}${fragment}`;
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
  function sanitizeCssRuntimeText(value, fallback) {
    const raw = String(value ?? "").trim();
    if (!raw || isUnsafeCssValue(raw)) {
      return fallback;
    }
    return raw;
  }

  // src/shared/render-signature.ts
  function toKey(value) {
    if (value === null || value === void 0) return "";
    if (typeof value === "number") return Number.isFinite(value) ? String(value) : "";
    return String(value);
  }
  function joinParts(parts, sectionSeparator = "||", valueSeparator = "::") {
    return (Array.isArray(parts) ? parts : []).map((part) => {
      if (!part || typeof part !== "object" || !("values" in part) || !Array.isArray(part.values)) return "";
      const prefix = "prefix" in part ? String(part.prefix || "") : "";
      return `${prefix}${part.values.map((value) => toKey(value)).join(valueSeparator)}`;
    }).filter(Boolean).join(sectionSeparator);
  }
  var renderSignature = { joinParts, toKey };

  // src/shared/editor-object-paths.ts
  var isObject2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  var isUnsafeConfigPathKey2 = (key) => key === "__proto__" || key === "constructor" || key === "prototype";
  function setByPath(target, path, value) {
    if (!isObject2(target) || typeof path !== "string") return;
    const parts = path.split(".");
    if (parts.some((part) => isUnsafeConfigPathKey2(part))) {
      return;
    }
    let cursor = target;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const key = parts[index];
      if (key === void 0) return;
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        return;
      }
      const current = Object.prototype.hasOwnProperty.call(cursor, key) ? cursor[key] : void 0;
      if (!isObject2(current)) {
        Object.defineProperty(cursor, key, {
          configurable: true,
          enumerable: true,
          value: {},
          writable: true
        });
      }
      const child = cursor[key];
      if (!isObject2(child)) return;
      cursor = child;
    }
    const finalKey = parts[parts.length - 1];
    if (finalKey === void 0) return;
    if (finalKey === "__proto__" || finalKey === "constructor" || finalKey === "prototype") {
      return;
    }
    Object.defineProperty(cursor, finalKey, {
      configurable: true,
      enumerable: true,
      value,
      writable: true
    });
  }
  function deleteByPath(target, path) {
    if (!isObject2(target) || typeof path !== "string") return;
    const parts = path.split(".");
    if (parts.some((part) => isUnsafeConfigPathKey2(part))) {
      return;
    }
    let cursor = target;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const key = parts[index];
      if (key === void 0) return;
      if (!Object.prototype.hasOwnProperty.call(cursor, key) || !isObject2(cursor[key])) {
        return;
      }
      const child = cursor[key];
      if (!isObject2(child)) return;
      cursor = child;
    }
    const finalKey = parts[parts.length - 1];
    if (finalKey !== void 0) delete cursor[finalKey];
  }

  // src/shared/editor-lists.ts
  var isUnknownArray = (value) => Array.isArray(value);
  function moveItem(array, fromIndex, toIndex) {
    if (!isUnknownArray(array)) {
      return array;
    }
    if (!Number.isInteger(fromIndex) || !Number.isInteger(toIndex) || fromIndex < 0 || toIndex < 0 || fromIndex >= array.length || toIndex >= array.length || fromIndex === toIndex) {
      return array;
    }
    const removed = array.splice(fromIndex, 1);
    array.splice(toIndex, 0, ...removed);
    return array;
  }

  // src/shared/media-values.ts
  function formatDuration(totalSeconds) {
    const numeric = typeof totalSeconds === "number" || typeof totalSeconds === "string" ? Number(totalSeconds) : 0;
    const safeSeconds = Number.isFinite(numeric) ? Math.max(0, Math.floor(numeric)) : 0;
    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor(safeSeconds % 3600 / 60);
    const seconds = safeSeconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }
  function sanitizeMediaArtworkUrl(value, hass) {
    const raw = String(value || "").trim();
    if (!raw) {
      return "";
    }
    const safe = window.NodaliaUtils?.sanitizeActionUrl?.(raw, { allowRelative: true }) || "";
    if (!safe) {
      return "";
    }
    if (/^(?:https?:)?\/\//i.test(safe)) {
      return safe;
    }
    if (typeof hass?.hassUrl === "function" && safe.startsWith("/")) {
      return hass.hassUrl(safe);
    }
    return safe;
  }

  // src/cards/navigation/navigation-helpers.ts
  function trimTrailingSlashes(value) {
    let end = value.length;
    while (end > 0 && value.charCodeAt(end - 1) === 47) end -= 1;
    return value.slice(0, end);
  }
  function appendQueryParam(url, key, value) {
    return appendUrlQueryParam(url, key, value, true);
  }
  function arrayFromCsv(value) {
    return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
  }
  function normalizeTextKey(value) {
    return String(value || "").trim().toLowerCase();
  }
  function sanitizeCssRuntimeValue(value) {
    return sanitizeCssRuntimeText(value, "");
  }
  function getRenderSignatureRuntime() {
    return window.NodaliaRenderSignature || renderSignature;
  }
  function parsePrimitiveValue(value) {
    if (value === "true") {
      return true;
    }
    if (value === "false") {
      return false;
    }
    if (typeof value === "string" && /^-?\d+(\.\d+)?$/.test(value)) {
      return Number(value);
    }
    return value;
  }
  function escapeSelectorValue(value) {
    if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
      return CSS.escape(String(value));
    }
    return String(value).replaceAll('"', '\\"');
  }
  function normalizePath(value) {
    if (!value || typeof value !== "string") {
      return null;
    }
    if (/^[a-z]+:\/\//i.test(value)) {
      return null;
    }
    try {
      const url = new URL(value, window.location.origin);
      return trimTrailingSlashes(url.pathname || "/") || "/";
    } catch (_error) {
      const pathEnd = value.search(/[?#]/);
      return trimTrailingSlashes((pathEnd < 0 ? value : value.slice(0, pathEnd)) || "/") || "/";
    }
  }
  function matchPath(currentPath, candidatePath, mode) {
    if (!currentPath || !candidatePath) {
      return false;
    }
    if (mode === "prefix") {
      return currentPath === candidatePath || currentPath.startsWith(`${candidatePath}/`);
    }
    return currentPath === candidatePath;
  }

  // src/cards/media-player/media-player-artwork.ts
  var PALETTE_CACHE = /* @__PURE__ */ new Map();
  var PALETTE_REQUESTS = /* @__PURE__ */ new Map();
  var ARTWORK_CACHE_LIMIT = 64;
  function boundCache(cache) {
    while (cache.size > ARTWORK_CACHE_LIMIT) {
      const first = cache.keys().next().value;
      if (first === void 0) break;
      cache.delete(first);
    }
  }
  function extractArtworkPalette(image) {
    try {
      const canvas = document.createElement("canvas");
      const width = 24;
      const height = 24;
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) {
        return null;
      }
      context.drawImage(image, 0, 0, width, height);
      const { data } = context.getImageData(0, 0, width, height);
      let red = 0;
      let green = 0;
      let blue = 0;
      let count = 0;
      for (let index = 0; index < data.length; index += 4) {
        const alpha = data[index + 3] ?? 0;
        if (alpha < 96) {
          continue;
        }
        const r = data[index] ?? 0;
        const g = data[index + 1] ?? 0;
        const b = data[index + 2] ?? 0;
        red += r;
        green += g;
        blue += b;
        count += 1;
      }
      if (!count) {
        return null;
      }
      const primary = `rgb(${Math.round(red / count)}, ${Math.round(green / count)}, ${Math.round(blue / count)})`;
      const linear = (channel) => {
        const value = Math.round(channel / count) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      };
      const luminance = 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
      return {
        primary,
        foreground: luminance > 0.179 ? "dark" : "light"
      };
    } catch (_error) {
      return null;
    }
  }
  function getCachedArtworkPalette(url) {
    return PALETTE_CACHE.get(url) || null;
  }
  function setCachedArtworkPalette(url, palette) {
    PALETTE_CACHE.set(url, palette);
    boundCache(PALETTE_CACHE);
  }
  function sampleArtworkPalette(url) {
    const key = String(url || "").trim();
    const cached = getCachedArtworkPalette(key);
    if (cached) return Promise.resolve(cached);
    const pending = PALETTE_REQUESTS.get(key);
    if (pending) return pending;
    const request = loadArtworkPalette(key).finally(() => {
      if (PALETTE_REQUESTS.get(key) === request) PALETTE_REQUESTS.delete(key);
    });
    PALETTE_REQUESTS.set(key, request);
    boundCache(PALETTE_REQUESTS);
    return request;
  }
  async function loadArtworkPalette(url) {
    const nextUrl = String(url || "").trim();
    if (!nextUrl) {
      return null;
    }
    const cached = getCachedArtworkPalette(nextUrl);
    if (cached) {
      return cached;
    }
    try {
      const image = new Image();
      image.decoding = "async";
      image.crossOrigin = "anonymous";
      const loaded = await new Promise((resolve) => {
        let settled = false;
        const timeout = setTimeout(() => {
          settle(false);
          image.src = "";
        }, 4e3);
        const settle = (success) => {
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          image.onload = null;
          image.onerror = null;
          resolve(success);
        };
        image.onload = () => settle(true);
        image.onerror = () => settle(false);
        image.src = nextUrl;
      });
      if (!loaded) {
        return null;
      }
      const palette = extractArtworkPalette(image);
      if (palette) {
        setCachedArtworkPalette(nextUrl, palette);
      }
      return palette;
    } catch (_error) {
      return null;
    }
  }
  function artworkCacheToken(state) {
    if (!state) return "";
    return [
      state.attributes.entity_picture || state.attributes.entity_picture_local,
      state.attributes.media_content_id,
      state.attributes.media_title,
      state.attributes.media_artist,
      state.attributes.media_album_name,
      state.attributes.app_name
    ].map((value) => String(value || "")).filter(Boolean).join("|");
  }

  // src/cards/media-player/media-player-control-theme.ts
  var requests = /* @__PURE__ */ new WeakMap();
  var themes = /* @__PURE__ */ new WeakMap();
  var prepared = /* @__PURE__ */ new Set();
  var displayedArtwork = /* @__PURE__ */ new WeakMap();
  var renderRequests = /* @__PURE__ */ new WeakMap();
  function prepareArtworkTheme(owner, url, render) {
    if (displayedArtwork.get(owner) === url || !url || getCachedArtworkPalette(url) || prepared.has(url)) {
      displayedArtwork.set(owner, url);
      renderRequests.delete(owner);
      return true;
    }
    const existing = renderRequests.get(owner);
    if (existing?.url === url) return false;
    const token = {};
    renderRequests.set(owner, { url, token });
    void sampleArtworkPalette(url).then(() => {
      if (renderRequests.get(owner)?.token !== token) return;
      renderRequests.delete(owner);
      prepared.add(url);
      if (prepared.size > 64) {
        const first = prepared.values().next().value;
        if (first !== void 0) prepared.delete(first);
      }
      if (owner.isConnected) render();
    });
    return false;
  }
  function releaseArtworkTheme(owner) {
    renderRequests.delete(owner);
    displayedArtwork.delete(owner);
    themes.delete(owner);
    const root = owner.shadowRoot;
    root?.querySelectorAll(".media-player-card").forEach((host) => {
      if (host instanceof HTMLElement) requests.delete(host);
    });
  }
  async function applyArtworkControlTheme(host, url) {
    if (!host) return;
    const root = host.getRootNode();
    const owner = root instanceof ShadowRoot ? root.host : host;
    const token = {};
    requests.set(host, token);
    if (!url) {
      themes.delete(owner);
      host.removeAttribute("data-artwork-controls");
      host.style.removeProperty("--media-control-tint");
      host.style.removeProperty("--media-control-ink");
      return;
    }
    const apply = (theme2) => {
      host.style.setProperty("--media-control-tint", theme2.tint);
      host.style.setProperty("--media-control-ink", theme2.ink);
      host.setAttribute("data-artwork-controls", "");
    };
    const cached = getCachedArtworkPalette(url);
    if (cached) {
      const theme2 = { url, tint: cached.primary, ink: cached.foreground === "dark" ? "#000" : "#fff" };
      themes.set(owner, theme2);
      apply(theme2);
      return;
    }
    const previous = themes.get(owner);
    if (previous) {
      apply(previous);
      if (previous.url === url) return;
    }
    const palette = await sampleArtworkPalette(url);
    if (!palette || requests.get(host) !== token || !host.isConnected) return;
    const theme = { url, tint: palette.primary, ink: palette.foreground === "dark" ? "#000" : "#fff" };
    themes.set(owner, theme);
    apply(theme);
  }
  var MEDIA_CONTROL_STYLES = `
  .media-player-card .media-player__transport-shell { width:100%; }
  .media-player-card .media-player__transport-cluster {
    display:grid; grid-template-columns:minmax(0, 1fr) auto minmax(0, 1fr);
    gap:8px; width:100%; align-items:center;
  }
  .media-player__transport-side { display:flex; flex-wrap:wrap; gap:8px; min-width:0; align-items:center; }
  .media-player__transport-side--start { justify-content:flex-end; }
  .media-player__transport-side--end { justify-content:flex-start; }
  .media-player-card .media-player__transport-addon { position:static; transform:none; }

  .media-player__control, .media-player__volume-button, .media-player__chip, .media-player__collapse, .media-player__transport, .media-player__dots {
    -webkit-backdrop-filter: blur(22px) saturate(1.35);
    backdrop-filter: blur(22px) saturate(1.35);
    box-sizing: border-box;
    touch-action: manipulation;
    transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .media-player__control:hover, .media-player__volume-button:hover, .media-player__collapse:hover {
    background-color: color-mix(in srgb, var(--media-control-tint, var(--primary-text-color, #fff)) 11%, transparent);
    transform: translateY(-1px);
  }
  .media-player__control:focus-visible, .media-player__volume-button:focus-visible,
  .media-player__collapse:focus-visible {
    outline: 2px solid var(--primary-text-color, #fff);
    outline-offset: 3px;
  }
  .media-player-card :is(.media-player__control, .media-player__volume-button, .media-player__chip, .media-player__collapse, .media-player__transport, .media-player__dots) {
    background-color: color-mix(in srgb, var(--media-control-tint, var(--primary-text-color, #fff)) 4.5%, transparent);
    background-image: linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color, #fff) 4.5%, transparent) 0%, transparent 52%);
    color: var(--media-control-ink, var(--primary-text-color, #fff));
    border: 0 solid transparent;
    box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color, #fff) 9%, transparent), 0 8px 24px rgba(0, 0, 0, 0.14);
    text-shadow: none;
  }
  .media-player-card[data-artwork-controls] :is(.media-player__control, .media-player__volume-button, .media-player__chip, .media-player__collapse, .media-player__transport, .media-player__dots) {
    background-color: color-mix(in srgb, var(--media-control-tint, var(--primary-text-color, #fff)) 24%, transparent);
    background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 48%, transparent 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 8px 24px rgba(0, 0, 0, 0.22);
  }
  .media-player-card :is(.media-player__control, .media-player__volume-button, .media-player__collapse) ha-icon {
    color: inherit;
  }
  .media-player-card .media-player__dot::before {
    background: color-mix(in srgb, var(--media-control-ink, var(--primary-text-color, #fff)) 45%, transparent);
  }
  .media-player-card .media-player__dot.active::before {
    background: var(--media-control-ink, var(--primary-text-color, #fff));
  }
  @media (prefers-reduced-motion: reduce) {
    .media-player__control, .media-player__volume-button { transition: none; }
  }
`;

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

  // src/cards/navigation/navigation-card.ts
  var navRecord = (value) => isObject(value) ? value : {};
  var navText = (value) => String(value ?? "");
  var _lazyNodaliaNavigationBarCard;
  function loadNodaliaNavigationBarCard() {
    if (_lazyNodaliaNavigationBarCard) {
      return _lazyNodaliaNavigationBarCard;
    }
    class NodaliaNavigationBarCard extends HTMLElement {
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        const config = cloneConfigValue(STUB_CONFIG);
        const entityId = window.NodaliaUtils?.findStubEntityIds?.(hass, entities, entitiesFallback, ["media_player"], 1)[0] || "";
        return entityId ? { ...config, media_player: { players: [{ entity: entityId, label: hass?.states?.[entityId]?.attributes?.friendly_name || "" }] } } : config;
      }
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._generation = 0;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._modalRestoreSelector = "";
        this._modalKind = "";
        this._config = normalizeConfig({ routes: [] });
        this._configured = false;
        this._hass = null;
        this._renderedRoutes = [];
        this._popupState = null;
        this._mediaBrowserState = null;
        this._mediaBrowserRequestToken = 0;
        this._popupPositionFrame = null;
        this._activeMediaPlayerIndex = 0;
        this._activeMediaPlayerEntity = "";
        this._mediaPlayerExpanded = false;
        this._mediaTicker = null;
        this._lastRenderSignature = "";
        this._animateDockEntranceNext = true;
        this._dockEntrancePlayed = false;
        this._dockEntranceResetFrame = 0;
        this._lastShouldHide = false;
        this._playDockEntrance = false;
        this._lastMediaToggleVisible = false;
        this._playPopupEntrance = false;
        this._lastMediaPlayerCardVisible = false;
        this._resizeSyncTimer = 0;
        this._onResize = () => {
          if (this._resizeSyncTimer) {
            window.clearTimeout(this._resizeSyncTimer);
          }
          const generation = this._generation;
          this._resizeSyncTimer = window.setTimeout(() => {
            if (generation !== this._generation) return;
            this._resizeSyncTimer = 0;
            if (!this.isConnected) {
              return;
            }
            this._closePopup(false);
            this._closeMediaBrowser(false);
            this._render();
          }, 100);
        };
        this._onLocationChange = () => {
          this._closePopup(false);
          this._closeMediaBrowser(false);
          this._render();
        };
        this._onWindowKeyDown = (event) => {
          if (event.key === "Escape" && this._mediaBrowserState) {
            event.preventDefault();
            this._closeMediaBrowser();
            return;
          }
          if (event.key === "Escape" && this._popupState) {
            event.preventDefault();
            this._closePopup();
          }
        };
        this._onVisibilityChange = () => {
          if (typeof document !== "undefined" && document.hidden) {
            if (this._mediaTicker) {
              window.clearInterval(this._mediaTicker);
              this._mediaTicker = null;
            }
            return;
          }
          this._render();
        };
        this._onShadowClick = this._onShadowClick.bind(this);
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("keydown", (event) => {
          if (window.NodaliaUtils?.isKeyboardActivationEvent?.(event) && event.target instanceof HTMLElement && event.target.dataset.navMediaInfo === "true") {
            event.preventDefault();
            this._onShadowClick(event);
          }
        });
      }
      connectedCallback() {
        window.addEventListener("resize", this._onResize);
        window.addEventListener("popstate", this._onLocationChange);
        window.addEventListener("location-changed", this._onLocationChange);
        window.addEventListener("keydown", this._onWindowKeyDown);
        document.addEventListener("visibilitychange", this._onVisibilityChange);
        this._render();
      }
      disconnectedCallback() {
        window.removeEventListener("resize", this._onResize);
        window.removeEventListener("popstate", this._onLocationChange);
        window.removeEventListener("location-changed", this._onLocationChange);
        window.removeEventListener("keydown", this._onWindowKeyDown);
        document.removeEventListener("visibilitychange", this._onVisibilityChange);
        this._releaseViewWork();
      }
      _releaseViewWork() {
        ++this._generation;
        this._mediaBrowserRequestToken += 1;
        this._mediaBrowserState = null;
        if (this._popupPositionFrame) {
          cancelAnimationFrame(this._popupPositionFrame);
          this._popupPositionFrame = null;
        }
        if (this._mediaTicker) {
          window.clearInterval(this._mediaTicker);
          this._mediaTicker = null;
        }
        if (this._dockEntranceResetFrame) {
          window.cancelAnimationFrame(this._dockEntranceResetFrame);
          this._dockEntranceResetFrame = 0;
        }
        if (this._resizeSyncTimer) {
          window.clearTimeout(this._resizeSyncTimer);
          this._resizeSyncTimer = 0;
        }
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._popupState = null;
        this._modalRestoreSelector = "";
        this._modalKind = "";
        window.NodaliaUtils?.releaseModalFocus?.(this);
        releaseArtworkTheme(this);
      }
      _resetContextView() {
        this._releaseViewWork();
        this._mediaPlayerExpanded = false;
        this._activeMediaPlayerIndex = 0;
        this._activeMediaPlayerEntity = "";
        this._lastRenderSignature = "";
        this.shadowRoot?.replaceChildren();
      }
      setConfig(config) {
        this._resetContextView();
        this._config = normalizeConfig(config);
        this._configured = true;
        this._lastRenderSignature = "";
        this._render();
      }
      set hass(hass) {
        const user = `${hass?.user?.id ?? ""}:${hass?.user?.is_admin === true}`;
        if (this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== user) {
          this._resetContextView();
          this._contextConnection = hass?.connection;
          this._contextAuth = hass?.auth;
          this._contextUser = user;
        }
        this._hass = hass;
        if (!this.isConnected) return;
        const nextSignature = this._getRenderSignature(hass);
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          this._patchMediaVolumeControls();
          this._refreshMediaProgress();
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        return 1;
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: 1,
          min_columns: 4
        };
      }
      _language(hass = this._hass) {
        return window.NodaliaI18n?.resolveLanguage?.(hass, navText(this._config.language || "auto")) ?? "en";
      }
      _getRenderSignature(hass = this._hass) {
        const runtime = getRenderSignatureRuntime();
        const routeBadgeStates = this._getRouteBadgeSignatureRows(hass, runtime);
        const mediaPlayerStates = this._getMediaPlayerSignatureRows(hass, runtime);
        return runtime.joinParts([
          {
            prefix: "l:",
            values: [this._language(hass)]
          },
          { prefix: "u:", values: [hass?.user?.id || ""] },
          { prefix: "r:", values: [routeBadgeStates.join("|")] },
          { prefix: "m:", values: [mediaPlayerStates.join("|")] },
          { prefix: "mx:", values: [this._mediaPlayerExpanded ? 1 : 0] },
          { prefix: "mi:", values: [Number(this._activeMediaPlayerIndex || 0)] },
          { prefix: "po:", values: [this._popupState ? 1 : 0] },
          { prefix: "mb:", values: [this._mediaBrowserState ? 1 : 0] }
        ]);
      }
      _getRouteBadgeSignatureRows(hass, runtime) {
        return (this._config?.routes || []).flatMap((route, routeIndex) => {
          const items = [{ badge: route?.badge, scope: `route:${routeIndex}` }];
          this._getPopupItems(route).forEach((item, popupIndex) => {
            items.push({ badge: item?.badge, scope: `popup:${routeIndex}:${popupIndex}` });
          });
          return items.filter((item) => navRecord(item?.badge).entity).map((item) => {
            const state = hass?.states?.[navText(navRecord(item.badge).entity)] || null;
            const attribute = String(navRecord(item.badge).attribute || "");
            return runtime.joinParts([
              {
                values: [
                  item.scope,
                  navText(navRecord(item.badge).entity) || "",
                  state?.state || "",
                  attribute,
                  attribute ? state?.attributes?.[attribute] ?? "" : state?.state || ""
                ]
              }
            ], "", "::");
          });
        });
      }
      _getMediaPlayerSignatureRows(hass, runtime) {
        return (this._config?.media_player?.players || []).filter((player) => player?.entity).map((player) => {
          const state = hass?.states?.[navText(player?.entity)] || null;
          const attrs = state?.attributes || {};
          return runtime.joinParts([
            {
              values: [
                player.entity || "",
                state?.state || "",
                attrs.friendly_name || "",
                attrs.entity_picture || "",
                attrs.entity_picture_local || "",
                attrs.media_content_id || "",
                attrs.media_content_type || "",
                attrs.device_class || "",
                attrs.media_title || "",
                attrs.media_artist || "",
                attrs.media_series_title || "",
                attrs.media_album_name || "",
                attrs.app_name || "",
                attrs.source || "",
                attrs.media_channel || "",
                typeof attrs.volume_level === "number" ? 1 : 0,
                Number(attrs.media_duration ?? -1),
                Number(attrs.supported_features ?? 0),
                Array.isArray(attrs.source_list) ? attrs.source_list.join("|") : ""
              ]
            }
          ], "", "::");
        });
      }
      _triggerHaptic(style = navRecord(this._config.haptics).style) {
        if (!navRecord(this._config.haptics).enabled) {
          return;
        }
        const hapticStyle = String(style || "medium");
        try {
          fireEvent(this, "haptic", hapticStyle);
        } catch (_error) {
        }
        if (!navRecord(this._config.haptics).fallback_vibrate || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") {
          return;
        }
        navigator.vibrate(Object.entries(HAPTIC_PATTERNS).find(([key]) => key === hapticStyle)?.[1] || HAPTIC_PATTERNS.selection);
      }
      _onShadowClick(event) {
        const popupCloseTrigger = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.popupClose === "true");
        if (popupCloseTrigger) {
          event.preventDefault();
          event.stopPropagation();
          this._closePopup();
          return;
        }
        const mediaControlButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset?.mediaControl));
        if (mediaControlButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          this._handleMediaControl(
            mediaControlButton.dataset.mediaControl,
            mediaControlButton.dataset.entity,
            {
              muted: mediaControlButton.dataset.mediaMuted === "true",
              path: mediaControlButton.dataset.mediaPath,
              volume: Number(mediaControlButton.dataset.mediaVolume)
            }
          );
          return;
        }
        const mediaToggleButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset?.mediaToggle));
        if (mediaToggleButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          this._mediaPlayerExpanded = mediaToggleButton.dataset.mediaToggle === "expand";
          this._render();
          return;
        }
        const mediaDotButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaIndex !== void 0);
        if (mediaDotButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          const visiblePlayers = this._getVisibleMediaPlayers();
          this._activeMediaPlayerIndex = clamp(
            Number(mediaDotButton.dataset.mediaIndex),
            0,
            Math.max(0, visiblePlayers.length - 1)
          );
          this._activeMediaPlayerEntity = String(visiblePlayers[this._activeMediaPlayerIndex]?.entity || "");
          this._render();
          return;
        }
        const mediaBrowserCloseButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaBrowserClose === "true");
        if (mediaBrowserCloseButton) {
          event.preventDefault();
          event.stopPropagation();
          this._closeMediaBrowser();
          return;
        }
        const mediaBrowserBackButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaBrowserBack === "true");
        if (mediaBrowserBackButton) {
          event.preventDefault();
          event.stopPropagation();
          this._goBackMediaBrowser();
          return;
        }
        const mediaBrowserActionButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset?.mediaBrowserAction));
        if (mediaBrowserActionButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          const action = mediaBrowserActionButton.dataset.mediaBrowserAction;
          const mediaContentType = mediaBrowserActionButton.dataset.mediaContentType || "";
          const mediaContentId = mediaBrowserActionButton.dataset.mediaContentId || "";
          if (action === "browse") {
            void this._browseMediaBrowserItem(mediaContentType, mediaContentId);
            return;
          }
          if (action === "play") {
            this._playMediaBrowserItem(mediaContentType, mediaContentId);
            return;
          }
        }
        const mediaCard = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaCardIndex !== void 0);
        if (mediaCard) {
          const visiblePlayers = this._getVisibleMediaPlayers();
          const player = visiblePlayers[Number(mediaCard.dataset.mediaCardIndex)];
          if (player) {
            event.preventDefault();
            event.stopPropagation();
            this._triggerHaptic();
            this._runAction(player, {
              closePopup: false,
              defaultAction: {
                action: "more-info",
                entity: player.entity
              }
            });
          }
          return;
        }
        const popupButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.popupItemIndex !== void 0);
        if (popupButton) {
          const routeIndex = Number(popupButton.dataset.popupRouteIndex);
          const popupItemIndex = Number(popupButton.dataset.popupItemIndex);
          const route2 = this._renderedRoutes[routeIndex];
          const popupItems = this._getPopupItems(route2);
          const popupItem = popupItems[popupItemIndex];
          if (popupItem) {
            event.preventDefault();
            event.stopPropagation();
            this._triggerHaptic();
            this._runAction(popupItem, {
              closePopup: true
            });
          }
          return;
        }
        const routeButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.routeIndex !== void 0);
        if (!routeButton) {
          return;
        }
        const index = Number(routeButton.dataset.routeIndex);
        const route = this._renderedRoutes[index];
        if (!route) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        this._triggerHaptic();
        this._runAction(route, {
          anchorElement: routeButton
        });
      }
      _isInEditMode() {
        const homeAssistantRoot = document.querySelector("body > home-assistant");
        const inEditDashboardMode = this.closest("hui-card-edit-mode") !== null;
        const inPreviewMode = this.closest("hui-card-preview") !== null || this.closest(".card > .preview") !== null;
        const inEditCardMode = Boolean(
          homeAssistantRoot?.shadowRoot?.querySelector("hui-dialog-edit-card")?.shadowRoot?.querySelector("ha-dialog")
        );
        return inEditDashboardMode || inPreviewMode || inEditCardMode;
      }
      _shouldHideForScreen(config) {
        if (this._isInEditMode()) {
          return false;
        }
        if (config.layout.show_desktop) {
          return false;
        }
        return window.innerWidth > Number(config.layout.mobile_breakpoint || 1279);
      }
      _isItemVisible(item) {
        if (!item || item.hidden === true || item.show === false) {
          return false;
        }
        if (this._isInEditMode()) {
          return true;
        }
        const currentUserId = this._hass?.user?.id;
        if (Array.isArray(item.users) && item.users.length > 0) {
          return item.users.includes(currentUserId);
        }
        return true;
      }
      _getVisibleRoutes() {
        if (!this._config) {
          return [];
        }
        return this._config.routes.filter((route) => this._isItemVisible(route));
      }
      _getPopupItems(route) {
        if (!route || !Array.isArray(route.popup)) {
          return [];
        }
        return route.popup.filter((item) => isObject(item)).filter((item) => this._isItemVisible(item));
      }
      _getRoutePath(route) {
        if (typeof route.path === "string" && route.path) {
          return route.path;
        }
        if (navRecord(route.tap_action).action === "navigate" && navText(navRecord(route.tap_action).navigation_path)) {
          return navText(navRecord(route.tap_action).navigation_path);
        }
        return null;
      }
      _isNavItemActive(item, currentPath) {
        if (!item) {
          return false;
        }
        if (item.selected === true) {
          return true;
        }
        const candidates = [];
        const mainPath = normalizePath(this._getRoutePath(item));
        if (mainPath) {
          candidates.push(mainPath);
        }
        if (Array.isArray(item.active_paths)) {
          item.active_paths.forEach((path) => {
            const normalized = normalizePath(path);
            if (normalized) {
              candidates.push(normalized);
            }
          });
        }
        return candidates.some((path) => matchPath(currentPath, path, item.match || "exact"));
      }
      _isRouteActive(route, currentPath) {
        if (this._isNavItemActive(route, currentPath)) {
          return true;
        }
        return this._getPopupItems(route).some((item) => this._isNavItemActive(item, currentPath));
      }
      _getBadge(route) {
        const rawBadge = route.badge;
        const badge = navRecord(rawBadge);
        if (rawBadge === void 0 || rawBadge === null || rawBadge === false) {
          return null;
        }
        if (typeof rawBadge === "string" || typeof rawBadge === "number") {
          return {
            content: String(rawBadge),
            background: this._config.styles.badge.background,
            color: this._config.styles.badge.color
          };
        }
        if (badge.show === false) {
          return null;
        }
        let content = badge.content;
        if (content === void 0 && badge.entity && this._hass?.states?.[navText(badge.entity)]) {
          const stateObject = this._hass.states[navText(badge.entity)];
          content = badge.attribute ? stateObject?.attributes?.[navText(badge.attribute)] : stateObject?.state;
        }
        if (content === void 0 || content === null || content === "") {
          return null;
        }
        if (!badge.show_unavailable && ["unknown", "unavailable", "none"].includes(String(content).toLowerCase())) {
          return null;
        }
        if (!badge.show_zero && Number(content) === 0) {
          return null;
        }
        if (!Number.isNaN(Number(content)) && Number(content) > Number(badge.max || 99)) {
          content = `${badge.max || 99}+`;
        }
        return {
          content: String(content),
          background: badge.background || this._config.styles.badge.background,
          color: badge.color || this._config.styles.badge.color
        };
      }
      _getRouteLabel(route) {
        return route?.label || route?.name || route?.title || "";
      }
      _shouldShowRouteLabels(routes) {
        if (!this._config?.show_labels) {
          return false;
        }
        return routes.some((route) => Boolean(this._getRouteLabel(route)));
      }
      _getPopupLayout(route) {
        const layout = route?.popup_layout || this._config?.styles?.popup?.layout || "auto";
        return ["auto", "vertical", "horizontal"].includes(navText(layout)) ? navText(layout) : "auto";
      }
      _getPopupMetrics(route, items) {
        const popupStyles = this._config?.styles?.popup || {};
        const popupMinWidth = Number.parseFloat(popupStyles.min_width || "220") || 220;
        const popupMaxWidth = Number.parseFloat(popupStyles.max_width || popupStyles.min_width || "380") || Math.max(popupMinWidth, 380);
        const itemSize = Number.parseFloat(popupStyles.item_size || "48") || 48;
        const itemGap = Number.parseFloat(popupStyles.item_gap || "12") || 12;
        const panelPadding = Number.parseFloat(popupStyles.padding || "12") || 12;
        const viewportWidth = Math.max(240, (window.innerWidth || popupMaxWidth) - 24);
        const maxWidth = Math.max(Math.min(popupMaxWidth, viewportWidth), Math.min(popupMinWidth, viewportWidth));
        const minWidth = Math.min(popupMinWidth, maxWidth);
        const hasText = items.some((item) => Boolean(this._getRouteLabel(item) || item.description));
        const itemMinWidth = itemSize + (hasText ? 42 : 20);
        const maxColumnsThatFit = Math.max(
          1,
          Math.min(
            items.length || 1,
            Math.floor((maxWidth - panelPadding * 2 + itemGap) / (itemMinWidth + itemGap))
          )
        );
        let columns = 1;
        const layout = this._getPopupLayout(route);
        if (layout === "horizontal") {
          columns = maxColumnsThatFit;
        } else if (layout === "auto") {
          columns = items.length <= 2 ? 1 : maxColumnsThatFit;
        }
        columns = Math.max(1, Math.min(columns, items.length || 1));
        const rows = Math.max(1, Math.ceil((items.length || 1) / columns));
        const widthFromColumns = columns * itemMinWidth + Math.max(0, columns - 1) * itemGap + panelPadding * 2;
        const minimumWidth = Math.min(
          maxWidth,
          !hasText && columns === 1 ? Math.max(itemSize + panelPadding * 2 + 20, 88) : minWidth
        );
        const width = clamp(widthFromColumns, minimumWidth, maxWidth);
        const rowHeight = itemSize + (hasText ? 56 : 26);
        const viewportHeight = Math.max(160, (window.innerHeight || 320) - 48);
        const estimatedHeight = Math.min(
          Math.max(120, rows * rowHeight + panelPadding * 2),
          viewportHeight
        );
        return {
          columns,
          estimatedHeight,
          hasText,
          itemMinWidth,
          layout,
          width
        };
      }
      _renderIcon(route, isActive) {
        const image = isActive ? route.image_active || route.image : route.image || route.image_active;
        if (image) {
          return `<img class="nav-image" src="${escapeHtml(image)}" alt="${escapeHtml(this._getRouteLabel(route) || "navigation item")}" />`;
        }
        const icon = isActive ? route.icon_active || route.icon : route.icon || route.icon_active;
        if (!icon) {
          return `<span class="nav-icon nav-icon--placeholder"></span>`;
        }
        return `<ha-icon class="nav-icon" icon="${escapeHtml(icon)}"></ha-icon>`;
      }
      _getRouteAction(route, defaultAction = null) {
        if (!route) {
          return defaultAction;
        }
        if (isObject(route.tap_action)) {
          return route.tap_action;
        }
        if (Array.isArray(route.popup) && route.popup.length > 0) {
          return {
            action: "open-popup"
          };
        }
        if (route.path) {
          return {
            action: "navigate",
            navigation_path: route.path
          };
        }
        return defaultAction;
      }
      _navigate(path) {
        const target = window.NodaliaUtils?.sanitizeActionUrl?.(navText(path), {
          allowRelative: true,
          allowHash: true
        }) || "";
        if (!target || /^(?:https?:)?\/\//i.test(target)) {
          return;
        }
        window.history.pushState(null, "", target);
        window.dispatchEvent(new Event("location-changed"));
      }
      _callService(action) {
        if (!this._hass || !action?.service) {
          return;
        }
        if (!this._isServiceAllowed(action.service)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Navigation Bar", action.service);
          return;
        }
        const [domain, service] = String(action.service).split(".");
        if (!domain || !service) {
          return;
        }
        invokeHassService(this, this._hass, domain, service, navRecord(action.service_data), isObject(action.target) ? action.target : null);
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
        return services.includes(normalizedService) || domains.includes(domain ?? "");
      }
      _applyRouteRuntimeStyles(visibleRoutes, playDockEntrance) {
        if (!this.shadowRoot) {
          return;
        }
        visibleRoutes.forEach((route, index) => {
          const node = this.shadowRoot?.querySelector(`.nav-item[data-route-index="${index}"]`);
          if (!(node instanceof HTMLElement)) {
            return;
          }
          if (playDockEntrance) {
            node.style.setProperty("--nav-enter-delay", `${Math.min(index * 38, 520)}ms`);
          }
          const routeBackground = sanitizeCssRuntimeValue(route.background);
          const routeColor = sanitizeCssRuntimeValue(route.color);
          const routeActiveColor = sanitizeCssRuntimeValue(route.active_color);
          const routeActiveBackground = sanitizeCssRuntimeValue(route.active_background);
          if (routeBackground) node.style.setProperty("--route-background", routeBackground);
          if (routeColor) node.style.setProperty("--route-color", routeColor);
          if (routeActiveColor) node.style.setProperty("--route-active-color", routeActiveColor);
          if (routeActiveBackground) node.style.setProperty("--route-active-background", routeActiveBackground);
          const badge = this._getBadge(route);
          const badgeNode = node.querySelector(".nav-badge");
          if (badge && badgeNode instanceof HTMLElement) {
            const badgeBackground = sanitizeCssRuntimeValue(badge.background);
            const badgeColor = sanitizeCssRuntimeValue(badge.color);
            if (badgeBackground) badgeNode.style.setProperty("--badge-background", badgeBackground);
            if (badgeColor) badgeNode.style.setProperty("--badge-color", badgeColor);
          }
        });
      }
      _applyPopupRuntimeStyles() {
        if (!this.shadowRoot || !this._popupState?.route) {
          return;
        }
        const panel = this.shadowRoot.querySelector(".popup-panel");
        if (panel instanceof HTMLElement) {
          const popupItems2 = this._getPopupItems(this._popupState.route);
          const popupHasText = popupItems2.some((item) => Boolean(this._getRouteLabel(item) || item.description));
          const isCompactPopup = !popupHasText && Number(this._popupState.columns || 1) === 1;
          panel.style.left = this._popupState.left;
          panel.style.top = this._popupState.top;
          panel.style.width = isCompactPopup ? "fit-content" : this._popupState.width;
          panel.style.setProperty("--popup-columns", String(this._popupState.columns || 1));
          panel.style.setProperty(
            "--popup-item-min",
            this._popupState.itemMinWidth || `calc(${this._config.styles.popup.item_size} + 24px)`
          );
        }
        const popupItems = this._getPopupItems(this._popupState.route);
        popupItems.forEach((item, popupIndex) => {
          const node = this.shadowRoot?.querySelector(`.popup-item[data-popup-item-index="${popupIndex}"]`);
          if (!(node instanceof HTMLElement)) {
            return;
          }
          const itemBackground = sanitizeCssRuntimeValue(item.background);
          const itemColor = sanitizeCssRuntimeValue(item.color);
          const itemActiveColor = sanitizeCssRuntimeValue(item.active_color);
          const itemActiveBackground = sanitizeCssRuntimeValue(item.active_background);
          if (itemBackground) node.style.setProperty("--popup-route-background", itemBackground);
          if (itemColor) node.style.setProperty("--popup-route-color", itemColor);
          if (itemActiveColor) node.style.setProperty("--popup-route-active-color", itemActiveColor);
          if (itemActiveBackground) node.style.setProperty("--popup-route-active-background", itemActiveBackground);
          const badge = this._getBadge(item);
          const badgeNode = node.querySelector(".nav-badge");
          if (badge && badgeNode instanceof HTMLElement) {
            const badgeBackground = sanitizeCssRuntimeValue(badge.background);
            const badgeColor = sanitizeCssRuntimeValue(badge.color);
            if (badgeBackground) badgeNode.style.setProperty("--badge-background", badgeBackground);
            if (badgeColor) badgeNode.style.setProperty("--badge-color", badgeColor);
          }
        });
      }
      _closePopup(shouldRender = true) {
        if (!this._popupState) {
          return;
        }
        if (this._popupPositionFrame) {
          cancelAnimationFrame(this._popupPositionFrame);
          this._popupPositionFrame = null;
        }
        this._popupState = null;
        if (shouldRender) {
          this._render();
        }
      }
      _schedulePopupPositionSync() {
        if (!this._popupState || !this.shadowRoot) {
          return;
        }
        if (this._popupPositionFrame) {
          cancelAnimationFrame(this._popupPositionFrame);
        }
        const generation = this._generation;
        this._popupPositionFrame = requestAnimationFrame(() => {
          if (generation !== this._generation || !this.isConnected) return;
          this._popupPositionFrame = null;
          this._syncPopupPosition();
        });
      }
      _syncPopupPosition() {
        if (!this._popupState || !this.shadowRoot) {
          return;
        }
        const panel = this.shadowRoot.querySelector(".popup-panel");
        const anchor = this.shadowRoot.querySelector(
          `[data-route-index="${escapeSelectorValue(this._popupState.routeIndex)}"]`
        );
        if (!(panel instanceof HTMLElement) || !(anchor instanceof HTMLElement)) {
          return;
        }
        const panelRect = panel.getBoundingClientRect();
        const anchorRect = anchor.getBoundingClientRect();
        const preferredGap = this._popupState.layout === "horizontal" ? 4 : 6;
        const previousDirection = this._popupState.direction;
        let direction = previousDirection;
        let left = anchorRect.left + anchorRect.width / 2 - panelRect.width / 2;
        left = clamp(left, 12, Math.max(12, window.innerWidth - panelRect.width - 12));
        let top = direction === "up" ? anchorRect.top - panelRect.height - preferredGap : anchorRect.bottom + preferredGap;
        if (direction === "up" && top < 12) {
          direction = "down";
          top = anchorRect.bottom + preferredGap;
        }
        if (direction === "down" && top + panelRect.height > window.innerHeight - 12) {
          direction = "up";
          top = anchorRect.top - panelRect.height - preferredGap;
        }
        top = clamp(top, 12, Math.max(12, window.innerHeight - panelRect.height - 12));
        const nextLeft = `${left}px`;
        const nextTop = `${top}px`;
        this._popupState = {
          ...this._popupState,
          direction,
          left: nextLeft,
          top: nextTop,
          width: `${panelRect.width}px`
        };
        if (direction !== previousDirection) {
          this._render();
          return;
        }
        panel.style.left = nextLeft;
        panel.style.top = nextTop;
      }
      _openPopup(route, anchorElement) {
        const items = this._getPopupItems(route);
        if (!items.length || !anchorElement) {
          return;
        }
        this._animateDockEntranceNext = false;
        this._playDockEntrance = false;
        const anchorRect = anchorElement.getBoundingClientRect();
        const popupMetrics = this._getPopupMetrics(route, items);
        const popupWidth = popupMetrics.width;
        const estimatedHeight = popupMetrics.estimatedHeight;
        const preferredGap = popupMetrics.layout === "horizontal" ? 4 : 6;
        let direction = this._config.layout.position === "top" ? "down" : "up";
        let left = anchorRect.left + anchorRect.width / 2 - popupWidth / 2;
        left = clamp(left, 12, window.innerWidth - popupWidth - 12);
        let top = direction === "up" ? anchorRect.top - estimatedHeight - preferredGap : anchorRect.bottom + preferredGap;
        if (direction === "up" && top < 12) {
          direction = "down";
          top = anchorRect.bottom + preferredGap;
        }
        if (direction === "down" && top + estimatedHeight > window.innerHeight - 12) {
          direction = "up";
          top = anchorRect.top - estimatedHeight - preferredGap;
        }
        top = clamp(top, 12, Math.max(12, window.innerHeight - estimatedHeight - 12));
        const routeIndex = this._renderedRoutes.indexOf(route);
        if (routeIndex < 0) {
          return;
        }
        this._modalRestoreSelector = `[data-route-index="${routeIndex}"]`;
        this._popupState = {
          columns: popupMetrics.columns,
          direction,
          itemMinWidth: `${popupMetrics.itemMinWidth}px`,
          layout: popupMetrics.layout,
          left: `${left}px`,
          top: `${top}px`,
          route,
          routeIndex,
          width: `${popupWidth}px`
        };
        this._playPopupEntrance = true;
        this._render();
      }
      _getReservedHeight(showMediaPlayer, showMediaPlayerToggle = false) {
        const baseHeight = this._config.layout.reserve_height;
        const mediaGap = this._config.media_player.gap || "0px";
        if (!showMediaPlayer) {
          if (showMediaPlayerToggle) {
            return `calc(${baseHeight} + ${mediaGap} + 48px)`;
          }
          return baseHeight;
        }
        const mediaHeight = this._config.media_player.reserve_height || this._config.styles.media_player.min_height;
        return `calc(${baseHeight} + ${mediaGap} + ${mediaHeight})`;
      }
      _shouldShowMediaPlayerOnCurrentScreen() {
        if (this._isInEditMode()) {
          return true;
        }
        const isDesktop = window.innerWidth > Number(this._config.layout.mobile_breakpoint || 1279);
        return !isDesktop || this._config.media_player.show_desktop;
      }
      _getVisibleMediaPlayers() {
        if (!this._config?.media_player || !Array.isArray(this._config.media_player.players)) {
          return [];
        }
        if (this._config.media_player.show === false) {
          return [];
        }
        if (!this._shouldShowMediaPlayerOnCurrentScreen()) {
          return [];
        }
        return this._config.media_player.players.filter((player) => typeof player.entity === "string" && Boolean(player.entity)).filter((player) => {
          if (!player || !player.entity) {
            return false;
          }
          if (player.show === false) {
            return false;
          }
          const state = this._hass?.states?.[navText(player?.entity)];
          if (!state) {
            return false;
          }
          if (this._config.media_player.show === true || player.show === true || this._isInEditMode()) {
            return true;
          }
          const visibleStates = Array.isArray(player.show_states) && player.show_states.length > 0 ? player.show_states : ["playing", "paused"];
          return visibleStates.includes(state.state);
        });
      }
      _resolveActiveMediaPlayerIndex(players) {
        if (!Array.isArray(players) || players.length === 0) {
          this._activeMediaPlayerIndex = 0;
          this._activeMediaPlayerEntity = "";
          return 0;
        }
        const entityIndex = this._activeMediaPlayerEntity ? players.findIndex((player) => player?.entity === this._activeMediaPlayerEntity) : -1;
        const nextIndex = entityIndex >= 0 ? entityIndex : clamp(this._activeMediaPlayerIndex ?? 0, 0, players.length - 1);
        this._activeMediaPlayerIndex = nextIndex;
        this._activeMediaPlayerEntity = String(players[nextIndex]?.entity || "");
        return nextIndex;
      }
      _getMediaPlayerTitle(player, state) {
        if (player.title) {
          return player.title;
        }
        return state?.attributes?.media_title || state?.attributes?.friendly_name || player.entity;
      }
      _getMediaPlayerPlayerLabel(player, state) {
        return player.label || player.name || state?.attributes?.friendly_name || player.entity;
      }
      _getMediaPlayerSubtitle(player, state) {
        if (player.subtitle) {
          return player.subtitle;
        }
        return state?.attributes?.media_artist || state?.attributes?.media_series_title || state?.attributes?.media_album_name || state?.attributes?.app_name || this._getMediaPlayerStateLabel(state?.state);
      }
      _resolveMediaUrl(value, options = {}) {
        const baseUrl = sanitizeMediaArtworkUrl(value, this._hass);
        if (!baseUrl) {
          return "";
        }
        return appendQueryParam(baseUrl, "nodalia_ts", options.cacheToken);
      }
      _getArtworkCacheToken(state) {
        return artworkCacheToken(state);
      }
      _isAppleTvPlayer(player, state) {
        const candidates = [
          player?.entity,
          player?.label,
          player?.name,
          player?.title,
          state?.attributes?.friendly_name,
          state?.attributes?.app_name,
          state?.attributes?.source,
          state?.attributes?.device_class
        ];
        return candidates.some((candidate) => normalizeTextKey(candidate).includes("apple tv"));
      }
      _getPlayerDeviceType(player, state) {
        if (player?.tv_mode === true) {
          return "tv";
        }
        if (player?.tv_mode === false) {
          return "music";
        }
        if (player?.device_type === "music" || player?.device_type === "tv") {
          return player.device_type;
        }
        const deviceClass = normalizeTextKey(state?.attributes?.device_class);
        if (["tv", "receiver", "set_top_box"].includes(deviceClass)) {
          return "tv";
        }
        const haystack = normalizeTextKey([
          player?.entity,
          player?.label,
          player?.name,
          player?.title,
          player?.icon,
          state?.attributes?.friendly_name,
          state?.attributes?.app_name,
          state?.attributes?.source,
          state?.attributes?.media_content_type
        ].filter(Boolean).join(" "));
        if (this._isAppleTvPlayer(player, state) || haystack.includes("google tv") || haystack.includes("android tv") || haystack.includes("chromecast") || haystack.includes("television") || haystack.includes("televisor") || /\btv\b/.test(haystack)) {
          return "tv";
        }
        return "music";
      }
      _shouldShowTvArtwork(player, state) {
        const deviceType = this._getPlayerDeviceType(player, state);
        if (deviceType !== "tv") {
          return true;
        }
        const plexSignals = [
          state?.attributes?.source,
          state?.attributes?.app_name,
          state?.attributes?.media_channel,
          state?.attributes?.media_content_type
        ].filter(Boolean).map((value) => normalizeTextKey(value));
        return plexSignals.some((value) => value.includes("plex"));
      }
      _getMediaPlayerArtwork(player, state) {
        if (player.image) {
          return this._resolveMediaUrl(player.image);
        }
        if (!this._shouldShowTvArtwork(player, state)) {
          return null;
        }
        const artwork = state?.attributes?.entity_picture_local || state?.attributes?.entity_picture || "";
        return artwork ? this._resolveMediaUrl(artwork, {
          cacheToken: this._getArtworkCacheToken(state)
        }) : null;
      }
      _getMediaPlayerStateLabel(stateValue) {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const langCfg = navText(this._config.language || "auto");
        if (window.NodaliaI18n?.translateMediaPlayerState) {
          return window.NodaliaI18n.translateMediaPlayerState(hass, langCfg, stateValue);
        }
        switch (stateValue) {
          case "playing":
            return "Playing";
          case "paused":
            return "Paused";
          case "buffering":
            return "Loading";
          case "idle":
            return "Idle";
          case "off":
            return "Off";
          case "standby":
            return "Standby";
          case "unavailable":
            return "No disponible";
          default:
            return stateValue || "Desconocido";
        }
      }
      _getMediaPlayerProgress(state) {
        const duration = Number(state?.attributes?.media_duration || 0);
        if (!Number.isFinite(duration) || !(duration > 0)) {
          return null;
        }
        const rawPosition = Number(state?.attributes?.media_position || 0);
        let position = Number.isFinite(rawPosition) ? rawPosition : 0;
        const updatedAt = state?.attributes?.media_position_updated_at;
        if (state?.state === "playing" && updatedAt) {
          const updatedAtTime = new Date(typeof updatedAt === "number" ? updatedAt : navText(updatedAt)).getTime();
          if (!Number.isNaN(updatedAtTime)) {
            position += Math.max(0, (Date.now() - updatedAtTime) / 1e3);
          }
        }
        position = clamp(position, 0, duration);
        return {
          duration,
          percent: clamp(position / duration * 100, 0, 100),
          position
        };
      }
      _getMediaPlayerSourceLabel(state) {
        const sourceLabel = state?.attributes?.source || state?.attributes?.app_name || state?.attributes?.media_album_name || state?.attributes?.media_channel;
        const sourceKey = normalizeTextKey(sourceLabel);
        if (!sourceKey || sourceKey.includes("music assistant") || sourceKey === "airmusic" || sourceKey.startsWith("airmusic ")) {
          return null;
        }
        return sourceLabel;
      }
      _isMusicAssistantPlayer(player, state) {
        const candidates = [
          player?.entity,
          player?.label,
          player?.name,
          player?.title,
          state?.attributes?.friendly_name,
          state?.attributes?.source,
          state?.attributes?.app_name,
          state?.attributes?.media_channel,
          state?.attributes?.media_content_id
        ];
        return candidates.some((candidate) => normalizeTextKey(candidate).includes("music assistant"));
      }
      _getMediaPlayerBrowsePath(player, state) {
        if (player?.browse_path) {
          return player.browse_path;
        }
        if (player?.media_browser_path) {
          return player.media_browser_path;
        }
        return this._isMusicAssistantPlayer(player, state) ? "/media-browser/browser" : "";
      }
      _supportsVolumeControl(state) {
        return typeof state?.attributes?.volume_level === "number" && Number.isFinite(state.attributes.volume_level);
      }
      _getMediaBrowserClient() {
        if (typeof this._hass?.callWS === "function") {
          return this._hass.callWS.bind(this._hass);
        }
        if (typeof this._hass?.connection?.sendMessagePromise === "function") {
          return this._hass.connection.sendMessagePromise.bind(this._hass.connection);
        }
        return null;
      }
      _normalizeMediaBrowserItem(item) {
        if (!isObject(item)) {
          return null;
        }
        return {
          title: navText(item.title || item.name || "Elemento"),
          media_class: navText(item.media_class || ""),
          media_content_id: navText(item.media_content_id || ""),
          media_content_type: navText(item.media_content_type || ""),
          can_play: item.can_play === true,
          can_expand: item.can_expand === true,
          thumbnail: this._resolveMediaUrl(item.thumbnail || item.thumbnail_url || ""),
          children: Array.isArray(item.children) ? item.children.map((child) => this._normalizeMediaBrowserItem(child)).filter((child) => child !== null) : []
        };
      }
      _normalizeMediaBrowserNode(result, entityId) {
        let node = result;
        if (isObject(node) && isObject(node.result)) {
          node = node.result;
        }
        if (isObject(node) && entityId && isObject(node[entityId])) {
          node = node[entityId];
        }
        const normalized = this._normalizeMediaBrowserItem(node);
        if (!normalized) {
          return null;
        }
        return {
          ...normalized,
          title: normalized.title || "Media"
        };
      }
      async _fetchMediaBrowserNode(entityId, mediaContentType = "", mediaContentId = "") {
        const client = this._getMediaBrowserClient();
        if (!client || !entityId) {
          return null;
        }
        const payload = {
          type: "media_player/browse_media",
          entity_id: entityId
        };
        if (mediaContentType) {
          payload.media_content_type = mediaContentType;
        }
        if (mediaContentId) {
          payload.media_content_id = mediaContentId;
        }
        const result = await client(payload);
        return this._normalizeMediaBrowserNode(result, entityId);
      }
      _showEntityMediaBrowser(entityId, fallbackPath = "") {
        void this._openMediaBrowser(entityId, fallbackPath);
        return true;
      }
      _closeMediaBrowser(shouldRender = true) {
        if (!this._mediaBrowserState) {
          return;
        }
        this._mediaBrowserState = null;
        this._mediaBrowserRequestToken += 1;
        if (shouldRender) {
          this._render();
        }
      }
      async _openMediaBrowser(entityId, fallbackPath = "") {
        if (!entityId) {
          return;
        }
        this._closePopup(false);
        this._modalRestoreSelector = `[data-media-control="browse-media"][data-entity="${escapeSelectorValue(entityId)}"]`;
        const token = this._mediaBrowserRequestToken + 1;
        this._mediaBrowserRequestToken = token;
        this._mediaBrowserState = {
          entityId,
          fallbackPath,
          isMusicAssistant: this._isMusicAssistantPlayer(
            { entity: entityId },
            this._hass?.states?.[entityId]
          ),
          loading: true,
          error: "",
          stack: []
        };
        this._render();
        try {
          const rootNode = await this._fetchMediaBrowserNode(entityId);
          if (this._mediaBrowserRequestToken !== token || !this.isConnected) {
            return;
          }
          if (!rootNode) {
            throw new Error("Empty media browser response");
          }
          this._mediaBrowserState = {
            entityId,
            fallbackPath,
            isMusicAssistant: this._isMusicAssistantPlayer(
              { entity: entityId },
              this._hass?.states?.[entityId]
            ),
            loading: false,
            error: "",
            stack: [rootNode]
          };
          this._render();
        } catch (_error) {
          if (this._mediaBrowserRequestToken !== token || !this.isConnected) {
            return;
          }
          if (fallbackPath) {
            this._mediaBrowserState = null;
            this._navigate(fallbackPath);
            return;
          }
          this._mediaBrowserState = {
            entityId,
            fallbackPath,
            isMusicAssistant: this._isMusicAssistantPlayer(
              { entity: entityId },
              this._hass?.states?.[entityId]
            ),
            loading: false,
            error: "No se pudieron cargar los medios.",
            stack: []
          };
          this._render();
        }
      }
      async _browseMediaBrowserItem(mediaContentType, mediaContentId) {
        if (!this._mediaBrowserState?.entityId) {
          return;
        }
        const previousState = this._mediaBrowserState;
        const token = this._mediaBrowserRequestToken + 1;
        this._mediaBrowserRequestToken = token;
        this._mediaBrowserState = {
          ...previousState,
          loading: true,
          error: ""
        };
        this._render();
        try {
          const nextNode = await this._fetchMediaBrowserNode(
            previousState.entityId,
            mediaContentType,
            mediaContentId
          );
          if (this._mediaBrowserRequestToken !== token || !this.isConnected) {
            return;
          }
          if (!nextNode) {
            throw new Error("Empty media browser response");
          }
          this._mediaBrowserState = {
            ...previousState,
            loading: false,
            error: "",
            stack: [...previousState.stack, nextNode]
          };
          this._render();
        } catch (_error) {
          if (this._mediaBrowserRequestToken !== token || !this.isConnected) {
            return;
          }
          this._mediaBrowserState = {
            ...previousState,
            loading: false,
            error: "No se pudo abrir este elemento."
          };
          this._render();
        }
      }
      _goBackMediaBrowser() {
        if (!this._mediaBrowserState) {
          return;
        }
        if (this._mediaBrowserState.stack.length <= 1) {
          this._closeMediaBrowser();
          return;
        }
        this._mediaBrowserState = {
          ...this._mediaBrowserState,
          error: "",
          loading: false,
          stack: this._mediaBrowserState.stack.slice(0, -1)
        };
        this._render();
      }
      _playMediaBrowserItem(mediaContentType, mediaContentId) {
        const entityId = this._mediaBrowserState?.entityId;
        if (!this._hass || !entityId || !mediaContentType || !mediaContentId) {
          return;
        }
        invokeHassService(this, this._hass, "media_player", "play_media", {
          entity_id: entityId,
          media_content_id: mediaContentId,
          media_content_type: mediaContentType
        });
        this._closeMediaBrowser();
      }
      _getMusicAssistantDirectoryIcon(item) {
        const haystack = normalizeTextKey([
          item?.title,
          item?.media_content_type,
          item?.media_content_id
        ].filter(Boolean).join(" "));
        const match = MUSIC_ASSISTANT_DIRECTORY_ICON_RULES.find(
          (rule) => rule.patterns.some((pattern) => haystack.includes(pattern))
        );
        return match?.icon || "";
      }
      _commonAria(key, fallback = "") {
        return window.NodaliaI18n?.translateCommonAria?.(this._hass, navText(this._config.language || "auto"), key, fallback) || fallback;
      }
      _mediaBrowserUi(key, fallback = "", values = {}) {
        return window.NodaliaI18n?.translateMediaBrowserUi?.(this._hass, navText(this._config.language || "auto"), key, fallback, values) || fallback;
      }
      _mediaPlayerAria(key, fallback = "", values = {}) {
        return window.NodaliaI18n?.translateMediaPlayerAria?.(this._hass, navText(this._config.language || "auto"), key, fallback, values) || fallback;
      }
      _getMediaBrowserDisplayTitle(value) {
        const label = typeof value === "string" ? value : navRecord(value).title;
        const fallback = String(label || "").trim();
        const lang = this._language();
        const dict = navRecord(window.NodaliaI18n?.strings?.(lang)?.navigationMusicAssist);
        const enDict = navRecord(window.NodaliaI18n?.strings?.("en")?.navigationMusicAssist);
        if (!fallback) {
          return dict.browseFallback || enDict.browseFallback || "Item";
        }
        if (!this._mediaBrowserState?.isMusicAssistant) {
          return fallback;
        }
        const key = normalizeTextKey(fallback);
        return dict[key] || enDict[key] || fallback;
      }
      _getMediaBrowserIcon(item) {
        const musicAssistantDirectoryIcon = item?.media_class === "directory" ? this._getMusicAssistantDirectoryIcon(item) : "";
        if (musicAssistantDirectoryIcon) {
          return musicAssistantDirectoryIcon;
        }
        switch (item?.media_class) {
          case "directory":
            return "mdi:folder";
          case "album":
            return "mdi:album";
          case "artist":
            return "mdi:account-music";
          case "playlist":
            return "mdi:playlist-music";
          case "track":
          case "music":
            return "mdi:music-note";
          case "podcast":
            return "mdi:podcast";
          case "radio":
            return "mdi:radio";
          case "tv_show":
            return "mdi:television";
          case "video":
          case "movie":
            return "mdi:movie";
          default:
            return item?.can_expand ? "mdi:folder-outline" : "mdi:music-box";
        }
      }
      _shouldFilterMusicAssistantBrowserItems() {
        return Boolean(
          this._mediaBrowserState?.isMusicAssistant && Array.isArray(this._mediaBrowserState?.stack) && this._mediaBrowserState.stack.length <= 1
        );
      }
      _shouldHideMediaBrowserItem(item) {
        if (!this._shouldFilterMusicAssistantBrowserItems() || !item) {
          return false;
        }
        const haystack = normalizeTextKey([
          item.title,
          item.media_class,
          item.media_content_type,
          item.media_content_id
        ].filter(Boolean).join(" "));
        return MUSIC_ASSISTANT_BROWSER_EXCLUDE_PATTERNS.some((pattern) => haystack.includes(pattern));
      }
      _getMediaPlayerChips(player, state, progress, title, subtitle) {
        const chips = [];
        const seen = /* @__PURE__ */ new Set();
        const subtitleKey = normalizeTextKey(subtitle);
        const titleKey = normalizeTextKey(title);
        const addChip = (label, tone = "default") => {
          const text = String(label || "").trim();
          if (!text) {
            return;
          }
          const key = normalizeTextKey(text);
          if (!key || key === titleKey || key === subtitleKey || seen.has(key)) {
            return;
          }
          seen.add(key);
          chips.push({ label: text, tone });
        };
        addChip(this._getMediaPlayerSourceLabel(state), "source");
        if (progress) {
          addChip(`${formatDuration(progress.position)} / ${formatDuration(progress.duration)}`, "time");
        }
        return chips.slice(0, 4);
      }
      _syncMediaTicker(visiblePlayers) {
        if (typeof document !== "undefined" && document.hidden) {
          if (this._mediaTicker) {
            window.clearInterval(this._mediaTicker);
            this._mediaTicker = null;
          }
          return;
        }
        const shouldTick = this.isConnected && visiblePlayers.some((player) => {
          const state = this._hass?.states?.[navText(player?.entity)];
          const progress = state ? this._getMediaPlayerProgress(state) : null;
          return state?.state === "playing" && progress;
        });
        if (shouldTick && !this._mediaTicker) {
          const generation = this._generation;
          this._mediaTicker = window.setInterval(() => {
            if (generation !== this._generation || !this.isConnected) return;
            if (typeof document !== "undefined" && document.hidden) {
              return;
            }
            this._refreshMediaProgress();
          }, 1e3);
          return;
        }
        if (!shouldTick && this._mediaTicker) {
          window.clearInterval(this._mediaTicker);
          this._mediaTicker = null;
        }
      }
      _refreshMediaProgress() {
        if (!this.shadowRoot || !this._mediaPlayerExpanded) {
          return;
        }
        const visiblePlayers = this._getVisibleMediaPlayers();
        if (!visiblePlayers.length) {
          return;
        }
        const player = visiblePlayers[this._resolveActiveMediaPlayerIndex(visiblePlayers)];
        const state = this._hass?.states?.[navText(player?.entity)];
        const progress = state ? this._getMediaPlayerProgress(state) : null;
        if (!progress) {
          return;
        }
        const progressFill = this.shadowRoot.querySelector(".media-player__progress-fill");
        if (progressFill instanceof HTMLElement) {
          progressFill.style.width = `${progress.percent}%`;
        }
        const timeChip = this.shadowRoot.querySelector('[data-media-chip="time"]');
        if (timeChip) {
          timeChip.textContent = `${formatDuration(progress.position)} / ${formatDuration(progress.duration)}`;
        }
      }
      _patchMediaVolumeControls(entityId = "", volumeLevel = Number.NaN) {
        if (!this.shadowRoot) {
          return;
        }
        let targetEntityId = String(entityId || "").trim();
        let nextVolume = Number(volumeLevel);
        if (!targetEntityId || !Number.isFinite(nextVolume)) {
          const visiblePlayers = this._getVisibleMediaPlayers();
          const player = visiblePlayers[this._resolveActiveMediaPlayerIndex(visiblePlayers)];
          targetEntityId = String(player?.entity || "").trim();
          nextVolume = Number(this._hass?.states?.[targetEntityId]?.attributes?.volume_level);
        }
        if (!targetEntityId || !Number.isFinite(nextVolume)) {
          return;
        }
        const normalizedVolume = String(clamp(nextVolume, 0, 1));
        this.shadowRoot.querySelectorAll('[data-media-control="volume-down"], [data-media-control="volume-up"]').forEach((button) => {
          if (button instanceof HTMLElement && button.dataset.entity === targetEntityId) {
            button.dataset.mediaVolume = normalizedVolume;
          }
        });
      }
      _handleMediaControl(control, entityId, options = {}) {
        if (!this._hass || !entityId) {
          return;
        }
        switch (control) {
          case "previous":
            invokeHassService(this, this._hass, "media_player", "media_previous_track", { entity_id: entityId });
            break;
          case "next":
            invokeHassService(this, this._hass, "media_player", "media_next_track", { entity_id: entityId });
            break;
          case "play-pause":
            invokeHassService(this, this._hass, "media_player", "media_play_pause", { entity_id: entityId });
            break;
          case "volume-down": {
            const currentVolume = typeof options.volume === "number" && Number.isFinite(options.volume) ? options.volume : 0;
            const nextVolume = clamp(currentVolume - 0.08, 0, 1);
            this._patchMediaVolumeControls(entityId, nextVolume);
            invokeHassService(this, this._hass, "media_player", "volume_set", {
              entity_id: entityId,
              volume_level: nextVolume
            });
            break;
          }
          case "volume-up": {
            const currentVolume = typeof options.volume === "number" && Number.isFinite(options.volume) ? options.volume : 0;
            const nextVolume = clamp(currentVolume + 0.08, 0, 1);
            this._patchMediaVolumeControls(entityId, nextVolume);
            invokeHassService(this, this._hass, "media_player", "volume_set", {
              entity_id: entityId,
              volume_level: nextVolume
            });
            break;
          }
          case "browse-media":
            this._showEntityMediaBrowser(entityId, options.path || "/media-browser/browser");
            break;
          default:
            break;
        }
      }
      _runAction(route, options = {}) {
        const action = this._getRouteAction(route, options.defaultAction || null);
        if (!action || action.action === "none") {
          return;
        }
        switch (action.action) {
          case "navigate":
            this._navigate(action.navigation_path || route.path);
            break;
          case "open-popup":
            this._openPopup(route, options.anchorElement);
            return;
          case "url": {
            const url = window.NodaliaUtils?.sanitizeActionUrl(action.url_path || action.url || route.url || route.path, { allowRelative: true }) || "";
            if (!url) {
              return;
            }
            if (action.new_tab) {
              window.open(url, "_blank", "noopener,noreferrer");
            } else {
              window.location.assign(url);
            }
            break;
          }
          case "call-service":
            this._callService(action);
            break;
          case "toggle": {
            const entityId = action.entity || route.entity;
            if (!entityId || !this._hass) {
              return;
            }
            invokeHassService(this, this._hass, "homeassistant", "toggle", { entity_id: entityId });
            break;
          }
          case "more-info": {
            const entityId = action.entity || route.entity;
            if (!entityId) {
              return;
            }
            fireEvent(this, "hass-more-info", { entityId });
            break;
          }
          default:
            break;
        }
        if (options.closePopup) {
          this._closePopup();
        }
      }
      _renderPopup(currentPath, playPopupEntrance = false) {
        if (!this._popupState?.route) {
          return "";
        }
        if (this._popupState.routeIndex < 0 || this._renderedRoutes[this._popupState.routeIndex] !== this._popupState.route) {
          this._popupState = null;
          return "";
        }
        const popupItems = this._getPopupItems(this._popupState.route);
        if (!popupItems.length) {
          this._popupState = null;
          return "";
        }
        const popupHasText = popupItems.some((item) => Boolean(this._getRouteLabel(item) || item.description));
        const isCompactPopup = !popupHasText && Number(this._popupState.columns || 1) === 1;
        const popupMarkup = popupItems.map((item, popupIndex) => {
          const isActive = this._isNavItemActive(item, currentPath);
          const badge = this._getBadge(item);
          const label = this._getRouteLabel(item);
          const hasLabel = Boolean(label);
          const hasDescription = Boolean(item.description);
          const isIconOnly = !hasLabel && !hasDescription;
          const ariaLabel = label || item.description || item.path || `Popup ${popupIndex + 1}`;
          return `
          <button
            class="popup-item ${isActive ? "active" : ""} ${isIconOnly ? "icon-only" : ""}"
            type="button"
            data-popup-route-index="${this._popupState?.routeIndex ?? -1}"
            data-popup-item-index="${popupIndex}"
            aria-label="${escapeHtml(ariaLabel)}"
          >
            <span class="popup-item__icon-wrap">
              ${this._renderIcon(item, isActive)}
              ${badge ? `<span
                      class="nav-badge"
                    >${escapeHtml(badge.content)}</span>` : ""}
            </span>
            ${hasLabel || hasDescription ? `
                  <span class="popup-item__content">
                    ${hasLabel ? `<span class="popup-item__label">${escapeHtml(label)}</span>` : ""}
                    ${hasDescription ? `<span class="popup-item__description">${escapeHtml(item.description)}</span>` : ""}
                  </span>
                ` : ""}
          </button>
        `;
        }).join("");
        return `
      <div class="popup-backdrop" data-popup-close="true"></div>
      <div
        role="dialog" aria-modal="true" aria-label="${escapeHtml(this._getRouteLabel(this._popupState.route) || this._commonAria("navigationBar", "Navigation bar"))}"
        class="popup-panel popup-panel--${this._popupState.direction} popup-panel--layout-${this._popupState.layout || "auto"} ${popupHasText ? "popup-panel--with-text" : "popup-panel--icon-only"} ${isCompactPopup ? "popup-panel--compact" : ""}${playPopupEntrance ? " popup-panel--entering" : ""}"
      >
        <div class="popup-items">
          ${popupMarkup}
        </div>
      </div>
    `;
      }
      _renderMediaBrowser() {
        if (!this._mediaBrowserState) {
          return "";
        }
        const currentNode = this._mediaBrowserState.stack[this._mediaBrowserState.stack.length - 1] || null;
        const items = (Array.isArray(currentNode?.children) ? currentNode.children : []).filter(
          (item) => !this._shouldHideMediaBrowserItem(item)
        );
        const bodyMarkup = this._mediaBrowserState.loading ? `<div class="media-browser__empty">${escapeHtml(this._mediaBrowserUi("loading", "Loading media..."))}</div>` : this._mediaBrowserState.error ? `<div class="media-browser__empty">${escapeHtml(this._mediaBrowserState.error)}</div>` : items.length === 0 ? `<div class="media-browser__empty">${escapeHtml(this._mediaBrowserUi("empty", "No items available here."))}</div>` : `
            <div class="media-browser__list">
              ${items.map((item) => {
          const canExpand = item.can_expand === true;
          const canPlay = item.can_play === true;
          const defaultAction = canExpand ? "browse" : canPlay ? "play" : "";
          const itemIcon = this._getMediaBrowserIcon(item);
          const itemTitle = this._getMediaBrowserDisplayTitle(item);
          return `
                    <div class="media-browser__item">
                      <button
                        type="button"
                        class="media-browser__item-main"
                        ${defaultAction ? `data-media-browser-action="${defaultAction}"` : "disabled"}
                        data-media-content-type="${escapeHtml(item.media_content_type || "")}"
                        data-media-content-id="${escapeHtml(item.media_content_id || "")}"
                      >
                        <span class="media-browser__item-artwork">
                          ${item.thumbnail ? `<img src="${escapeHtml(item.thumbnail)}" alt="${escapeHtml(itemTitle)}" />` : `<ha-icon icon="${escapeHtml(itemIcon)}"></ha-icon>`}
                        </span>
                        <span class="media-browser__item-copy">
                          <span class="media-browser__item-title">${escapeHtml(itemTitle)}</span>
                        </span>
                        ${canExpand ? `<ha-icon class="media-browser__item-chevron" icon="mdi:chevron-right"></ha-icon>` : ""}
                      </button>
                      ${canPlay && canExpand ? `
                            <button
                              type="button"
                              class="media-browser__item-play"
                              data-media-browser-action="play"
                              data-media-content-type="${escapeHtml(item.media_content_type || "")}"
                              data-media-content-id="${escapeHtml(item.media_content_id || "")}"
                              aria-label="${escapeHtml(this._mediaBrowserUi("playItem", "Play {title}", { title: itemTitle }))}"
                            >
                              <ha-icon icon="mdi:play"></ha-icon>
                            </button>
                          ` : ""}
                    </div>
                  `;
        }).join("")}
            </div>
          `;
        return `
      <div class="media-browser-backdrop" data-media-browser-close="true"></div>
      <div class="media-browser-panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(this._mediaBrowserUi("dialog", "Media browser"))}">
        <div class="media-browser__header">
          <button
            type="button"
            class="media-browser__header-button"
            data-media-browser-back="true"
            aria-label="${escapeHtml(this._commonAria("back", "Back"))}"
          >
            <ha-icon icon="mdi:chevron-left"></ha-icon>
          </button>
          <div class="media-browser__header-copy">
            <div class="media-browser__eyebrow">${escapeHtml(this._mediaBrowserUi("eyebrow", "Media Browser"))}</div>
            <div class="media-browser__title">${escapeHtml(this._getMediaBrowserDisplayTitle(currentNode?.title || "Media"))}</div>
          </div>
          <button
            type="button"
            class="media-browser__header-button"
            data-media-browser-close="true"
            aria-label="${escapeHtml(this._commonAria("close", "Close"))}"
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${bodyMarkup}
      </div>
    `;
      }
      _renderMediaPlayer(visiblePlayers, animateCardEntrance = false) {
        if (!visiblePlayers.length) {
          return "";
        }
        const player = visiblePlayers[this._resolveActiveMediaPlayerIndex(visiblePlayers)];
        const state = this._hass?.states?.[navText(player?.entity)];
        if (!player || !state) {
          return "";
        }
        const artwork = this._getMediaPlayerArtwork(player, state);
        const title = this._getMediaPlayerTitle(player, state);
        const subtitle = this._getMediaPlayerSubtitle(player, state);
        const subtitleMarkup = subtitle && normalizeTextKey(subtitle) !== normalizeTextKey(title) ? `<div class="media-player__subtitle">${escapeHtml(subtitle)}</div>` : "";
        const progress = this._getMediaPlayerProgress(state);
        const albumCoverBackground = this._config.media_player.album_cover_background !== false && Boolean(artwork);
        const albumCoverBlur = albumCoverBackground && this._config.media_player.artwork?.mode === "blur";
        const chips = this._getMediaPlayerChips(player, state, progress, title, subtitle);
        const playerName = this._getMediaPlayerPlayerLabel(player, state);
        const statusLabel = this._getMediaPlayerStateLabel(state?.state);
        const browsePath = this._getMediaPlayerBrowsePath(player, state);
        const volumeLevel = Number(state?.attributes?.volume_level ?? 0);
        const volumeSupported = this._supportsVolumeControl(state);
        const volumeDownMarkup = volumeSupported ? `
        <button
          type="button"
          class="media-player__volume-button"
          data-media-control="volume-down"
          data-entity="${escapeHtml(player.entity)}"
          data-media-volume="${volumeLevel}"
          aria-label="${escapeHtml(this._commonAria("volumeDown", "Volume down"))}"
        >
          <ha-icon icon="mdi:minus"></ha-icon>
        </button>
      ` : "";
        const volumeUpMarkup = volumeSupported ? `
        <button
          type="button"
          class="media-player__volume-button"
          data-media-control="volume-up"
          data-entity="${escapeHtml(player.entity)}"
          data-media-volume="${volumeLevel}"
          aria-label="${escapeHtml(this._commonAria("volumeUp", "Volume up"))}"
        >
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      ` : "";
        const browseMediaMarkup = browsePath ? `
        <div class="media-player__transport-addon">
          <button
            type="button"
            class="media-player__volume-button media-player__volume-button--browse"
            data-media-control="browse-media"
            data-entity="${escapeHtml(player.entity)}"
            data-media-path="${escapeHtml(browsePath)}"
            aria-label="${escapeHtml(this._commonAria("openMedia", "Open media"))}"
          >
            <ha-icon icon="mdi:music-box-multiple-outline"></ha-icon>
          </button>
        </div>
      ` : "";
        const dotsMarkup = visiblePlayers.length > 1 ? `
          <div class="media-player__dots" aria-label="${escapeHtml(this._commonAria("mediaPlayers", "Media players"))}">
            ${visiblePlayers.map(
          (_item, index) => `
                  <button
                    type="button"
                    class="media-player__dot ${index === this._activeMediaPlayerIndex ? "active" : ""}"
                    data-media-index="${index}"
                    aria-label="${escapeHtml(this._mediaPlayerAria("selectPlayer", "Select player {index}", { index: index + 1 }))}"
                  ></button>
                `
        ).join("")}
          </div>
        ` : "";
        const switcherMarkup = dotsMarkup ? `<div class="media-player__switcher">${dotsMarkup}</div>` : "";
        const topPlayerNameMarkup = playerName ? `
        <div class="media-player__topline">
          <span class="media-player__chip media-player__chip--device media-player__chip--top">
            ${escapeHtml(playerName)}
          </span>
        </div>
      ` : "";
        const statusMarkup = statusLabel ? `
        <div class="media-player__status-wrap">
          <span class="media-player__chip media-player__chip--${escapeHtml(state.state || "default")} media-player__chip--status">
            ${escapeHtml(statusLabel)}
          </span>
        </div>
      ` : "";
        const chipsMarkup = chips.length ? `
        <div class="media-player__chips-wrap">
          <div class="media-player__chips">
          ${chips.map(
          (chip) => `
                <span
                  class="media-player__chip media-player__chip--${escapeHtml(chip.tone)}"
                  ${chip.tone === "time" ? 'data-media-chip="time"' : ""}
                >
                  ${escapeHtml(chip.label)}
                </span>
              `
        ).join("")}
          </div>
        </div>
      ` : "";
        const collapseMarkup = `
      <button
        type="button"
        class="media-player__collapse"
        data-media-toggle="collapse"
        aria-label="${escapeHtml(this._mediaPlayerAria("hidePlayer", "Hide player"))}"
      >
        <ha-icon icon="mdi:chevron-down"></ha-icon>
      </button>
    `;
        return `
      <div
        class="media-player-card ${albumCoverBackground ? "has-album-background" : ""}${albumCoverBlur ? " has-album-background--blur" : albumCoverBackground ? " has-album-background--immersive" : ""}${animateCardEntrance ? " media-player-card--entering" : ""}"
        data-media-card-index="${this._activeMediaPlayerIndex}"
      >
        ${albumCoverBackground ? `<div class="media-player__album-bg" style="background-image:url('${escapeHtml(encodeCssUrl(artwork))}');"></div>` : ""}
        ${progress !== null ? `
              <div class="media-player__progress">
                <span class="media-player__progress-fill" style="width:${progress.percent}%"></span>
              </div>
            ` : ""}
        ${collapseMarkup}
        <div class="media-player__content">
          ${topPlayerNameMarkup}
          <div class="media-player__hero">
            <div class="media-player__artwork">
              ${artwork ? `<img src="${escapeHtml(artwork)}" alt="${escapeHtml(title)}" />` : `<ha-icon icon="${escapeHtml(player.icon || "mdi:music")}"></ha-icon>`}
            </div>
            <div class="media-player__meta" data-nav-media-info="true" data-media-card-index="${this._activeMediaPlayerIndex}" role="button" tabindex="0" aria-label="${escapeHtml(this._commonAria("moreInfo", "More information"))}">
              <div class="media-player__title-row">
                <div class="media-player__title">${escapeHtml(title)}</div>
                ${statusMarkup}
              </div>
              ${subtitleMarkup}
            </div>
          </div>
          <div class="media-player__center-stack">
            ${switcherMarkup}
            <div class="media-player__transport-row">
              <div class="media-player__transport-shell">
                <div class="media-player__transport-cluster">
                  <div class="media-player__transport-side media-player__transport-side--start">${volumeDownMarkup}</div>
                  <div class="media-player__transport">
                    <button
                      type="button"
                      class="media-player__control"
                      data-media-control="previous"
                      data-entity="${escapeHtml(player.entity)}"
                      aria-label="${escapeHtml(this._commonAria("previous", "Previous"))}"
                    >
                      <ha-icon icon="mdi:skip-previous"></ha-icon>
                    </button>
                    <button
                      type="button"
                      class="media-player__control"
                      data-media-control="play-pause"
                      data-entity="${escapeHtml(player.entity)}"
                      aria-label="${escapeHtml(this._commonAria("playPause", "Play or pause"))}"
                    >
                      <ha-icon icon="${escapeHtml(state?.state === "playing" ? "mdi:pause" : "mdi:play")}"></ha-icon>
                    </button>
                    <button
                      type="button"
                      class="media-player__control"
                      data-media-control="next"
                      data-entity="${escapeHtml(player.entity)}"
                      aria-label="${escapeHtml(this._commonAria("next", "Next"))}"
                    >
                      <ha-icon icon="mdi:skip-next"></ha-icon>
                    </button>
                  </div>
                  <div class="media-player__transport-side media-player__transport-side--end">${volumeUpMarkup}${browseMediaMarkup}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="media-player__footer">
            ${chipsMarkup}
          </div>
        </div>
      </div>
    `;
      }
      _renderMediaPlayerToggle(visiblePlayers, playToggleEntrance = false) {
        if (!visiblePlayers.length) {
          return "";
        }
        const player = visiblePlayers[this._resolveActiveMediaPlayerIndex(visiblePlayers)];
        const state = this._hass?.states?.[navText(player?.entity)];
        if (!player || !state) {
          return "";
        }
        const artwork = this._getMediaPlayerArtwork(player, state);
        const title = this._getMediaPlayerTitle(player, state);
        const subtitle = this._getMediaPlayerStateLabel(state?.state);
        return `
      <div class="media-player-toggle-wrap${this._playDockEntrance ? " media-player-toggle-wrap--entering" : ""}">
        <button
          type="button"
          class="media-player-toggle${playToggleEntrance ? " media-player-toggle--entering" : ""}"
          data-media-toggle="expand"
          aria-label="${escapeHtml(this._mediaPlayerAria("showPlayer", "Show player"))}"
        >
          <span class="media-player-toggle__artwork">
            ${artwork ? `<img src="${escapeHtml(artwork)}" alt="${escapeHtml(title)}" />` : `<ha-icon icon="${escapeHtml(player.icon || "mdi:music")}"></ha-icon>`}
          </span>
          <span class="media-player-toggle__meta">
            <span class="media-player-toggle__eyebrow">${escapeHtml(subtitle)}</span>
            <span class="media-player-toggle__title">${escapeHtml(title)}</span>
          </span>
          <ha-icon class="media-player-toggle__icon" icon="mdi:chevron-up"></ha-icon>
        </button>
      </div>
    `;
      }
      _render() {
        const focused = this.shadowRoot?.activeElement;
        const attributes = ["data-route-index", "data-popup-route-index", "data-popup-item-index", "data-media-control", "data-entity", "data-media-toggle", "data-media-index", "data-media-browser-action", "data-media-content-type", "data-media-content-id", "data-media-browser-close", "data-media-browser-back", "data-media-card-index", "data-nav-media-info"];
        const selector = attributes.map((key) => `[${key}]`).join(",");
        const values = focused instanceof HTMLElement && focused.matches(selector) ? attributes.map((key) => focused.getAttribute(key)) : null;
        this._renderView();
        if (values) {
          const target = [...this.shadowRoot?.querySelectorAll(selector) ?? []].find((element) => element.tagName === focused?.tagName && attributes.every((key, index) => element.getAttribute(key) === values[index]));
          if (target instanceof HTMLElement) {
            target.focus({ preventScroll: true });
            target.setAttribute("data-nav-retained-focus", "");
          }
        }
      }
      _syncModalFocus() {
        const dialog = this.shadowRoot?.querySelector(".media-browser-panel, .popup-panel");
        if (!(dialog instanceof HTMLElement)) {
          this._modalKind = "";
          window.NodaliaUtils?.releaseModalFocus?.(this);
          return;
        }
        const kind = this._mediaBrowserState ? "media" : "route";
        const initialFocusSelector = this._modalKind === kind ? "[data-nav-retained-focus]" : void 0;
        this._modalKind = kind;
        window.NodaliaUtils?.bindModalFocus?.(this, dialog, {
          ...initialFocusSelector ? { initialFocusSelector } : {},
          restoreFocus: () => {
            if (!this.isConnected || !this._modalRestoreSelector) return;
            const target = this.shadowRoot?.querySelector(this._modalRestoreSelector);
            if (target instanceof HTMLElement) target.focus({ preventScroll: true });
            this._modalRestoreSelector = "";
          }
        });
      }
      _renderView() {
        if (!this.shadowRoot) {
          return;
        }
        if (!this._configured) {
          this.shadowRoot.innerHTML = "";
          return;
        }
        const config = this._config;
        const mediaToggleBackgroundBase = sanitizeCssRuntimeValue(config.styles.media_player.background) || sanitizeCssRuntimeValue(DEFAULT_CONFIG.styles.media_player.background) || "var(--ha-card-background, var(--card-background-color))";
        const mediaToggleBorder = sanitizeCssRuntimeValue(config.styles.media_player.border) || sanitizeCssRuntimeValue(DEFAULT_CONFIG.styles.media_player.border) || "1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent)";
        const mediaToggleBorderRadius = sanitizeCssRuntimeValue(config.styles.media_player.border_radius) || sanitizeCssRuntimeValue(DEFAULT_CONFIG.styles.media_player.border_radius) || "18px";
        const mediaToggleBoxShadow = sanitizeCssRuntimeValue(config.styles.media_player.box_shadow) || sanitizeCssRuntimeValue(DEFAULT_CONFIG.styles.media_player.box_shadow) || "inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16)";
        const animations = {
          enabled: navRecord(config.animations).enabled !== false,
          barDuration: clamp(Number(navRecord(config.animations).bar_duration) || DEFAULT_CONFIG.animations.bar_duration, 120, 1600),
          popupDuration: clamp(Number(navRecord(config.animations).popup_duration) || DEFAULT_CONFIG.animations.popup_duration, 120, 2400),
          mediaDuration: clamp(Number(navRecord(config.animations).media_duration) || DEFAULT_CONFIG.animations.media_duration, 120, 2400),
          buttonBounceDuration: clamp(Number(navRecord(config.animations).button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration, 120, 1600),
          dockEntranceDuration: clamp(
            Number(navRecord(config.animations).dock_entrance_duration) || DEFAULT_CONFIG.animations.dock_entrance_duration,
            180,
            1400
          )
        };
        const inEditMode = this._isInEditMode();
        const shouldHide = this._shouldHideForScreen(config);
        if (shouldHide && !inEditMode) {
          this._renderedRoutes = [];
          this._releaseViewWork();
          this.shadowRoot.innerHTML = "";
          this._lastShouldHide = true;
          return;
        }
        if (this._lastShouldHide && !shouldHide) {
          this._animateDockEntranceNext = true;
        }
        this._lastShouldHide = false;
        const hasActiveOverlay = Boolean(this._popupState || this._mediaBrowserState);
        const playDockEntrance = animations.enabled && !inEditMode && this._animateDockEntranceNext && !hasActiveOverlay && !this._dockEntrancePlayed;
        if (playDockEntrance) {
          this._dockEntrancePlayed = true;
        }
        if (this._animateDockEntranceNext) {
          if (animations.enabled) {
            if (this._dockEntranceResetFrame) {
              window.cancelAnimationFrame(this._dockEntranceResetFrame);
            }
            const generation = this._generation;
            this._dockEntranceResetFrame = window.requestAnimationFrame(() => {
              if (generation !== this._generation) return;
              this._dockEntranceResetFrame = 0;
              if (!this.isConnected) {
                return;
              }
              this._animateDockEntranceNext = false;
            });
          } else {
            this._animateDockEntranceNext = false;
          }
        }
        this._playDockEntrance = playDockEntrance;
        const visibleRoutes = this._getVisibleRoutes();
        const showRouteLabels = this._shouldShowRouteLabels(visibleRoutes);
        const visiblePlayers = this._getVisibleMediaPlayers();
        const hasVisiblePlayers = visiblePlayers.length > 0;
        if (!hasVisiblePlayers) {
          this._mediaPlayerExpanded = false;
          this._closeMediaBrowser(false);
        }
        const showMediaPlayerCard = hasVisiblePlayers && (inEditMode || this._mediaPlayerExpanded === true);
        const showMediaPlayerToggle = hasVisiblePlayers && !showMediaPlayerCard;
        const themePlayer = visiblePlayers[this._resolveActiveMediaPlayerIndex(visiblePlayers)];
        const themeState = themePlayer && this._hass?.states?.[themePlayer.entity];
        const themeUrl = showMediaPlayerCard && themePlayer && themeState ? this._getMediaPlayerArtwork(themePlayer, themeState) : "";
        if (!prepareArtworkTheme(this, themeUrl || "", () => this._render())) return;
        const playMediaToggleEntrance = animations.enabled && showMediaPlayerToggle && !this._lastMediaToggleVisible;
        this._lastMediaToggleVisible = showMediaPlayerToggle;
        const playMediaCardEntrance = animations.enabled && showMediaPlayerCard && !this._lastMediaPlayerCardVisible;
        this._lastMediaPlayerCardVisible = showMediaPlayerCard;
        const mediaStackGap = hasVisiblePlayers ? config.media_player.gap || "0px" : "0px";
        const currentPath = normalizePath(window.location.pathname) || "/";
        const isFixed = config.layout.fixed && !inEditMode;
        const spacerHeight = isFixed && config.layout.reserve_space ? this._getReservedHeight(showMediaPlayerCard, showMediaPlayerToggle) : "0px";
        const titleMarkup = config.title ? `<div class="navbar-title${playDockEntrance ? " navbar-title--entering" : ""}">${escapeHtml(config.title)}</div>` : "";
        this._renderedRoutes = visibleRoutes;
        this._syncMediaTicker(showMediaPlayerCard ? visiblePlayers : []);
        const mediaPlayerMarkup = showMediaPlayerCard ? this._renderMediaPlayer(visiblePlayers, playMediaCardEntrance) : "";
        const mediaPlayerToggleMarkup = showMediaPlayerToggle ? this._renderMediaPlayerToggle(visiblePlayers, playMediaToggleEntrance) : "";
        const fullWidthBar = config.layout.full_width === true;
        const barRadiusToken = String(config.styles.bar.border_radius || "28px").trim().split(/\s+/)[0] || "28px";
        const navbarCardBorderRadius = fullWidthBar ? "0" : isFixed && config.layout.position === "bottom" ? `${barRadiusToken} ${barRadiusToken} 0 0` : isFixed && config.layout.position === "top" ? `0 0 ${barRadiusToken} ${barRadiusToken}` : config.styles.bar.border_radius;
        const barPadding = isFixed ? config.styles.bar.padding : String(config.styles.bar.padding || "12px 16px").replace(
          /calc\(\s*12px\s*\+\s*env\(safe-area-inset-bottom\s*,\s*0px\)\s*\)/gi,
          "12px"
        );
        const navbarSurfaceBase = "linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)), var(--nodalia-user-bar-bg, var(--nodalia-surface-soft))";
        const navbarSurfaceBackground = window.NodaliaUtils?.composeCardSurfaceBackground?.({
          base: navbarSurfaceBase,
          glazeMode: "neutral",
          glazeNeutralStrength: 5
        }) || `linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 5%, transparent), rgba(255, 255, 255, 0)), ${navbarSurfaceBase}`;
        const popupMarkup = this._renderPopup(currentPath, Boolean(this._popupState) && this._playPopupEntrance);
        const mediaBrowserMarkup = this._renderMediaBrowser();
        const routesMarkup = visibleRoutes.length > 0 ? visibleRoutes.map((route, index) => {
          const isActive = this._isRouteActive(route, currentPath);
          const badge = this._getBadge(route);
          const label = this._getRouteLabel(route);
          const hasPopup = this._getPopupItems(route).length > 0;
          return `
                <button
                  class="nav-item ${isActive ? "active" : ""} ${hasPopup ? "has-popup" : ""}${playDockEntrance ? " nav-item--entering" : ""}"
                  data-route-index="${index}"
                  type="button"
                  aria-label="${escapeHtml(label || route.path || `Route ${index + 1}`)}"
                >
                  <span class="nav-icon-wrap">
                    ${this._renderIcon(route, isActive)}
                    ${badge ? `<span
                            class="nav-badge"
                          >${escapeHtml(badge.content)}</span>` : ""}
                    ${hasPopup ? `<span class="nav-popup-indicator" aria-hidden="true"></span>` : ""}
                  </span>
                  ${showRouteLabels ? label ? `<span class="nav-label">${escapeHtml(label)}</span>` : '<span class="nav-label nav-label--placeholder" aria-hidden="true">&nbsp;</span>' : ""}
                </button>
              `;
        }).join("") : `
          <div class="empty-state">
            No visible routes. Check user IDs or add entries to "routes".
          </div>
        `;
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --navbar-dock-entrance-ms: ${animations.dockEntranceDuration};
          --nodalia-surface: var(--card-background-color, rgba(32, 34, 42, 0.92));
          --nodalia-surface-soft: var(--ha-card-background, var(--card-background-color, rgba(32, 34, 42, 0.88)));
          --nodalia-border: var(--divider-color, rgba(255, 255, 255, 0.12));
          --nodalia-text: var(--primary-text-color, #f4f4f7);
          --nodalia-muted: var(--secondary-text-color, rgba(244, 244, 247, 0.62));
          --nodalia-overlay: rgba(10, 12, 18, 0.72);
          --nodalia-user-bar-bg: ${config.styles.bar.background};
          display: block;
          width: 100%;
          ${inEditMode ? "height: 100%; min-height: 240px; position: relative;" : ""}
        }

        * {
          box-sizing: border-box;
        }

        .spacer {
          display: ${isFixed && config.layout.reserve_space ? "block" : "none"};
          height: ${spacerHeight};
        }

        .dock {
          position: ${isFixed ? "fixed" : inEditMode ? "absolute" : "relative"};
          left: ${inEditMode ? "12px" : fullWidthBar ? "0" : config.layout.side_margin};
          right: ${inEditMode ? "12px" : fullWidthBar ? "0" : config.layout.side_margin};
          ${inEditMode ? config.layout.position === "top" ? "top: 12px;" : "bottom: 12px;" : config.layout.position === "top" ? `top: ${config.layout.offset};` : `bottom: ${config.layout.offset};`}
          z-index: ${config.layout.z_index};
          pointer-events: none;
        }

        .dock-inner {
          width: 100%;
          max-width: ${fullWidthBar ? "none" : config.styles.bar.max_width};
          margin: 0 auto;
          pointer-events: none;
        }

        .dock-stack--full-width > .media-player-card {
          border-radius: 0;
        }

        .dock-stack {
          display: grid;
          gap: ${mediaStackGap};
          pointer-events: none;
        }

        .dock-stack > *,
        .dock-stack > * > *,
        .navbar,
        .navbar *,
        .media-player-toggle-wrap,
        .media-player-toggle,
        .media-player-toggle *,
        .media-player-card,
        .media-player-card *,
        .popup-backdrop,
        .popup-panel,
        .media-browser-backdrop,
        .media-browser-panel {
          pointer-events: auto;
        }

        .media-player-toggle-wrap {
          display: flex;
          justify-content: flex-end;
        }

        ha-card.navbar-card {
          background: ${navbarSurfaceBackground};
          border: ${config.styles.bar.border};
          border-radius: ${navbarCardBorderRadius};
          box-shadow: ${config.styles.bar.box_shadow};
          backdrop-filter: ${config.styles.bar.backdrop_filter};
          display: block;
          padding: ${barPadding};
          min-height: ${config.styles.bar.min_height};
          overflow: hidden;
          pointer-events: none;
          position: relative;
          transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease, border-radius 180ms ease;
        }

        ha-card.navbar-card > * {
          position: relative;
          z-index: 1;
        }

        @keyframes nodalia-navbar-dock-in-from-bottom {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes nodalia-navbar-dock-in-from-top {
          0% {
            opacity: 0;
            transform: translate3d(0, -12px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes nodalia-navbar-chip-in {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes nodalia-navbar-soft-in {
          0% {
            opacity: 0;
            transform: translate3d(0, 6px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        ha-card.navbar-card.navbar-card--entering-bottom {
          animation: nodalia-navbar-dock-in-from-bottom ${animations.dockEntranceDuration}ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        ha-card.navbar-card.navbar-card--entering-top {
          animation: nodalia-navbar-dock-in-from-top ${animations.dockEntranceDuration}ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .nav-item.nav-item--entering {
          animation: nodalia-navbar-chip-in ${Math.round(animations.dockEntranceDuration * 0.92)}ms cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: var(--nav-enter-delay, 0ms);
        }

        .navbar-title.navbar-title--entering {
          animation: nodalia-navbar-soft-in ${Math.round(animations.dockEntranceDuration * 0.78)}ms cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: ${Math.round(animations.dockEntranceDuration * 0.1)}ms;
        }

        .media-player-toggle-wrap.media-player-toggle-wrap--entering {
          animation: nodalia-navbar-soft-in ${Math.round(animations.dockEntranceDuration * 0.72)}ms cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: ${Math.round(animations.dockEntranceDuration * 0.06)}ms;
        }

        .navbar-title {
          margin-bottom: 10px;
          color: var(--primary-text-color);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .navbar {
          display: ${showRouteLabels ? "flex" : "grid"};
          align-items: center;
          justify-content: ${showRouteLabels ? config.styles.bar.justify_content : "stretch"};
          gap: ${config.styles.bar.gap};
          flex-wrap: nowrap;
          grid-template-columns: ${showRouteLabels ? "none" : `repeat(${Math.max(visibleRoutes.length, 1)}, minmax(0, 1fr))`};
          justify-items: ${showRouteLabels ? "stretch" : "center"};
          transform: translateY(${showRouteLabels ? "0px" : "4px"});
          width: 100%;
        }

        .nav-item {
          --route-background: ${config.styles.button.background};
          --route-color: ${config.styles.button.color};
          --route-active-color: ${config.styles.button.active_color};
          --route-active-background: ${config.styles.button.active_background};
          appearance: none;
          background: transparent;
          border: 0;
          border-radius: ${config.styles.button.border_radius};
          color: var(--route-color);
          cursor: pointer;
          display: inline-flex;
          flex: ${showRouteLabels ? "1 1 0" : "0 0 auto"};
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: ${showRouteLabels ? config.styles.button.label_gap : "0px"};
          min-width: ${showRouteLabels ? "0" : config.styles.button.size};
          min-height: ${config.styles.button.size};
          padding: 0;
          position: relative;
          width: ${showRouteLabels ? "auto" : config.styles.button.size};
          transition:
            background ${animations.enabled ? animations.barDuration : 0}ms ease,
            color ${animations.enabled ? animations.barDuration : 0}ms ease,
            transform ${animations.enabled ? animations.buttonBounceDuration : 0}ms ease;
        }


        .nav-item.active {
          color: var(--route-active-color);
        }

        .nav-item.active .nav-icon-wrap {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            var(--route-active-background);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 6px 18px color-mix(in srgb, var(--primary-color) 18%, rgba(0, 0, 0, 0.14));
        }

        .nav-icon-wrap {
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            var(--route-background);
          border: 0;
          width: ${config.styles.button.size};
          height: ${config.styles.button.size};
          border-radius: ${config.styles.button.border_radius};
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 8px 18px rgba(0, 0, 0, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 0;
          position: relative;
          transition:
            background ${animations.enabled ? animations.barDuration : 0}ms ease,
            box-shadow ${animations.enabled ? animations.barDuration : 0}ms ease,
            transform ${animations.enabled ? animations.buttonBounceDuration : 0}ms ease;
        }

        .nav-icon,
        .nav-image {
          display: block;
          flex: 0 0 auto;
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(
            calc(-50% + ${config.styles.button.icon_offset_x}),
            calc(-50% + ${config.styles.button.icon_offset_y})
          );
          width: ${config.styles.button.icon_size};
          height: ${config.styles.button.icon_size};
        }

        .nav-icon {
          --mdc-icon-size: ${config.styles.button.icon_size};
          align-items: center;
          display: inline-flex;
          font-size: ${config.styles.button.icon_size};
          justify-content: center;
          line-height: 1;
          margin: 0;
          padding: 0;
        }

        .nav-image {
          border-radius: 50%;
          object-fit: cover;
        }

        .nav-icon--placeholder {
          display: inline-block;
        }

        .nav-label {
          color: ${config.styles.button.label_color};
          display: block;
          font-size: ${config.styles.button.label_size};
          line-height: 1.2;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .nav-label--placeholder {
          visibility: hidden;
        }

        .nav-item.active .nav-label {
          color: ${config.styles.button.active_label_color};
        }

        .nav-popup-indicator {
          background: currentColor;
          border-radius: 999px;
          bottom: 5px;
          height: 4px;
          left: 50%;
          opacity: 0.75;
          position: absolute;
          transform: translateX(-50%);
          width: 4px;
        }

        .nav-badge {
          align-items: center;
          background: var(--badge-background);
          border-radius: 999px;
          color: var(--badge-color);
          display: inline-flex;
          font-size: ${config.styles.badge.font_size};
          font-weight: 700;
          inset-inline-end: -4px;
          justify-content: center;
          min-height: ${config.styles.badge.min_size};
          min-width: ${config.styles.badge.min_size};
          padding: 0 6px;
          position: absolute;
          top: -2px;
        }

        .empty-state {
          color: var(--secondary-text-color);
          font-size: 13px;
          line-height: 1.4;
          padding: 4px 0;
          text-align: center;
          width: 100%;
        }

        .popup-backdrop {
          background: ${config.styles.popup.backdrop};
          inset: 0;
          position: fixed;
          z-index: ${Number(config.layout.z_index) + 1};
        }

        .popup-panel {
          background:
            color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #fff)) 96%, transparent),
            ${config.styles.popup.background};
          background-color: var(--ha-card-background, var(--card-background-color, #fff));
          border: ${config.styles.popup.border};
          border-radius: ${config.styles.popup.border_radius};
          box-shadow: ${config.styles.bar.box_shadow}, ${config.styles.popup.box_shadow};
          --popup-columns: 1;
          --popup-item-min: calc(${config.styles.popup.item_size} + 24px);
          max-height: calc(100vh - 24px);
          max-height: calc(100dvh - 24px);
          min-width: min(${config.styles.popup.min_width}, calc(100vw - 24px));
          overflow: auto;
          padding: ${config.styles.popup.padding};
          position: fixed;
          transform-origin: center bottom;
          width: min(${config.styles.popup.max_width}, calc(100vw - 24px));
          z-index: ${Number(config.layout.z_index) + 2};
        }

        .popup-panel.popup-panel--entering {
          ${animations.enabled ? `animation: nodalia-navbar-surface-in ${animations.popupDuration}ms cubic-bezier(0.22, 1, 0.36, 1) both;` : ""}
        }

        .popup-panel > * {
          position: relative;
          z-index: 1;
        }

        .popup-panel--down {
          transform-origin: center top;
        }

        .popup-items {
          align-items: stretch;
          display: grid;
          gap: ${config.styles.popup.item_gap};
          grid-template-columns: repeat(var(--popup-columns), minmax(0, 1fr));
          justify-items: stretch;
        }

        .popup-panel--layout-vertical .popup-items {
          grid-template-columns: 1fr;
        }

        .popup-panel--layout-vertical.popup-panel--icon-only {
          min-width: 0;
        }

        .popup-panel--compact {
          min-width: 0;
          padding: 8px;
          width: auto;
        }

        .popup-panel--compact .popup-items {
          align-items: center;
          display: flex;
          flex-direction: column;
          gap: ${config.styles.popup.item_gap};
          justify-content: center;
        }

        .popup-panel--layout-horizontal .popup-items,
        .popup-panel--layout-auto .popup-items {
          grid-template-columns: repeat(var(--popup-columns), minmax(var(--popup-item-min), 1fr));
        }

        .media-browser-backdrop {
          background: ${config.styles.popup.backdrop};
          inset: 0;
          position: fixed;
          z-index: ${Number(config.layout.z_index) + 3};
        }

        .media-browser-panel {
          background: ${config.styles.media_player.background};
          background-color: var(--ha-card-background, var(--card-background-color, #fff));
          border: ${config.styles.media_player.border};
          border-radius: ${config.styles.media_player.border_radius};
          box-shadow: ${config.styles.bar.box_shadow}, ${config.styles.popup.box_shadow};
          display: flex;
          flex-direction: column;
          gap: 14px;
          inset: max(16px, calc(env(safe-area-inset-top, 0px) + 12px)) 12px max(16px, calc(env(safe-area-inset-bottom, 0px) + 12px)) 12px;
          isolation: isolate;
          max-width: 560px;
          margin: 0 auto;
          overflow: hidden;
          padding: 14px;
          position: fixed;
          z-index: ${Number(config.layout.z_index) + 4};
          ${animations.enabled ? `animation: nodalia-navbar-surface-in ${animations.mediaDuration}ms cubic-bezier(0.22, 1, 0.36, 1) both;` : ""}
        }

        .media-browser__header {
          align-items: center;
          display: grid;
          gap: 12px;
          grid-template-columns: 40px minmax(0, 1fr) 40px;
        }

        .media-browser__header-copy {
          min-width: 0;
          text-align: center;
        }

        .media-browser__eyebrow {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .media-browser__title {
          color: var(--primary-text-color);
          font-size: 16px;
          font-weight: 700;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-browser__header-button,
        .media-browser__item-play {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          height: 40px;
          justify-content: center;
          padding: 0;
          width: 40px;
        }

        .media-browser__header-button ha-icon,
        .media-browser__item-play ha-icon {
          font-size: 20px;
        }

        .media-browser__list {
          display: grid;
          gap: 10px;
          min-height: 0;
          overflow: auto;
          padding-right: 2px;
        }

        .media-browser__item {
          align-items: center;
          display: grid;
          gap: 8px;
          grid-template-columns: minmax(0, 1fr) auto;
        }

        .media-browser__item-main {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 3%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border-radius: 20px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: grid;
          gap: 12px;
          grid-template-columns: 46px minmax(0, 1fr) auto;
          min-height: 58px;
          padding: 8px 10px;
          text-align: left;
          width: 100%;
        }

        .media-browser__item-main:disabled {
          cursor: default;
          opacity: 0.72;
        }

        .media-browser__item-artwork {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border-radius: 14px;
          display: inline-flex;
          height: 46px;
          justify-content: center;
          overflow: hidden;
          width: 46px;
        }

        .media-browser__item-artwork img,
        .media-browser__item-artwork ha-icon {
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .media-browser__item-artwork ha-icon {
          font-size: 22px;
          padding: 11px;
        }

        .media-browser__item-copy {
          display: grid;
          gap: 2px;
          min-width: 0;
        }

        .media-browser__item-title {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-browser__item-title {
          color: var(--primary-text-color);
          font-size: 14px;
          font-weight: 700;
        }

        .media-browser__item-chevron {
          color: var(--secondary-text-color);
          font-size: 20px;
        }

        .media-browser__empty {
          align-items: center;
          color: var(--secondary-text-color);
          display: flex;
          flex: 1 1 auto;
          font-size: 13px;
          justify-content: center;
          line-height: 1.5;
          min-height: 120px;
          padding: 12px;
          text-align: center;
        }

        .popup-item {
          --popup-route-background: ${config.styles.button.background};
          --popup-route-color: ${config.styles.button.color};
          --popup-route-active-color: ${config.styles.button.active_color};
          --popup-route-active-background: ${config.styles.button.active_background};
          appearance: none;
          align-items: center;
          background: rgba(255, 255, 255, 0.015);
          border: 0;
          border-radius: 20px;
          color: var(--popup-route-color);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 8px;
          justify-content: center;
          min-height: calc(${config.styles.popup.item_size} + 36px);
          padding: 10px 8px;
          text-align: center;
          transition:
            background ${animations.enabled ? animations.barDuration : 0}ms ease,
            transform ${animations.enabled ? animations.buttonBounceDuration : 0}ms ease;
          width: 100%;
        }

        .popup-item.icon-only {
          min-height: calc(${config.styles.popup.item_size} + 18px);
        }

        .popup-item:hover {
          background: rgba(var(--rgb-primary-color), 0.08);
        }

        .popup-item.active {
          background: rgba(var(--rgb-primary-color), 0.12);
          color: var(--popup-route-active-color);
        }

        .popup-item__icon-wrap {
          align-items: center;
          background: var(--popup-route-background);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 2%, transparent);
          border-radius: ${config.styles.button.border_radius};
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 3%, transparent),
            0 8px 18px rgba(0, 0, 0, 0.12);
          display: flex;
          height: max(${config.styles.popup.item_size}, calc(${config.styles.button.icon_size} + 14px));
          justify-content: center;
          line-height: 0;
          position: relative;
          width: max(${config.styles.popup.item_size}, calc(${config.styles.button.icon_size} + 14px));
        }

        .popup-item.active .popup-item__icon-wrap {
          background: var(--popup-route-active-background);
        }

        .popup-panel--layout-horizontal .popup-item.icon-only,
        .popup-panel--layout-auto .popup-item.icon-only {
          background: transparent;
          min-height: auto;
          padding: 2px 0;
        }

        .popup-panel--layout-horizontal .popup-item.icon-only:hover,
        .popup-panel--layout-auto .popup-item.icon-only:hover,
        .popup-panel--layout-horizontal .popup-item.icon-only.active,
        .popup-panel--layout-auto .popup-item.icon-only.active {
          background: transparent;
        }

        .popup-panel--layout-vertical .popup-item {
          min-height: calc(${config.styles.popup.item_size} + 24px);
        }

        .popup-panel--layout-vertical.popup-panel--icon-only .popup-items {
          justify-items: center;
        }

        .popup-panel--layout-vertical.popup-panel--icon-only .popup-item {
          background: transparent;
          min-height: auto;
          padding: 0;
          width: auto;
        }

        .popup-panel--layout-vertical.popup-panel--icon-only .popup-item:hover,
        .popup-panel--layout-vertical.popup-panel--icon-only .popup-item.active {
          background: transparent;
        }

        .popup-item__content {
          display: grid;
          gap: 4px;
          justify-items: center;
          min-width: 0;
          width: 100%;
        }

        .popup-item__label {
          color: inherit;
          font-size: ${config.styles.popup.label_size};
          font-weight: 600;
          line-height: 1.2;
          text-align: center;
          white-space: normal;
        }

        .popup-item__description {
          color: var(--secondary-text-color);
          font-size: 12px;
          line-height: 1.2;
          max-width: 100%;
          text-align: center;
          white-space: normal;
        }

        .media-player-card {
          background: ${config.styles.media_player.background};
          border: ${config.styles.media_player.border};
          border-radius: ${config.styles.media_player.border_radius};
          box-shadow: ${config.styles.media_player.box_shadow};
          cursor: pointer;
          isolation: isolate;
          min-height: ${config.styles.media_player.min_height};
          overflow: hidden;
          padding: ${config.styles.media_player.padding};
          position: relative;
        }

        .media-player-card.media-player-card--entering {
          ${animations.enabled ? `animation: nodalia-navbar-surface-in ${animations.mediaDuration}ms cubic-bezier(0.22, 1, 0.36, 1) both;` : ""}
        }

        .media-player-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 6%, transparent), rgba(255, 255, 255, 0));
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 1;
        }

        .media-player-card.has-album-background {
          background: transparent;
          border-color: color-mix(in srgb, var(--divider-color) 55%, transparent);
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 12px 28px rgba(0, 0, 0, 0.16);
        }

        .media-player-card.has-album-background::before {
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.14), transparent 46%);
        }

        .media-player-card.has-album-background::after {
          background: linear-gradient(
            180deg,
            color-mix(in srgb, ${config.styles.media_player.overlay_color} 58%, rgba(0, 0, 0, 0.22)),
            color-mix(in srgb, ${config.styles.media_player.overlay_color} 42%, transparent),
            color-mix(in srgb, ${config.styles.media_player.overlay_color} 72%, rgba(0, 0, 0, 0.36))
          );
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 2;
        }

        .media-player__album-bg {
          pointer-events: none;
          background-position: center;
          background-size: cover;
          filter: saturate(1.05) brightness(0.96);
          inset: -6px;
          opacity: 1;
          position: absolute;
          transform: scale(1.04);
          z-index: 0;
        }

        .media-player-card.has-album-background--blur .media-player__album-bg {
          filter: blur(18px) saturate(1.05);
          inset: -24px;
          opacity: 0.92;
          transform: scale(1.14);
        }

        .media-player-card.has-album-background .media-player__title,
        .media-player-card.has-album-background .media-player__subtitle {
          color: #fff;
          text-shadow:
            0 1px 2px rgba(0, 0, 0, 0.55),
            0 0 12px rgba(0, 0, 0, 0.35);
        }

        .media-player-card.has-album-background .media-player__subtitle {
          color: rgba(255, 255, 255, 0.94);
        }

        .media-player__progress {
          background: ${config.styles.media_player.progress_background};
          border-radius: 999px;
          bottom: 10px;
          height: 6px;
          inset-inline: 14px;
          overflow: hidden;
          position: absolute;
          z-index: 1;
        }

        .media-player__progress-fill {
          background: ${config.styles.media_player.progress_color};
          display: block;
          height: 100%;
        }

        .media-player__content,
        .media-player__dots {
          position: relative;
          z-index: 3;
        }

        .media-player__content {
          align-content: start;
          display: grid;
          gap: 14px;
          padding-bottom: 12px;
        }

        .media-player__topline {
          display: flex;
          justify-content: center;
          min-height: 28px;
          padding-inline: 42px;
          width: 100%;
        }

        .media-player__hero {
          align-items: start;
          display: grid;
          gap: 14px;
          grid-template-columns: ${config.styles.media_player.artwork_size} minmax(0, 1fr);
          padding-right: 42px;
        }

        .media-player__artwork {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          display: flex;
          height: ${config.styles.media_player.artwork_size};
          justify-content: center;
          overflow: hidden;
          width: ${config.styles.media_player.artwork_size};
        }

        .media-player__artwork img,
        .media-player__artwork ha-icon {
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .media-player__artwork ha-icon {
          font-size: calc(${config.styles.media_player.artwork_size} * 0.52);
          padding: 14px;
        }

        .media-player__meta {
          display: grid;
          gap: 4px;
          min-width: 0;
        }

        .media-player__title-row {
          align-items: center;
          display: grid;
          gap: 8px;
          grid-template-columns: minmax(0, 1fr) auto;
          min-width: 0;
        }

        .media-player__title,
        .media-player__subtitle {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-player__title {
          color: var(--primary-text-color);
          font-size: ${config.styles.media_player.title_size};
          font-weight: 700;
        }

        .media-player__subtitle {
          color: var(--secondary-text-color);
          font-size: ${config.styles.media_player.subtitle_size};
        }

        .media-player__center-stack {
          display: grid;
          gap: 12px;
          justify-items: center;
        }

        .media-player__switcher {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .media-player__status-wrap {
          display: flex;
          justify-content: flex-end;
          min-width: 0;
          pointer-events: none;
        }

        .media-player__transport-row {
          align-items: center;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .media-player__transport-shell {
          align-items: center;
          display: inline-flex;
          justify-content: center;
          position: relative;
          width: auto;
        }

        .media-player__transport-cluster {
          align-items: center;
          display: inline-flex;
          gap: 10px;
          justify-content: center;
          width: auto;
        }

        .media-player__transport-addon {
          align-items: center;
          display: inline-flex;
          left: calc(100% + 10px);
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
        }

        .media-player__footer {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .media-player__transport {
          align-items: center;
          display: inline-flex;
          gap: 8px;
          padding: 6px;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          margin: 0 auto;
        }

        .media-player__volume-button {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          height: calc(${config.styles.media_player.control_size} - 4px);
          justify-content: center;
          line-height: 0;
          padding: 0;
          flex: 0 0 auto;
          position: relative;
          width: calc(${config.styles.media_player.control_size} - 4px);
        }

        .media-player__chips {
          align-items: center;
          display: flex;
          flex: 0 1 auto;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          min-width: 0;
        }

        .media-player__chips-wrap {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .media-player__chip {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: ${config.styles.media_player.subtitle_size};
          font-weight: 600;
          line-height: 1;
          max-width: 100%;
          min-height: 28px;
          overflow: hidden;
          padding: 0 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-player__chip--top {
          justify-content: center;
          max-width: min(100%, 320px);
          text-align: center;
        }

        .media-player__chip--status {
          max-width: min(100%, 160px);
        }

        .media-player__chip--playing {
          background: rgba(var(--rgb-primary-color), 0.16);
          border-color: rgba(var(--rgb-primary-color), 0.22);
          color: ${config.styles.button.active_color};
        }

        .media-player__chip--paused,
        .media-player__chip--buffering {
          color: var(--primary-text-color);
        }

        .media-player__chip--device,
        .media-player__chip--source {
          color: var(--primary-text-color);
        }

        .media-player__chip--time {
          font-variant-numeric: tabular-nums;
        }

        .media-player__control {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          height: ${config.styles.media_player.control_size};
          justify-content: center;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          line-height: 0;
          position: relative;
          width: ${config.styles.media_player.control_size};
        }

        .media-player__control--primary {
          background: rgba(var(--rgb-primary-color), 0.18);
          border-color: rgba(var(--rgb-primary-color), 0.24);
          color: ${config.styles.button.active_color};
          height: calc(${config.styles.media_player.control_size} + 6px);
          width: calc(${config.styles.media_player.control_size} + 6px);
        }

        .media-player__control ha-icon {
          align-items: center;
          display: inline-flex;
          font-size: 22px;
          height: 22px;
          justify-content: center;
          left: 50%;
          line-height: 1;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 22px;
        }

        .media-player__volume-button ha-icon {
          align-items: center;
          display: inline-flex;
          font-size: 20px;
          height: 20px;
          justify-content: center;
          left: 50%;
          line-height: 1;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
        }

        .media-player__dots {
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          display: inline-flex;
          gap: 4px;
          justify-content: center;
          padding: 4px;
        }

        .media-player__collapse {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          height: 28px;
          justify-content: center;
          padding: 0;
          position: absolute;
          right: 14px;
          top: 14px;
          z-index: 4;
          width: 28px;
        }

        .media-player__collapse ha-icon {
          font-size: 18px;
        }

        .media-player__dot {
          appearance: none;
          align-items: center;
          background: transparent;
          border: 0;
          border-radius: 999px;
          cursor: pointer;
          display: inline-flex;
          height: 28px;
          justify-content: center;
          padding: 0;
          position: relative;
          width: 28px;
        }

        .media-player__dot::before {
          background: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
          border-radius: 999px;
          content: "";
          height: ${config.styles.media_player.dot_size};
          transition:
            background ${animations.enabled ? animations.barDuration : 0}ms ease,
            width ${animations.enabled ? animations.barDuration : 0}ms ease;
          width: ${config.styles.media_player.dot_size};
        }

        .media-player__dot.active::before {
          background: ${config.styles.button.active_color};
          width: calc(${config.styles.media_player.dot_size} + 10px);
        }

        .media-player-toggle {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, ${mediaToggleBackgroundBase} 78%, var(--card-background-color) 22%);
          border: ${mediaToggleBorder};
          border-radius: ${mediaToggleBorderRadius};
          box-shadow: ${mediaToggleBoxShadow};
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          gap: 11px;
          max-width: min(100%, 292px);
          min-height: 48px;
          padding: 8px 12px 8px 8px;
          transition:
            background ${animations.enabled ? animations.barDuration : 0}ms ease,
            box-shadow ${animations.enabled ? animations.barDuration : 0}ms ease;
        }

        .media-player-toggle.media-player-toggle--entering {
          ${animations.enabled ? `animation: nodalia-navbar-surface-in ${animations.mediaDuration}ms cubic-bezier(0.22, 1, 0.36, 1) both;` : ""}
        }

        .media-player-toggle__artwork {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
          border-radius: 14px;
          display: inline-flex;
          flex: 0 0 auto;
          height: 34px;
          justify-content: center;
          overflow: hidden;
          width: 34px;
        }

        .media-player-toggle__artwork img,
        .media-player-toggle__artwork ha-icon {
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .media-player-toggle__artwork ha-icon {
          font-size: 18px;
          padding: 7px;
        }

        .media-player-toggle__meta {
          display: grid;
          flex: 1 1 auto;
          gap: 2px;
          min-width: 0;
          text-align: left;
        }

        .media-player-toggle__eyebrow,
        .media-player-toggle__title {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-player-toggle__eyebrow {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 600;
        }

        .media-player-toggle__title {
          color: var(--primary-text-color);
          font-size: 13px;
          font-weight: 700;
        }

        .media-player-toggle__icon {
          color: var(--secondary-text-color);
          flex: 0 0 auto;
          font-size: 18px;
        }

        @keyframes nodalia-navbar-surface-in {
          0% {
            opacity: 0;
            transform: translate3d(0, 8px, 0) scale(0.975);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        ${animations.enabled ? "" : `
        .nav-item,
        .nav-icon-wrap,
        .navbar-title,
        .navbar-card,
        .media-player-toggle-wrap,
        .popup-panel,
        .popup-item,
        .media-player-card,
        .media-player-toggle,
        .media-browser-panel {
          animation: none !important;
          transition: none !important;
        }
        `}

        @media (max-width: 520px) {
          .media-player__footer {
            justify-content: center;
          }
        }

        @media (max-width: 420px) {
          .media-player__hero {
            grid-template-columns: ${config.styles.media_player.artwork_size} minmax(0, 1fr);
          }
        }
        .media-player__control, .media-player__volume-button {
          background: color-mix(in srgb, var(--ha-card-background, #1c1c20) 72%, var(--primary-text-color, #f4f4f4) 16%);
          box-shadow: inset 0 1px 0 #ffffff24, 0 10px 24px #00000047;
        }
        .media-player__control--primary { background: var(--primary-color); color: var(--text-primary-color, #161616); }
        .media-player__title { font-weight: 700; letter-spacing: -0.02em; }
        @media (max-width: 360px) {
          .media-player__transport-cluster { gap: 4px; }
          .media-player__transport-shell { max-width: 100%; padding-inline: 4px; }
        }
        ${MEDIA_CONTROL_STYLES}
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <div class="spacer" aria-hidden="true"></div>
      <div class="dock">
        <div class="dock-inner">
          <div class="dock-stack${fullWidthBar ? " dock-stack--full-width" : ""}">
            ${mediaPlayerToggleMarkup}
            ${mediaPlayerMarkup}
            <ha-card class="navbar-card${playDockEntrance ? ` navbar-card--entering navbar-card--entering-${config.layout.position === "top" ? "top" : "bottom"}` : ""}">
              ${titleMarkup}
              <nav class="navbar" aria-label="${escapeHtml(this._commonAria("navigationBar", "Navigation bar"))}">
                ${routesMarkup}
              </nav>
            </ha-card>
          </div>
        </div>
      </div>
      ${popupMarkup}
      ${mediaBrowserMarkup}
    `;
        const mediaCard = this.shadowRoot.querySelector(".media-player-card");
        const artworkUrl = mediaCard?.querySelector(".media-player__album-bg") ? mediaCard.querySelector(".media-player__artwork img")?.getAttribute("src") || "" : "";
        void applyArtworkControlTheme(mediaCard instanceof HTMLElement ? mediaCard : null, artworkUrl);
        this._applyRouteRuntimeStyles(visibleRoutes, playDockEntrance);
        this._applyPopupRuntimeStyles();
        this._playPopupEntrance = false;
        if (this._popupState) {
          this._schedulePopupPositionSync();
        }
        this._syncModalFocus();
        this._lastRenderSignature = this._getRenderSignature(this._hass);
      }
    }
    _lazyNodaliaNavigationBarCard = NodaliaNavigationBarCard;
    return NodaliaNavigationBarCard;
  }

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

  // src/shared/editor-section-action.css
  var editor_section_action_default = ".editor-section__actions{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}.editor-section__toggle-button{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 8%,transparent);border-radius:999px;color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:600;gap:8px;min-height:34px;padding:0 12px}.editor-section__toggle-button ha-icon{--mdc-icon-size: 16px}";

  // src/shared/editor-toggle-styles.ts
  var EDITOR_TOGGLE_STYLES = `${editor_toggle_default}
${editor_surface_default}`;

  // src/shared/editor-controls.ts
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

  // src/cards/navigation/navigation-editor.ts
  var _lazyNodaliaNavigationBarEditor;
  function loadNodaliaNavigationBarEditor() {
    if (_lazyNodaliaNavigationBarEditor) {
      return _lazyNodaliaNavigationBarEditor;
    }
    class NodaliaNavigationBarEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = this._prepareEditorConfig(cloneConfigValue(STUB_CONFIG));
        this._hass = null;
        this._showStyleSection = false;
        this._showAnimationSection = false;
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowClick = this._onShadowClick.bind(this);
      }
      _attachEditorShadowListeners() {
        window.NodaliaUtils.bindShadowListeners(this, [
          ["input", this._onShadowInput],
          ["change", this._onShadowInput],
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
        this._hass = hass;
        this.shadowRoot?.querySelectorAll("ha-entity-picker, ha-selector, ha-icon-picker").forEach((el) => {
          if ("hass" in el) {
            Object.assign(el, { hass });
          }
        });
      }
      _editorLabel(s) {
        if (typeof s !== "string" || !window.NodaliaI18n?.editorStr) {
          return s;
        }
        const hass = this._hass;
        return window.NodaliaI18n.editorStr(hass, String(this._config.language ?? "auto"), s);
      }
      _L(s) {
        return escapeHtml(this._editorLabel(s));
      }
      _renderControlDatasetAttributes(dataset = {}) {
        return Object.entries(dataset).filter(([, value]) => value !== void 0 && value !== null).map(([key, value]) => {
          const attr = String(key).replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
          return `data-${attr}="${escapeHtml(String(value))}"`;
        }).join(" ");
      }
      _renderEntityPickerField(label, dataset = {}, value = "", options = {}) {
        const datasetAttrs = this._renderControlDatasetAttributes(dataset);
        const placeholderAttr = options.placeholder ? `data-placeholder="${escapeHtml(options.placeholder)}"` : "";
        return `
      <label>
        <span>${this._L(label)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity-picker"
          data-value="${escapeHtml(String(value ?? ""))}"
          ${placeholderAttr}
          ${datasetAttrs}
        ></div>
      </label>
    `;
      }
      _renderIconPickerField(label, dataset = {}, value = "", options = {}) {
        const datasetAttrs = this._renderControlDatasetAttributes(dataset);
        const placeholderAttr = options.placeholder ? `data-placeholder="${escapeHtml(options.placeholder)}"` : "";
        return `
      <label>
        <span>${this._L(label)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="icon-picker"
          data-value="${escapeHtml(String(value ?? ""))}"
          ${placeholderAttr}
          ${datasetAttrs}
        ></div>
      </label>
    `;
      }
      _mountEntityPicker(host) {
        const playerField = host.dataset.playerField;
        const playerIndex = host.dataset.playerIndex;
        const field = host.dataset.field || (playerField && playerIndex !== void 0 ? `media_player.players.${playerIndex}.${playerField}` : "entity");
        window.NodaliaUtils.mountEntityPickerHost?.(host, {
          hass: this._hass,
          field,
          value: host.dataset.value || "",
          placeholder: host.dataset.placeholder || "",
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowInput,
          copyDatasetFromHost: true
        });
      }
      _mountIconPicker(host) {
        window.NodaliaUtils.mountIconPickerHost?.(host, {
          hass: this._hass,
          value: host.dataset.value || "",
          placeholder: host.dataset.placeholder || "",
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowInput,
          copyDatasetFromHost: true
        });
      }
      _prepareEditorConfig(raw) {
        const config = isObject(raw) ? raw : {};
        const routes = (Array.isArray(config.routes) ? config.routes : []).filter((item) => isObject(item)).map((route) => {
          if (route.popup === void 0) return { ...route };
          return { ...route, popup: (Array.isArray(route.popup) ? route.popup : []).filter((item) => isObject(item)) };
        });
        const media = isObject(config.media_player) ? config.media_player : {};
        return {
          ...config,
          routes,
          layout: isObject(config.layout) ? config.layout : {},
          haptics: isObject(config.haptics) ? config.haptics : {},
          animations: isObject(config.animations) ? config.animations : {},
          media_player: { ...media, players: (Array.isArray(media.players) ? media.players : []).filter((item) => isObject(item)) }
        };
      }
      setConfig(config) {
        const nextConfig = cloneConfigValue(isObject(config) ? config : STUB_CONFIG);
        if (!Array.isArray(nextConfig.routes) && Array.isArray(nextConfig.items)) {
          nextConfig.routes = nextConfig.items;
          delete nextConfig.items;
        }
        this._config = this._prepareEditorConfig(nextConfig);
        this._render();
      }
      _captureFocusState() {
        const activeElement = this.shadowRoot?.activeElement;
        if (!(activeElement instanceof HTMLInputElement || activeElement instanceof HTMLTextAreaElement || activeElement instanceof HTMLSelectElement)) {
          return null;
        }
        const dataset = activeElement.dataset || {};
        let selector = null;
        if (dataset.field) {
          selector = `[data-field="${escapeSelectorValue(dataset.field)}"]`;
        } else if (dataset.playerField && dataset.playerIndex !== void 0) {
          selector = `[data-player-index="${escapeSelectorValue(dataset.playerIndex)}"][data-player-field="${escapeSelectorValue(dataset.playerField)}"]`;
        } else if (dataset.popupField && dataset.routeIndex !== void 0 && dataset.popupIndex !== void 0) {
          selector = `[data-route-index="${escapeSelectorValue(dataset.routeIndex)}"][data-popup-index="${escapeSelectorValue(dataset.popupIndex)}"][data-popup-field="${escapeSelectorValue(dataset.popupField)}"]`;
        } else if (dataset.routeField && dataset.routeIndex !== void 0) {
          selector = `[data-route-index="${escapeSelectorValue(dataset.routeIndex)}"][data-route-field="${escapeSelectorValue(dataset.routeField)}"]`;
        }
        if (!selector) {
          return null;
        }
        const supportsSelection = (activeElement instanceof HTMLInputElement || activeElement instanceof HTMLTextAreaElement) && typeof activeElement.selectionStart === "number" && typeof activeElement.selectionEnd === "number";
        return {
          selector,
          selectionEnd: supportsSelection ? activeElement.selectionEnd : null,
          selectionStart: supportsSelection ? activeElement.selectionStart : null,
          type: activeElement.type
        };
      }
      _restoreFocusState(focusState) {
        if (!focusState?.selector || !this.shadowRoot) {
          return;
        }
        const target = this.shadowRoot.querySelector(focusState.selector);
        if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
          return;
        }
        try {
          target.focus({ preventScroll: true });
        } catch (_error) {
          target.focus();
        }
        const canRestoreSelection = focusState.type !== "checkbox" && typeof focusState.selectionStart === "number" && typeof focusState.selectionEnd === "number" && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement);
        if (!canRestoreSelection) {
          return;
        }
        try {
          target.setSelectionRange(focusState.selectionStart, focusState.selectionEnd);
        } catch (_error) {
        }
      }
      _emitConfig(nextConfig) {
        const focusState = this._captureFocusState();
        const prepared2 = this._prepareEditorConfig(cloneConfigValue(nextConfig));
        this._config = this._prepareEditorConfig(compactConfig(prepared2));
        this._render();
        this._restoreFocusState(focusState);
        const merged = mergeConfig(DEFAULT_CONFIG, prepared2);
        fireEvent(this, "config-changed", {
          config: compactConfig(window.NodaliaUtils.stripEqualToDefaults?.(merged, DEFAULT_CONFIG) ?? {})
        });
      }
      _setEditorConfig(nextConfig) {
        this._config = this._prepareEditorConfig(compactConfig(nextConfig));
      }
      _commitEditorConfig(nextConfig, shouldEmit) {
        if (shouldEmit) {
          this._emitConfig(nextConfig);
          return;
        }
        this._setEditorConfig(nextConfig);
      }
      _applyFieldValue(target, key, field) {
        if (!target || !key) {
          return;
        }
        if (window.NodaliaUtils?.isUnsafeConfigPathKey?.(key)) {
          return;
        }
        const allowedFields = field.dataset.playerField ? ["entity", "icon", "label", "title", "subtitle", "image", "browse_path", "show", "show_states"] : field.dataset.popupField ? ["icon", "label", "description", "path", "active_paths", "users", "match"] : ["icon", "label", "path", "active_paths", "users", "match", "popup_layout"];
        if (!allowedFields.includes(key)) return;
        const nativeInput = field instanceof HTMLInputElement ? field : null;
        const type = nativeInput?.type || "";
        const value = "value" in field ? field.value : void 0;
        if (type === "checkbox" && field.dataset.checkedValue !== void 0) {
          if (nativeInput?.checked) {
            target[key] = parsePrimitiveValue(field.dataset.checkedValue);
          } else if (field.dataset.uncheckedDelete === "true") {
            delete target[key];
          } else if (field.dataset.uncheckedValue !== void 0) {
            target[key] = parsePrimitiveValue(field.dataset.uncheckedValue);
          } else {
            target[key] = false;
          }
          return;
        }
        if (field.dataset.csv === "true") {
          const values = arrayFromCsv(value);
          if (values.length > 0) {
            target[key] = values;
          } else {
            delete target[key];
          }
          return;
        }
        if (field instanceof HTMLInputElement && field.type === "checkbox") {
          target[key] = nativeInput?.checked === true;
          return;
        }
        if (value === "" && field.dataset.optional === "true") {
          delete target[key];
          return;
        }
        if (type === "number") {
          const numericValue = parseFiniteNumericValue(value);
          if (numericValue === null) delete target[key];
          else target[key] = numericValue;
          return;
        }
        target[key] = value;
      }
      _isHomeAssistantPicker(node) {
        const tag = String(node?.tagName || "").toUpperCase();
        return tag === "HA-ENTITY-PICKER" || tag === "HA-SELECTOR" || tag === "HA-ICON-PICKER";
      }
      _onShadowInput(event) {
        const shouldEmit = event.type === "change" || event.type === "value-changed";
        const playerField = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.playerField));
        if (playerField) {
          if (this._isHomeAssistantPicker(playerField) && event.type !== "value-changed") {
            return;
          }
          event.stopPropagation();
          const nextConfig2 = this._prepareEditorConfig(cloneConfigValue(this._config));
          const playerIndex = parseFiniteNumericValue(playerField.dataset.playerIndex) ?? -1;
          const player = nextConfig2.media_player.players[playerIndex];
          if (!player || !Number.isInteger(playerIndex)) {
            return;
          }
          if (playerField.dataset.playerField === "label") {
            delete player.name;
          }
          if (playerField.dataset.playerField === "browse_path") {
            delete player.media_browser_path;
          }
          const eventValue = editorControlValue(event, playerField);
          if (event.type === "value-changed" && typeof eventValue === "string") {
            Object.assign(playerField, { value: eventValue });
            playerField.dataset.value = String(eventValue ?? "");
          }
          this._applyFieldValue(player, playerField.dataset.playerField || "", playerField);
          this._commitEditorConfig(nextConfig2, shouldEmit);
          return;
        }
        const field = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.field));
        if (field) {
          const rootPath = field.dataset.field || "";
          if (rootPath.startsWith("routes.") || rootPath.startsWith("media_player.players.")) return;
          const nextConfig2 = this._prepareEditorConfig(cloneConfigValue(this._config));
          const eventValue = editorControlValue(event, field);
          if (field.dataset.field === "media_player.artwork.blur_gradient") {
            setByPath(nextConfig2, "media_player.artwork.mode", field instanceof HTMLInputElement && field.checked ? "blur" : "immersive");
            this._commitEditorConfig(nextConfig2, shouldEmit);
            return;
          }
          const value = field instanceof HTMLInputElement && field.type === "checkbox" ? field.checked : event.type === "value-changed" && eventValue !== void 0 ? eventValue ?? "" : "value" in field ? field.value : void 0;
          if (value === "" && field.dataset.optional === "true") {
            deleteByPath(nextConfig2, field.dataset.field);
          } else if (field instanceof HTMLInputElement && field.type === "number") {
            const numericValue = parseFiniteNumericValue(value);
            if (numericValue === null) deleteByPath(nextConfig2, field.dataset.field || "");
            else setByPath(nextConfig2, field.dataset.field || "", numericValue);
          } else {
            setByPath(nextConfig2, field.dataset.field, value);
          }
          this._commitEditorConfig(nextConfig2, shouldEmit);
          return;
        }
        const routeField = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.routeField));
        if (routeField) {
          const routeIndex2 = parseFiniteNumericValue(routeField.dataset.routeIndex) ?? -1;
          const nextConfig2 = this._prepareEditorConfig(cloneConfigValue(this._config));
          const route2 = nextConfig2.routes[routeIndex2];
          if (!route2 || !Number.isInteger(routeIndex2)) {
            return;
          }
          if (event.type === "value-changed") {
            const value = editorControlValue(event, routeField);
            if (typeof value !== "string") return;
            Object.assign(routeField, { value });
          }
          this._applyFieldValue(route2, routeField.dataset.routeField || "", routeField);
          this._commitEditorConfig(nextConfig2, shouldEmit);
          return;
        }
        const popupField = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.popupField));
        if (!popupField) {
          return;
        }
        const nextConfig = this._prepareEditorConfig(cloneConfigValue(this._config));
        const routeIndex = parseFiniteNumericValue(popupField.dataset.routeIndex) ?? -1;
        const popupIndex = parseFiniteNumericValue(popupField.dataset.popupIndex) ?? -1;
        const route = nextConfig.routes[routeIndex];
        if (!route || !Array.isArray(route.popup)) {
          return;
        }
        const popupItem = route.popup[popupIndex];
        if (!isObject(popupItem) || !Number.isInteger(popupIndex)) {
          return;
        }
        if (event.type === "value-changed") {
          const value = editorControlValue(event, popupField);
          if (typeof value !== "string") return;
          Object.assign(popupField, { value });
        }
        this._applyFieldValue(popupItem, popupField.dataset.popupField || "", popupField);
        this._commitEditorConfig(nextConfig, shouldEmit);
      }
      _onShadowClick(event) {
        const toggleButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorToggle));
        if (toggleButton) {
          if (toggleButton.dataset.editorToggle === "styles") {
            this._showStyleSection = !this._showStyleSection;
            this._render();
            return;
          }
          if (toggleButton.dataset.editorToggle === "animations") {
            this._showAnimationSection = !this._showAnimationSection;
            this._render();
          }
          return;
        }
        const actionButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorAction));
        if (!actionButton) {
          return;
        }
        const nextConfig = this._prepareEditorConfig(cloneConfigValue(this._config));
        if (actionButton.dataset.editorAction === "add-route") {
          nextConfig.routes.push({
            icon: "mdi:circle-outline",
            label: `Ruta ${nextConfig.routes.length + 1}`,
            path: "/lovelace/nueva-ruta"
          });
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "remove-route") {
          const index = parseFiniteNumericValue(actionButton.dataset.routeIndex) ?? -1;
          if (!Number.isInteger(index) || index < 0 || index >= nextConfig.routes.length) return;
          nextConfig.routes.splice(index, 1);
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "move-route-up") {
          const index = parseFiniteNumericValue(actionButton.dataset.routeIndex) ?? -1;
          if (index <= 0 || index >= nextConfig.routes.length) {
            return;
          }
          nextConfig.routes = moveItem(nextConfig.routes, index, index - 1);
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "move-route-down") {
          const index = parseFiniteNumericValue(actionButton.dataset.routeIndex) ?? -1;
          if (index < 0 || index >= nextConfig.routes.length - 1) {
            return;
          }
          nextConfig.routes = moveItem(nextConfig.routes, index, index + 1);
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "add-popup-item") {
          const routeIndex = parseFiniteNumericValue(actionButton.dataset.routeIndex) ?? -1;
          const route = nextConfig.routes[routeIndex];
          if (!route || !Number.isInteger(routeIndex)) {
            return;
          }
          if (!Array.isArray(route.popup)) {
            route.popup = [];
          }
          route.popup.push({
            icon: "mdi:dots-circle",
            path: "/lovelace/nueva-ruta"
          });
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "remove-popup-item") {
          const routeIndex = parseFiniteNumericValue(actionButton.dataset.routeIndex) ?? -1;
          const popupIndex = parseFiniteNumericValue(actionButton.dataset.popupIndex) ?? -1;
          const route = nextConfig.routes[routeIndex];
          if (!route || !Array.isArray(route.popup)) {
            return;
          }
          if (!Number.isInteger(popupIndex) || popupIndex < 0 || popupIndex >= route.popup.length) return;
          route.popup.splice(popupIndex, 1);
          if (route.popup.length === 0) {
            delete route.popup;
          }
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "move-popup-item-up") {
          const routeIndex = parseFiniteNumericValue(actionButton.dataset.routeIndex) ?? -1;
          const popupIndex = parseFiniteNumericValue(actionButton.dataset.popupIndex) ?? -1;
          const route = nextConfig.routes[routeIndex];
          if (!route || !Array.isArray(route.popup) || popupIndex <= 0 || popupIndex >= route.popup.length) {
            return;
          }
          route.popup = moveItem(route.popup, popupIndex, popupIndex - 1);
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "move-popup-item-down") {
          const routeIndex = parseFiniteNumericValue(actionButton.dataset.routeIndex) ?? -1;
          const popupIndex = parseFiniteNumericValue(actionButton.dataset.popupIndex) ?? -1;
          const route = nextConfig.routes[routeIndex];
          if (!route || !Array.isArray(route.popup) || popupIndex < 0 || popupIndex >= route.popup.length - 1) {
            return;
          }
          route.popup = moveItem(route.popup, popupIndex, popupIndex + 1);
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "add-player") {
          nextConfig.media_player.players.push({
            entity: ""
          });
          this._emitConfig(nextConfig);
          return;
        }
        if (actionButton.dataset.editorAction === "remove-player") {
          const playerIndex = parseFiniteNumericValue(actionButton.dataset.playerIndex) ?? -1;
          if (!Number.isInteger(playerIndex) || playerIndex < 0 || playerIndex >= nextConfig.media_player.players.length) return;
          nextConfig.media_player.players.splice(playerIndex, 1);
          this._emitConfig(nextConfig);
        }
      }
      _renderPopupItem(routeIndex, popupItem, popupIndex, popupTotal) {
        return `
      <div class="sub-card">
        <div class="route-head route-head--sub">
          <strong>${this._L("ed.nav.popup_word")} ${popupIndex + 1}</strong>
          <div class="head-actions">
            <button
              type="button"
              class="secondary"
              data-editor-action="move-popup-item-up"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              ${popupIndex === 0 ? "disabled" : ""}
            >
              ${this._L("ed.notifications.move_up")}
            </button>
            <button
              type="button"
              class="secondary"
              data-editor-action="move-popup-item-down"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              ${popupIndex === popupTotal - 1 ? "disabled" : ""}
            >
              ${this._L("ed.notifications.move_down")}
            </button>
            <button
              type="button"
              class="danger"
              data-editor-action="remove-popup-item"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
            >
              ${this._L("ed.notifications.remove")}
            </button>
          </div>
        </div>
        <div class="grid">
          <label>
            <span>${this._L("ed.nav.label_optional")}</span>
            <input
              type="text"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              data-popup-field="label"
              data-optional="true"
              value="${escapeHtml(popupItem.label || "")}"
              placeholder="${escapeHtml(this._L("ed.nav.icon_optional_hint"))}"
            />
          </label>
          ${this._renderIconPickerField(
          "ed.entity.icon",
          {
            routeIndex,
            popupIndex,
            popupField: "icon"
          },
          popupItem.icon || ""
        )}
          <label>
            <span>${this._L("ed.nav.path")}</span>
            <input
              type="text"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              data-popup-field="path"
              value="${escapeHtml(popupItem.path || "")}"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.description")}</span>
            <input
              type="text"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              data-popup-field="description"
              data-optional="true"
              value="${escapeHtml(popupItem.description || "")}"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.users")}</span>
            <input
              type="text"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              data-popup-field="users"
              data-csv="true"
              data-optional="true"
              value="${escapeHtml((Array.isArray(popupItem.users) ? popupItem.users : []).join(", "))}"
              placeholder="id1, id2"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.active_paths")}</span>
            <input
              type="text"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              data-popup-field="active_paths"
              data-csv="true"
              data-optional="true"
              value="${escapeHtml((Array.isArray(popupItem.active_paths) ? popupItem.active_paths : []).join(", "))}"
              placeholder="/lovelace/seguridad/camaras"
            />
          </label>
          <label class="checkbox">
            <input
              type="checkbox"
              data-route-index="${routeIndex}"
              data-popup-index="${popupIndex}"
              data-popup-field="match"
              data-checked-value="prefix"
              data-unchecked-delete="true"
              ${popupItem.match === "prefix" ? "checked" : ""}
            />
            <span class="toggle-switch" aria-hidden="true"></span>
            <span>${this._L("ed.nav.active_by_prefix")}</span>
          </label>
        </div>
      </div>
    `;
      }
      _renderMediaPlayerPlayer(player, index) {
        return `
      <div class="route-card">
        <div class="route-head">
          <strong>${this._L("ed.nav.player_word")} ${index + 1}</strong>
          <button type="button" class="danger" data-editor-action="remove-player" data-player-index="${index}">
            ${this._L("ed.notifications.remove")}
          </button>
        </div>
        <div class="grid">
          ${this._renderEntityPickerField(
          "ed.entity.entity_main",
          {
            playerIndex: index,
            playerField: "entity"
          },
          player.entity || "",
          { placeholder: "media_player.spotify" }
        )}
          <label>
            <span>${this._L("ed.nav.player_name")}</span>
            <input
              type="text"
              data-player-index="${index}"
              data-player-field="label"
              data-optional="true"
              value="${escapeHtml(player.label || player.name || "")}"
              placeholder="HomePod mini Salon"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.media_browse_path")}</span>
            <input
              type="text"
              data-player-index="${index}"
              data-player-field="browse_path"
              data-optional="true"
              value="${escapeHtml(player.browse_path || player.media_browser_path || "")}"
              placeholder="/media-browser/browser"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.title")}</span>
            <input
              type="text"
              data-player-index="${index}"
              data-player-field="title"
              data-optional="true"
              value="${escapeHtml(player.title || "")}"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.subtitle")}</span>
            <input
              type="text"
              data-player-index="${index}"
              data-player-field="subtitle"
              data-optional="true"
              value="${escapeHtml(player.subtitle || "")}"
            />
          </label>
          ${this._renderIconPickerField(
          "ed.person.fallback_icon",
          {
            playerIndex: index,
            playerField: "icon",
            optional: "true"
          },
          player.icon || "",
          { placeholder: "mdi:speaker" }
        )}
          <label>
            <span>${this._L("ed.nav.static_image")}</span>
            <input
              type="text"
              data-player-index="${index}"
              data-player-field="image"
              data-optional="true"
              value="${escapeHtml(player.image || "")}"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.visible_states")}</span>
            <input
              type="text"
              data-player-index="${index}"
              data-player-field="show_states"
              data-csv="true"
              data-optional="true"
              value="${escapeHtml((Array.isArray(player.show_states) ? player.show_states : []).join(", "))}"
              placeholder="playing, paused"
            />
          </label>
          <label class="checkbox">
            <input
              type="checkbox"
              data-player-index="${index}"
              data-player-field="show"
              data-checked-value="true"
              data-unchecked-delete="true"
              ${player.show === true ? "checked" : ""}
            />
            <span class="toggle-switch" aria-hidden="true"></span>
            <span>${this._L("ed.nav.show_always")}</span>
          </label>
        </div>
      </div>
    `;
      }
      _renderRoute(route, index, totalRoutes) {
        const popup = route.popup;
        const popupMarkup = Array.isArray(popup) && popup.length > 0 ? popup.map((popupItem, popupIndex) => this._renderPopupItem(index, popupItem, popupIndex, popup.length)).join("") : `<p class="hint">${this._L("ed.nav.no_route_popup")}</p>`;
        return `
      <div class="route-card">
        <div class="route-head">
          <strong>${this._L("ed.nav.route_word")} ${index + 1}</strong>
          <div class="head-actions">
            <button
              type="button"
              class="secondary"
              data-editor-action="move-route-up"
              data-route-index="${index}"
              ${index === 0 ? "disabled" : ""}
            >
              ${this._L("ed.notifications.move_up")}
            </button>
            <button
              type="button"
              class="secondary"
              data-editor-action="move-route-down"
              data-route-index="${index}"
              ${index === totalRoutes - 1 ? "disabled" : ""}
            >
              ${this._L("ed.notifications.move_down")}
            </button>
            <button type="button" class="danger" data-editor-action="remove-route" data-route-index="${index}">
              ${this._L("ed.notifications.remove")}
            </button>
          </div>
        </div>
        <div class="grid">
          <label>
            <span>${this._L("ed.entity.quick_label")}</span>
            <input type="text" data-route-index="${index}" data-route-field="label" value="${escapeHtml(route.label || "")}" />
          </label>
          ${this._renderIconPickerField(
          "ed.entity.icon",
          {
            routeIndex: index,
            routeField: "icon"
          },
          route.icon || ""
        )}
          <label>
            <span>${this._L("ed.nav.path")}</span>
            <input type="text" data-route-index="${index}" data-route-field="path" value="${escapeHtml(route.path || "")}" />
          </label>
          <label>
            <span>${this._L("ed.nav.extra_active_path")}</span>
            <input
              type="text"
              data-route-index="${index}"
              data-route-field="active_paths"
              data-csv="true"
              data-optional="true"
              value="${escapeHtml((Array.isArray(route.active_paths) ? route.active_paths : []).join(", "))}"
              placeholder="/lovelace/principal/subvista"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.users")}</span>
            <input
              type="text"
              data-route-index="${index}"
              data-route-field="users"
              data-csv="true"
              data-optional="true"
              value="${escapeHtml((Array.isArray(route.users) ? route.users : []).join(", "))}"
              placeholder="id1, id2"
            />
          </label>
          <label>
            <span>${this._L("ed.nav.layout_popup")}</span>
            <select data-route-index="${index}" data-route-field="popup_layout" data-optional="true">
              <option value="" ${!route.popup_layout ? "selected" : ""}>${this._L("ed.nav.layout_auto")}</option>
              <option value="vertical" ${route.popup_layout === "vertical" ? "selected" : ""}>${this._L("ed.nav.layout_vertical")}</option>
              <option value="horizontal" ${route.popup_layout === "horizontal" ? "selected" : ""}>${this._L("ed.nav.layout_horizontal")}</option>
            </select>
          </label>
          <label class="checkbox">
            <input
              type="checkbox"
              data-route-index="${index}"
              data-route-field="match"
              data-checked-value="prefix"
              data-unchecked-delete="true"
              ${route.match === "prefix" ? "checked" : ""}
            />
            <span class="toggle-switch" aria-hidden="true"></span>
            <span>${this._L("ed.nav.active_prefix_route")}</span>
          </label>
        </div>
        <div class="subsection">
          <div class="route-head route-head--subsection">
            <strong>${this._L("ed.nav.popup_word")}</strong>
            <button type="button" data-editor-action="add-popup-item" data-route-index="${index}">
              ${this._L("ed.nav.add_popup")}
            </button>
          </div>
          ${popupMarkup}
        </div>
      </div>
    `;
      }
      _render() {
        const config = normalizeConfig(this._config || STUB_CONFIG);
        const routesMarkup = config.routes.map((route, index) => this._renderRoute(route, index, config.routes.length)).join("");
        const playersMarkup = (config.media_player?.players || []).map((player, index) => this._renderMediaPlayerPlayer(player, index)).join("");
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        const animationEnabled = animations.enabled !== false;
        if (!this.shadowRoot) return;
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_section_action_default}
        ${EDITOR_TOGGLE_STYLES}
        .route-card,
        .sub-card {
          background: color-mix(in srgb, var(--primary-text-color) 3.8%, transparent);
          border: 0;
          border-radius: 18px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          padding: 16px;
        }
        .sub-card {
          background: color-mix(in srgb, var(--primary-text-color) 3%, transparent);
          margin-top: 10px;
        }
        .route-head {
          align-items: center;
          display: flex;
          gap: 12px;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        .route-head--subsection,
        .route-head--sub {
          margin-bottom: 10px;
        }
        .head-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-end;
        }
        .grid {
          display: grid;
          gap: 12px;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .subsection {
          border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          margin-top: 16px;
          padding-top: 16px;
        }
        label {
          color: var(--primary-text-color);
          display: grid;
          font-size: 12px;
          font-weight: 600;
          gap: 6px;
          min-width: 0;
        }
        label span {
          color: var(--secondary-text-color);
          font-weight: 600;
        }
        label:has(> .editor-control-host[data-mounted-control]),
        label:has(> ha-entity-picker),
        label:has(> ha-icon-picker),
        label:has(> ha-selector) {
          grid-column: 1 / -1;
        }
        input,
        select {
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 7.5%, transparent);
          border-radius: 14px;
          color: var(--primary-text-color);
          font: inherit;
          min-height: 42px;
          padding: 10px 13px;
          width: 100%;
        }
        .checkbox {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 3.2%, transparent);
          border-radius: 14px;
          column-gap: 12px;
          cursor: pointer;
          grid-template-columns: auto minmax(0, 1fr);
          min-height: 42px;
          padding: 7px 12px;
          position: relative;
        }
        .checkbox input {
          margin: 0;
          min-height: 1px;
          opacity: 0;
          pointer-events: none;
          position: absolute;
          width: 1px;
        }
        .checkbox .toggle-switch {
          background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.16);
          display: inline-flex;
          font-size: 0;
          height: 22px;
          line-height: 0;
          position: relative;
          transition: background 160ms ease, box-shadow 160ms ease;
          width: 40px;
        }
        .checkbox .toggle-switch::before {
          background: linear-gradient(180deg, #ffffff 0%, #f1f4f8 100%);
          border-radius: 999px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.24);
          content: "";
          height: 18px;
          left: 2px;
          position: absolute;
          top: 2px;
          transition: transform 160ms ease;
          width: 18px;
        }
        .checkbox input:checked + .toggle-switch {
          background: var(--primary-color, #4da3ff);
        }
        .checkbox input:checked + .toggle-switch::before {
          transform: translateX(18px);
        }
        button {
          -webkit-backdrop-filter: blur(14px);
          backdrop-filter: blur(14px);
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%), linear-gradient(180deg, color-mix(in srgb, var(--primary-color, #4da3ff) 28%, transparent) 0%, color-mix(in srgb, var(--primary-color, #4da3ff) 16%, transparent) 100%);
          border: 0;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 14px color-mix(in srgb, var(--primary-color, #4da3ff) 18%, rgba(0, 0, 0, 0.10));
          color: var(--primary-text-color);
          cursor: pointer;
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          min-height: 34px;
          padding: 0 14px;
        }
        button.danger {
          background: color-mix(in srgb, var(--error-color, #ef4444) 16%, transparent);
          color: var(--error-color, #ef4444);
        }
        button.secondary {
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          color: var(--primary-text-color);
        }
        button[disabled] {
          cursor: default;
          opacity: 0.45;
        }
        .hint {
          color: var(--secondary-text-color);
          font-size: 12px;
          line-height: 1.4;
        }
        @media (max-width: 640px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${this._L("ed.weather.general_section_title")}</div>
            <div class="editor-section__hint">${this._L("ed.nav.general_hint")}</div>
          </div>
          <div class="editor-grid">
            <label>
              <span>${this._L("ed.nav.title_bar")}</span>
              <input type="text" data-field="title" data-optional="true" value="${escapeHtml(config.title || "")}" />
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="haptics.enabled" ${haptics.enabled ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.haptic_response")}</span>
            </label>
            <label>
              <span>${this._L("ed.nav.haptic_style")}</span>
              <select data-field="haptics.style">
                <option value="selection" ${haptics.style === "selection" ? "selected" : ""}>${this._L("ed.weather.haptic_selection")}</option>
                <option value="light" ${haptics.style === "light" ? "selected" : ""}>${this._L("ed.weather.haptic_light")}</option>
                <option value="medium" ${haptics.style === "medium" ? "selected" : ""}>${this._L("ed.weather.haptic_medium")}</option>
                <option value="heavy" ${haptics.style === "heavy" ? "selected" : ""}>${this._L("ed.weather.haptic_heavy")}</option>
                <option value="success" ${haptics.style === "success" ? "selected" : ""}>${this._L("ed.weather.haptic_success")}</option>
                <option value="warning" ${haptics.style === "warning" ? "selected" : ""}>${this._L("ed.weather.haptic_warning")}</option>
                <option value="failure" ${haptics.style === "failure" ? "selected" : ""}>${this._L("ed.weather.haptic_failure")}</option>
              </select>
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="haptics.fallback_vibrate" ${haptics.fallback_vibrate ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.vibrate_fallback")}</span>
            </label>
            <label>
              <span>${this._L("ed.nav.breakpoint_mobile")}</span>
              <input type="number" data-field="layout.mobile_breakpoint" value="${escapeHtml(config.layout.mobile_breakpoint || 1279)}" />
            </label>
            <label>
              <span>${this._L("ed.nav.position")}</span>
              <select data-field="layout.position">
                <option value="bottom" ${config.layout.position === "bottom" ? "selected" : ""}>${this._L("ed.nav.position_bottom")}</option>
                <option value="top" ${config.layout.position === "top" ? "selected" : ""}>${this._L("ed.nav.position_top")}</option>
              </select>
            </label>
            <label>
              <span>${this._L("ed.media_player.layout_offset")}</span>
              <input type="text" data-field="layout.offset" value="${escapeHtml(config.layout.offset || "")}" />
            </label>
            <label>
              <span>${this._L("ed.nav.side_margin")}</span>
              <input type="text" data-field="layout.side_margin" value="${escapeHtml(config.layout.side_margin || "")}" />
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="layout.full_width" ${config.layout.full_width ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.bar_full_width")}</span>
            </label>
            <label>
              <span>${this._L("ed.nav.stack_gap")}</span>
              <input type="text" data-field="layout.stack_gap" value="${escapeHtml(config.layout.stack_gap || "")}" />
            </label>
            <label>
              <span>${this._L("ed.nav.reserve_height")}</span>
              <input type="text" data-field="layout.reserve_height" value="${escapeHtml(config.layout.reserve_height || "")}" />
            </label>
            <label>
              <span>${this._L("ed.media_player.layout_z_index")}</span>
              <input type="number" data-field="layout.z_index" value="${escapeHtml(config.layout.z_index || 2)}" />
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="show_labels" ${config.show_labels ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.show_labels")}</span>
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="layout.fixed" ${config.layout.fixed ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.fixed_screen")}</span>
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="layout.reserve_space" ${config.layout.reserve_space ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.reserve_space")}</span>
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="layout.show_desktop" ${config.layout.show_desktop ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.show_desktop")}</span>
            </label>
          </div>
          <p class="hint">
            ${this._L("ed.nav.hint_yaml")}
          </p>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${this._L("ed.weather.animations_section_title")}</div>
            <div class="editor-section__hint">${this._L("ed.nav.anim_hint")}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="animations"
                aria-expanded="${this._showAnimationSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showAnimationSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${this._showAnimationSection ? this._L("ed.weather.hide_animation_settings") : this._L("ed.weather.show_animation_settings")}</span>
              </button>
            </div>
          </div>
          ${this._showAnimationSection ? `
                <div class="editor-grid">
                  <label class="checkbox">
                    <input type="checkbox" data-field="animations.enabled" ${animationEnabled ? "checked" : ""} />
                    <span class="toggle-switch" aria-hidden="true"></span>
                    <span>${this._L("ed.vacuum.enable_animations")}</span>
                  </label>
                  <label>
                    <span>${this._L("ed.nav.anim_bar_hover_ms")}</span>
                    <input type="number" data-field="animations.bar_duration" value="${escapeHtml(animations.bar_duration ?? DEFAULT_CONFIG.animations.bar_duration)}" />
                  </label>
                  <label>
                    <span>${this._L("ed.nav.anim_bar_enter_ms")}</span>
                    <input type="number" data-field="animations.dock_entrance_duration" value="${escapeHtml(animations.dock_entrance_duration ?? DEFAULT_CONFIG.animations.dock_entrance_duration)}" />
                  </label>
                  <label>
                    <span>${this._L("ed.nav.anim_popup_ms")}</span>
                    <input type="number" data-field="animations.popup_duration" value="${escapeHtml(animations.popup_duration ?? DEFAULT_CONFIG.animations.popup_duration)}" />
                  </label>
                  <label>
                    <span>${this._L("ed.nav.anim_media_ms")}</span>
                    <input type="number" data-field="animations.media_duration" value="${escapeHtml(animations.media_duration ?? DEFAULT_CONFIG.animations.media_duration)}" />
                  </label>
                  <label>
                    <span>${this._L("ed.nav.anim_button_ms")}</span>
                    <input type="number" data-field="animations.button_bounce_duration" value="${escapeHtml(animations.button_bounce_duration ?? DEFAULT_CONFIG.animations.button_bounce_duration)}" />
                  </label>
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${this._L("ed.weather.styles_section_title")}</div>
            <div class="editor-section__hint">${this._L("ed.nav.styles_hint")}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="styles"
                aria-expanded="${this._showStyleSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showStyleSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${this._showStyleSection ? this._L("ed.weather.hide_style_settings") : this._L("ed.weather.show_style_settings")}</span>
              </button>
            </div>
          </div>
          ${this._showStyleSection ? `
                <div class="editor-grid">
                  <label><span>${this._L("ed.nav.style_bar_bg")}</span><input type="text" data-field="styles.bar.background" value="${escapeHtml(config.styles.bar.background || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_border")}</span><input type="text" data-field="styles.bar.border" value="${escapeHtml(config.styles.bar.border || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_radius")}</span><input type="text" data-field="styles.bar.border_radius" value="${escapeHtml(config.styles.bar.border_radius || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_shadow")}</span><input type="text" data-field="styles.bar.box_shadow" value="${escapeHtml(config.styles.bar.box_shadow || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_padding")}</span><input type="text" data-field="styles.bar.padding" value="${escapeHtml(config.styles.bar.padding || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_min_height")}</span><input type="text" data-field="styles.bar.min_height" value="${escapeHtml(config.styles.bar.min_height || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_gap")}</span><input type="text" data-field="styles.bar.gap" value="${escapeHtml(config.styles.bar.gap || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_justify")}</span><input type="text" data-field="styles.bar.justify_content" value="${escapeHtml(config.styles.bar.justify_content || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_max_width")}</span><input type="text" data-field="styles.bar.max_width" value="${escapeHtml(config.styles.bar.max_width || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_bar_backdrop")}</span><input type="text" data-field="styles.bar.backdrop_filter" value="${escapeHtml(config.styles.bar.backdrop_filter || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_bg")}</span><input type="text" data-field="styles.button.background" value="${escapeHtml(config.styles.button.background || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_color")}</span><input type="text" data-field="styles.button.color" value="${escapeHtml(config.styles.button.color || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_active_color")}</span><input type="text" data-field="styles.button.active_color" value="${escapeHtml(config.styles.button.active_color || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_active_bg")}</span><input type="text" data-field="styles.button.active_background" value="${escapeHtml(config.styles.button.active_background || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_radius")}</span><input type="text" data-field="styles.button.border_radius" value="${escapeHtml(config.styles.button.border_radius || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_size")}</span><input type="text" data-field="styles.button.size" value="${escapeHtml(config.styles.button.size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_icon_size")}</span><input type="text" data-field="styles.button.icon_size" value="${escapeHtml(config.styles.button.icon_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_icon_off_x")}</span><input type="text" data-field="styles.button.icon_offset_x" value="${escapeHtml(config.styles.button.icon_offset_x || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_icon_off_y")}</span><input type="text" data-field="styles.button.icon_offset_y" value="${escapeHtml(config.styles.button.icon_offset_y || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_label_color")}</span><input type="text" data-field="styles.button.label_color" value="${escapeHtml(config.styles.button.label_color || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_label_active")}</span><input type="text" data-field="styles.button.active_label_color" value="${escapeHtml(config.styles.button.active_label_color || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_label_size")}</span><input type="text" data-field="styles.button.label_size" value="${escapeHtml(config.styles.button.label_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_button_label_gap")}</span><input type="text" data-field="styles.button.label_gap" value="${escapeHtml(config.styles.button.label_gap || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_badge_bg")}</span><input type="text" data-field="styles.badge.background" value="${escapeHtml(config.styles.badge.background || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_badge_color")}</span><input type="text" data-field="styles.badge.color" value="${escapeHtml(config.styles.badge.color || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_badge_min")}</span><input type="text" data-field="styles.badge.min_size" value="${escapeHtml(config.styles.badge.min_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_badge_font")}</span><input type="text" data-field="styles.badge.font_size" value="${escapeHtml(config.styles.badge.font_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_bg")}</span><input type="text" data-field="styles.popup.background" value="${escapeHtml(config.styles.popup.background || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_border")}</span><input type="text" data-field="styles.popup.border" value="${escapeHtml(config.styles.popup.border || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_radius")}</span><input type="text" data-field="styles.popup.border_radius" value="${escapeHtml(config.styles.popup.border_radius || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_shadow")}</span><input type="text" data-field="styles.popup.box_shadow" value="${escapeHtml(config.styles.popup.box_shadow || "")}" /></label>
                  <label>
                    <span>${this._L("ed.nav.layout_popup")}</span>
                    <select data-field="styles.popup.layout" data-optional="true">
                      <option value="" ${!config.styles.popup.layout || config.styles.popup.layout === "auto" ? "selected" : ""}>${this._L("ed.nav.layout_auto")}</option>
                      <option value="vertical" ${config.styles.popup.layout === "vertical" ? "selected" : ""}>${this._L("ed.nav.layout_vertical")}</option>
                      <option value="horizontal" ${config.styles.popup.layout === "horizontal" ? "selected" : ""}>${this._L("ed.nav.layout_horizontal")}</option>
                    </select>
                  </label>
                  <label><span>${this._L("ed.nav.style_popup_padding")}</span><input type="text" data-field="styles.popup.padding" value="${escapeHtml(config.styles.popup.padding || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_min_w")}</span><input type="text" data-field="styles.popup.min_width" value="${escapeHtml(config.styles.popup.min_width || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_max_w")}</span><input type="text" data-field="styles.popup.max_width" value="${escapeHtml(config.styles.popup.max_width || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_item_size")}</span><input type="text" data-field="styles.popup.item_size" value="${escapeHtml(config.styles.popup.item_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_label")}</span><input type="text" data-field="styles.popup.label_size" value="${escapeHtml(config.styles.popup.label_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_item_gap")}</span><input type="text" data-field="styles.popup.item_gap" value="${escapeHtml(config.styles.popup.item_gap || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_popup_backdrop")}</span><input type="text" data-field="styles.popup.backdrop" value="${escapeHtml(config.styles.popup.backdrop || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_bg")}</span><input type="text" data-field="styles.media_player.background" value="${escapeHtml(config.styles.media_player.background || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_border")}</span><input type="text" data-field="styles.media_player.border" value="${escapeHtml(config.styles.media_player.border || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_radius")}</span><input type="text" data-field="styles.media_player.border_radius" value="${escapeHtml(config.styles.media_player.border_radius || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_shadow")}</span><input type="text" data-field="styles.media_player.box_shadow" value="${escapeHtml(config.styles.media_player.box_shadow || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_padding")}</span><input type="text" data-field="styles.media_player.padding" value="${escapeHtml(config.styles.media_player.padding || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_min_h")}</span><input type="text" data-field="styles.media_player.min_height" value="${escapeHtml(config.styles.media_player.min_height || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_artwork")}</span><input type="text" data-field="styles.media_player.artwork_size" value="${escapeHtml(config.styles.media_player.artwork_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_controls")}</span><input type="text" data-field="styles.media_player.control_size" value="${escapeHtml(config.styles.media_player.control_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_title")}</span><input type="text" data-field="styles.media_player.title_size" value="${escapeHtml(config.styles.media_player.title_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_subtitle")}</span><input type="text" data-field="styles.media_player.subtitle_size" value="${escapeHtml(config.styles.media_player.subtitle_size || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_progress")}</span><input type="text" data-field="styles.media_player.progress_color" value="${escapeHtml(config.styles.media_player.progress_color || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_progress_bg")}</span><input type="text" data-field="styles.media_player.progress_background" value="${escapeHtml(config.styles.media_player.progress_background || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_overlay")}</span><input type="text" data-field="styles.media_player.overlay_color" value="${escapeHtml(config.styles.media_player.overlay_color || "")}" /></label>
                  <label><span>${this._L("ed.nav.style_media_dot")}</span><input type="text" data-field="styles.media_player.dot_size" value="${escapeHtml(config.styles.media_player.dot_size || "")}" /></label>
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${this._L("ed.nav.media_player_section")}</div>
            <div class="editor-section__hint">${this._L("ed.nav.media_section_hint")}</div>
            <div class="editor-section__actions">
              <button type="button" data-editor-action="add-player">${this._L("ed.nav.add_player")}</button>
            </div>
          </div>
          <div class="editor-grid">
            <label class="checkbox">
              <input type="checkbox" data-field="media_player.show_desktop" ${config.media_player.show_desktop ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.show_desktop")}</span>
            </label>
            <label class="checkbox">
              <input type="checkbox" data-field="media_player.album_cover_background" ${config.media_player.album_cover_background !== false ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.nav.cover_art_background")}</span>
            </label>
            ${config.media_player.album_cover_background !== false ? `
            <label class="checkbox">
              <input type="checkbox" data-field="media_player.artwork.blur_gradient" ${config.media_player.artwork?.mode === "blur" ? "checked" : ""} />
              <span class="toggle-switch" aria-hidden="true"></span>
              <span>${this._L("ed.media_player.artwork_blur_gradient")}</span>
            </label>
            ` : ""}
            <label>
              <span>${this._L("ed.nav.reserve_height")}</span>
              <input type="text" data-field="media_player.reserve_height" value="${escapeHtml(config.media_player.reserve_height || "")}" />
            </label>
            <label>
              <span>${this._L("ed.nav.media_gap_nav")}</span>
              <input type="text" data-field="media_player.gap" value="${escapeHtml(config.media_player.gap || "")}" />
            </label>
            <label>
              <span>${this._L("ed.nav.style_media_artwork")}</span>
              <input type="text" data-field="styles.media_player.artwork_size" value="${escapeHtml(config.styles.media_player.artwork_size || "")}" />
            </label>
            <label>
              <span>${this._L("ed.nav.style_media_controls")}</span>
              <input type="text" data-field="styles.media_player.control_size" value="${escapeHtml(config.styles.media_player.control_size || "")}" />
            </label>
            <label>
              <span>${this._L("ed.nav.style_media_title")}</span>
              <input type="text" data-field="styles.media_player.title_size" value="${escapeHtml(config.styles.media_player.title_size || "")}" />
            </label>
            <label>
              <span>${this._L("ed.nav.style_media_subtitle")}</span>
              <input type="text" data-field="styles.media_player.subtitle_size" value="${escapeHtml(config.styles.media_player.subtitle_size || "")}" />
            </label>
          </div>
          <div class="subsection">
            ${playersMarkup || `<p class="hint">${this._L("ed.nav.empty_players")}</p>`}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${this._L("ed.nav.routes_title")}</div>
            <div class="editor-section__hint">${this._L("ed.nav.routes_hint")}</div>
            <div class="editor-section__actions">
              <button type="button" data-editor-action="add-route">${this._L("ed.nav.add_route")}</button>
            </div>
          </div>
          ${routesMarkup || `<p class="hint">${this._L("ed.nav.empty_routes")}</p>`}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity-picker"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="icon-picker"]').forEach((host) => this._mountIconPicker(host));
        window.NodaliaUtils?.enhanceEditorSections?.(this);
      }
    }
    _lazyNodaliaNavigationBarEditor = NodaliaNavigationBarEditor;
    return NodaliaNavigationBarEditor;
  }

  // src/cards/navigation/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaNavigationBarCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaNavigationBarEditor);
  try {
    window.NodaliaUtils?.registerCustomCard?.({
      type: CARD_TAG,
      name: "Nodalia Navigation Bar",
      description: "Barra de navegacion fija y configurable para Home Assistant.",
      preview: true
    });
  } catch {
  }
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    STUB_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_NAVIGATION__ = publicApi;
})();
