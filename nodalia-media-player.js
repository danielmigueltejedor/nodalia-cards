/* Generated from src/cards/media-player. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/media-player/media-player-constants.ts
  var CARD_TAG = "nodalia-media-player";
  var EDITOR_TAG = "nodalia-media-player-editor";
  var INVALID_EDITOR_VALUE = /* @__PURE__ */ Symbol("invalid-editor-value");
  var MEDIA_PLAYER_FEATURE_BROWSE_MEDIA = 2048;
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

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/cards/media-player/media-player-layout.ts
  var MEDIA_PLAYER_PRESENTATION_MODES = [
    "auto",
    "standard",
    "square",
    "chip",
    "compact",
    "artwork"
  ];
  var TILE_MAX_WIDTH = 960;
  var CHIP_MIN_WIDTH = 960;
  var COMPACT_MAX_WIDTH = 160;
  var SQUARE_MIN_WIDTH = 300;
  var SQUARE_MAX_WIDTH = 480;
  var WIDE_GRID_COLUMNS = 6;
  var CHIP_MIN_COLUMNS = 7;
  function isChipSpanAllowed(gridColumns) {
    const cols = Number(gridColumns);
    if (!Number.isFinite(cols) || cols <= 0) {
      return true;
    }
    return cols >= CHIP_MIN_COLUMNS;
  }
  function normalizePresentationMode(value) {
    const key = String(value || "").trim().toLowerCase();
    if (key === "horizontal" || key === "long" || key === "chip") {
      return "chip";
    }
    if (key === "minimal" || key === "artwork") {
      return "artwork";
    }
    if (MEDIA_PLAYER_PRESENTATION_MODES.includes(key)) {
      return key;
    }
    return "auto";
  }
  function isWideSectionSpan(gridColumns) {
    const cols = Number(gridColumns);
    return Number.isFinite(cols) && cols > WIDE_GRID_COLUMNS;
  }
  function isConfiguredHalfWidthSpan(gridColumns) {
    const cols = Number(gridColumns);
    return Number.isFinite(cols) && cols > 0 && cols <= WIDE_GRID_COLUMNS;
  }
  function canAutoSquare(preferSquareTiles, width, gridColumns) {
    if (!preferSquareTiles || isWideSectionSpan(gridColumns) || isConfiguredHalfWidthSpan(gridColumns)) {
      return false;
    }
    return width >= SQUARE_MIN_WIDTH && width < SQUARE_MAX_WIDTH;
  }
  function keepCurrentIfClose(current, next, width, height, preferSquareTiles, gridColumns) {
    if (!current || current === next) {
      return next;
    }
    if (!preferSquareTiles && (current === "square" || current === "artwork")) {
      return next;
    }
    if ((current === "square" || current === "artwork") && (isWideSectionSpan(gridColumns) || isConfiguredHalfWidthSpan(gridColumns) || width >= SQUARE_MAX_WIDTH)) {
      return next;
    }
    if (preferSquareTiles && next === "square" && (current === "chip" || current === "compact")) {
      return canAutoSquare(preferSquareTiles, width, gridColumns) ? "square" : "compact";
    }
    if (preferSquareTiles && current === "square" && canAutoSquare(preferSquareTiles, width, gridColumns) && width < TILE_MAX_WIDTH) {
      return "square";
    }
    const ratio = width / Math.max(height, 1);
    if (preferSquareTiles && current === "square" && canAutoSquare(preferSquareTiles, width, gridColumns) && ratio >= 0.72 && ratio <= 1.38 && height >= 150) {
      return "square";
    }
    if (current === "chip" && width >= CHIP_MIN_WIDTH && height <= 168 && ratio >= 1.7) {
      return "chip";
    }
    if (current === "compact" && width < COMPACT_MAX_WIDTH && height <= 230) {
      return "compact";
    }
    if (preferSquareTiles && current === "artwork" && canAutoSquare(preferSquareTiles, width, gridColumns) && ratio >= 0.72 && ratio <= 1.45 && height >= 160) {
      return "artwork";
    }
    return next;
  }
  function resolvePresentationMode(mode, size = {}, current = "", options = {}) {
    const requested = normalizePresentationMode(mode);
    if (requested === "chip" && !isChipSpanAllowed(options.gridColumns)) {
      return "compact";
    }
    if (requested !== "auto") {
      return requested;
    }
    const width = Number(size.width) || 0;
    const height = Number(size.height) || 0;
    const gridColumns = options.gridColumns;
    if (!(width > 0)) {
      if (isConfiguredHalfWidthSpan(gridColumns)) {
        return "compact";
      }
      return current && current !== "auto" ? current : "standard";
    }
    const preferSquareTiles = options.preferSquareTiles !== false;
    const ratio = height > 0 ? width / height : 0;
    let next = "standard";
    if (isConfiguredHalfWidthSpan(gridColumns)) {
      next = "compact";
    } else if (isChipSpanAllowed(gridColumns) && width >= CHIP_MIN_WIDTH && height > 0 && height <= 132 && ratio >= 2.05) {
      next = "chip";
    } else if (canAutoSquare(preferSquareTiles, width, gridColumns)) {
      next = "square";
    } else if (!preferSquareTiles && width <= 248) {
      next = "compact";
    } else if (preferSquareTiles && width < SQUARE_MIN_WIDTH) {
      next = "compact";
    } else if (preferSquareTiles && !isWideSectionSpan(gridColumns) && ratio >= 0.84 && ratio <= 1.18 && Math.min(width, height) >= 168 && width < SQUARE_MAX_WIDTH) {
      next = "square";
    }
    const stableCurrent = current && current !== "auto" ? current : "";
    return keepCurrentIfClose(stableCurrent, next, width, height, preferSquareTiles, gridColumns);
  }
  function presentationGridOptions(mode) {
    switch (mode) {
      case "square":
      case "artwork":
        return { rows: "auto", columns: 6, min_rows: 2, min_columns: 3 };
      case "chip":
        return { rows: "auto", columns: "full", min_rows: 1, min_columns: CHIP_MIN_COLUMNS };
      case "compact":
        return { rows: "auto", columns: 6, min_rows: 2, min_columns: 2 };
      default:
        return { rows: "auto", columns: "full", min_rows: 2, min_columns: 3 };
    }
  }
  function idlePresentationGridOptions() {
    return { rows: "auto", columns: 6, min_rows: 1, min_columns: 2 };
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

  // src/cards/media-player/media-player-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var compactConfig2 = utils.compactConfig.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var setByPath = utils.setByPath.bind(utils);
  var deleteByPath = utils.deleteByPath.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var fireEvent = utils.fireEvent.bind(utils);
  var normalizeTextKey = utils.normalizeTextKey.bind(utils);

  // src/cards/media-player/media-player-config.ts
  var DEFAULT_CONFIG = {
    title: "",
    language: "auto",
    entity: "",
    players: [],
    show: true,
    show_state: false,
    show_device_chip: true,
    album_cover_background: true,
    show_unavailable_badge: true,
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      panel_duration: 700,
      browser_duration: 760,
      button_bounce_duration: 320
    },
    security: {
      // Custom actions configured in the visual editor must work out of the box.
      // Users can still opt into an allowlist by enabling strict mode explicitly.
      strict_service_actions: false,
      allowed_services: [],
      allowed_service_domains: []
    },
    layout: {
      mode: "auto",
      fixed: false,
      reserve_space: false,
      reserve_height: "220px",
      position: "bottom",
      show_desktop: true,
      mobile_breakpoint: 1279,
      z_index: 3,
      side_margin: "12px",
      offset: "12px",
      max_width: "min(100%, 560px)"
    },
    artwork: {
      mode: "immersive",
      blur: 0,
      dim: 0.22,
      saturation: 1.05,
      opacity: 1,
      dynamic_colors: true,
      crossfade: true,
      crossfade_duration: 500
    },
    progress: {
      show: true,
      draggable: true
    },
    idle_artwork: {
      enabled: true,
      slideshow: true,
      interval: 15,
      animation: "subtle",
      max_items: 8
    },
    styles: {
      player: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "14px",
        min_height: "160px",
        artwork_size: "62px",
        tv_artwork_size: "68px",
        control_size: "36px",
        title_size: "15px",
        subtitle_size: "12px",
        slider_wrap_height: "48px",
        slider_height: "14px",
        slider_thumb_size: "24px",
        progress_color: "var(--primary-color)",
        progress_background: "rgba(var(--rgb-primary-color), 0.14)",
        overlay_color: "rgba(0, 0, 0, 0.32)",
        dot_size: "8px",
        active_tint_color: "var(--info-color, #71c0ff)",
        accent_color: "var(--primary-text-color)",
        accent_background: "rgba(var(--rgb-primary-color), 0.18)"
      },
      browser: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "0 18px 40px rgba(0, 0, 0, 0.22)",
        backdrop: "rgba(0, 0, 0, 0.18)"
      }
    }
  };
  function clampNumber(value, fallback, min, max) {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null) {
      return fallback;
    }
    return Math.min(max, Math.max(min, numeric));
  }
  function normalizeArtworkConfig(raw) {
    const source = isObject(raw) ? raw : {};
    const modeValue = String(source.mode || "").trim().toLowerCase();
    const mode = modeValue === "blur" || modeValue === "off" || modeValue === "immersive" ? modeValue : DEFAULT_CONFIG.artwork.mode;
    return {
      mode,
      blur: clampNumber(source.blur, DEFAULT_CONFIG.artwork.blur, 0, 48),
      dim: clampNumber(source.dim, DEFAULT_CONFIG.artwork.dim, 0, 0.85),
      saturation: clampNumber(source.saturation, DEFAULT_CONFIG.artwork.saturation, 0.4, 1.6),
      opacity: clampNumber(source.opacity, DEFAULT_CONFIG.artwork.opacity, 0.15, 1),
      dynamic_colors: source.dynamic_colors !== false,
      crossfade: source.crossfade !== false,
      crossfade_duration: clampNumber(source.crossfade_duration, DEFAULT_CONFIG.artwork.crossfade_duration, 0, 2e3)
    };
  }
  function normalizeProgressConfig(raw) {
    const source = isObject(raw) ? raw : {};
    return {
      show: source.show !== false,
      draggable: source.draggable !== false
    };
  }
  function normalizeIdleArtworkConfig(raw) {
    const source = isObject(raw) ? raw : {};
    const animation = String(source.animation || "").trim().toLowerCase() === "none" ? "none" : "subtle";
    return {
      enabled: source.enabled !== false,
      slideshow: source.slideshow !== false,
      interval: clampNumber(source.interval, DEFAULT_CONFIG.idle_artwork.interval, 4, 120),
      animation,
      max_items: Math.round(clampNumber(source.max_items, DEFAULT_CONFIG.idle_artwork.max_items, 2, 16))
    };
  }
  function normalizePowerActionConfig(action) {
    if (!isObject(action)) {
      return { action: "default" };
    }
    const next = { ...action };
    if (!next.action) {
      next.action = "default";
    }
    return next;
  }
  function normalizeConfig(rawConfig) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const layoutOverride = typeof raw.layout === "string" ? { mode: normalizePresentationMode(raw.layout) } : raw.layout;
    const config = mergeConfig(DEFAULT_CONFIG, {
      ...raw,
      layout: layoutOverride
    });
    const layout = { ...DEFAULT_CONFIG.layout, ...isObject(config.layout) ? config.layout : {} };
    const mediaConfig = isObject(raw.media_player) ? raw.media_player : null;
    if (mediaConfig) {
      if (mediaConfig.show !== void 0) {
        config.show = mediaConfig.show;
      }
      if (mediaConfig.show_state !== void 0) {
        config.show_state = mediaConfig.show_state;
      }
      if (mediaConfig.album_cover_background !== void 0) {
        config.album_cover_background = mediaConfig.album_cover_background;
      }
      if (mediaConfig.show_unavailable_badge !== void 0) {
        config.show_unavailable_badge = mediaConfig.show_unavailable_badge;
      }
      if (mediaConfig.show_desktop !== void 0) {
        layout.show_desktop = mediaConfig.show_desktop;
      }
      if (Array.isArray(mediaConfig.players) && mediaConfig.players.length > 0 && (!Array.isArray(raw.players) || raw.players.length === 0)) {
        config.players = cloneConfigValue(mediaConfig.players);
      }
    }
    if ((!Array.isArray(config.players) || config.players.length === 0) && typeof config.entity === "string" && config.entity) {
      config.players = [
        {
          entity: config.entity,
          label: config.label,
          name: config.name,
          title: config.player_title,
          subtitle: config.subtitle,
          icon: config.icon,
          image: config.image,
          tv_mode: config.tv_mode,
          browse_path: config.browse_path,
          tap_action: config.tap_action,
          power_action_off: config.power_action_off,
          power_action_on: config.power_action_on,
          power_action_unavailable: config.power_action_unavailable
        }
      ];
    }
    const players = (Array.isArray(config.players) ? config.players.filter((item) => isObject(item)) : []).map((player) => {
      const actions = {
        power_action_off: normalizePowerActionConfig(player.power_action_off),
        power_action_on: normalizePowerActionConfig(player.power_action_on),
        power_action_unavailable: normalizePowerActionConfig(player.power_action_unavailable)
      };
      const normalized2 = { ...player, ...actions };
      return normalized2;
    });
    const rawStyles = isObject(config.styles) ? config.styles : {};
    const projected = normalizeControlStyles(rawStyles, DEFAULT_CONFIG.styles);
    const styles = {
      ...rawStyles,
      ...projected,
      player: { ...isObject(rawStyles.player) ? rawStyles.player : {}, ...projected.player },
      browser: { ...isObject(rawStyles.browser) ? rawStyles.browser : {}, ...projected.browser }
    };
    const security = window.NodaliaUtils.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    const layoutFields = { position: layout.position === "top" ? "top" : "bottom", mode: normalizePresentationMode(layout.mode) };
    const normalizedLayout = { ...layout, ...layoutFields };
    const fields = {
      players,
      styles,
      security,
      entity: typeof config.entity === "string" ? config.entity : "",
      language: typeof config.language === "string" ? config.language : "auto",
      layout: normalizedLayout,
      artwork: normalizeArtworkConfig(config.artwork),
      progress: normalizeProgressConfig(config.progress),
      idle_artwork: normalizeIdleArtworkConfig(config.idle_artwork)
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }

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

  // src/cards/media-player/media-player-artwork.ts
  var PALETTE_CACHE = /* @__PURE__ */ new Map();
  var PRELOAD_CACHE = /* @__PURE__ */ new Map();
  var PALETTE_REQUESTS = /* @__PURE__ */ new Map();
  var ARTWORK_CACHE_LIMIT = 64;
  function boundCache(cache) {
    while (cache.size > ARTWORK_CACHE_LIMIT) {
      const first = cache.keys().next().value;
      if (first === void 0) break;
      cache.delete(first);
    }
  }
  function getArtworkVisuals(artwork = {}, albumCoverEnabled = true, isLightTheme = false) {
    if (!albumCoverEnabled || artwork.mode === "off") {
      return { filter: "none", opacity: "0", dim: 0 };
    }
    const blur = artwork.mode === "blur" ? Math.max(18, Number(artwork.blur) || 18) : Math.max(0, Number(artwork.blur) || 0);
    const saturation = Number.isFinite(Number(artwork.saturation)) ? Number(artwork.saturation) : 1;
    const brightness = isLightTheme ? 0.92 : 1;
    const opacity = Number.isFinite(Number(artwork.opacity)) ? Number(artwork.opacity) : 1;
    const tone = `saturate(${saturation}) brightness(${brightness})`;
    return {
      filter: blur > 0 ? `blur(${blur}px) ${tone}` : tone,
      opacity: String(Math.min(1, Math.max(0.15, opacity))),
      dim: Math.min(0.85, Math.max(0, Number(artwork.dim) || 0))
    };
  }
  function isAlbumCoverFillEnabled(config = {}) {
    if (!config || config.album_cover_background === false) {
      return false;
    }
    return String(config.artwork?.mode || "").trim().toLowerCase() !== "off";
  }
  function prefersReducedMotion() {
    return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function rememberRecentArtwork(history, url, maxItems = 8) {
    const nextUrl = String(url || "").trim();
    const limit = Math.max(1, Math.min(24, Number(maxItems) || 8));
    const next = Array.isArray(history) ? history.filter((item) => String(item || "").trim()) : [];
    if (!nextUrl) {
      return next.slice(0, limit);
    }
    if (next[0] === nextUrl) {
      return next.slice(0, limit);
    }
    return [nextUrl, ...next.filter((item) => item !== nextUrl)].slice(0, limit);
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
  function preloadArtworkUrl(url) {
    const nextUrl = String(url || "").trim();
    if (!nextUrl) {
      return Promise.resolve(false);
    }
    const cached = PRELOAD_CACHE.get(nextUrl);
    if (cached) {
      return cached;
    }
    const pending = new Promise((resolve) => {
      const image = new Image();
      image.decoding = "async";
      let settled = false;
      const timeout = window.setTimeout(() => {
        settle(false);
        image.src = "";
      }, 4e3);
      const settle = (loaded) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        image.onload = null;
        image.onerror = null;
        resolve(loaded);
      };
      image.onload = () => {
        const decode = image.decode?.();
        if (typeof decode?.then === "function") {
          decode.then(() => settle(true)).catch(() => settle(true));
          return;
        }
        settle(true);
      };
      image.onerror = () => settle(false);
      image.src = nextUrl;
    });
    PRELOAD_CACHE.set(nextUrl, pending);
    boundCache(PRELOAD_CACHE);
    void pending.then((loaded) => {
      if (!loaded && PRELOAD_CACHE.get(nextUrl) === pending) PRELOAD_CACHE.delete(nextUrl);
    });
    return pending;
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
  function resetArtworkLayers(host) {
    if (!host) {
      return;
    }
    host.current.style.backgroundImage = "";
    host.incoming.style.backgroundImage = "";
    host.incoming.style.transitionDuration = "";
    host.current.classList.remove("is-idle-animated");
    host.incoming.classList.remove("is-visible", "is-ready", "is-idle-animated");
  }
  var MediaPlayerArtworkController = class {
    constructor() {
      this.currentUrl = "";
      this.recent = [];
      this.palette = null;
      this.activeEntity = "";
      this.recentByEntity = /* @__PURE__ */ new Map();
      this.transitionFrame = 0;
      this.transitionTimer = 0;
      this.slideshowTimer = 0;
      this.slideshowIndex = 0;
      this.generation = 0;
      this.host = null;
      this.idleActive = false;
    }
    cancelTransition() {
      if (this.transitionFrame) window.cancelAnimationFrame(this.transitionFrame);
      if (this.transitionTimer) window.clearTimeout(this.transitionTimer);
      this.transitionFrame = this.transitionTimer = 0;
    }
    attach(host) {
      if (this.host && this.host.stage !== host.stage) {
        this.cancelTransition();
        this.generation += 1;
      }
      this.host = host;
    }
    detach() {
      this.cancelTransition();
      this.stopSlideshow();
      this.host = null;
      this.generation += 1;
    }
    getStage() {
      return this.host?.stage || null;
    }
    recentFor(entityId = "") {
      const id = String(entityId || this.activeEntity || "").trim();
      if (!id) {
        return this.recent.slice();
      }
      return (this.recentByEntity.get(id) || []).slice();
    }
    remember(url, maxItems = 8, entityId = "") {
      const id = String(entityId || this.activeEntity || "").trim();
      this.activeEntity = id || this.activeEntity;
      const next = rememberRecentArtwork(id ? this.recentFor(id) : this.recent, url, maxItems);
      this.recent = next;
      if (id) {
        this.recentByEntity.delete(id);
        this.recentByEntity.set(id, next);
        while (this.recentByEntity.size > 32) {
          const oldest = this.recentByEntity.keys().next().value;
          if (oldest === void 0) break;
          this.recentByEntity.delete(oldest);
        }
      }
    }
    clear() {
      this.cancelTransition();
      this.generation += 1;
      this.currentUrl = "";
      this.stopSlideshow();
      resetArtworkLayers(this.host);
      this.host?.stage?.style.removeProperty("--nodalia-media-accent");
      this.palette = null;
    }
    stopSlideshow() {
      if (this.slideshowTimer) {
        window.clearInterval(this.slideshowTimer);
        this.slideshowTimer = 0;
      }
      this.idleActive = false;
      this.host?.current.classList.remove("is-idle-animated");
      this.host?.incoming.classList.remove("is-idle-animated");
    }
    async show(url, options = {}) {
      const host = this.host;
      const nextUrl = String(url || "").trim();
      const entityId = String(options.entityId || this.activeEntity || "").trim();
      if (entityId) {
        this.activeEntity = entityId;
        this.recent = this.recentFor(entityId);
      }
      if (!host) {
        return false;
      }
      if (!nextUrl) {
        this.clear();
        return false;
      }
      const token = ++this.generation;
      this.cancelTransition();
      if (nextUrl === this.currentUrl && host.current.style.backgroundImage) {
        host.incoming.classList.remove("is-visible", "is-ready");
        host.incoming.style.backgroundImage = "";
        this.applyIdleAnimation(Boolean(options.idle), options.animation);
        return true;
      }
      const loaded = await preloadArtworkUrl(nextUrl);
      if (token !== this.generation || options.connected === false) {
        return false;
      }
      if (!loaded) {
        return false;
      }
      const reduceMotion = prefersReducedMotion() || options.crossfade === false;
      const duration = Math.max(0, Number(options.duration) || 500);
      host.incoming.classList.remove("is-ready");
      host.incoming.style.backgroundImage = `url("${encodeCssUrl(nextUrl)}")`;
      host.incoming.classList.add("is-visible");
      if (reduceMotion || !this.currentUrl) {
        host.current.style.backgroundImage = host.incoming.style.backgroundImage;
        host.incoming.classList.remove("is-visible");
        host.incoming.style.backgroundImage = "";
        this.currentUrl = nextUrl;
        this.applyIdleAnimation(Boolean(options.idle), options.animation);
        return true;
      }
      host.incoming.style.transitionDuration = `${duration}ms`;
      this.transitionFrame = window.requestAnimationFrame(() => {
        this.transitionFrame = 0;
        if (token === this.generation && host.stage === this.host?.stage) host.incoming.classList.add("is-ready");
      });
      this.transitionTimer = window.setTimeout(() => {
        if (token !== this.generation) {
          return;
        }
        this.transitionTimer = 0;
        host.current.style.backgroundImage = host.incoming.style.backgroundImage;
        host.incoming.classList.remove("is-visible", "is-ready");
        host.incoming.style.backgroundImage = "";
        this.currentUrl = nextUrl;
        this.applyIdleAnimation(Boolean(options.idle), options.animation);
      }, duration);
      return true;
    }
    startSlideshow(config, onTick, entityId = "") {
      const id = String(entityId || this.activeEntity || "").trim();
      if (id) {
        this.activeEntity = id;
        this.recent = this.recentFor(id);
      }
      this.stopSlideshow();
      if (!config.enabled || !config.slideshow || this.recent.length < 2) {
        return;
      }
      this.idleActive = true;
      const interval = Math.max(4, Number(config.interval) || 15) * 1e3;
      this.slideshowTimer = window.setInterval(() => {
        if (!this.recent.length) {
          return;
        }
        this.slideshowIndex = (this.slideshowIndex + 1) % this.recent.length;
        const url = this.recent[this.slideshowIndex];
        if (url) {
          onTick(url);
        }
      }, interval);
    }
    applyIdleAnimation(idle, animation) {
      const host = this.host;
      if (!host) {
        return;
      }
      const enabled = idle && animation === "subtle" && !prefersReducedMotion();
      host.current.classList.toggle("is-idle-animated", enabled);
    }
  };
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

  // src/cards/media-player/media-player-progress.ts
  var MEDIA_PLAYER_FEATURE_SEEK = 2;
  function clamp2(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }
  function isRecord2(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function record(value) {
    return isRecord2(value) ? value : {};
  }
  function supportsMediaSeek(state) {
    const features = Number(record(record(state).attributes).supported_features || 0);
    return Number.isFinite(features) && (features & MEDIA_PLAYER_FEATURE_SEEK) !== 0;
  }
  function interpolatePlaybackProgress(state, now = Date.now()) {
    const entity = record(state);
    const attrs = record(entity.attributes);
    const duration = Number(attrs.media_duration || 0);
    if (!Number.isFinite(duration) || !(duration > 0)) return null;
    const rawPosition = Number(attrs.media_position || 0);
    let position = Number.isFinite(rawPosition) ? rawPosition : 0;
    const updatedAt = attrs.media_position_updated_at;
    if (entity.state === "playing" && updatedAt && Number.isFinite(now)) {
      const timestamp = new Date(String(updatedAt)).getTime();
      if (Number.isFinite(timestamp)) position += Math.max(0, (now - timestamp) / 1e3);
    }
    position = clamp2(position, 0, duration);
    return { duration, position, percent: clamp2(position / duration * 100, 0, 100) };
  }
  function progressPercentFromClientX(track, clientX) {
    const rect = track.getBoundingClientRect();
    if (!Number.isFinite(clientX) || !Number.isFinite(rect.left) || !Number.isFinite(rect.width) || !(rect.width > 0)) {
      return 0;
    }
    return clamp2((clientX - rect.left) / rect.width * 100, 0, 100);
  }
  function seekPositionFromPercent(percent, duration) {
    if (!Number.isFinite(percent) || !Number.isFinite(duration) || !(duration > 0)) {
      return 0;
    }
    return clamp2(Number(percent) / 100 * duration, 0, duration);
  }

  // src/shared/editor-color.ts
  var clamp3 = (value, max) => Math.max(0, Math.min(max, value));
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
    return Number.isFinite(numeric) ? clamp3(value.endsWith("%") ? numeric * scale / 100 : numeric, scale) : null;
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
    return clamp3(Math.round(Number.isFinite(numeric) ? numeric : 0), 255).toString(16).padStart(2, "0");
  }
  function formatEditorColorFromHex(hex, alpha = 1) {
    const normalized = String(hex ?? "").trim().replace(/^#/, "").toLowerCase();
    if (!/^[0-9a-f]{6}$/.test(normalized)) return String(hex ?? "");
    const numeric = Number(alpha);
    const safeAlpha = clamp3(Number.isFinite(numeric) ? numeric : 1, 1);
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

  // src/shared/static-color-cache.ts
  var STATIC_COLOR_CACHE_LIMIT = 256;
  var staticColorCache = /* @__PURE__ */ new Map();
  function isStaticCssColor(rawValue) {
    return !/\bvar\(|\bcurrentcolor\b|\blight-dark\(/i.test(rawValue) && !["inherit", "unset", "revert", "revert-layer"].includes(rawValue.toLowerCase());
  }
  function getCachedStaticColor(rawValue) {
    return isStaticCssColor(rawValue) ? staticColorCache.get(rawValue) : void 0;
  }
  function setCachedStaticColor(rawValue, resolved) {
    if (!isStaticCssColor(rawValue)) {
      return;
    }
    if (staticColorCache.size >= STATIC_COLOR_CACHE_LIMIT) {
      const oldest = staticColorCache.keys().next().value;
      if (oldest !== void 0) {
        staticColorCache.delete(oldest);
      }
    }
    staticColorCache.set(rawValue, resolved);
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

  // src/shared/editor-entity-helpers.ts
  function getStubEntityId(hass, domains = [], entities = [], entitiesFallback = []) {
    return window.NodaliaUtils.findStubEntityIds(hass, entities, entitiesFallback, domains, 1)[0] || "";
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

  // src/shared/color-luminance.ts
  function parseRgbColor(value) {
    const channels = parseEditorColorChannels(value);
    return channels ? { red: channels.red, green: channels.green, blue: channels.blue } : null;
  }
  function getRelativeLuminance(color) {
    if (!color || ![color.red, color.green, color.blue].every(Number.isFinite)) return null;
    const toLinear = (channel) => {
      const normalized = Math.max(0, Math.min(1, channel / 255));
      return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * toLinear(color.red) + 0.7152 * toLinear(color.green) + 0.0722 * toLinear(color.blue);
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

  // src/cards/media-player/media-player-helpers.ts
  function getStubFriendlyName(hass, entityId) {
    return hass?.states?.[entityId]?.attributes?.friendly_name || entityId;
  }
  function compactConfig3(value) {
    return compactConfig(value, ["entity"]);
  }
  function formatEditorJsonValue(value) {
    if (value === void 0 || value === null || value === "") {
      return "";
    }
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!trimmed) {
        return "";
      }
      try {
        return JSON.stringify(JSON.parse(trimmed), null, 2) ?? "";
      } catch (_error) {
        return value;
      }
    }
    try {
      return JSON.stringify(value, null, 2) ?? "";
    } catch (_error) {
      return String(value);
    }
  }
  function parseEditorJsonObject(value) {
    const trimmed = String(value ?? "").trim();
    if (!trimmed) {
      return { valid: true, value: void 0 };
    }
    try {
      const parsed = JSON.parse(trimmed);
      return isObject(parsed) ? { valid: true, value: parsed } : { valid: false, value: void 0 };
    } catch (_error) {
      return { valid: false, value: void 0 };
    }
  }
  function getByPath(target, path) {
    let cursor = target;
    for (const key of String(path || "").split(".").filter(Boolean)) {
      if (key === "__proto__" || key === "constructor" || key === "prototype" || cursor === null || typeof cursor !== "object" || !Object.prototype.hasOwnProperty.call(cursor, key)) return void 0;
      cursor = Reflect.get(cursor, key);
    }
    return cursor;
  }
  function arrayFromCsv(value) {
    return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
  }
  function escapeSelectorValue(value) {
    if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
      return CSS.escape(String(value));
    }
    return String(value).replaceAll('"', '\\"');
  }
  function resolveColorInContext(contextNode, value) {
    const rawValue = String(value ?? "").trim();
    if (!rawValue || typeof document === "undefined") {
      return "";
    }
    const cached = getCachedStaticColor(rawValue);
    if (cached !== void 0) {
      return cached;
    }
    const probe = document.createElement("span");
    probe.style.position = "fixed";
    probe.style.opacity = "0";
    probe.style.pointerEvents = "none";
    probe.style.color = "";
    probe.style.color = rawValue;
    if (!probe.style.color) {
      setCachedStaticColor(rawValue, rawValue);
      return rawValue;
    }
    const root = typeof ShadowRoot !== "undefined" && contextNode?.shadowRoot instanceof ShadowRoot ? contextNode.shadowRoot : document.body || document.documentElement;
    root.appendChild(probe);
    try {
      const resolved = getComputedStyle(probe).color || rawValue;
      setCachedStaticColor(rawValue, resolved);
      return resolved;
    } finally {
      probe.remove();
    }
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("off_color")) {
      return "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))";
    }
    if (normalizedField.endsWith("accent_background")) {
      return "rgba(113, 192, 255, 0.2)";
    }
    if (normalizedField.endsWith("active_tint_color")) {
      return "var(--info-color, #71c0ff)";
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
  function normalizeTextKey2(value) {
    return String(value || "").trim().toLowerCase();
  }
  function getRenderSignatureRuntime() {
    return window.NodaliaRenderSignature || renderSignature;
  }
  function appendQueryParam(url, key, value) {
    return appendUrlQueryParam(url, key, value, true);
  }
  function isUnavailableState(state) {
    return normalizeTextKey2(state?.state) === "unavailable";
  }
  function getMediaPlayerStubConfig(hass = null, entities = [], entitiesFallback = []) {
    const entityId = getStubEntityId(hass, ["media_player"], entities, entitiesFallback);
    return { players: [{ entity: entityId || "media_player.spotify", label: entityId ? getStubFriendlyName(hass, entityId) : "Spotify" }], layout: { mode: "standard", fixed: false, reserve_space: false } };
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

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

  // src/cards/media-player/media-player-tv.css
  var media_player_tv_default = ".media-player-card--tv .media-player__subtitle--tv,.media-player-card--tv .media-player__chips-wrap{justify-self:end;max-width:100%;text-align:right}.media-player-card--tv:not(.media-player-card--idle) .media-player__chips-wrap{margin-bottom:4px}.media-player-card--tv .media-player__subtitle--tv{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}.media-player-card--tv:not(.media-player-card--idle) .media-player__center-stack{gap:6px}.media-player-card--tv:not(.media-player-card--idle) .media-player__tv-stack{gap:5px}.media-player-card--tv .media-player__chips,.media-player-card--tv .media-player__footer{justify-content:flex-end}.media-player-card--tv.media-player-card--idle .media-player__idle-main{align-items:center;gap:10px;grid-template-columns:minmax(0,1fr) auto;padding-top:0;width:100%}.media-player-card--tv.media-player-card--idle .media-player__idle-tv-stack{gap:10px;padding-top:0;width:auto}.media-player-card--tv.media-player-card--idle .media-player__idle-hero--tv-off{align-items:center;gap:12px;grid-template-columns:38px minmax(0,1fr) auto;width:100%}.media-player-card--tv.media-player-card--idle .media-player__idle-actions--tv-off{justify-content:flex-end;justify-self:end;width:auto}.media-player-card--idle .media-player__control{height:38px;min-width:38px;width:38px}.media-player-card--idle .media-player__control ha-icon{--mdc-icon-size: 18px;height:18px;width:18px}.media-player-card--tv.media-player-card--idle .media-player__idle-hero{align-items:center}.media-player-card--tv .media-player__tv-source-panel{border-radius:20px;justify-content:center;max-height:190px;overflow:auto;padding-right:2px}.media-player-card--tv .media-player__source-buttons{gap:6px;justify-content:center}.media-player-card--tv .media-player__source-button{box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);max-width:100%;min-height:32px;padding:0 10px}.media-player-card--tv .media-player__hero-top{justify-items:stretch;min-width:0}.media-player-card--tv .media-player__info-rail,.media-player-card--tv .media-player__chips-wrap{justify-self:start;text-align:left}.media-player-card--tv .media-player__meta,.media-player-card--tv .media-player__meta--tv{justify-self:stretch;justify-items:start;padding-left:0;text-align:left;min-width:0}.media-player-card--tv .media-player__title{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;line-height:1.3;overflow:hidden;overflow-wrap:anywhere;text-align:left;white-space:normal;width:100%}.media-player-card--tv .media-player__subtitle--tv{justify-self:start;text-align:left}.media-player-card--tv.media-player-card--compact .media-player__hero-copy,.media-player-card--tv.media-player-card--compact .media-player__title{padding-inline-end:0}.media-player-card--tv .media-player__hero-copy{width:100%}.media-player-card.media-player-card--tv .media-player__subtitle--tv{color:color-mix(in srgb,var(--primary-text-color) 90%,transparent);font-weight:600}";

  // src/cards/media-player/media-player-metadata.css
  var media_player_metadata_default = ".media-player-card.has-album-background .media-player__title,.media-player-card.has-album-background .media-player__subtitle{color:#fff;text-shadow:0 0 1px rgba(0,0,0,0.95),0 1px 2px rgba(0,0,0,0.85),0 2px 6px rgba(0,0,0,0.65),0 6px 18px rgba(0,0,0,0.5)}.media-player-card.has-album-background .media-player__subtitle{color:rgba(255,255,255,0.94);font-weight:600}.media-player-card.media-player-card--tv .media-player__title,.media-player-card.media-player-card--tv .media-player__subtitle{color:var(--primary-text-color);text-shadow:none}.media-player-card.media-player-card--tv .media-player__subtitle{color:var(--secondary-text-color)}.media-player__center-stack{display:grid;gap:10px;justify-items:center}.media-player__switcher{display:flex;justify-content:center;width:100%}.media-player__switcher--idle{margin-top:-4px}.media-player__transport-row{align-items:center;display:flex;justify-content:center;width:100%}.media-player__transport-row--idle{justify-content:flex-start}.media-player__idle-actions{align-items:center;display:inline-flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;min-width:0}.media-player__idle-actions--tv{justify-content:flex-start;width:100%}.media-player__idle-actions--tv-off{justify-content:flex-end;width:auto}.media-player__idle-tv-stack{display:grid;gap:8px;justify-items:stretch;min-width:min(100%,230px)}.media-player__transport-shell{align-items:center;display:flex;justify-content:center;max-width:100%;min-width:0;width:100%}.media-player__transport-cluster{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:100%;min-width:0;width:100%}.media-player__transport-cluster--idle{gap:8px}.media-player__transport{align-items:center;display:inline-flex;flex:0 0 auto;justify-content:center;gap:8px;padding:6px;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 6%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 4%,transparent)}.media-player__tv-shell{display:flex;justify-content:center;width:100%}.media-player__tv-stack{display:grid;gap:8px;justify-items:center;width:min(100%,340px)}.media-player__tv-actions{align-items:center;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}.media-player__tv-actions--off{justify-content:flex-end;width:auto}.media-player-card--tv .media-player__content{gap:6px;padding-bottom:4px}.media-player-card--tv:not(.media-player-card--idle){min-height:0;padding:12px 14px 8px}.media-player-card--tv:not(.media-player-card--idle) .media-player__content{gap:8px;padding-bottom:6px}";

  // src/cards/media-player/media-player-idle.css
  var media_player_idle_default = ".media-player-card--idle{container-type:inline-size}.media-player__idle-hero{align-items:center;display:grid;gap:12px;grid-template-columns:38px minmax(0,1fr) auto;min-width:0;width:100%}.media-player__idle-name{color:var(--primary-text-color);font-size:13px;font-weight:700;justify-self:start;min-width:0;overflow:hidden;text-align:start;text-overflow:ellipsis;white-space:nowrap;width:100%}.media-player__idle-main{align-items:center;display:grid;gap:10px;grid-template-columns:minmax(0,1fr) auto;min-width:0;width:100%}.media-player__idle-hero--tv-off .media-player__idle-actions--tv-off{justify-self:end}.media-player__hero-copy{display:grid;gap:6px;min-width:0}.media-player__hero-top{align-items:start;display:grid;gap:8px;grid-template-columns:minmax(0,1fr);min-width:0}.media-player__info-rail{align-items:end;display:grid;gap:6px;justify-self:end;justify-items:end;max-width:min(100%,clamp(132px,36vw,220px));min-width:0;pointer-events:none;width:fit-content}.media-player__info-rail--idle{align-items:start;gap:4px;justify-items:start;max-width:none}.media-player-card--idle:not(.media-player-card--tv) .media-player__idle-hero{column-gap:16px}@container (max-width: 225px){.media-player-card--idle{padding:11px 11px}.media-player__idle-hero,.media-player-card--tv.media-player-card--idle .media-player__idle-hero--tv-off,.media-player-card--idle:not(.media-player-card--tv) .media-player__idle-hero{column-gap:10px;gap:10px;grid-template-columns:32px minmax(0,1fr) auto}.media-player__artwork--idle{flex:0 0 32px;height:32px;width:32px}.media-player__artwork--idle ha-icon{--mdc-icon-size: 16px;height:16px;width:16px}.media-player__idle-name{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;font-size:clamp(11px,5.6cqi,12.5px);font-weight:650;letter-spacing:-0.015em;line-height:1.16;white-space:normal}.media-player-card--idle .media-player__control{height:32px;min-width:32px;width:32px}.media-player-card--idle .media-player__control ha-icon{--mdc-icon-size: 15px;height:15px;width:15px}}";

  // src/cards/media-player/media-player-compact.css
  var media_player_compact_default = ".media-player-card--chip{min-height:72px;padding:10px 12px 14px}.media-player-card--compact{display:flex;flex-direction:column;height:auto;justify-content:space-between;min-height:0;padding:12px;position:relative}.media-player-card--compact.media-player-card--idle{align-items:stretch;height:auto;justify-content:center;min-height:68px;padding:14px 12px}.media-player-card--compact .media-player__volume-button:not(.media-player__volume-button--browse),.media-player-card--compact .media-player__chips-wrap,.media-player-card--compact .media-player__subtitle,.media-player-card--compact .media-player__info-rail,.media-player-card--compact .media-player__chip--top,.media-player-card--compact .media-player__chip--device{display:none}.media-player-card--compact .media-player__transport-cluster{display:flex;flex-wrap:nowrap;gap:6px;grid-template-columns:none;justify-content:center;max-width:100%;min-width:0;overflow:visible;padding-inline:2px;width:100%}.media-player-card--compact .media-player__control{flex:0 0 auto;height:32px;min-width:32px;width:32px}.media-player-card--compact .media-player__control--primary{height:36px;min-width:36px;width:36px}.media-player-card--compact .media-player__volume-button--browse{height:28px;min-width:28px;position:absolute;right:8px;top:8px;width:28px;z-index:4}.media-player-card--compact .media-player__hero-copy,.media-player-card--compact .media-player__title{padding-inline-end:36px}.media-player-card--compact .media-player__title{font-size:13px}";

  // src/cards/media-player/media-player-presentations.css
  var media_player_presentations_default = ".media-player-card{container-type:inline-size}.media-player-card--square,.media-player-card--artwork{align-self:start;aspect-ratio:1 / 1;display:grid;grid-template-rows:minmax(0,1fr) auto;height:auto;max-height:100%;max-width:100%;min-height:0;padding:14px 14px 12px;width:100%}.media-player-card--square.has-album-background::before,.media-player-card--artwork.has-album-background::before{background:transparent}.media-player-card--square.has-album-background::after,.media-player-card--artwork.has-album-background::after{background:linear-gradient(180deg,rgba(8,8,10,0.46) 0%,rgba(8,8,10,0.1) 24%,rgba(8,8,10,0.08) 48%,rgba(8,8,10,0.52) 74%,rgba(8,8,10,0.78) 100%)}.media-player-card--square .media-player__album-bg,.media-player-card--square .media-player__art-layer,.media-player-card--artwork .media-player__album-bg,.media-player-card--artwork .media-player__art-layer{filter:none;inset:0;opacity:1;transform:none}.media-player-card--square .media-player__art-layer.is-idle-animated,.media-player-card--artwork .media-player__art-layer.is-idle-animated{animation:none}.media-player-card--square.has-album-background .media-player__title,.media-player-card--square.has-album-background .media-player__subtitle,.media-player-card--artwork.has-album-background .media-player__title,.media-player-card--artwork.has-album-background .media-player__subtitle{color:#fff;text-shadow:0 0 1px rgba(0,0,0,0.95),0 1px 2px rgba(0,0,0,0.85),0 2px 6px rgba(0,0,0,0.65),0 8px 24px rgba(0,0,0,0.5)}.media-player-card--square.has-album-background .media-player__subtitle,.media-player-card--artwork.has-album-background .media-player__subtitle{color:rgba(255,255,255,0.94);font-weight:600}.media-player-card--square .media-player__content,.media-player-card--artwork .media-player__content{align-content:stretch;display:grid;gap:10px;grid-row:1;grid-template-rows:auto minmax(0,1fr) auto;height:100%;min-height:0;padding-top:2px;padding-bottom:0}.media-player-card--square .media-player__progress,.media-player-card--artwork .media-player__progress{grid-row:2;inset:auto;margin-top:10px;position:static;width:100%}.media-player-card--square .media-player__hero,.media-player-card--artwork .media-player__hero{grid-row:1;grid-template-columns:minmax(0,1fr)}.media-player-card--square.has-album-background .media-player__artwork,.media-player-card--artwork.has-album-background .media-player__artwork{display:none}.media-player-card--square:not(.has-album-background) .media-player__hero,.media-player-card--artwork:not(.has-album-background) .media-player__hero{grid-template-columns:48px minmax(0,1fr)}.media-player-card--square:not(.has-album-background) .media-player__artwork,.media-player-card--artwork:not(.has-album-background) .media-player__artwork{height:48px;width:48px}.media-player-card--square .media-player__hero-copy,.media-player-card--artwork .media-player__hero-copy{padding-right:44px}.media-player-card--square .media-player__hero-top,.media-player-card--artwork .media-player__hero-top{gap:8px;grid-template-columns:minmax(0,1fr)}.media-player-card--square .media-player__info-rail,.media-player-card--artwork .media-player__info-rail{justify-self:start;max-width:100%}.media-player-card--square .media-player__title{font-size:16px}.media-player-card--square .media-player__subtitle,.media-player-card--artwork .media-player__subtitle{font-size:13px}.media-player-card--square .media-player__center-stack,.media-player-card--artwork .media-player__center-stack{align-content:end;align-self:end;grid-row:3;min-width:0;width:100%}.media-player-card--square .media-player__transport-row,.media-player-card--artwork .media-player__transport-row{align-content:end;min-width:0;width:100%}@container (max-width: 260px){.media-player__idle-main:has(.media-player__volume-button--browse){gap:3px;grid-template-columns:minmax(0,1fr)}.media-player__idle-actions:has(.media-player__volume-button--browse) .media-player__control{height:32px;min-width:32px;width:32px}.media-player__info-rail{display:none}.media-player__title{font-size:14px}.media-player__subtitle{font-size:12px}.media-player-card--square .media-player__content,.media-player-card--artwork .media-player__content{gap:6px}}@container (max-width: 200px){.media-player__subtitle,.media-player__volume-button:not(.media-player__control):not(.media-player__volume-button--browse),.media-player-card--square .media-player__volume-button:not(.media-player__volume-button--browse),.media-player-card--artwork .media-player__volume-button:not(.media-player__volume-button--browse){display:none}.media-player__title{font-size:12px}}.media-player-card--square .media-player__transport-cluster,.media-player-card--artwork .media-player__transport-cluster{display:flex;flex-wrap:nowrap;gap:10px;grid-template-columns:none;justify-content:center;width:100%}.media-player-card--square .media-player__control,.media-player-card--square .media-player__volume-button:not(.media-player__volume-button--browse),.media-player-card--artwork .media-player__control,.media-player-card--artwork .media-player__volume-button:not(.media-player__volume-button--browse){aspect-ratio:auto;flex:0 0 auto;height:36px;justify-self:center;max-width:none;min-width:36px;width:36px}.media-player-card--square .media-player__control--primary,.media-player-card--artwork .media-player__control--primary{height:40px;min-width:40px;width:40px}.media-player-card--square .media-player__control ha-icon,.media-player-card--square .media-player__volume-button ha-icon,.media-player-card--artwork .media-player__control ha-icon,.media-player-card--artwork .media-player__volume-button ha-icon{--mdc-icon-size: 16px;height:16px;width:16px}.media-player-card--square .media-player__volume-button--browse,.media-player-card--artwork .media-player__volume-button--browse{height:32px;min-width:32px;position:absolute;right:10px;top:10px;width:32px;z-index:4}.media-player-card--square .media-player__info-rail,.media-player-card--artwork .media-player__info-rail,.media-player-card--square .media-player__chip--top,.media-player-card--artwork .media-player__chip--top,.media-player-card--square .media-player__chip--device,.media-player-card--artwork .media-player__chip--device{display:none}.media-player-card--chip{display:block;padding:10px 12px 16px}.media-player-card--chip .media-player__content{align-items:center;display:flex;flex-flow:row nowrap;gap:12px;min-width:0;padding-bottom:10px}.media-player-card--chip .media-player__hero{align-items:center;flex:1 1 auto;grid-template-columns:44px minmax(0,1fr);min-width:44px}.media-player-card--chip .media-player__hero-copy{min-width:0}.media-player-card--chip .media-player__artwork{flex:0 0 44px;height:44px;width:44px;z-index:2}.media-player-card--chip .media-player__center-stack,.media-player-card--chip .media-player__transport-row,.media-player-card--chip .media-player__transport-shell{flex:0 0 auto;justify-self:auto;max-width:none;min-width:max-content;width:auto}.media-player-card--chip .media-player__transport-cluster{flex-wrap:nowrap;gap:6px;justify-content:flex-end;width:auto}.media-player-card--chip .media-player__control,.media-player-card--chip .media-player__volume-button{height:28px;min-width:28px;width:28px}.media-player-card--chip .media-player__control ha-icon,.media-player-card--chip .media-player__volume-button ha-icon{--mdc-icon-size: 13px;height:13px;width:13px}.media-player-card--chip .media-player__info-rail,.media-player-card--chip .media-player__volume-button--browse{display:none}.media-player-card--compact .media-player__content{display:flex;flex:1 1 auto;flex-direction:column;gap:8px;justify-content:space-between;min-height:0;padding-bottom:0}.media-player-card--compact.media-player-card--idle .media-player__content{align-items:center;flex:1 1 auto;gap:0;justify-content:center;min-height:0;width:100%}.media-player-card--compact .media-player__transport-cluster{gap:6px;margin-top:auto}.media-player-card--compact .media-player__transport-row{margin-top:auto;max-width:100%;min-width:0;overflow:visible}.media-player-card--chip .media-player__footer,.media-player-card--square .media-player__chips-wrap,.media-player-card--artwork .media-player__chips-wrap,.media-player-card--compact .media-player__chips-wrap{display:none}.media-player-card--compact .media-player__hero{grid-template-columns:48px minmax(0,1fr)}.media-player-card--compact .media-player__artwork{height:48px;width:48px}.media-player-card--idle .media-player__volume-button--browse{position:static}@container (max-width: 225px){.media-player-card--compact.media-player-card--idle .media-player__artwork,.media-player-card--idle .media-player__artwork--idle{flex:0 0 34px;height:34px;width:34px}.media-player-card--compact.media-player-card--idle .media-player__artwork>ha-icon,.media-player-card--idle .media-player__artwork--idle>ha-icon{--mdc-icon-size: 17px;height:17px;width:17px}.media-player-card--compact.media-player-card--idle .media-player__idle-hero,.media-player-card--idle .media-player__idle-hero{column-gap:10px;gap:10px;grid-template-columns:34px minmax(0,1fr) auto}}@keyframes nodalia-media-kenburns{0%{transform:scale(1.04) translate3d(-1%,0,0)}100%{transform:scale(1.12) translate3d(1.2%,-1.1%,0)}}@media(prefers-reduced-motion:reduce){.media-player__art-layer.is-idle-animated{animation:none!important}}";

  // src/cards/media-player/media-player-browser.css
  var media_player_browser_default = '.media-browser-panel::before{background:radial-gradient(circle at 12% 6%,color-mix(in srgb,var(--primary-color, #4da3ff) 14%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--ha-card-background, var(--card-background-color, #fff)) 96%,transparent);border-radius:inherit;content:"";inset:0;pointer-events:none;position:absolute;z-index:0}.media-browser-panel>*{position:relative;z-index:1}.media-browser-panel--entering{animation:media-player-browser-panel-in var(--media-player-browser-duration) cubic-bezier(0.22,1,0.36,1) both}.media-browser__header{align-items:center;display:grid;gap:12px;grid-template-columns:40px minmax(0,1fr) 40px}.media-browser__header-copy{min-width:0;text-align:center}.media-browser__eyebrow{color:var(--secondary-text-color);font-size:11px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase}.media-browser__title{color:var(--primary-text-color);font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.media-browser__header-button,.media-browser__item-play{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);color:var(--primary-text-color);cursor:pointer;display:inline-flex;height:38px;justify-content:center;padding:0;transition:background 150ms ease,transform 150ms ease;width:38px}.media-browser__header-button:hover,.media-browser__item-play:hover{background:color-mix(in srgb,var(--primary-text-color) 14%,transparent)}.media-browser__item-play{background:color-mix(in srgb,var(--primary-color, #4da3ff) 18%,color-mix(in srgb,var(--primary-text-color) 6%,transparent));color:var(--primary-color, #4da3ff)}.media-browser__item-play:hover{background:color-mix(in srgb,var(--primary-color, #4da3ff) 28%,color-mix(in srgb,var(--primary-text-color) 8%,transparent))}.media-browser__header-button ha-icon,.media-browser__item-play ha-icon{font-size:20px}.media-browser__list{display:grid;gap:10px;min-height:0;overflow:auto;padding-right:2px}.media-browser__item{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto}.media-browser__item:not(:has(.media-browser__item-play)){grid-template-columns:minmax(0,1fr)}.media-browser__item-main{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:20px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);color:var(--primary-text-color);cursor:pointer;display:grid;gap:12px;grid-template-columns:46px minmax(0,1fr) auto;min-height:60px;padding:8px 12px;text-align:left;transition:background 150ms ease;width:100%}.media-browser__item-main:hover:not(:disabled){background:color-mix(in srgb,var(--primary-text-color) 8%,transparent)}.media-browser__item-main:disabled{cursor:default;opacity:0.72}.media-browser__item-artwork{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-radius:14px;display:inline-flex;height:46px;justify-content:center;overflow:hidden;width:46px}.media-browser__item-artwork img,.media-browser__item-artwork ha-icon{height:100%;object-fit:cover;width:100%}.media-browser__item-artwork ha-icon{font-size:22px;padding:11px}.media-browser__item-copy{display:grid;gap:2px;min-width:0}.media-browser__item-title{color:var(--primary-text-color);font-size:14px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.media-browser__item-chevron{color:var(--secondary-text-color);font-size:20px}.media-browser__empty{align-items:center;color:var(--secondary-text-color);display:flex;flex:1 1 auto;font-size:13px;justify-content:center;line-height:1.5;min-height:120px;padding:12px;text-align:center}@keyframes media-player-button-bounce{0%{transform:scale(1)}36%{transform:scale(0.935)}72%{transform:scale(1.022)}100%{transform:scale(1)}}@keyframes media-player-panel-in{0%{opacity:0;transform:translate3d(0,-6px,0) scale(0.985)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes media-player-rise-in{0%{transform:translate3d(0,7px,0) scale(0.988)}100%{transform:translate3d(0,0,0) scale(1)}}@keyframes media-player-browser-backdrop-in{0%{opacity:0}100%{opacity:1}}@keyframes media-player-browser-panel-in{0%{opacity:0;transform:translate3d(0,14px,0) scale(0.968)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}';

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

  // src/cards/media-player/media-player-card.ts
  var mediaRecord = (value) => isObject(value) ? value : {};
  var mediaText = (value) => String(value ?? "");
  var _lazyNodaliaMediaPlayer;
  function loadNodaliaMediaPlayer() {
    if (_lazyNodaliaMediaPlayer) {
      return _lazyNodaliaMediaPlayer;
    }
    class NodaliaMediaPlayer extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return getMediaPlayerStubConfig(hass, entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        const player = {
          entity: entityId,
          label: getStubFriendlyName(hass, entityId)
        };
        const variants = [
          { label: "Media Player — Compact", mode: "compact" },
          { label: "Media Player — Square", mode: "square" },
          { label: "Media Player — Horizontal", mode: "chip" },
          { label: "Media Player — Standard", mode: "standard" },
          { label: "Media Player — Artwork", mode: "artwork" }
        ];
        return variants.map((variant) => window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
          domains: ["media_player"],
          label: variant.label,
          buildConfig: (_hass, selectedEntityId) => ({
            players: [{ ...player, entity: selectedEntityId }],
            layout: { mode: variant.mode, fixed: false, reserve_space: false }
          })
        })).filter(Boolean);
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._artworkWatches = /* @__PURE__ */ new Map();
        this._artworkPreloadCancels = /* @__PURE__ */ new Map();
        this._generation = 0;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._contextAdmin = false;
        this._volumeSteps = /* @__PURE__ */ new Map();
        this._volumeWaits = /* @__PURE__ */ new Map();
        this._layoutFrame = 0;
        this._modalOpen = false;
        this._config = normalizeConfig({});
        this._configured = false;
        this._activeArtworkUrl = "";
        this._activeArtworkIdle = false;
        this._activeTvChipArtwork = false;
        this._progressTickMisses = 0;
        this._hass = null;
        this._mediaBrowserState = null;
        this._mediaBrowserScrollPositions = /* @__PURE__ */ new Map();
        this._mediaBrowserRequestToken = 0;
        this._activePlayerIndex = 0;
        this._activePlayerEntity = "";
        this._mediaTicker = null;
        this._lastRenderSignature = "";
        this._draftVolume = /* @__PURE__ */ new Map();
        this._draftVolumeTimers = /* @__PURE__ */ new Map();
        this._activeSliderDrag = null;
        this._pendingRenderAfterDrag = false;
        this._skipNextSliderChange = null;
        this._dragWindowListenersAttached = false;
        this._tvSourcePickerEntity = null;
        this._tvVolumePickerEntity = null;
        this._tvPanelScrollPositions = /* @__PURE__ */ new Map();
        this._tvSourcePanelAnimatingEntity = null;
        this._tvVolumePanelAnimatingEntity = null;
        this._animateContentOnNextRender = true;
        this._entranceAnimationResetTimer = 0;
        this._resizeSyncTimer = 0;
        this._readyArtworkUrls = /* @__PURE__ */ new Set();
        this._failedArtworkUrls = /* @__PURE__ */ new Set();
        this._pendingArtworkPreloads = /* @__PURE__ */ new Map();
        this._displayArtworkByEntity = /* @__PURE__ */ new Map();
        this._artworkController = new MediaPlayerArtworkController();
        this._artworkStageEl = null;
        this._resolvedLayoutMode = "";
        this._presentationEntityId = "";
        this._layoutObserver = null;
        this._activeProgressDrag = null;
        this._idleSlideshowUrl = "";
        this._onResize = () => {
          if (!this.isConnected) return;
          const generation = this._generation;
          if (this._activeSliderDrag || this._activeProgressDrag) {
            this._pendingRenderAfterDrag = true;
            return;
          }
          if (this._resizeSyncTimer) {
            window.clearTimeout(this._resizeSyncTimer);
          }
          this._resizeSyncTimer = window.setTimeout(() => {
            if (!this._isCurrent(generation)) return;
            this._resizeSyncTimer = 0;
            if (!this.isConnected || this._activeSliderDrag || this._activeProgressDrag) {
              if (this._activeSliderDrag || this._activeProgressDrag) {
                this._pendingRenderAfterDrag = true;
              }
              return;
            }
            this._syncPresentationMode();
          }, 80);
        };
        this._onWindowKeyDown = (event) => {
          if (event.key === "Escape" && this._mediaBrowserState) {
            event.preventDefault();
            this._closeMediaBrowser();
          }
        };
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
        this._onVisibilityChange = this._onVisibilityChange.bind(this);
        this._onWindowCancel = this._onWindowCancel.bind(this);
        this.shadowRoot?.addEventListener("keydown", (event) => this._onShadowKeyDown(event));
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("input", this._onShadowInput);
        this.shadowRoot?.addEventListener("change", this._onShadowChange);
        this.shadowRoot?.addEventListener("pointerdown", this._onShadowPointerDown);
        this.shadowRoot?.addEventListener("mousedown", this._onShadowMouseDown);
        if (!(typeof PointerEvent !== "undefined")) {
          this.shadowRoot?.addEventListener("touchstart", this._onShadowTouchStart, { passive: false });
        }
      }
      connectedCallback() {
        window.addEventListener("resize", this._onResize);
        window.addEventListener("keydown", this._onWindowKeyDown);
        window.addEventListener("blur", this._onWindowCancel);
        document.addEventListener("visibilitychange", this._onVisibilityChange);
        this._observeLayout();
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
        this._render();
      }
      _isCurrent(generation) {
        return this.isConnected && this._generation === generation;
      }
      _releaseViewWork() {
        this._generation += 1;
        this._cancelDrag(false);
        window.NodaliaUtils?.releaseModalFocus?.(this);
        window.NodaliaUtils?.clearDeferTimers?.(this);
        releaseArtworkTheme(this);
        if (this._mediaTicker) window.clearInterval(this._mediaTicker);
        this._mediaTicker = null;
        this._draftVolumeTimers.forEach((timer) => window.clearTimeout(timer));
        this._draftVolumeTimers.clear();
        this._draftVolume.clear();
        this._volumeSteps.clear();
        this._volumeWaits.forEach((resolve, timer) => {
          window.clearTimeout(timer);
          resolve();
        });
        this._volumeWaits.clear();
        if (this._entranceAnimationResetTimer) window.clearTimeout(this._entranceAnimationResetTimer);
        if (this._resizeSyncTimer) window.clearTimeout(this._resizeSyncTimer);
        if (this._layoutFrame) window.cancelAnimationFrame(this._layoutFrame);
        this._entranceAnimationResetTimer = this._resizeSyncTimer = this._layoutFrame = 0;
        this._cardLayoutNotifier?.cancel();
        this._layoutObserver?.disconnect();
        this._layoutObserver = null;
        this._mediaBrowserRequestToken += 1;
        this._mediaBrowserState = null;
        this._mediaBrowserScrollPositions.clear();
        this._tvPanelScrollPositions.clear();
        this._tvSourcePickerEntity = this._tvVolumePickerEntity = null;
        this._tvSourcePanelAnimatingEntity = this._tvVolumePanelAnimatingEntity = null;
        this._modalOpen = false;
        this._artworkController.detach();
        this._artworkPreloadCancels.forEach((cancel) => cancel());
        this._artworkPreloadCancels.clear();
        this._pendingArtworkPreloads.clear();
        this._artworkWatches.clear();
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
      }
      _resetContext() {
        this._releaseViewWork();
        this._readyArtworkUrls.clear();
        this._failedArtworkUrls.clear();
        this._displayArtworkByEntity.clear();
        this._artworkController.clear();
        this._artworkController = new MediaPlayerArtworkController();
        this._artworkStageEl = null;
        this._activeArtworkUrl = this._idleSlideshowUrl = "";
        this._activeArtworkIdle = false;
        this._activeTvChipArtwork = false;
        this._resolvedLayoutMode = "";
        this._presentationEntityId = "";
        this._activePlayerIndex = 0;
        this._activePlayerEntity = "";
        this.shadowRoot?.replaceChildren();
        if (this.isConnected) this._observeLayout();
      }
      disconnectedCallback() {
        window.removeEventListener("resize", this._onResize);
        window.removeEventListener("keydown", this._onWindowKeyDown);
        window.removeEventListener("blur", this._onWindowCancel);
        document.removeEventListener("visibilitychange", this._onVisibilityChange);
        this._releaseViewWork();
      }
      setConfig(config) {
        this._config = normalizeConfig(config);
        this._configured = true;
        this._resetContext();
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        if (!this.isConnected) {
          return;
        }
        this._render();
      }
      set hass(hass) {
        const previousHass = this._hass;
        const contextChanged = this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== (hass?.user?.id || "") || this._contextAdmin !== Boolean(hass?.user?.is_admin);
        this._hass = hass;
        this._contextConnection = hass?.connection;
        this._contextAuth = hass?.auth;
        this._contextUser = hass?.user?.id || "";
        this._contextAdmin = Boolean(hass?.user?.is_admin);
        if (contextChanged) this._resetContext();
        if (this._activeProgressDrag && !this._validProgressDrag(this._activeProgressDrag)) this._cancelDrag(false);
        if (!this.isConnected) {
          return;
        }
        if (!this._activeSliderDrag && !this._activeProgressDrag) {
          this._syncVolumeControlsFromHass(hass);
        }
        const nextSignature = this._getRenderSignature(hass);
        if (previousHass && nextSignature === this._lastRenderSignature) {
          if (!this._activeSliderDrag && !this._activeProgressDrag) this._updateProgressTick(this._getVisiblePlayers());
          return;
        }
        this._lastRenderSignature = nextSignature;
        if (this._activeSliderDrag || this._activeProgressDrag) {
          this._pendingRenderAfterDrag = true;
          return;
        }
        this._render();
      }
      getCardSize() {
        if (this._isIdleCompactLayout()) {
          return 1;
        }
        const mode = this._getPresentationMode();
        if (mode === "chip") {
          return 1;
        }
        return 2;
      }
      getGridOptions() {
        if (this._isIdleCompactLayout()) {
          return idlePresentationGridOptions();
        }
        return presentationGridOptions(this._getPresentationMode());
      }
      _isIdleCompactLayout() {
        const context = this._getActivePlayerContext();
        if (!context) {
          return false;
        }
        const isIdleLayout = this._shouldUseIdleLayout(context.player, context.state);
        if (!isIdleLayout) {
          return false;
        }
        const isTvPlayer = this._getPlayerDeviceType(context.player, context.state) === "tv";
        if (!isTvPlayer) {
          return true;
        }
        const stateKey = String(context.state?.state || "").trim().toLowerCase();
        return ["off", "standby", "unavailable", "unknown"].includes(stateKey);
      }
      _notifySectionLayoutChange({ forceWindowResize = false } = {}) {
        if (!this.isConnected) {
          return;
        }
        fireEvent(this, "iron-resize", {});
        if (forceWindowResize && typeof window !== "undefined") {
          const generation = this._generation;
          if (this._layoutFrame) window.cancelAnimationFrame(this._layoutFrame);
          this._layoutFrame = requestAnimationFrame(() => {
            this._layoutFrame = 0;
            if (!this._isCurrent(generation)) {
              return;
            }
            window.dispatchEvent(new Event("resize"));
          });
        }
      }
      _scheduleSectionLayoutRefresh(delay = 0, { forceWindowResize = false } = {}) {
        if (typeof window === "undefined" || !this.isConnected) {
          return;
        }
        const safeDelay = Math.max(0, Number(delay) || 0);
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        const generation = this._generation;
        const done = () => {
          if (!this._isCurrent(generation)) {
            return;
          }
          this._notifySectionLayoutChange({ forceWindowResize });
        };
        if (typeof schedule === "function") {
          schedule(this, done, safeDelay);
        } else {
          window.setTimeout(done, safeDelay);
        }
      }
      _observeLayout() {
        if (this._layoutObserver || typeof ResizeObserver === "undefined") {
          return;
        }
        const generation = this._generation;
        const observer = new ResizeObserver((entries) => {
          if (!this._isCurrent(generation) || this._layoutObserver !== observer) {
            return;
          }
          (this._cardLayoutNotifier ?? (this._cardLayoutNotifier = createCardLayoutNotifier(this))).observe(entries[0]);
          if (this._activeSliderDrag || this._activeProgressDrag) return;
          this._syncPresentationMode();
        });
        this._layoutObserver = observer;
        observer.observe(this);
      }
      _getActivePlayerContext() {
        const players = this._getVisiblePlayers();
        const player = players[this._resolveActivePlayerIndex(players)] || players[0] || this._getConfiguredPlayers()[0];
        if (!player?.entity) {
          return null;
        }
        return {
          player,
          state: this._hass?.states?.[player.entity] || null
        };
      }
      _getConfiguredGridColumns() {
        const numericColumns = Number(mediaRecord(this._config.grid_options).columns);
        return Number.isFinite(numericColumns) && numericColumns > 0 ? numericColumns : null;
      }
      _getSectionColumnSpan() {
        const configured = this._getConfiguredGridColumns();
        if (configured) {
          return configured;
        }
        let node = this.parentElement;
        for (let depth = 0; depth < 5 && node; depth += 1) {
          const match = /span\s+(\d+)/i.exec(String(node.style?.gridColumn || ""));
          if (match) {
            const span = Number(match[1]);
            if (span > 0) {
              return span;
            }
          }
          node = node.parentElement;
        }
        return null;
      }
      _getPresentationMode() {
        const context = this._getActivePlayerContext();
        const entityId = String(context?.player?.entity || "");
        if (entityId !== this._presentationEntityId) {
          this._presentationEntityId = entityId;
          this._resolvedLayoutMode = "";
        }
        const isTvPlayer = context ? this._getPlayerDeviceType(context.player, context.state) === "tv" : false;
        const isIdleLayout = Boolean(
          context && this._shouldUseIdleLayout(context.player, context.state)
        );
        const artworkUrl = context ? this._getPlayerArtwork(context.player, context.state) : "";
        const preferSquareTiles = Boolean(!isTvPlayer && !isIdleLayout && artworkUrl);
        return resolvePresentationMode(
          this._config?.layout?.mode,
          {
            width: this.clientWidth,
            height: preferSquareTiles ? this.clientHeight : 0
          },
          this._resolvedLayoutMode,
          {
            preferSquareTiles,
            gridColumns: this._getSectionColumnSpan()
          }
        );
      }
      _syncPresentationMode() {
        const previous = this._resolvedLayoutMode;
        const next = this._getPresentationMode();
        if (next === previous) {
          return false;
        }
        this._resolvedLayoutMode = next;
        this.setAttribute("data-presentation", next);
        if (this.isConnected && this._config) {
          this._lastRenderSignature = "";
          this._render();
          this._notifySectionLayoutChange();
          if (previous === "square" || previous === "artwork" || next === "compact" || next === "standard") {
            this._scheduleSectionLayoutRefresh(80);
          }
        }
        return true;
      }
      _getTrackedEntities() {
        const players = this._getConfiguredPlayers().map((player) => player.entity);
        return players.length ? [...new Set(players)] : typeof this._config.entity === "string" && this._config.entity ? [this._config.entity] : [];
      }
      _getRenderSignature(hass = this._hass) {
        const states = hass?.states || {};
        const entities = this._getTrackedEntities();
        const runtime = getRenderSignatureRuntime();
        return [hass?.locale?.language, hass?.language, this._config.language, ...entities.map((entityId) => {
          const state = states[entityId];
          if (!state) {
            return runtime.joinParts([{ values: [entityId, "missing"] }], "", "::");
          }
          const attrs = state?.attributes || {};
          return runtime.joinParts([
            {
              values: [
                entityId,
                state.state || "",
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
                attrs.media_duration ?? "",
                attrs.supported_features ?? "",
                Array.isArray(attrs.source_list) ? attrs.source_list.join("|") : ""
              ]
            }
          ], "", "::");
        }).join("||")].join("::");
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
      _shouldHideForScreen() {
        if (this._isInEditMode()) {
          return false;
        }
        if (this._config.layout.show_desktop) {
          return false;
        }
        return window.innerWidth > Number(this._config.layout.mobile_breakpoint || 1279);
      }
      _triggerHaptic(style = mediaRecord(this._config.haptics).style) {
        if (!mediaRecord(this._config.haptics).enabled) {
          return;
        }
        const hapticStyle = String(style || "medium");
        try {
          fireEvent(this, "haptic", hapticStyle);
        } catch (_error) {
        }
        if (!mediaRecord(this._config.haptics).fallback_vibrate || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") {
          return;
        }
        navigator.vibrate(Object.entries(HAPTIC_PATTERNS).find(([key]) => key === hapticStyle)?.[1] || HAPTIC_PATTERNS.selection);
      }
      _getAnimationSettings() {
        const configuredAnimations = mediaRecord(this._config.animations || DEFAULT_CONFIG.animations);
        return {
          enabled: configuredAnimations.enabled !== false,
          panelDuration: clamp(
            Number(configuredAnimations.panel_duration) || DEFAULT_CONFIG.animations.panel_duration,
            120,
            2400
          ),
          browserDuration: clamp(
            Number(configuredAnimations.browser_duration) || DEFAULT_CONFIG.animations.browser_duration,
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
      _isLightThemeSurface() {
        const textColor = parseRgbColor(resolveColorInContext(this, "var(--primary-text-color)"));
        const backgroundColor = parseRgbColor(resolveColorInContext(this, "var(--ha-card-background, var(--card-background-color, #ffffff))"));
        const textLuminance = getRelativeLuminance(textColor);
        if (textLuminance !== null) {
          return textLuminance < 0.36;
        }
        const backgroundLuminance = getRelativeLuminance(backgroundColor);
        if (backgroundLuminance !== null) {
          return backgroundLuminance > 0.62;
        }
        return false;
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
        const generation = this._generation;
        const done = () => {
          if (!this._isCurrent(generation) || !button.isConnected) {
            return;
          }
          button.classList.remove("is-pressing");
        };
        if (typeof schedule === "function") {
          schedule(this, done, animations.buttonBounceDuration + 40);
        } else {
          window.setTimeout(done, animations.buttonBounceDuration + 40);
        }
      }
      _scheduleEntranceAnimationReset(delay) {
        if (this._entranceAnimationResetTimer) return;
        const safeDelay = clamp(Math.round(Number(delay) || 0), 0, 3e3);
        if (!safeDelay || typeof window === "undefined") {
          this._animateContentOnNextRender = false;
          return;
        }
        const generation = this._generation;
        this._entranceAnimationResetTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._entranceAnimationResetTimer = 0;
          if (!this.isConnected) {
            return;
          }
          this._animateContentOnNextRender = false;
        }, safeDelay);
      }
      _isArtworkUrlReady(url) {
        return typeof url === "string" && this._readyArtworkUrls.has(url);
      }
      _isArtworkUrlFailed(url) {
        return typeof url === "string" && this._failedArtworkUrls.has(url);
      }
      _preloadArtworkUrl(url) {
        if (!url) {
          return Promise.resolve(false);
        }
        if (this._isArtworkUrlReady(url)) {
          return Promise.resolve(true);
        }
        if (this._isArtworkUrlFailed(url)) {
          return Promise.resolve(false);
        }
        const existing = this._pendingArtworkPreloads.get(url);
        if (existing) {
          return existing;
        }
        if (typeof Image === "undefined") {
          this._readyArtworkUrls.add(url);
          return Promise.resolve(true);
        }
        const generation = this._generation;
        const preloadPromise = new Promise((resolve) => {
          const image = new Image();
          image.decoding = "async";
          let settled = false;
          const settle = (loaded) => {
            if (settled) return;
            settled = true;
            image.onload = image.onerror = null;
            this._artworkPreloadCancels.delete(url);
            if (!this._isCurrent(generation)) {
              resolve(false);
              return;
            }
            this._pendingArtworkPreloads.delete(url);
            if (loaded) {
              this._readyArtworkUrls.add(url);
              this._failedArtworkUrls.delete(url);
            } else {
              this._failedArtworkUrls.add(url);
            }
            while (this._readyArtworkUrls.size > 64) this._readyArtworkUrls.delete(this._readyArtworkUrls.values().next().value || "");
            while (this._failedArtworkUrls.size > 64) this._failedArtworkUrls.delete(this._failedArtworkUrls.values().next().value || "");
            resolve(loaded);
          };
          this._artworkPreloadCancels.set(url, () => {
            if (settled) return;
            settled = true;
            image.onload = image.onerror = null;
            resolve(false);
          });
          image.onload = () => settle(true);
          image.onerror = () => settle(false);
          image.src = url;
        });
        this._pendingArtworkPreloads.set(url, preloadPromise);
        while (this._pendingArtworkPreloads.size > 64) {
          const oldest = this._pendingArtworkPreloads.keys().next().value;
          if (oldest === void 0) break;
          this._artworkPreloadCancels.get(oldest)?.();
          this._artworkPreloadCancels.delete(oldest);
          this._pendingArtworkPreloads.delete(oldest);
        }
        return preloadPromise;
      }
      _ensureArtworkReady(entityId, url, { rerenderOnReady = false } = {}) {
        if (!entityId) {
          return !url;
        }
        if (!url) {
          this._displayArtworkByEntity.delete(entityId);
          return true;
        }
        if (this._isArtworkUrlReady(url)) {
          this._displayArtworkByEntity.set(entityId, url);
          return true;
        }
        if (this._isArtworkUrlFailed(url)) {
          this._displayArtworkByEntity.delete(entityId);
          return true;
        }
        const previous = this._artworkWatches.get(entityId);
        if (previous?.url === url) {
          previous.rerender || (previous.rerender = rerenderOnReady);
          return false;
        }
        const watch = { url, rerender: rerenderOnReady };
        this._artworkWatches.set(entityId, watch);
        const generation = this._generation;
        void this._preloadArtworkUrl(url).then(() => {
          if (!this._isCurrent(generation) || this._artworkWatches.get(entityId) !== watch) return;
          this._artworkWatches.delete(entityId);
          const currentPlayer = this._findPlayerConfig(entityId) || { entity: entityId };
          const currentState = this._hass?.states?.[entityId];
          const currentArtwork = currentState ? this._getPlayerArtwork(currentPlayer, currentState) : null;
          if (currentArtwork !== url) {
            return;
          }
          if (this._isArtworkUrlReady(url)) {
            this._displayArtworkByEntity.set(entityId, url);
          } else {
            this._displayArtworkByEntity.delete(entityId);
          }
          if (!watch.rerender || !this.isConnected || this._getVisiblePlayers()[this._activePlayerIndex]?.entity !== entityId) {
            return;
          }
          this._lastRenderSignature = "";
          this._render();
        });
        return false;
      }
      _getRenderableArtwork(entityId, desiredArtworkUrl) {
        if (!entityId || !desiredArtworkUrl) {
          if (entityId) {
            this._displayArtworkByEntity.delete(entityId);
          }
          return "";
        }
        if (this._isArtworkUrlReady(desiredArtworkUrl)) {
          this._displayArtworkByEntity.set(entityId, desiredArtworkUrl);
          return desiredArtworkUrl;
        }
        if (this._isArtworkUrlFailed(desiredArtworkUrl)) {
          this._displayArtworkByEntity.delete(entityId);
          return "";
        }
        return this._displayArtworkByEntity.get(entityId) || "";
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
      _getConfiguredPlayers() {
        return this._config.players.filter((player) => typeof player.entity === "string" && Boolean(player.entity.trim()));
      }
      _resolveActivePlayerIndex(players) {
        if (!Array.isArray(players) || players.length === 0) {
          this._activePlayerIndex = 0;
          return 0;
        }
        const entityIndex = this._activePlayerEntity ? players.findIndex((player) => player?.entity === this._activePlayerEntity) : -1;
        const nextIndex = entityIndex >= 0 ? entityIndex : clamp(this._activePlayerIndex ?? 0, 0, players.length - 1);
        this._activePlayerIndex = nextIndex;
        this._activePlayerEntity = String(players[nextIndex]?.entity || "");
        return nextIndex;
      }
      _findPlayerConfig(entityId) {
        return this._getConfiguredPlayers().find((player) => player.entity === entityId) || null;
      }
      _shouldShowOnCurrentScreen() {
        if (this._isInEditMode()) {
          return true;
        }
        const isDesktop = window.innerWidth > Number(this._config.layout.mobile_breakpoint || 1279);
        return !isDesktop || this._config.layout.show_desktop;
      }
      _getVisiblePlayers() {
        if (this._config.show === false || !this._shouldShowOnCurrentScreen()) {
          return [];
        }
        return this._getConfiguredPlayers().filter((player) => {
          if (!player?.entity || player.show === false) {
            return false;
          }
          const state = this._hass?.states?.[player.entity];
          if (!state) {
            return false;
          }
          if (this._config.show === true || player.show === true || this._isInEditMode()) {
            return true;
          }
          const visibleStates = Array.isArray(player.show_states) && player.show_states.length > 0 ? player.show_states : ["playing", "paused"];
          return visibleStates.includes(state?.state);
        });
      }
      _getReservedHeight(showPlayer) {
        if (!this._config.layout.reserve_space) {
          return "0px";
        }
        if (showPlayer) {
          return this._config.layout.reserve_height || this._config.styles.player.min_height;
        }
        return "0px";
      }
      _getPlayerLabel(player, state) {
        return mediaText(player.label || player.name || state?.attributes.friendly_name || player.entity);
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
        return candidates.some((candidate) => normalizeTextKey2(candidate).includes("apple tv"));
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
        const deviceClass = normalizeTextKey2(state?.attributes?.device_class);
        if (["tv", "receiver", "set_top_box"].includes(deviceClass)) {
          return "tv";
        }
        const haystack = normalizeTextKey2([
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
      _getPlayerFallbackIcon(player, state, deviceType) {
        if (player?.icon) {
          return mediaText(player.icon);
        }
        if (deviceType === "tv") {
          return mediaText(this._isAppleTvPlayer(player, state) ? "mdi:apple" : "mdi:television");
        }
        return mediaText("mdi:music");
      }
      _getPlayerTitle(player, state) {
        if (player.title) {
          return mediaText(player.title);
        }
        return mediaText(state?.attributes.media_title || state?.attributes.friendly_name || player.entity);
      }
      _getTvContentTitle(player, state) {
        if (player.title) {
          return mediaText(player.title);
        }
        return mediaText(state?.attributes?.media_title || state?.attributes?.media_series_title || state?.attributes?.media_channel || "");
      }
      _getPlayerSubtitle(player, state) {
        if (player.subtitle) {
          return mediaText(player.subtitle);
        }
        const fallbackState = this._config?.show_state === true ? this._getPlayerStateLabel(state?.state) : "";
        return mediaText(state?.attributes.media_artist || state?.attributes.media_series_title || state?.attributes.media_album_name || state?.attributes.app_name || fallbackState);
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
        ].filter(Boolean).map((value) => normalizeTextKey2(value));
        if (plexSignals.some((value) => value.includes("plex"))) {
          return true;
        }
        const playing = ["playing", "paused", "buffering"].includes(normalizeTextKey2(state?.state));
        return playing && plexSignals.some((value) => value.includes("youtube"));
      }
      _getPlayerArtwork(player, state) {
        if (player.image) {
          return this._resolveMediaUrl(player.image);
        }
        if (!this._shouldShowTvArtwork(player, state)) {
          return null;
        }
        const artwork = state?.attributes.entity_picture_local || state?.attributes.entity_picture || "";
        return artwork ? this._resolveMediaUrl(artwork, {
          cacheToken: this._getArtworkCacheToken(state)
        }) : null;
      }
      _getPlayerStateLabel(stateValue) {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const langCfg = this._config?.language ?? "auto";
        if (window.NodaliaI18n?.translateMediaPlayerState) {
          return window.NodaliaI18n.translateMediaPlayerState(hass, langCfg, stateValue);
        }
        switch (stateValue) {
          case "on":
            return "On";
          case "playing":
            return "Playing";
          case "paused":
            return "Paused";
          case "buffering":
            return "Buffering";
          case "idle":
            return "Idle";
          case "off":
            return "Off";
          case "standby":
            return "Standby";
          case "unavailable":
            return "Unavailable";
          default:
            return stateValue || "Unknown";
        }
      }
      _isPlayerActive(state) {
        const stateKey = normalizeTextKey2(state?.state);
        return !!stateKey && !["off", "standby", "unavailable", "unknown"].includes(stateKey);
      }
      _getPlayerProgress(state) {
        if (this._activeProgressDrag?.entityId && this._hass?.states?.[this._activeProgressDrag.entityId] === state) {
          const duration = Number(state?.attributes?.media_duration || 0);
          if (!Number.isFinite(duration) || !(duration > 0)) {
            return null;
          }
          const position = seekPositionFromPercent(this._activeProgressDrag.percent, duration);
          return {
            duration,
            position,
            percent: this._activeProgressDrag.percent
          };
        }
        return interpolatePlaybackProgress(state);
      }
      _renderProgressMarkup(player, state, progress) {
        if (!progress || this._config?.progress?.show === false) {
          return "";
        }
        const canSeek = this._config?.progress?.draggable !== false && supportsMediaSeek(state);
        const percent = this._activeProgressDrag?.entityId === player.entity ? this._activeProgressDrag.percent : progress.percent;
        return `
      <div
        class="media-player__progress${canSeek ? " is-interactive" : ""}"
        data-media-progress="${canSeek ? "seek" : "readonly"}"
        data-entity="${escapeHtml(player.entity)}"
        ${canSeek ? `role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="${progress.duration}" aria-valuenow="${progress.position}" aria-label="${escapeHtml(this._commonAria("seek", "Seek"))}"` : `role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"`}
      >
        <span class="media-player__progress-fill" style="width:${percent}%"></span>
      </div>
    `;
      }
      _getPlayerSourceLabel(state) {
        const sourceLabel = state?.attributes.source || state?.attributes.app_name || state?.attributes.media_album_name || state?.attributes.media_channel;
        const sourceKey = normalizeTextKey2(sourceLabel);
        if (!sourceKey || sourceKey.includes("music assistant") || sourceKey === "airmusic" || sourceKey.startsWith("airmusic ")) {
          return null;
        }
        return sourceLabel;
      }
      _getPlayerSourceOptions(player, state) {
        if (player?.show_source_controls === false) {
          return [];
        }
        const sources = Array.isArray(state?.attributes?.source_list) ? state?.attributes.source_list.filter((source) => String(source || "").trim()) : [];
        if (!sources.length) {
          return [];
        }
        const currentSource = String(state?.attributes?.source || "").trim();
        const orderedSources = [];
        if (currentSource && sources.includes(currentSource)) {
          orderedSources.push(currentSource);
        }
        sources.forEach((source) => {
          if (!orderedSources.includes(source)) {
            orderedSources.push(source);
          }
        });
        const fallbackMaxSources = this._getPlayerDeviceType(player, state) === "tv" ? sources.length : 4;
        const maxSources = clamp(Number(player?.max_sources || fallbackMaxSources), 1, 32);
        return orderedSources.slice(0, maxSources);
      }
      _hasActiveMediaContent(state) {
        if (!state?.attributes) {
          return false;
        }
        return Boolean(
          state?.attributes.media_title || state?.attributes.media_artist || state?.attributes.media_album_name || state?.attributes.media_series_title || state?.attributes.media_channel || state?.attributes.media_duration
        );
      }
      _shouldUseIdleLayout(player, state) {
        if (!state) {
          return false;
        }
        if (player?.compact_when_idle === false) {
          return false;
        }
        const stateKey = normalizeTextKey2(state?.state);
        if (this._getPlayerDeviceType(player, state) === "tv" && ["off", "standby", "unavailable", "unknown"].includes(stateKey)) {
          return true;
        }
        if (this._hasActiveMediaContent(state)) {
          return false;
        }
        return ["idle", "off", "standby", "paused", "unknown", "unavailable"].includes(stateKey);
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
        return candidates.some((candidate) => normalizeTextKey2(candidate).includes("music assistant"));
      }
      _getPlayerBrowsePath(player, state) {
        if (player?.browse_path) {
          return mediaText(player.browse_path);
        }
        if (player?.media_browser_path) {
          return mediaText(player.media_browser_path);
        }
        return mediaText(this._isMusicAssistantPlayer(player, state) ? "/media-browser/browser" : "");
      }
      _supportsMediaBrowser(player, state) {
        if (player?.browse_path || player?.media_browser_path) {
          return true;
        }
        const supportedFeatures = Number(state?.attributes?.supported_features || 0);
        return Number.isFinite(supportedFeatures) && (supportedFeatures & MEDIA_PLAYER_FEATURE_BROWSE_MEDIA) !== 0;
      }
      _supportsVolumeControl(state) {
        return typeof state?.attributes.volume_level === "number" && Number.isFinite(state.attributes.volume_level);
      }
      _getPlayerVolumePercent(entityId, state) {
        const draftValue = this._draftVolume.get(entityId);
        if (Number.isFinite(draftValue)) {
          return clamp(Number(draftValue), 0, 100);
        }
        const volume = Number(state?.attributes.volume_level || 0);
        return Number.isFinite(volume) ? clamp(Math.round(volume * 100), 0, 100) : 0;
      }
      _updatePlayerVolumePreview(entityId, value) {
        const numericValue = Number(value);
        if (!Number.isFinite(numericValue)) return;
        const nextValue = clamp(numericValue, 0, 100);
        const normalizedEntityId = escapeSelectorValue(entityId);
        const sliders = this.shadowRoot?.querySelectorAll(
          `.media-player__volume-slider[data-entity="${normalizedEntityId}"]`
        ) || [];
        sliders.forEach((slider) => {
          if (!(slider instanceof HTMLInputElement)) {
            return;
          }
          const valueText = String(nextValue);
          if (slider.value !== valueText) slider.value = valueText;
          if (slider.style.getPropertyValue("--media-volume") !== valueText) slider.style.setProperty("--media-volume", valueText);
          const shell = slider.closest(".media-player__volume-slider-shell");
          if (shell instanceof HTMLElement && shell.style.getPropertyValue("--media-volume") !== valueText) shell.style.setProperty("--media-volume", valueText);
        });
        const volumeButtons = this.shadowRoot?.querySelectorAll(
          `.media-player__volume-button[data-entity="${normalizedEntityId}"][data-media-volume]`
        ) || [];
        volumeButtons.forEach((button) => {
          if (!(button instanceof HTMLElement)) {
            return;
          }
          const volumeText = String(clamp(nextValue / 100, 0, 1));
          if (button.dataset.mediaVolume !== volumeText) button.dataset.mediaVolume = volumeText;
        });
      }
      _clearDraftVolume(entityId) {
        const timerId = this._draftVolumeTimers.get(entityId);
        if (timerId) {
          window.clearTimeout(timerId);
          this._draftVolumeTimers.delete(entityId);
        }
        this._draftVolume.delete(entityId);
      }
      _syncVolumeControlsFromHass(hass = this._hass) {
        if (!this.shadowRoot?.firstChild) {
          return;
        }
        const states = hass?.states || {};
        this._getTrackedEntities().forEach((entityId) => {
          const state = states[entityId];
          if (!state || !this._supportsVolumeControl(state)) {
            return;
          }
          const actualPercent = clamp(Math.round(Number(state?.attributes?.volume_level || 0) * 100), 0, 100);
          const draftValue = this._draftVolume.get(entityId);
          if (typeof draftValue === "number" && Number.isFinite(draftValue) && Math.abs(actualPercent - draftValue) <= 2) {
            this._clearDraftVolume(entityId);
          }
          this._updatePlayerVolumePreview(entityId, this._getPlayerVolumePercent(entityId, state));
        });
      }
      _scheduleDraftVolumeClear(entityId, delay = 1400) {
        const existingTimer = this._draftVolumeTimers.get(entityId);
        if (existingTimer) {
          window.clearTimeout(existingTimer);
          this._draftVolumeTimers.delete(entityId);
        }
        const generation = this._generation;
        const timerId = window.setTimeout(() => {
          if (!this._isCurrent(generation) || this._draftVolumeTimers.get(entityId) !== timerId) return;
          this._clearDraftVolume(entityId);
          this._syncVolumeControlsFromHass(this._hass);
        }, delay);
        this._draftVolumeTimers.set(entityId, timerId);
      }
      async _stepPlayerVolumeToTarget(entityId, targetPercent) {
        const hass = this._hass;
        if (!hass || !entityId || !Number.isFinite(targetPercent) || !this.isConnected) return;
        const generation = this._generation;
        const token = /* @__PURE__ */ Symbol();
        this._volumeSteps.set(entityId, token);
        const current = Number(hass.states[entityId]?.attributes.volume_level || 0);
        if (!Number.isFinite(current)) {
          this._volumeSteps.delete(entityId);
          return;
        }
        const delta = clamp(targetPercent, 0, 100) - clamp(Math.round(current * 100), 0, 100);
        const currentWork = () => this._isCurrent(generation) && this._volumeSteps.get(entityId) === token;
        try {
          if (Math.abs(delta) >= 3) {
            for (let index = 0; index < clamp(Math.round(Math.abs(delta) / 6), 1, 12); index += 1) {
              if (!currentWork()) return;
              await requestHassService(this, hass, "media_player", delta > 0 ? "volume_up" : "volume_down", { entity_id: entityId });
              if (!currentWork()) return;
              await new Promise((resolve) => {
                const timer = window.setTimeout(() => {
                  this._volumeWaits.delete(timer);
                  resolve();
                }, 90);
                this._volumeWaits.set(timer, resolve);
              });
            }
          }
        } catch (error) {
          console.warn("Nodalia Media Player: volume step failed", error);
        } finally {
          if (currentWork()) {
            this._volumeSteps.delete(entityId);
            this._scheduleDraftVolumeClear(entityId, 1800);
          }
        }
      }
      _commitPlayerVolume(entityId, value) {
        const nextValue = Number(value);
        if (!this._hass || !entityId || !Number.isFinite(nextValue) || !this.isConnected) return;
        const player = this._findPlayerConfig(entityId) || { entity: entityId };
        this._scheduleDraftVolumeClear(entityId);
        if (this._getPlayerDeviceType(player, this._hass.states[entityId]) === "tv") {
          void this._stepPlayerVolumeToTarget(entityId, clamp(Math.round(nextValue), 0, 100));
        } else this._callInternalMediaService("volume_set", { entity_id: entityId, volume_level: clamp(nextValue / 100, 0, 1) });
      }
      _getPlayerChips(player, state, progress, title, subtitle) {
        const chips = [];
        const seen = /* @__PURE__ */ new Set();
        const titleKey = normalizeTextKey2(title);
        const subtitleKey = normalizeTextKey2(subtitle);
        const addChip = (label, tone = "default") => {
          const text = String(label || "").trim();
          if (!text) {
            return;
          }
          const key = normalizeTextKey2(text);
          if (!key || key === titleKey || key === subtitleKey || seen.has(key)) {
            return;
          }
          seen.add(key);
          chips.push({ label: text, tone });
        };
        addChip(this._getPlayerSourceLabel(state), "source");
        if (progress) {
          addChip(`${formatDuration(progress.position)} / ${formatDuration(progress.duration)}`, "time");
        }
        return chips.slice(0, 4);
      }
      _getTvPlayerChips(player, state, progress, title, subtitle, _sourceOptions = []) {
        const chips = [];
        const seen = /* @__PURE__ */ new Set();
        const titleKey = normalizeTextKey2(title);
        const subtitleKey = normalizeTextKey2(subtitle);
        const addChip = (label, tone = "default") => {
          const text = String(label || "").trim();
          if (!text) {
            return;
          }
          const key = normalizeTextKey2(text);
          if (!key || key === titleKey || key === subtitleKey || seen.has(key)) {
            return;
          }
          seen.add(key);
          chips.push({ label: text, tone });
        };
        if (progress) {
          addChip(`${formatDuration(progress.position)} / ${formatDuration(progress.duration)}`, "time");
        }
        return chips.slice(0, 3);
      }
      _syncTicker(players) {
        if (!this.isConnected) {
          if (this._mediaTicker) {
            window.clearInterval(this._mediaTicker);
            this._mediaTicker = null;
          }
          return;
        }
        if (typeof document !== "undefined" && document.hidden) {
          if (this._mediaTicker) {
            window.clearInterval(this._mediaTicker);
            this._mediaTicker = null;
          }
          return;
        }
        if (this._mediaBrowserState) {
          if (this._mediaTicker) {
            window.clearInterval(this._mediaTicker);
            this._mediaTicker = null;
          }
          return;
        }
        const shouldTick = players.some((player) => {
          const state = this._hass?.states?.[player.entity];
          const progress = state ? this._getPlayerProgress(state) : null;
          return state?.state === "playing" && progress;
        });
        if (shouldTick && !this._mediaTicker) {
          const generation = this._generation;
          this._mediaTicker = window.setInterval(() => {
            if (!this._isCurrent(generation)) return;
            if (typeof document !== "undefined" && document.hidden) {
              return;
            }
            if (this._activeSliderDrag || this._activeProgressDrag) {
              this._pendingRenderAfterDrag = true;
              return;
            }
            const updated = this._updateProgressTick(this._getVisiblePlayers());
            if (!updated && this.isConnected) {
              this._progressTickMisses = (this._progressTickMisses || 0) + 1;
              if (this._progressTickMisses >= 3) {
                this._progressTickMisses = 0;
                this._render();
              }
            } else {
              this._progressTickMisses = 0;
            }
          }, 1e3);
          return;
        }
        if (!shouldTick && this._mediaTicker) {
          window.clearInterval(this._mediaTicker);
          this._mediaTicker = null;
        }
      }
      _onVisibilityChange() {
        if (typeof document !== "undefined" && document.hidden) {
          this._cancelDrag();
          if (this._mediaTicker) {
            window.clearInterval(this._mediaTicker);
            this._mediaTicker = null;
          }
          return;
        }
        this._render();
      }
      _updateProgressTick(players) {
        if (!this.shadowRoot || !Array.isArray(players) || players.length === 0) {
          return false;
        }
        const activeIndex = this._resolveActivePlayerIndex(players);
        const player = players[activeIndex];
        if (!player?.entity) {
          return false;
        }
        const state = this._hass?.states?.[player.entity];
        const progress = state ? this._getPlayerProgress(state) : null;
        if (!progress) {
          return false;
        }
        const card = this.shadowRoot.querySelector(
          `.media-player-card[data-media-card-index="${activeIndex}"]`
        );
        if (!card) {
          return false;
        }
        let updated = false;
        const fill = card.querySelector(".media-player__progress-fill");
        if (fill instanceof HTMLElement && this._activeProgressDrag?.entityId !== player.entity) {
          const width = `${progress.percent}%`;
          if (fill.style.width !== width) fill.style.width = width;
          updated = true;
        }
        const progressNode = card.querySelector("[data-media-progress]");
        if (progressNode instanceof HTMLElement && this._activeProgressDrag?.entityId !== player.entity) {
          const value = String(progressNode.dataset.mediaProgress === "seek" ? progress.position : progress.percent);
          if (progressNode.getAttribute("aria-valuenow") !== value) progressNode.setAttribute("aria-valuenow", value);
        }
        const timeChip = card.querySelector(".media-player__chip--time");
        if (timeChip) {
          const text = `${formatDuration(progress.position)} / ${formatDuration(progress.duration)}`;
          if (timeChip.textContent?.trim() !== text) timeChip.textContent = text;
          updated = true;
        }
        return updated;
      }
      _callInternalMediaService(service, data = {}) {
        if (!this._hass || !service) {
          return;
        }
        invokeHassService(this, this._hass, "media_player", service, data);
      }
      _callService(action) {
        if (!this._hass || !action?.service) {
          return;
        }
        if (!this._isServiceAllowed(action.service)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Media Player", action.service);
          return;
        }
        const [domain, service] = String(action.service).split(".");
        if (!domain || !service) {
          return;
        }
        let payload = action.service_data ?? action.data ?? {};
        if (typeof payload === "string") {
          try {
            const parsed = JSON.parse(payload);
            payload = isObject(parsed) ? parsed : {};
          } catch (_error) {
            payload = {};
          }
        }
        if (!isObject(payload)) {
          payload = {};
        }
        invokeHassService(this, this._hass, domain, service, mediaRecord(payload), isObject(action.target) ? action.target : null);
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
      _runActionDefinition(action, fallbackEntityId = "") {
        if (!action || action.action === "none") {
          return;
        }
        switch (action.action) {
          case "more-info": {
            const entityId = typeof action.entity === "string" ? action.entity || fallbackEntityId : fallbackEntityId;
            if (entityId) {
              fireEvent(this, "hass-more-info", { entityId });
            }
            break;
          }
          case "navigate": {
            const path = window.NodaliaUtils?.sanitizeActionUrl(action.navigation_path, { allowRelative: true }) || "";
            if (path && !/^https?:\/\//i.test(path)) {
              window.history.pushState(null, "", path);
              window.dispatchEvent(new Event("location-changed"));
            }
            break;
          }
          case "url": {
            const url = window.NodaliaUtils?.sanitizeActionUrl(action.url_path || action.url, { allowRelative: true }) || "";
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
          default:
            break;
        }
      }
      _getPlayerPowerAction(player, currentState) {
        const stateKey = normalizeTextKey2(currentState);
        if (["unavailable", "unknown"].includes(stateKey) && mediaRecord(player.power_action_unavailable).action && mediaRecord(player.power_action_unavailable).action !== "default") {
          return mediaRecord(player.power_action_unavailable);
        }
        if (["off", "standby"].includes(stateKey) && mediaRecord(player.power_action_off).action && mediaRecord(player.power_action_off).action !== "default") {
          return mediaRecord(player.power_action_off);
        }
        if (mediaRecord(player.power_action_on).action && mediaRecord(player.power_action_on).action !== "default") {
          return mediaRecord(player.power_action_on);
        }
        return null;
      }
      _runPlayerAction(player, defaultAction = null) {
        this._runActionDefinition(isObject(player.tap_action) ? player.tap_action : defaultAction, player.entity);
      }
      _handleMediaControl(control, entityId, options = {}) {
        if (!this._hass || !entityId || !this.isConnected) {
          return;
        }
        switch (control) {
          case "power-toggle": {
            const player = this._findPlayerConfig(entityId) || { entity: entityId };
            const currentState = String(options.state || this._hass?.states?.[entityId]?.state || "");
            this._tvSourcePickerEntity = null;
            this._tvVolumePickerEntity = null;
            this._tvSourcePanelAnimatingEntity = null;
            this._tvVolumePanelAnimatingEntity = null;
            const customAction = this._getPlayerPowerAction(player, currentState);
            if (customAction) {
              this._runActionDefinition(customAction, entityId);
              break;
            }
            const service = ["off", "standby", "unavailable", "unknown"].includes(normalizeTextKey2(currentState)) ? "turn_on" : "turn_off";
            this._callInternalMediaService(service, { entity_id: entityId });
            break;
          }
          case "play":
            this._callInternalMediaService("media_play", { entity_id: entityId });
            break;
          case "stop":
            this._callInternalMediaService("media_stop", { entity_id: entityId });
            break;
          case "previous":
            this._callInternalMediaService("media_previous_track", { entity_id: entityId });
            break;
          case "next":
            this._callInternalMediaService("media_next_track", { entity_id: entityId });
            break;
          case "play-pause":
            this._callInternalMediaService("media_play_pause", { entity_id: entityId });
            break;
          case "volume-down": {
            const currentVolume = typeof options.volume === "number" && Number.isFinite(options.volume) ? options.volume : 0;
            const nextVolumeLevel = clamp(currentVolume - 0.08, 0, 1);
            this._draftVolume.set(entityId, Math.round(nextVolumeLevel * 100));
            this._updatePlayerVolumePreview(entityId, nextVolumeLevel * 100);
            this._scheduleDraftVolumeClear(entityId);
            this._callInternalMediaService("volume_set", {
              entity_id: entityId,
              volume_level: nextVolumeLevel
            });
            break;
          }
          case "volume-down-step":
            this._callInternalMediaService("volume_down", { entity_id: entityId });
            break;
          case "volume-up": {
            const currentVolume = typeof options.volume === "number" && Number.isFinite(options.volume) ? options.volume : 0;
            const nextVolumeLevel = clamp(currentVolume + 0.08, 0, 1);
            this._draftVolume.set(entityId, Math.round(nextVolumeLevel * 100));
            this._updatePlayerVolumePreview(entityId, nextVolumeLevel * 100);
            this._scheduleDraftVolumeClear(entityId);
            this._callInternalMediaService("volume_set", {
              entity_id: entityId,
              volume_level: nextVolumeLevel
            });
            break;
          }
          case "volume-up-step":
            this._callInternalMediaService("volume_up", { entity_id: entityId });
            break;
          case "select-source":
            if (options.source) {
              this._callInternalMediaService("select_source", {
                entity_id: entityId,
                source: options.source
              });
              if (this._tvSourcePickerEntity === entityId) {
                this._tvSourcePickerEntity = null;
                this._tvVolumePickerEntity = null;
                this._tvSourcePanelAnimatingEntity = null;
                this._tvVolumePanelAnimatingEntity = null;
                this._render();
              }
            }
            break;
          case "toggle-source-panel": {
            const willOpen = this._tvSourcePickerEntity !== entityId;
            this._tvVolumePickerEntity = null;
            this._tvVolumePanelAnimatingEntity = null;
            this._tvSourcePickerEntity = willOpen ? entityId : null;
            this._tvSourcePanelAnimatingEntity = willOpen ? entityId : null;
            this._render();
            break;
          }
          case "toggle-volume-panel": {
            const willOpen = this._tvVolumePickerEntity !== entityId;
            this._tvSourcePickerEntity = null;
            this._tvSourcePanelAnimatingEntity = null;
            this._tvVolumePickerEntity = willOpen ? entityId : null;
            this._tvVolumePanelAnimatingEntity = willOpen ? entityId : null;
            this._render();
            break;
          }
          case "browse-media":
            void this._openMediaBrowser(entityId, options.path || "");
            break;
          default:
            break;
        }
      }
      _onShadowInput(event) {
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.mediaSlider));
        if (!slider) {
          return;
        }
        event.stopPropagation();
        if (this._activeSliderDrag?.slider === slider) {
          return;
        }
        if (slider.dataset.mediaSlider === "volume") {
          const numericValue = Number(slider.value);
          if (!slider.dataset.entity || !Number.isFinite(numericValue)) return;
          const nextValue = clamp(numericValue, 0, 100);
          this._draftVolume.set(slider.dataset.entity || "", nextValue);
          this._updatePlayerVolumePreview(slider.dataset.entity || "", nextValue);
        }
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        const path = event.composedPath();
        const progress = path.find((node) => node instanceof HTMLElement && Boolean(node.dataset.mediaProgress));
        if (progress && !this._activeProgressDrag && !this._activeSliderDrag && (typeof event.button !== "number" || event.button === 0)) {
          this._startProgressDrag(progress, event.clientX, event, event.pointerId);
          return;
        }
        const slider = path.find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.mediaSlider)
        );
        if (this._activeSliderDrag || this._activeProgressDrag || !slider || typeof event.button === "number" && event.button !== 0) {
          return;
        }
        this._startSliderDrag(slider, event.clientX, event, event.pointerId);
      }
      _startSliderDrag(slider, clientX, event = null, pointerId = null) {
        if (!slider.dataset.entity || !this.isConnected || !Number.isFinite(clientX)) return;
        this._activeSliderDrag = {
          pointerId,
          slider,
          geometry: getSliderDragGeometry(slider)
        };
        this._attachWindowDragListeners();
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        const nextValue = getRangeValueFromGeometry(this._activeSliderDrag.geometry, slider.value, clientX);
        slider.value = String(nextValue);
        if (slider.dataset.mediaSlider === "volume") {
          this._draftVolume.set(slider.dataset.entity || "", nextValue);
          this._updatePlayerVolumePreview(slider.dataset.entity || "", nextValue);
        }
      }
      _queueSliderDragUpdate(slider, clientX) {
        const nextValue = getRangeValueFromGeometry(this._activeSliderDrag?.geometry, slider.value, clientX);
        slider.value = String(nextValue);
        if (slider.dataset.mediaSlider === "volume") {
          this._draftVolume.set(slider.dataset.entity || "", nextValue);
          this._updatePlayerVolumePreview(slider.dataset.entity || "", nextValue);
        }
      }
      _commitSliderDrag(clientX, event = null, _pointerId = null) {
        const drag = this._activeSliderDrag;
        if (!drag) {
          return;
        }
        if (event) {
          event.preventDefault();
        }
        const nextValue = getRangeValueFromGeometry(drag.geometry, drag.slider.value, clientX);
        drag.slider.value = String(nextValue);
        this._skipNextSliderChange = drag.slider;
        if (drag.slider.dataset.mediaSlider === "volume") {
          this._triggerHaptic("selection");
          this._draftVolume.set(drag.slider.dataset.entity || "", nextValue);
          this._updatePlayerVolumePreview(drag.slider.dataset.entity || "", nextValue);
          this._commitPlayerVolume(drag.slider.dataset.entity || "", nextValue);
        }
        this._activeSliderDrag = null;
        this._detachWindowDragListeners();
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
      _onShadowMouseDown(event) {
        if (!(event instanceof MouseEvent)) return;
        const slider = event.composedPath().find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.mediaSlider)
        );
        if (this._activeSliderDrag || !slider || event.button !== 0) {
          return;
        }
        this._startSliderDrag(slider, event.clientX, event);
      }
      _onShadowTouchStart(event) {
        if (!(event instanceof TouchEvent)) return;
        const slider = event.composedPath().find(
          (node) => node instanceof HTMLInputElement && node.type === "range" && Boolean(node.dataset.mediaSlider)
        );
        if (this._activeSliderDrag || !slider || !event.touches[0]) {
          return;
        }
        this._startSliderDrag(slider, event.touches[0]?.clientX ?? 0, event);
      }
      _onWindowPointerMove(event) {
        if (this._activeProgressDrag && this._activeProgressDrag.pointerId === event.pointerId) {
          event.preventDefault();
          this._moveProgressDrag(event.clientX);
          return;
        }
        const drag = this._activeSliderDrag;
        if (!drag || !Object.is(drag.pointerId, event.pointerId)) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(drag.slider, event.clientX);
      }
      _onWindowPointerUp(event) {
        if (this._activeProgressDrag && this._activeProgressDrag.pointerId === event.pointerId) {
          this._commitProgressDrag();
          return;
        }
        const drag = this._activeSliderDrag;
        if (!drag || !Object.is(drag.pointerId, event.pointerId)) {
          return;
        }
        this._commitSliderDrag(event.clientX, event, event.pointerId);
      }
      _onWindowMouseMove(event) {
        if (this._activeProgressDrag) {
          event.preventDefault();
          this._moveProgressDrag(event.clientX);
          return;
        }
        if (!this._activeSliderDrag || typeof event.buttons === "number" && (event.buttons & 1) === 0) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(this._activeSliderDrag.slider, event.clientX);
      }
      _onWindowMouseUp(event) {
        if (this._activeProgressDrag) {
          this._commitProgressDrag();
          return;
        }
        if (!this._activeSliderDrag) {
          return;
        }
        this._commitSliderDrag(event.clientX, event);
      }
      _onWindowTouchMove(event) {
        if (!this._activeSliderDrag || !event.touches[0]) {
          return;
        }
        event.preventDefault();
        this._queueSliderDragUpdate(this._activeSliderDrag.slider, event.touches[0]?.clientX ?? 0);
      }
      _onWindowTouchStartCapture(event) {
        const drag = this._activeSliderDrag;
        if (!drag) {
          return;
        }
        const path = typeof event.composedPath === "function" ? event.composedPath() : [];
        if (path.includes(drag.slider)) {
          return;
        }
        this._cancelDrag();
      }
      _onWindowTouchEnd(event) {
        if (!this._activeSliderDrag) {
          return;
        }
        const clientX = event.changedTouches?.[0]?.clientX;
        if (typeof clientX !== "number" || !Number.isFinite(clientX)) {
          this._activeSliderDrag = null;
          this._detachWindowDragListeners();
          if (this._pendingRenderAfterDrag) {
            this._pendingRenderAfterDrag = false;
            this._render();
          }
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
        window.addEventListener("pointercancel", this._onWindowCancel);
        window.addEventListener("mousemove", this._onWindowMouseMove);
        window.addEventListener("mouseup", this._onWindowMouseUp);
        if (!(typeof PointerEvent !== "undefined")) {
          window.addEventListener("touchstart", this._onWindowTouchStartCapture, { passive: true, capture: true });
          window.addEventListener("touchmove", this._onWindowTouchMove, { passive: false });
          window.addEventListener("touchend", this._onWindowTouchEnd, { passive: false });
          window.addEventListener("touchcancel", this._onWindowCancel, { passive: false });
        }
      }
      _detachWindowDragListeners() {
        if (!this._dragWindowListenersAttached) {
          return;
        }
        this._dragWindowListenersAttached = false;
        window.removeEventListener("pointermove", this._onWindowPointerMove);
        window.removeEventListener("pointerup", this._onWindowPointerUp);
        window.removeEventListener("pointercancel", this._onWindowCancel);
        window.removeEventListener("mousemove", this._onWindowMouseMove);
        window.removeEventListener("mouseup", this._onWindowMouseUp);
        if (!(typeof PointerEvent !== "undefined")) {
          window.removeEventListener("touchstart", this._onWindowTouchStartCapture, true);
          window.removeEventListener("touchmove", this._onWindowTouchMove);
          window.removeEventListener("touchend", this._onWindowTouchEnd);
          window.removeEventListener("touchcancel", this._onWindowCancel);
        }
      }
      _onShadowChange(event) {
        const slider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.mediaSlider));
        if (!slider) {
          return;
        }
        event.stopPropagation();
        if (this._skipNextSliderChange === slider) {
          this._skipNextSliderChange = null;
          return;
        }
        this._triggerHaptic("selection");
        if (slider.dataset.mediaSlider === "volume") {
          const numericValue = Number(slider.value);
          if (!slider.dataset.entity || !Number.isFinite(numericValue)) return;
          const nextValue = clamp(numericValue, 0, 100);
          this._draftVolume.set(slider.dataset.entity || "", nextValue);
          this._commitPlayerVolume(slider.dataset.entity || "", nextValue);
        }
      }
      _onWindowCancel() {
        this._cancelDrag();
      }
      _cancelDrag(shouldRender = true) {
        const entityId = this._activeSliderDrag?.slider.dataset.entity;
        if (entityId) this._clearDraftVolume(entityId);
        this._activeSliderDrag = this._activeProgressDrag = null;
        this._skipNextSliderChange = null;
        this._detachWindowDragListeners();
        const pending = this._pendingRenderAfterDrag;
        this._pendingRenderAfterDrag = false;
        if (shouldRender && this.isConnected) {
          if (pending) this._render();
          else {
            this._syncVolumeControlsFromHass();
            this._updateProgressTick(this._getVisiblePlayers());
          }
        }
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
        if (!isObject(item)) return null;
        return {
          title: mediaText(item.title || item.name || "Elemento"),
          media_class: mediaText(item.media_class),
          media_content_id: mediaText(item.media_content_id),
          media_content_type: mediaText(item.media_content_type),
          can_play: item.can_play === true,
          can_expand: item.can_expand === true,
          thumbnail: mediaText(item.thumbnail || item.thumbnail_url),
          children: Array.isArray(item.children) ? item.children.map((child) => this._normalizeMediaBrowserItem(child)).filter((child) => child !== null) : []
        };
      }
      _normalizeMediaBrowserNode(result, entityId) {
        let node = mediaRecord(result);
        if (isObject(node.result)) node = node.result;
        if (isObject(node[entityId])) node = node[entityId];
        return this._normalizeMediaBrowserItem(node);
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
      _closeMediaBrowser(shouldRender = true) {
        if (!this._mediaBrowserState) {
          return;
        }
        this._mediaBrowserState = null;
        this._mediaBrowserScrollPositions.clear();
        this._mediaBrowserRequestToken += 1;
        if (shouldRender) {
          this._render();
        }
      }
      async _openMediaBrowser(entityId, fallbackPath = "") {
        if (!entityId) {
          return;
        }
        const generation = this._generation;
        const playerConfig = this._findPlayerConfig(entityId) || { entity: entityId };
        const playerState = this._hass?.states?.[entityId];
        const isMusicAssistant = this._isMusicAssistantPlayer(playerConfig, playerState);
        const isTvPlayer = this._getPlayerDeviceType(playerConfig, playerState) === "tv";
        const token = this._mediaBrowserRequestToken + 1;
        this._mediaBrowserRequestToken = token;
        this._mediaBrowserState = {
          entityId,
          fallbackPath,
          browserLabel: isMusicAssistant ? "Music Assistant" : this._getPlayerLabel(playerConfig, playerState),
          isMusicAssistant,
          isTvPlayer,
          animateIn: true,
          loading: true,
          error: "",
          stack: []
        };
        const initialState = this._mediaBrowserState;
        this._render();
        try {
          const rootNode = await this._fetchMediaBrowserNode(entityId);
          if (this._mediaBrowserRequestToken !== token || !this._isCurrent(generation)) {
            return;
          }
          if (!rootNode) {
            throw new Error("Empty media browser response");
          }
          this._mediaBrowserState = {
            ...initialState,
            loading: false,
            error: "",
            stack: [rootNode]
          };
          this._render();
        } catch (_error) {
          if (this._mediaBrowserRequestToken !== token || !this._isCurrent(generation)) {
            return;
          }
          const safeFallbackPath = window.NodaliaUtils?.sanitizeActionUrl(fallbackPath, { allowRelative: true }) || "";
          if (safeFallbackPath && !/^https?:\/\//i.test(safeFallbackPath)) {
            this._mediaBrowserState = null;
            window.history.pushState(null, "", safeFallbackPath);
            window.dispatchEvent(new Event("location-changed"));
            return;
          }
          this._mediaBrowserState = {
            ...initialState,
            loading: false,
            error: this._mediaBrowserState?.isTvPlayer ? "Este dispositivo no expone medios compatibles." : "No se pudieron cargar los medios.",
            stack: []
          };
          this._render();
        }
      }
      async _browseMediaBrowserItem(mediaContentType, mediaContentId) {
        if (!this._mediaBrowserState?.entityId) {
          return;
        }
        const generation = this._generation;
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
          if (this._mediaBrowserRequestToken !== token || !this._isCurrent(generation)) {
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
          if (this._mediaBrowserRequestToken !== token || !this._isCurrent(generation)) {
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
        this._mediaBrowserRequestToken += 1;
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
        this._callInternalMediaService("play_media", {
          entity_id: entityId,
          media_content_id: mediaContentId,
          media_content_type: mediaContentType
        });
        this._closeMediaBrowser();
      }
      _getMusicAssistantDirectoryIcon(item) {
        const haystack = normalizeTextKey2([
          item?.title,
          item?.media_content_type,
          item?.media_content_id
        ].filter(Boolean).join(" "));
        const match = MUSIC_ASSISTANT_DIRECTORY_ICON_RULES.find(
          (rule) => rule.patterns.some((pattern) => haystack.includes(pattern))
        );
        return match?.icon || "";
      }
      _getMediaBrowserDisplayTitle(value) {
        const label = typeof value === "string" ? value : mediaRecord(value).title;
        const fallback = String(label || "").trim();
        const lang = window.NodaliaI18n?.resolveLanguage?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const dict = mediaRecord(window.NodaliaI18n?.strings?.(lang)?.navigationMusicAssist);
        const enDict = mediaRecord(window.NodaliaI18n?.strings?.("en")?.navigationMusicAssist);
        if (!fallback) {
          return mediaText(dict.browseFallback || enDict.browseFallback || "Item");
        }
        if (!this._mediaBrowserState?.isMusicAssistant) {
          return fallback;
        }
        const key = normalizeTextKey2(fallback);
        return mediaText(dict[key] || enDict[key] || fallback);
      }
      _getMediaBrowserViewKey(state = this._mediaBrowserState) {
        const currentNode = state?.stack?.[state.stack.length - 1];
        if (!currentNode) {
          return "";
        }
        return [
          state?.entityId || "",
          currentNode.media_content_type || "",
          currentNode.media_content_id || "",
          currentNode.title || ""
        ].join("::");
      }
      _captureMediaBrowserScrollState() {
        if (!this.shadowRoot || !this._mediaBrowserState) {
          return;
        }
        const list = this.shadowRoot.querySelector(".media-browser__list");
        if (!(list instanceof HTMLElement)) {
          return;
        }
        const viewKey = this._getMediaBrowserViewKey();
        if (!viewKey) {
          return;
        }
        this._mediaBrowserScrollPositions.set(viewKey, list.scrollTop);
        while (this._mediaBrowserScrollPositions.size > 64) {
          const oldest = this._mediaBrowserScrollPositions.keys().next().value;
          if (oldest === void 0) break;
          this._mediaBrowserScrollPositions.delete(oldest);
        }
      }
      _restoreMediaBrowserScrollState() {
        if (!this.shadowRoot || !this._mediaBrowserState) {
          return;
        }
        const list = this.shadowRoot.querySelector(".media-browser__list");
        if (!(list instanceof HTMLElement)) {
          return;
        }
        const viewKey = this._getMediaBrowserViewKey();
        if (!viewKey) {
          return;
        }
        const savedScrollTop = this._mediaBrowserScrollPositions.get(viewKey);
        if (typeof savedScrollTop !== "number") {
          return;
        }
        list.scrollTop = savedScrollTop;
      }
      _captureTvPanelScrollState() {
        if (!this.shadowRoot || !this._tvSourcePickerEntity) {
          return;
        }
        const panel = this.shadowRoot.querySelector(".media-player__tv-source-panel");
        if (!(panel instanceof HTMLElement)) {
          return;
        }
        this._tvPanelScrollPositions.set(this._tvSourcePickerEntity, panel.scrollTop);
      }
      _restoreTvPanelScrollState() {
        if (!this.shadowRoot || !this._tvSourcePickerEntity) {
          return;
        }
        const panel = this.shadowRoot.querySelector(".media-player__tv-source-panel");
        if (!(panel instanceof HTMLElement)) {
          return;
        }
        const savedScrollTop = this._tvPanelScrollPositions.get(this._tvSourcePickerEntity);
        if (typeof savedScrollTop !== "number") {
          return;
        }
        panel.scrollTop = savedScrollTop;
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
      _shouldFilterTvBrowserItems() {
        return Boolean(
          this._mediaBrowserState?.isTvPlayer && Array.isArray(this._mediaBrowserState?.stack) && this._mediaBrowserState.stack.length <= 1
        );
      }
      _shouldHideMediaBrowserItem(item) {
        if (!this._shouldFilterMusicAssistantBrowserItems() && !this._shouldFilterTvBrowserItems() || !item) {
          return false;
        }
        const haystack = normalizeTextKey2([
          item.title,
          item.media_class,
          item.media_content_type,
          item.media_content_id
        ].filter(Boolean).join(" "));
        return MUSIC_ASSISTANT_BROWSER_EXCLUDE_PATTERNS.some((pattern) => haystack.includes(pattern));
      }
      _onShadowClick(event) {
        const mediaSlider = event.composedPath().find((node) => node instanceof HTMLInputElement && Boolean(node.dataset.mediaSlider));
        if (mediaSlider) {
          event.stopPropagation();
          return;
        }
        const mediaControlButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.mediaControl));
        if (mediaControlButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          this._triggerButtonBounce(mediaControlButton);
          this._handleMediaControl(mediaControlButton.dataset.mediaControl, mediaControlButton.dataset.entity, {
            path: mediaControlButton.dataset.mediaPath,
            source: mediaControlButton.dataset.mediaSource,
            state: mediaControlButton.dataset.mediaState,
            volume: Number(mediaControlButton.dataset.mediaVolume)
          });
          return;
        }
        const mediaArtwork = event.composedPath().find((node) => node instanceof HTMLElement && node.classList?.contains("media-player__artwork"));
        if (mediaArtwork) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        const mediaDotButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaIndex !== void 0);
        if (mediaDotButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          this._triggerButtonBounce(mediaDotButton);
          const visiblePlayers = this._getVisiblePlayers();
          this._activePlayerIndex = clamp(Number(mediaDotButton.dataset.mediaIndex), 0, visiblePlayers.length - 1);
          this._activePlayerEntity = String(visiblePlayers[this._activePlayerIndex]?.entity || "");
          this._cancelDrag(false);
          this._closeMediaBrowser(false);
          this._animateContentOnNextRender = true;
          this._render();
          return;
        }
        const mediaBrowserCloseButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaBrowserClose === "true");
        if (mediaBrowserCloseButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerButtonBounce(mediaBrowserCloseButton);
          this._closeMediaBrowser();
          return;
        }
        const mediaBrowserBackButton = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaBrowserBack === "true");
        if (mediaBrowserBackButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerButtonBounce(mediaBrowserBackButton);
          this._goBackMediaBrowser();
          return;
        }
        const mediaBrowserActionButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.mediaBrowserAction));
        if (mediaBrowserActionButton) {
          event.preventDefault();
          event.stopPropagation();
          this._triggerHaptic();
          this._triggerButtonBounce(mediaBrowserActionButton);
          const action = mediaBrowserActionButton.dataset.mediaBrowserAction;
          const mediaContentType = mediaBrowserActionButton.dataset.mediaContentType || "";
          const mediaContentId = mediaBrowserActionButton.dataset.mediaContentId || "";
          if (action === "browse") {
            void this._browseMediaBrowserItem(mediaContentType, mediaContentId);
            return;
          }
          if (action === "play") {
            this._playMediaBrowserItem(mediaContentType, mediaContentId);
          }
          return;
        }
        const mediaCard = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.mediaCardIndex !== void 0);
        if (mediaCard) {
          const visiblePlayers = this._getVisiblePlayers();
          const player = visiblePlayers[Number(mediaCard.dataset.mediaCardIndex)];
          if (player) {
            event.preventDefault();
            event.stopPropagation();
            this._triggerHaptic();
            this._runPlayerAction(player, {
              action: "more-info",
              entity: player.entity
            });
          }
        }
      }
      _mediaPlayerCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = mediaRecord(window.NodaliaI18n?.strings?.(lang)?.mediaPlayerCard);
        const enPack = mediaRecord(window.NodaliaI18n?.strings?.("en")?.mediaPlayerCard);
        const raw = pack?.[key] ?? enPack?.[key];
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _commonAria(key, fallback = "") {
        return window.NodaliaI18n?.translateCommonAria?.(this._hass, this._config?.language ?? "auto", key, fallback) || fallback;
      }
      _mediaBrowserUi(key, fallback = "", values = {}) {
        return window.NodaliaI18n?.translateMediaBrowserUi?.(this._hass, this._config?.language ?? "auto", key, fallback, values) || fallback;
      }
      _mediaPlayerAria(key, fallback = "", values = {}) {
        return window.NodaliaI18n?.translateMediaPlayerAria?.(this._hass, this._config?.language ?? "auto", key, fallback, values) || fallback;
      }
      _renderEmptyState() {
        const title = escapeHtml(this._mediaPlayerCardUi("emptyTitle", "Nodalia Media Player"));
        const body = escapeHtml(
          this._mediaPlayerCardUi("emptyBody", "Set `entity` or `players` to show a player.")
        );
        return `
      <ha-card class="empty-card">
        <div class="empty-card__title">${title}</div>
        <div class="empty-card__text">${body}</div>
      </ha-card>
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
          const itemThumbnail = this._resolveMediaUrl(item.thumbnail || "", {
            cacheToken: item.media_content_id || itemTitle
          });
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
                          ${itemThumbnail ? `<img src="${escapeHtml(itemThumbnail)}" alt="${escapeHtml(itemTitle)}" />` : `<ha-icon icon="${escapeHtml(itemIcon)}"></ha-icon>`}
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
        const mediaBrowserBackdropClasses = [
          "media-browser-backdrop",
          this._mediaBrowserState?.animateIn === true ? "media-browser-backdrop--entering" : ""
        ].filter(Boolean).join(" ");
        const mediaBrowserPanelClasses = [
          "media-browser-panel",
          this._mediaBrowserState?.animateIn === true ? "media-browser-panel--entering" : ""
        ].filter(Boolean).join(" ");
        return `
      <div class="${mediaBrowserBackdropClasses}" data-media-browser-close="true"></div>
      <div class="${mediaBrowserPanelClasses}" role="dialog" aria-modal="true" aria-label="${escapeHtml(this._mediaBrowserUi("dialog", "Media browser"))}">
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
            <div class="media-browser__eyebrow">${escapeHtml(this._mediaBrowserState?.browserLabel || this._mediaBrowserUi("eyebrow", "Media Browser"))}</div>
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
      _renderPlayerCard(players, { animateEntrance = false } = {}) {
        if (!players.length) {
          return {
            markup: "",
            animateEntranceApplied: false
          };
        }
        this._resolveActivePlayerIndex(players);
        const player = players[this._activePlayerIndex];
        const state = this._hass?.states?.[player?.entity || ""];
        if (!player || !state) {
          return {
            markup: "",
            animateEntranceApplied: false
          };
        }
        players.forEach((visiblePlayer, index) => {
          const visibleState = this._hass?.states?.[visiblePlayer.entity];
          if (!visibleState || index === this._activePlayerIndex) {
            return;
          }
          const visibleArtwork = this._getPlayerArtwork(visiblePlayer, visibleState);
          if (!visibleArtwork) {
            return;
          }
          this._ensureArtworkReady(visiblePlayer.entity, visibleArtwork);
        });
        const desiredArtwork = this._getPlayerArtwork(player, state);
        const cachedPalette = getCachedArtworkPalette(desiredArtwork || "");
        const artworkReady = !desiredArtwork || Boolean(cachedPalette) || this._ensureArtworkReady(player.entity, desiredArtwork, {
          rerenderOnReady: true
        });
        const artwork = cachedPalette ? desiredArtwork : this._getRenderableArtwork(player.entity, desiredArtwork || null);
        const backgroundArtwork = artwork || desiredArtwork || "";
        const renderAnimateEntrance = animateEntrance && artworkReady;
        const safeArtwork = artwork ? escapeHtml(artwork) : "";
        const deviceType = this._getPlayerDeviceType(player, state);
        const isTvPlayer = deviceType === "tv";
        const playerLabel = this._getPlayerLabel(player, state);
        const sourceLabel = this._getPlayerSourceLabel(state);
        const tvWithoutContent = isTvPlayer && ["idle", "off", "standby", "unavailable", "unknown"].includes(normalizeTextKey2(state.state));
        const tvContentTitle = isTvPlayer && !tvWithoutContent ? this._getTvContentTitle(player, state) : "";
        const title = isTvPlayer ? tvContentTitle || playerLabel || mediaText(player.entity) : this._getPlayerTitle(player, state);
        const subtitle = isTvPlayer ? "" : this._getPlayerSubtitle(player, state);
        const artworkAlt = escapeHtml(title || playerLabel);
        const subtitleMarkup = subtitle && normalizeTextKey2(subtitle) !== normalizeTextKey2(title) ? `<div class="media-player__subtitle">${escapeHtml(subtitle)}</div>` : "";
        const progress = this._getPlayerProgress(state);
        const hasActiveMediaContent = this._hasActiveMediaContent(state);
        const sourceOptions = isTvPlayer ? this._getPlayerSourceOptions(player, state) : [];
        const chips = isTvPlayer ? this._getTvPlayerChips(player, state, progress, title, subtitle, sourceOptions) : this._getPlayerChips(player, state, progress, title, subtitle);
        const showPrimaryTitle = !isTvPlayer ? hasActiveMediaContent && (!playerLabel || normalizeTextKey2(title) !== normalizeTextKey2(playerLabel)) : Boolean(title);
        const showTopChip = this._config.show_device_chip !== false && !!playerLabel && (isTvPlayer ? !showPrimaryTitle || normalizeTextKey2(playerLabel) !== normalizeTextKey2(title) : !hasActiveMediaContent || normalizeTextKey2(playerLabel) !== normalizeTextKey2(title));
        const statusLabel = this._getPlayerStateLabel(state?.state);
        const showStateLabel = this._config.show_state === true;
        const browsePath = this._getPlayerBrowsePath(player, state);
        const browseAvailable = isTvPlayer ? Boolean(player?.browse_path || player?.media_browser_path) : this._supportsMediaBrowser(player, state) || Boolean(browsePath);
        const isIdleLayout = this._shouldUseIdleLayout(player, state);
        const isTvOff = isTvPlayer && ["off", "standby", "unavailable", "unknown"].includes(normalizeTextKey2(state?.state));
        const useCompactIdleLayout = isIdleLayout && (!isTvPlayer || isTvOff);
        const volumeLevel = Number(state?.attributes.volume_level ?? 0);
        const currentVolumePercent = this._getPlayerVolumePercent(player.entity, state);
        const volumeSupported = this._supportsVolumeControl(state);
        const hasAlbumBackground = isAlbumCoverFillEnabled(this._config) && Boolean(backgroundArtwork);
        const useActiveTint = isTvPlayer && this._isPlayerActive(state) && !hasAlbumBackground;
        const showUnavailableBadge = this._config.show_unavailable_badge !== false && isUnavailableState(state);
        const playerCardClasses = [
          "media-player-card",
          `media-player-card--${this._getPresentationMode()}`,
          useCompactIdleLayout ? "media-player-card--idle" : "",
          isTvPlayer ? "media-player-card--tv" : "",
          hasAlbumBackground ? "has-album-background" : "",
          useActiveTint ? "media-player-card--active" : ""
        ].filter(Boolean).join(" ");
        this._activeArtworkUrl = backgroundArtwork;
        this._activeArtworkIdle = Boolean(useCompactIdleLayout);
        this._activeTvChipArtwork = isTvPlayer && !hasAlbumBackground;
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
        const browseMarkup = browseAvailable && !isTvPlayer ? `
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
      ` : "";
        const tvPowerMarkup = `
      <button
        type="button"
        class="media-player__control ${state.state === "off" ? "media-player__control--primary" : ""}"
        data-media-control="power-toggle"
        data-entity="${escapeHtml(player.entity)}"
        data-media-state="${escapeHtml(state?.state)}"
        aria-label="${escapeHtml(state.state === "off" ? this._mediaPlayerAria("turnOn", "Turn on") : this._mediaPlayerAria("turnOff", "Turn off"))}"
      >
        <ha-icon icon="mdi:power"></ha-icon>
      </button>
    `;
        const tvPlayPauseMarkup = !isTvOff ? `
      <button
        type="button"
        class="media-player__control"
        data-media-control="play-pause"
        data-entity="${escapeHtml(player.entity)}"
        aria-label="${escapeHtml(this._mediaPlayerAria("playPause", "Play or pause"))}"
      >
        <ha-icon icon="${escapeHtml(state.state === "playing" ? "mdi:pause" : "mdi:play")}"></ha-icon>
      </button>
    ` : "";
        const tvVolumeToggleMarkup = volumeSupported && !isTvOff ? `
        <button
          type="button"
          class="media-player__control ${this._tvVolumePickerEntity === player.entity ? "media-player__control--active" : ""}"
          data-media-control="toggle-volume-panel"
          data-entity="${escapeHtml(player.entity)}"
          aria-label="${escapeHtml(this._mediaPlayerAria("showVolume", "Show volume"))}"
        >
          <ha-icon icon="mdi:volume-high"></ha-icon>
        </button>
      ` : "";
        const artworkIsSourceToggle = isTvPlayer && sourceOptions.length && !isTvOff;
        const tvBrowseMarkup = browseAvailable && !isTvOff ? `
        <button
          type="button"
          class="media-player__control"
          data-media-control="browse-media"
          data-entity="${escapeHtml(player.entity)}"
          data-media-path="${escapeHtml(browsePath)}"
          aria-label="${escapeHtml(this._commonAria("openMedia", "Open media"))}"
        >
          <ha-icon icon="mdi:apps"></ha-icon>
        </button>
      ` : "";
        const sourceButtonsMarkup = sourceOptions.length ? `
        <div class="media-player__source-buttons" aria-label="${escapeHtml(this._mediaPlayerAria("sources", "Sources"))}">
          ${sourceOptions.map((source) => `
              <button
                type="button"
                class="media-player__source-button ${normalizeTextKey2(source) === normalizeTextKey2(state?.attributes.source) ? "active" : ""}"
                data-media-control="select-source"
                data-entity="${escapeHtml(player.entity)}"
                data-media-source="${escapeHtml(source)}"
                aria-label="${escapeHtml(this._mediaPlayerAria("switchToSource", "Switch to {source}", { source }))}"
              >
                ${escapeHtml(source)}
              </button>
            `).join("")}
        </div>
      ` : "";
        const tvSourcePanelMarkup = sourceButtonsMarkup && !isTvOff && this._tvSourcePickerEntity === player.entity ? `
        <div class="media-player__tv-source-panel ${this._tvSourcePanelAnimatingEntity === player.entity ? "media-player__tv-source-panel--entering" : ""}">
          ${sourceButtonsMarkup}
        </div>
      ` : "";
        const tvVolumeSliderMarkup = volumeSupported && !isTvOff && this._tvVolumePickerEntity === player.entity ? `
        <div class="media-player__tv-volume-wrap ${this._tvVolumePanelAnimatingEntity === player.entity ? "media-player__tv-volume-wrap--entering" : ""}">
          <div class="media-player__volume-slider-shell" style="--media-volume:${currentVolumePercent};">
            <div class="media-player__volume-track"></div>
            <input
              type="range"
              class="media-player__volume-slider"
              data-media-slider="volume"
              data-entity="${escapeHtml(player.entity)}"
              min="0"
              max="100"
              step="any"
              value="${currentVolumePercent}"
              style="--media-volume:${currentVolumePercent};"
              aria-label="${escapeHtml(this._mediaPlayerAria("volume", "Volume"))}"
            />
          </div>
        </div>
      ` : "";
        const tvControlsMarkup = `
      <div class="media-player__tv-actions ${isTvOff ? "media-player__tv-actions--off" : ""}">
        ${tvPowerMarkup}
        ${tvPlayPauseMarkup}
        ${tvVolumeToggleMarkup}
        ${tvBrowseMarkup}
      </div>
    `;
        const tvSourceMarkup = isTvPlayer && sourceLabel && normalizeTextKey2(sourceLabel) !== normalizeTextKey2(playerLabel) && normalizeTextKey2(sourceLabel) !== normalizeTextKey2(title) ? `<div class="media-player__subtitle media-player__subtitle--tv">${escapeHtml(sourceLabel)}</div>` : "";
        const dotsMarkup = players.length > 1 ? `
        <div class="media-player__dots" aria-label="${escapeHtml(this._commonAria("mediaPlayers", "Media players"))}">
          ${players.map(
          (_item, index) => `
                <button
                  type="button"
                  class="media-player__dot ${index === this._activePlayerIndex ? "active" : ""}"
                  data-media-index="${index}"
                  aria-label="${escapeHtml(this._mediaPlayerAria("selectPlayer", "Select player {index}", { index: index + 1 }))}"
                ></button>
              `
        ).join("")}
        </div>
      ` : "";
        const chipsMarkup = chips.length ? `
        <div class="media-player__chips-wrap">
          <div class="media-player__chips">
            ${chips.map(
          (chip) => `
                  <span class="media-player__chip media-player__chip--${escapeHtml(chip.tone)}">
                    <span class="media-player__chip-label">${escapeHtml(chip.label)}</span>
                  </span>
                `
        ).join("")}
          </div>
        </div>
      ` : "";
        const infoRailItems = [
          showTopChip ? `
          <span class="media-player__chip media-player__chip--device media-player__chip--top" title="${escapeHtml(playerLabel)}">
            <span class="media-player__chip-label">${escapeHtml(playerLabel)}</span>
          </span>
        ` : "",
          showStateLabel ? `
          <span class="media-player__chip media-player__chip--${escapeHtml(state.state || "default")} media-player__chip--status">
            <span class="media-player__chip-label">${escapeHtml(statusLabel)}</span>
          </span>
        ` : ""
        ].filter(Boolean).join("");
        const infoRailMarkup = infoRailItems ? `
        <div class="media-player__info-rail ${useCompactIdleLayout ? "media-player__info-rail--idle" : ""}">
          ${infoRailItems}
        </div>
      ` : "";
        const idleControlsMarkup = `
      <div class="media-player__idle-actions">
        ${volumeDownMarkup}
        <button
          type="button"
          class="media-player__control"
          data-media-control="play"
          data-entity="${escapeHtml(player.entity)}"
          aria-label="${escapeHtml(this._mediaPlayerAria("play", "Play"))}"
        >
          <ha-icon icon="mdi:play"></ha-icon>
        </button>
        ${volumeUpMarkup}
        ${browseMarkup}
      </div>
    `;
        const idleTvControlsMarkup = `
      <div class="media-player__idle-tv-stack">
        <div class="media-player__idle-actions media-player__idle-actions--tv">
          ${tvControlsMarkup}
        </div>
        ${tvVolumeSliderMarkup}
      </div>
    `;
        const idleNameText = String(playerLabel || title || "").trim();
        const idleNameMarkup = idleNameText ? `<div class="media-player__idle-name">${escapeHtml(idleNameText)}</div>` : "";
        const idleTvOffPowerMarkup = `
      <div class="media-player__idle-actions media-player__idle-actions--tv media-player__idle-actions--tv-off">
        ${tvPowerMarkup}
      </div>
    `;
        if (useCompactIdleLayout) {
          return {
            markup: `
        <div
          class="${playerCardClasses}"
          data-media-card-index="${this._activePlayerIndex}"
        >
          ${this._renderProgressMarkup(player, state, progress)}
          <div class="media-player__content media-player__content--idle${renderAnimateEntrance ? " media-player__content--entering" : ""}">
            <div class="media-player__idle-hero${isTvPlayer && isTvOff ? " media-player__idle-hero--tv-off" : ""}">
              ${artworkIsSourceToggle ? `
                    <button
                      type="button"
                      class="media-player__artwork media-player__artwork--idle media-player__artwork--interactive ${this._tvSourcePickerEntity === player.entity ? "media-player__artwork--active" : ""}"
                      data-media-control="toggle-source-panel"
                      data-entity="${escapeHtml(player.entity)}"
                      aria-label="${escapeHtml(this._mediaPlayerAria("switchSource", "Switch source"))}"
                    >
                      ${artwork ? `<img src="${safeArtwork}" alt="${artworkAlt}" />` : `<ha-icon icon="${escapeHtml(this._getPlayerFallbackIcon(player, state, deviceType))}"></ha-icon>`}
                      ${showUnavailableBadge ? `<span class="media-player__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
                    </button>
                  ` : `
                    <div class="media-player__artwork media-player__artwork--idle">
                      ${artwork ? `<img src="${safeArtwork}" alt="${artworkAlt}" />` : `<ha-icon icon="${escapeHtml(this._getPlayerFallbackIcon(player, state, deviceType))}"></ha-icon>`}
                      ${showUnavailableBadge ? `<span class="media-player__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
                    </div>
                  `}
              ${isTvPlayer && isTvOff ? `${idleNameMarkup}${idleTvOffPowerMarkup}` : `
                    <div class="media-player__idle-main">
                      ${idleNameMarkup}
                      ${isTvPlayer ? idleTvControlsMarkup : idleControlsMarkup}
                    </div>
                  `}
            </div>
            ${isTvPlayer ? tvSourcePanelMarkup : ""}
            ${dotsMarkup ? `<div class="media-player__switcher media-player__switcher--idle">${dotsMarkup}</div>` : ""}
          </div>
        </div>
      `,
            animateEntranceApplied: renderAnimateEntrance
          };
        }
        return {
          markup: `
      <div
        class="${playerCardClasses}"
        data-media-card-index="${this._activePlayerIndex}"
      >
        ${this._renderProgressMarkup(player, state, progress)}
        <div class="media-player__content${renderAnimateEntrance ? " media-player__content--entering" : ""}">
          <div class="media-player__hero">
            ${artworkIsSourceToggle ? `
                  <button
                    type="button"
                    class="media-player__artwork media-player__artwork--interactive ${this._tvSourcePickerEntity === player.entity ? "media-player__artwork--active" : ""}"
                    data-media-control="toggle-source-panel"
                    data-entity="${escapeHtml(player.entity)}"
                    aria-label="${escapeHtml(this._mediaPlayerAria("switchSource", "Switch source"))}"
                  >
                    ${artwork ? `<img src="${safeArtwork}" alt="${artworkAlt}" />` : `<ha-icon icon="${escapeHtml(this._getPlayerFallbackIcon(player, state, deviceType))}"></ha-icon>`}
                    ${showUnavailableBadge ? `<span class="media-player__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
                  </button>
                ` : `
                  <div class="media-player__artwork">
                    ${artwork ? `<img src="${safeArtwork}" alt="${artworkAlt}" />` : `<ha-icon icon="${escapeHtml(this._getPlayerFallbackIcon(player, state, deviceType))}"></ha-icon>`}
                    ${showUnavailableBadge ? `<span class="media-player__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
                  </div>
                `}
            <div class="media-player__hero-copy">
              <div class="media-player__hero-top">
                ${isTvPlayer ? infoRailMarkup : ""}
                <div class="media-player__meta ${isTvPlayer ? "media-player__meta--tv" : ""}">
                  ${showPrimaryTitle ? `<div class="media-player__title">${escapeHtml(title)}</div>` : ""}
                  ${isTvPlayer ? tvSourceMarkup : subtitleMarkup}
                </div>
                ${isTvPlayer ? "" : infoRailMarkup}
              </div>
            </div>
          </div>
          <div class="media-player__center-stack">
            ${dotsMarkup ? `<div class="media-player__switcher">${dotsMarkup}</div>` : ""}
            <div class="media-player__transport-row">
              ${isTvPlayer ? `
                    <div class="media-player__tv-shell">
                      <div class="media-player__tv-stack">
                        ${tvControlsMarkup}
                        ${tvVolumeSliderMarkup}
                        ${tvSourcePanelMarkup}
                      </div>
                    </div>
                  ` : `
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
                            <ha-icon icon="${escapeHtml(state.state === "playing" ? "mdi:pause" : "mdi:play")}"></ha-icon>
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
                        <div class="media-player__transport-side media-player__transport-side--end">${volumeUpMarkup}${browseMarkup}</div>
                      </div>
                    </div>
                  `}
            </div>
          </div>
          ${chipsMarkup ? `<div class="media-player__footer">${chipsMarkup}</div>` : ""}
        </div>
      </div>
    `,
          animateEntranceApplied: renderAnimateEntrance
        };
      }
      _render() {
        if (!this.isConnected) return;
        const focused = this.shadowRoot?.activeElement;
        const attributes = ["data-media-control", "data-entity", "data-media-index", "data-media-browser-action", "data-media-content-type", "data-media-content-id", "data-media-browser-close", "data-media-browser-back", "data-media-card-index", "data-media-slider", "data-media-source", "data-media-progress"];
        const selector = attributes.map((key) => `[${key}]`).join(",");
        const values = focused instanceof HTMLElement && focused.matches(selector) ? attributes.map((key) => focused.getAttribute(key)) : null;
        this._renderView();
        if (values) {
          const target = [...this.shadowRoot?.querySelectorAll(selector) ?? []].find((node) => node.tagName === focused?.tagName && attributes.every((key, index) => node.getAttribute(key) === values[index]));
          if (target instanceof HTMLElement) {
            target.focus({ preventScroll: true });
            target.setAttribute("data-media-retained-focus", "");
          }
        }
      }
      _renderView() {
        if (!this.shadowRoot) {
          return;
        }
        this._captureMediaBrowserScrollState();
        this._captureTvPanelScrollState();
        if (!this._configured) {
          this._releaseViewWork();
          this.shadowRoot.innerHTML = "";
          return;
        }
        if (this._shouldHideForScreen()) {
          this._releaseViewWork();
          this.shadowRoot.innerHTML = "";
          return;
        }
        const mediaGuardIds = [];
        const mediaEntity = String(this._config?.entity ?? "").trim();
        if (mediaEntity) {
          mediaGuardIds.push(mediaEntity);
        }
        for (const player of Array.isArray(this._config?.players) ? this._config.players : []) {
          const playerEntity = String(player?.entity ?? "").trim();
          if (playerEntity && !mediaGuardIds.includes(playerEntity)) {
            mediaGuardIds.push(playerEntity);
          }
        }
        const mediaEntityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardForEntities?.(
          this._hass,
          mediaGuardIds.length ? mediaGuardIds : [""],
          { cardClass: "media-player" }
        );
        if (mediaEntityGuard) {
          this._releaseViewWork();
          this.shadowRoot.innerHTML = mediaEntityGuard;
          return;
        }
        const inEditMode = this._isInEditMode();
        const players = this._getVisiblePlayers();
        const hasPlayers = players.length > 0;
        const themePlayer = players[this._resolveActivePlayerIndex(players)];
        const themeState = themePlayer && this._hass?.states?.[themePlayer.entity];
        const themeUrl = this._config.artwork?.dynamic_colors !== false && themeState ? this._getPlayerArtwork(themePlayer, themeState) || "" : "";
        if (!prepareArtworkTheme(this, themeUrl, () => this._render())) return;
        if (!hasPlayers) {
          this._activeArtworkIdle = false;
        }
        const isFixed = this._config.layout.fixed && !inEditMode;
        const spacerHeight = isFixed ? this._getReservedHeight(hasPlayers) : "0px";
        const mediaBrowserMarkup = this._renderMediaBrowser();
        const animations = this._getAnimationSettings();
        this._syncTicker(hasPlayers ? players : []);
        const playerCardRender = hasPlayers ? this._renderPlayerCard(players, {
          animateEntrance: animations.enabled && this._animateContentOnNextRender
        }) : { markup: "", animateEntranceApplied: false };
        const contentMarkup = hasPlayers ? playerCardRender.markup : inEditMode ? this._renderEmptyState() : "";
        const config = this._config;
        const playerStyles = config.styles.player;
        const browserStyles = config.styles.browser;
        const tvArtworkSize = playerStyles.tv_artwork_size || playerStyles.artwork_size;
        const activeTintColor = playerStyles.active_tint_color || "var(--info-color, #71c0ff)";
        const isLightThemeSurface = this._isLightThemeSurface();
        const albumOverlayColor = playerStyles.overlay_color;
        const albumOverlayTop = isLightThemeSurface ? `color-mix(in srgb, ${albumOverlayColor} 46%, rgba(0, 0, 0, 0.18))` : `color-mix(in srgb, ${albumOverlayColor} 58%, rgba(0, 0, 0, 0.28))`;
        const albumOverlayBottom = isLightThemeSurface ? `color-mix(in srgb, ${albumOverlayColor} 58%, rgba(0, 0, 0, 0.28))` : `color-mix(in srgb, ${albumOverlayColor} 72%, rgba(0, 0, 0, 0.42))`;
        const artworkVisuals = getArtworkVisuals(
          config.artwork,
          isAlbumCoverFillEnabled(config),
          isLightThemeSurface
        );
        const albumBackgroundFilter = artworkVisuals.filter;
        const albumBackgroundOpacity = artworkVisuals.opacity;
        const albumDim = artworkVisuals.dim;
        const presentationMode = this._getPresentationMode();
        this._resolvedLayoutMode = presentationMode;
        this.setAttribute("data-presentation", presentationMode);
        const wasIdleCompact = this.getAttribute("data-idle-compact") === "true";
        const nextIdleCompact = Boolean(this._activeArtworkIdle);
        if (nextIdleCompact) {
          this.setAttribute("data-idle-compact", "true");
        } else {
          this.removeAttribute("data-idle-compact");
        }
        const idleCompactChanged = wasIdleCompact !== nextIdleCompact;
        const collapsedToIdle = idleCompactChanged && nextIdleCompact;
        const cardTopHighlight = isLightThemeSurface ? "linear-gradient(180deg, color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #1c1e26)) 34%, transparent), rgba(255, 255, 255, 0))" : "linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 6%, transparent), rgba(255, 255, 255, 0))";
        const albumCardShadow = "0 1px 2px rgba(0, 0, 0, 0.08), 0 12px 28px rgba(0, 0, 0, 0.16)";
        const activeTintPrimaryStrength = isLightThemeSurface ? 32 : 26;
        const activeTintSecondaryStrength = isLightThemeSurface ? 20 : 16;
        const activeTintTopStrength = isLightThemeSurface ? 22 : 18;
        const activeTintBaseStrength = isLightThemeSurface ? 34 : 28;
        const activeTintMidStrength = isLightThemeSurface ? 18 : 14;
        const activeCardBaseBackground = "var(--ha-card-background, var(--card-background-color, #111827))";
        const activeCardBackground = `
      radial-gradient(ellipse 140% 115% at 0% 0%, color-mix(in srgb, ${activeTintColor} ${activeTintPrimaryStrength}%, transparent) 0%, color-mix(in srgb, ${activeTintColor} ${activeTintSecondaryStrength}%, transparent) 48%, transparent 82%),
      linear-gradient(155deg, color-mix(in srgb, ${activeTintColor} ${activeTintBaseStrength}%, ${activeCardBaseBackground}) 0%, color-mix(in srgb, ${activeTintColor} ${activeTintMidStrength}%, ${activeCardBaseBackground}) 55%, ${activeCardBaseBackground} 100%)
    `.trim();
        const activeCardBorder = "transparent";
        const activeCardShadow = `${albumCardShadow}`;
        const activeCardHighlight = `
      radial-gradient(ellipse 140% 115% at 0% 0%, color-mix(in srgb, ${activeTintColor} ${activeTintTopStrength}%, transparent) 0%, transparent 72%),
      linear-gradient(160deg, transparent 52%, color-mix(in srgb, #000000 8%, transparent) 100%)
    `.trim();
        const markup = `
      <style>
        :host {
          --media-player-panel-duration: ${animations.enabled ? animations.panelDuration : 0}ms;
          --media-player-browser-duration: ${animations.enabled ? animations.browserDuration : 0}ms;
          --media-player-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --media-player-content-duration: ${animations.enabled ? clamp(Math.round(animations.panelDuration * 0.9), 180, 900) : 0}ms;
          aspect-ratio: auto;
          display: block;
          height: auto;
          width: 100%;
        }

        :host([data-presentation="square"]),
        :host([data-presentation="artwork"]) {
          align-self: start;
          aspect-ratio: 1 / 1;
          height: auto;
          max-width: 100%;
          overflow: hidden;
          width: 100%;
        }

        :host([data-presentation="compact"]) {
          align-self: start;
          aspect-ratio: auto;
          height: auto;
          max-width: 100%;
          min-height: 0;
          width: 100%;
        }

        :host([data-idle-compact="true"]) {
          align-self: start;
          aspect-ratio: auto;
          height: auto;
          max-height: none;
          min-height: 68px;
          overflow: visible;
        }

        * {
          box-sizing: border-box;
        }

        .spacer {
          display: ${isFixed && config.layout.reserve_space ? "block" : "none"};
          height: ${spacerHeight};
        }

        .dock {
          position: ${isFixed ? "fixed" : "static"};
          left: ${isFixed ? config.layout.side_margin : "auto"};
          right: ${isFixed ? config.layout.side_margin : "auto"};
          ${isFixed ? config.layout.position === "top" ? `top: ${config.layout.offset};` : `bottom: ${config.layout.offset};` : "top: auto; bottom: auto;"}
          z-index: ${isFixed ? config.layout.z_index : "auto"};
          pointer-events: ${isFixed ? "none" : "auto"};
        }

        .dock-inner {
          margin: ${isFixed ? "0 auto" : "0"};
          max-width: ${config.layout.max_width};
          pointer-events: none;
          width: 100%;
        }

        .player-stack {
          display: grid;
          gap: 0;
          pointer-events: none;
        }

        .player-stack > *,
        .player-stack > * > *,
        .media-browser-backdrop,
        .media-browser-panel {
          pointer-events: auto;
        }

        .empty-card,
        .media-player-card {
          pointer-events: none;
        }

        .empty-card > *,
        .media-player-card > * {
          pointer-events: auto;
        }

        .empty-card,
        .media-player-card {
          background: ${playerStyles.background};
          border: ${playerStyles.border};
          border-radius: ${playerStyles.border_radius};
          box-shadow: ${playerStyles.box_shadow};
          isolation: isolate;
          min-height: ${playerStyles.min_height};
          max-width: 100%;
          overflow: hidden;
          padding: ${playerStyles.padding};
          position: relative;
          width: 100%;
        }

        ${media_player_compact_default}

        .media-player-card--active {
          background: ${activeCardBackground};
          border-color: ${activeCardBorder};
          box-shadow: ${activeCardShadow};
        }

        .empty-card {
          display: grid;
          gap: 6px;
          min-height: 100px;
        }

        .empty-card__title {
          color: var(--primary-text-color);
          font-size: 15px;
          font-weight: 700;
        }

        .empty-card__text {
          color: var(--secondary-text-color);
          font-size: 13px;
          line-height: 1.5;
        }

        .media-player-card::before {
          background: ${cardTopHighlight};
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 1;
        }

        .media-player-card.media-player-card--active::before {
          background: ${activeCardHighlight};
        }

        .media-player-card.has-album-background {
          background: transparent;
          border-color: color-mix(in srgb, var(--divider-color) 55%, transparent);
          box-shadow: ${albumCardShadow};
        }

        .media-player-card.has-album-background::before {
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.14), transparent 46%);
        }

        .media-player-card.has-album-background::after {
          background: linear-gradient(
            180deg,
            ${albumOverlayTop},
            color-mix(in srgb, ${albumOverlayColor} ${Math.round(albumDim * 100)}%, transparent),
            ${albumOverlayBottom}
          );
          border-radius: inherit;
          content: "";
          inset: 0;
          position: absolute;
          z-index: 2;
        }

        .media-player__art-stage,
        .media-player__album-bg {
          background-position: center;
          background-size: cover;
          inset: -8px;
          position: absolute;
          z-index: 0;
        }

        .media-player__art-stage {
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .media-player__album-bg,
        .media-player__art-layer {
          filter: ${albumBackgroundFilter};
          inset: ${config.artwork?.mode === "immersive" ? "-6px" : "-24px"};
          opacity: ${albumBackgroundOpacity};
          transform: ${config.artwork?.mode === "immersive" ? "scale(1.04)" : "scale(1.14)"};
          transition: opacity ${config.artwork?.crossfade !== false ? config.artwork.crossfade_duration : 0}ms ease;
        }

        .media-player__art-layer.is-incoming {
          opacity: 0;
        }

        .media-player__art-layer.is-incoming.is-visible {
          opacity: ${albumBackgroundOpacity};
        }

        .media-player__art-layer.is-idle-animated {
          animation: nodalia-media-kenburns 48s ease-in-out alternate infinite;
        }

        .media-player__progress {
          background: ${playerStyles.progress_background};
          border-radius: 999px;
          bottom: 8px;
          height: 6px;
          inset-inline: 12px;
          overflow: hidden;
          position: absolute;
          z-index: 3;
        }

        .media-player__progress.is-interactive {
          cursor: pointer;
          touch-action: none;
        }


        .media-player__progress-fill {
          background: ${playerStyles.progress_color};
          border-radius: 999px;
          display: block;
          height: 100%;
        }

        .media-player-card.has-album-background .media-player__progress {
          background: ${playerStyles.progress_background === DEFAULT_CONFIG.styles.player.progress_background ? "rgba(255, 255, 255, 0.22)" : playerStyles.progress_background};
        }

        .media-player-card.has-album-background .media-player__progress-fill {
          background: ${playerStyles.progress_color === DEFAULT_CONFIG.styles.player.progress_color ? "rgba(255, 255, 255, 0.9)" : playerStyles.progress_color};
        }

        .media-player__content,
        .media-player__dots {
          position: relative;
          z-index: 3;
        }

        .media-player__content {
          align-content: start;
          display: grid;
          gap: 10px;
          min-width: 0;
          padding-bottom: 18px;
        }

        .media-player-card:has(.media-player__content--entering) {
          animation: media-player-rise-in var(--media-player-content-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .media-player__content--idle {
          gap: 6px;
          padding-bottom: 2px;
        }

        .media-player-card--idle {
          align-items: stretch;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 68px;
          padding: 14px 12px;
        }

        .media-player__hero {
          align-items: start;
          display: grid;
          gap: 12px;
          grid-template-columns: ${playerStyles.artwork_size} minmax(0, 1fr);
        }

        ${media_player_idle_default}

        .media-player__artwork {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          color: inherit;
          cursor: default;
          display: flex;
          height: ${playerStyles.artwork_size};
          justify-content: center;
          overflow: visible;
          padding: 0;
          position: relative;
          text-decoration: none;
          width: ${playerStyles.artwork_size};
        }

        .media-player__artwork--idle {
          border-radius: 999px;
          height: 38px;
          width: 38px;
        }

        .media-player__artwork img {
          border-radius: inherit;
          height: 100%;
          object-fit: cover;
          width: 100%;
        }

        .media-player__artwork > ha-icon {
          --mdc-icon-size: calc(${playerStyles.artwork_size} * 0.46);
          align-items: center;
          color: var(--primary-text-color);
          display: inline-flex;
          height: auto;
          justify-content: center;
          left: 50%;
          line-height: 1;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: auto;
        }

        .media-player__unavailable-badge {
          align-items: center;
          background: #ff9b4a;
          border: 2px solid var(--ha-card-background, rgba(28, 28, 32, 1));
          border-radius: 999px;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
          box-sizing: border-box;
          display: inline-flex;
          height: 18px;
          justify-content: center;
          line-height: 0;
          overflow: hidden;
          position: absolute;
          right: 0;
          top: 0;
          transform: translate(28%, -28%);
          width: 18px;
          z-index: 3;
        }

        .media-player__artwork .media-player__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          align-items: center;
          color: #fff;
          display: flex;
          flex: 0 0 11px;
          height: 11px;
          justify-content: center;
          left: auto;
          line-height: 0;
          margin: 0;
          margin-top: -1px;
          min-width: 0;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .media-player__artwork--interactive {
          cursor: pointer;
        }

        .media-player__artwork--active {
          background: rgba(var(--rgb-primary-color), 0.14);
          border-color: rgba(var(--rgb-primary-color), 0.2);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.18),
            0 0 0 1px rgba(var(--rgb-primary-color), 0.1);
        }

        .media-player__meta {
          display: grid;
          gap: 3px;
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
          font-size: ${playerStyles.title_size};
          font-weight: 700;
        }

        .media-player__subtitle {
          color: var(--secondary-text-color);
          font-size: ${playerStyles.subtitle_size};
        }

        /* Album art can be light or busy — keep track/artist readable on any cover. */
        ${media_player_metadata_default}

        .media-player-card--tv .media-player__hero {
          gap: 14px;
          grid-template-columns: ${tvArtworkSize} minmax(0, 1fr);
        }

        .media-player-card--tv .media-player__hero-copy {
          align-content: start;
          gap: 6px;
          min-width: 0;
          overflow: visible;
        }

        .media-player-card--tv .media-player__artwork {
          height: ${tvArtworkSize};
          width: ${tvArtworkSize};
        }

        .media-player-card--tv .media-player__artwork > ha-icon {
          --mdc-icon-size: calc(${tvArtworkSize} * 0.46);
        }

        .media-player-card--tv.media-player-card--idle .media-player__artwork--idle {
          height: 38px;
          width: 38px;
        }

        .media-player-card--tv.media-player-card--idle .media-player__artwork > ha-icon {
          --mdc-icon-size: 18px;
        }

        .media-player-card--tv .media-player__hero-top {
          gap: 4px;
          grid-template-columns: minmax(0, 1fr);
          justify-items: end;
        }

        .media-player-card--tv .media-player__info-rail {
          align-items: end;
          gap: 4px;
          justify-items: end;
          justify-self: end;
          max-width: min(100%, 100%);
          width: fit-content;
        }

        .media-player-card--tv .media-player__meta {
          max-width: 100%;
          min-width: 0;
          overflow: visible;
          padding-left: 10px;
          justify-items: end;
          text-align: right;
          width: 100%;
        }

        .media-player-card--tv .media-player__meta--tv {
          justify-self: end;
        }

        .media-player-card--tv .media-player__chip--top,
        .media-player-card--tv .media-player__chip--status {
          justify-content: flex-end;
          text-align: right;
        }

        .media-player-card--tv .media-player__title {
          display: block;
          font-size: calc(${playerStyles.title_size} - 1px);
          max-width: 100%;
          overflow: hidden;
          text-align: right;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        ${media_player_tv_default}

        .media-player-card--tv .media-player__tv-volume-wrap {
          margin-top: 8px;
          min-height: ${playerStyles.slider_wrap_height};
          padding: 0 14px;
          width: 100%;
        }

        @media (max-width: 520px) {
          .media-player-card--tv .media-player__hero {
            gap: 12px;
            grid-template-columns: min(${tvArtworkSize}, 64px) minmax(0, 1fr);
          }

          .media-player-card--tv .media-player__artwork {
            height: min(${tvArtworkSize}, 64px);
            width: min(${tvArtworkSize}, 64px);
          }

          .media-player-card--tv .media-player__tv-stack {
            width: 100%;
          }

          .media-player-card--tv .media-player__tv-actions {
            justify-content: center;
          }

          .media-player-card--tv .media-player__subtitle--tv {
            text-align: right;
          }
        }

        .media-player__tv-source-panel {
          display: flex;
          justify-content: center;
          transform-origin: top center;
          width: 100%;
        }

        .media-player__tv-source-panel--entering {
          animation: media-player-panel-in var(--media-player-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .media-player__footer {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
        }

        .media-player__tv-footer {
          display: flex;
          justify-content: flex-start;
          width: 100%;
        }

        .media-player__chips {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          justify-content: center;
          min-width: 0;
        }

        .media-player__chips-wrap {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .media-player__tv-volume-wrap {
          --media-player-slider-input-height: max(44px, var(--media-player-slider-thumb-size));
          --media-player-slider-thumb-size: calc(${playerStyles.slider_thumb_size} + 12px);
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          display: grid;
          min-height: ${playerStyles.slider_wrap_height};
          padding: 0 16px;
          transform-origin: top center;
          width: min(100%, 320px);
        }

        .media-player__tv-volume-wrap--entering {
          animation: media-player-panel-in var(--media-player-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .media-player__volume-slider-shell {
          min-width: 0;
          position: relative;
          width: 100%;
        }

        .media-player__volume-track {
          background:
            linear-gradient(
              90deg,
              ${playerStyles.progress_color} 0%,
              ${playerStyles.progress_color} calc(var(--media-volume, 0) * 1%),
              color-mix(in srgb, var(--primary-text-color) 8%, transparent) calc(var(--media-volume, 0) * 1%),
              color-mix(in srgb, var(--primary-text-color) 8%, transparent) 100%
            );
          border-radius: 999px;
          height: ${playerStyles.slider_height};
          left: 0;
          pointer-events: none;
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
        }

        .media-player__volume-slider {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          box-sizing: border-box;
          cursor: pointer;
          display: block;
          height: var(--media-player-slider-input-height);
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

        .media-player__volume-slider::-webkit-slider-runnable-track {
          background: transparent;
          border-radius: 999px;
          height: ${playerStyles.slider_height};
        }

        .media-player__volume-slider::-moz-range-progress {
          background: transparent;
          border: 0;
          height: ${playerStyles.slider_height};
        }

        .media-player__volume-slider::-moz-range-track {
          background: transparent;
          border: 0;
          border-radius: 999px;
          height: ${playerStyles.slider_height};
        }

        .media-player__volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          border: 0;
          border-radius: 50%;
          box-shadow: none;
          box-sizing: border-box;
          cursor: pointer;
          height: ${playerStyles.slider_thumb_size};
          margin-top: calc((${playerStyles.slider_height} - ${playerStyles.slider_thumb_size}) / 2);
          width: ${playerStyles.slider_thumb_size};
        }

        .media-player__volume-slider::-moz-range-thumb {
          background: transparent;
          border: 0;
          border-radius: 50%;
          box-shadow: none;
          box-sizing: border-box;
          cursor: pointer;
          height: ${playerStyles.slider_thumb_size};
          width: ${playerStyles.slider_thumb_size};
        }

        .media-player__chip {
          align-items: center;
          -webkit-backdrop-filter: blur(22px) saturate(1.35);
          backdrop-filter: blur(22px) saturate(1.35);
          background: color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #1c1c20)) 62%, color-mix(in srgb, var(--primary-text-color) 14%, transparent));
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 18%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 10%, transparent);
          color: var(--primary-text-color);
          display: inline-flex;
          font-size: ${playerStyles.subtitle_size};
          font-weight: 700;
          line-height: 1;
          max-width: 100%;
          min-height: 26px;
          overflow: hidden;
          padding: 0 9px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-player__chip-label {
          display: block;
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-player__chip--top {
          justify-content: flex-end;
          margin-left: auto;
          max-width: min(100%, 220px);
          text-align: right;
        }

        .media-player__info-rail--idle .media-player__chip--top,
        .media-player__info-rail--idle .media-player__chip--status {
          justify-content: flex-start;
          text-align: left;
        }

        .media-player__chip--status {
          max-width: min(100%, 160px);
        }

        .media-player__chip--playing {
          background: rgba(var(--rgb-primary-color), 0.16);
          border-color: rgba(var(--rgb-primary-color), 0.22);
          color: ${playerStyles.accent_color};
        }

        .media-player__chip--paused,
        .media-player__chip--buffering,
        .media-player__chip--device,
        .media-player__chip--source {
          color: var(--primary-text-color);
        }

        .media-player__chip--time {
          font-variant-numeric: tabular-nums;
        }

        .media-player__source-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          width: 100%;
        }

        .media-player__source-button {
          align-items: center;
          appearance: none;
          -webkit-backdrop-filter: blur(18px);
          backdrop-filter: blur(18px);
          background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 12%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent), 0 10px 24px rgba(0, 0, 0, 0.16);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          font-size: ${playerStyles.subtitle_size};
          font-weight: 700;
          justify-content: center;
          line-height: 1;
          max-width: 100%;
          min-height: 32px;
          overflow: hidden;
          padding: 0 12px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-player__source-button.active {
          background: ${playerStyles.accent_background};
          border-color: rgba(var(--rgb-primary-color), 0.22);
          color: ${playerStyles.accent_color};
        }

        .media-player__control,
        .media-player__volume-button,
        .media-player__source-button,
        .media-player__dot,
        .media-browser__header-button,
        .media-browser__item-play,
        .media-browser__item-main {
          transform: translateZ(0);
          transform-origin: center;
        }

        :is(
          .media-player__control,
          .media-player__volume-button,
          .media-player__source-button,
          .media-player__dot,
          .media-browser__header-button,
          .media-browser__item-play,
          .media-browser__item-main
        ).is-pressing {
          animation: media-player-button-bounce var(--media-player-button-bounce-duration) cubic-bezier(0.22, 1, 0.36, 1);
        }

        .media-player__control,
        .media-player__volume-button {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          -webkit-backdrop-filter: blur(22px) saturate(1.35);
          backdrop-filter: blur(22px) saturate(1.35);
          background: color-mix(in srgb, var(--primary-text-color, #f4f4f4) 4.5%, transparent);
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color, #f4f4f4) 14%, transparent), 0 10px 24px rgba(0, 0, 0, 0.28);
          color: var(--primary-text-color, #f4f4f4);
          cursor: pointer;
          display: inline-flex;
          flex: 0 0 auto;
          height: ${playerStyles.control_size};
          justify-content: center;
          line-height: 0;
          margin: 0;
          min-width: ${playerStyles.control_size};
          outline: none;
          padding: 0;
          position: relative;
          width: ${playerStyles.control_size};
        }

        .media-player__control--primary {
          background: var(--primary-color);
          border-color: color-mix(in srgb, var(--primary-color) 70%, #fff);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 10px 24px rgba(0, 0, 0, 0.32);
          color: var(--text-primary-color, #161616);
        }

        .media-player__control--active {
          background: color-mix(in srgb, var(--primary-color) 18%, ${playerStyles.accent_background});
          border-color: color-mix(in srgb, var(--primary-color) 42%, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
          color: ${playerStyles.accent_color};
        }

        .media-player__control ha-icon,
        .media-player__volume-button ha-icon {
          --mdc-icon-size: calc(${playerStyles.control_size} * 0.46);
          align-items: center;
          display: inline-flex;
          height: calc(${playerStyles.control_size} * 0.46);
          justify-content: center;
          left: 50%;
          line-height: 1;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${playerStyles.control_size} * 0.46);
        }

        .media-player__dots {
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          display: inline-flex;
          gap: 4px;
          justify-content: center;
          padding: 3px;
        }

        .media-player__dot {
          align-items: center;
          appearance: none;
          background: transparent;
          border: 0;
          border-radius: 999px;
          cursor: pointer;
          display: inline-flex;
          height: 24px;
          justify-content: center;
          padding: 0;
          position: relative;
          width: 24px;
        }

        .media-player__dot::before {
          background: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
          border-radius: 999px;
          content: "";
          height: ${playerStyles.dot_size};
          transition: background 160ms ease, width 160ms ease;
          width: ${playerStyles.dot_size};
        }

        .media-player__dot.active::before {
          background: ${playerStyles.accent_color};
          width: calc(${playerStyles.dot_size} + 10px);
        }

        .media-browser-backdrop {
          -webkit-backdrop-filter: blur(18px) saturate(1.12);
          backdrop-filter: blur(18px) saturate(1.12);
          background: ${browserStyles.backdrop};
          inset: 0;
          position: fixed;
          z-index: ${Number(config.layout.z_index) + 10};
        }

        .media-browser-backdrop--entering {
          animation: media-player-browser-backdrop-in var(--media-player-browser-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .media-browser-panel {
          background: ${browserStyles.background};
          background-color: var(--ha-card-background, var(--card-background-color, #fff));
          border: ${browserStyles.border};
          border-radius: ${browserStyles.border_radius};
          box-shadow: 0 30px 76px rgba(0, 0, 0, 0.4), inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent);
          display: flex;
          flex-direction: column;
          gap: 16px;
          inset: max(16px, calc(env(safe-area-inset-top, 0px) + 12px)) 12px max(16px, calc(env(safe-area-inset-bottom, 0px) + 12px)) 12px;
          isolation: isolate;
          margin: 0 auto;
          max-width: 560px;
          overflow: hidden;
          padding: 20px;
          position: fixed;
          z-index: ${Number(config.layout.z_index) + 11};
        }

        ${media_player_browser_default}

        ${animations.enabled ? "" : `
        .media-player-card,
        .media-player-card::before,
        .media-player-card::after,
        .media-player__tv-source-panel,
        .media-player__tv-volume-wrap,
        .media-browser-backdrop,
        .media-browser-panel,
        .media-player__control,
        .media-player__volume-button,
        .media-player__source-button,
        .media-player__dot,
        .media-browser__header-button,
        .media-browser__item-play,
        .media-browser__item-main,
        .media-player-card *,
        .media-browser-panel * {
          animation: none !important;
          transition: none !important;
        }
        `}

        @media (max-width: 520px) {
          .media-player__footer {
            justify-content: center;
          }

          .media-player__idle-actions--tv:not(.media-player__idle-actions--tv-off),
          .media-player__tv-footer {
            justify-content: center;
          }
        }

        @media (max-width: 420px) {
          .media-player-card:not(.media-player-card--square):not(.media-player-card--artwork) .media-player__hero {
            grid-template-columns: ${playerStyles.artwork_size} minmax(0, 1fr);
          }

          /* Match Light/Fan mobile icon growth (50px) so idle tiles keep the same row height. */
          :host([data-idle-compact="true"]) {
            min-height: 78px;
          }

          .media-player-card--idle,
          .media-player-card--compact.media-player-card--idle {
            min-height: 78px;
            padding: 14px 12px;
          }

          .media-player__idle-hero,
          .media-player__idle-hero--tv-off,
          .media-player-card--tv.media-player-card--idle .media-player__idle-hero--tv-off {
            gap: 12px;
            grid-template-columns: 50px minmax(0, 1fr) auto;
          }

          /* On phones protect the speaker title width beside Play/Browse.
             Wider screens retain the larger 16px idle icon-to-name spacing. */
          .media-player-card--idle:not(.media-player-card--tv) .media-player__idle-hero {
            column-gap: 12px;
          }

          .media-player__artwork--idle,
          .media-player-card--tv.media-player-card--idle .media-player__artwork--idle {
            height: 50px;
            width: 50px;
          }

          .media-player-card--tv.media-player-card--idle .media-player__artwork > ha-icon,
          .media-player__artwork--idle > ha-icon {
            --mdc-icon-size: 23px;
            height: 23px;
            width: 23px;
          }

          .media-player-card--idle .media-player__control {
            height: 40px;
            min-width: 40px;
            width: 40px;
          }

          .media-player-card--idle .media-player__control ha-icon {
            --mdc-icon-size: 18px;
            height: 18px;
            width: 18px;
          }
        }

        @container (max-width: 225px) {
          .media-player-card--idle {
            padding: 11px 11px;
          }
          .media-player__idle-hero,
          .media-player-card--tv.media-player-card--idle .media-player__idle-hero--tv-off,
          .media-player-card--idle:not(.media-player-card--tv) .media-player__idle-hero {
            column-gap: 10px;
            gap: 10px;
            grid-template-columns: 34px minmax(0, 1fr) auto;
          }
          .media-player__artwork--idle,
          .media-player-card--tv.media-player-card--idle .media-player__artwork--idle {
            flex: 0 0 34px;
            height: 34px;
            width: 34px;
          }
          .media-player-card--tv.media-player-card--idle .media-player__artwork > ha-icon,
          .media-player__artwork--idle > ha-icon {
            --mdc-icon-size: 17px;
            height: 17px;
            width: 17px;
          }
          .media-player__idle-name {
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            display: -webkit-box;
            font-size: clamp(11.5px, 6cqi, 13px);
            font-weight: 650;
            letter-spacing: -0.015em;
            line-height: 1.18;
            white-space: normal;
          }
          .media-player-card--idle .media-player__control {
            height: 34px;
            min-width: 34px;
            width: 34px;
          }
          .media-player-card--idle .media-player__control ha-icon {
            --mdc-icon-size: 16px;
            height: 16px;
            width: 16px;
          }
        }

        ${media_player_presentations_default}
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <div class="spacer" aria-hidden="true"></div>
      <div class="dock">
        <div class="dock-inner">
          <div class="player-stack">
            ${contentMarkup}
          </div>
        </div>
      </div>
      ${mediaBrowserMarkup}
    `;
        const idleArtworkConfig = this._config?.idle_artwork || {};
        const artworkEntityId = String(this._activePlayerEntity || "");
        const keepIdleArtwork = Boolean(this._activeArtworkIdle) && idleArtworkConfig.enabled !== false && this._artworkController.recentFor(artworkEntityId).length > 0;
        this._commitPersistentMediaShadow(markup, {
          artworkUrl: this._activeArtworkUrl || "",
          idle: Boolean(this._activeArtworkIdle),
          entityId: artworkEntityId,
          hasAlbumBackground: Boolean(contentMarkup) && isAlbumCoverFillEnabled(this._config) && Boolean(this._activeArtworkUrl || keepIdleArtwork)
        });
        if (idleCompactChanged) {
          this._scheduleSectionLayoutRefresh(0);
          this._scheduleSectionLayoutRefresh(100, { forceWindowResize: collapsedToIdle });
        }
        this._restoreMediaBrowserScrollState();
        this._restoreTvPanelScrollState();
        const mediaBrowserDialog = this.shadowRoot.querySelector('.media-browser-panel[role="dialog"]');
        if (mediaBrowserDialog instanceof HTMLElement) {
          window.NodaliaUtils?.bindModalFocus?.(this, mediaBrowserDialog, {
            ...this._modalOpen ? { initialFocusSelector: "[data-media-retained-focus]" } : {},
            restoreFocus: () => {
              if (!this.isConnected) return;
              const button = this.shadowRoot?.querySelector('[data-media-control="browse-media"]');
              if (button instanceof HTMLElement) button.focus({ preventScroll: true });
            }
          });
          this._modalOpen = true;
        } else {
          this._modalOpen = false;
          window.NodaliaUtils?.releaseModalFocus?.(this);
        }
        this._tvSourcePanelAnimatingEntity = null;
        this._tvVolumePanelAnimatingEntity = null;
        if (this._mediaBrowserState?.animateIn === true) {
          this._mediaBrowserState = {
            ...this._mediaBrowserState,
            animateIn: false
          };
        }
        if (animations.enabled && playerCardRender.animateEntranceApplied) {
          this._scheduleEntranceAnimationReset(clamp(Math.round(animations.panelDuration * 0.9), 180, 900) + 120);
        }
        this._lastRenderSignature = this._getRenderSignature(this._hass);
      }
      _commitPersistentMediaShadow(markup, artOptions = {}) {
        if (!this.shadowRoot) {
          return;
        }
        const styleStart = markup.indexOf("<style>");
        const styleEnd = markup.indexOf("</style>");
        if (styleStart < 0 || styleEnd < 0) {
          this.shadowRoot.innerHTML = markup;
          return;
        }
        const css = markup.slice(styleStart + 7, styleEnd) + MEDIA_CONTROL_STYLES;
        const body = markup.slice(styleEnd + 8);
        const previousArt = this._artworkStageEl instanceof HTMLElement ? this._artworkStageEl : this.shadowRoot.querySelector("[data-media-art-stage]");
        if (previousArt instanceof HTMLElement && previousArt.parentNode !== this.shadowRoot) {
          this.shadowRoot.appendChild(previousArt);
        }
        let styleEl = this.shadowRoot.querySelector("[data-media-style]");
        let chrome = this.shadowRoot.querySelector("[data-media-chrome]");
        if (!(styleEl instanceof HTMLStyleElement) || !(chrome instanceof HTMLElement)) {
          const keptArt = previousArt instanceof HTMLElement ? previousArt : null;
          this.shadowRoot.innerHTML = `<style data-media-style></style><div data-media-chrome></div>`;
          styleEl = this.shadowRoot.querySelector("[data-media-style]");
          chrome = this.shadowRoot.querySelector("[data-media-chrome]");
          if (keptArt) {
            this.shadowRoot.appendChild(keptArt);
          }
        }
        if (!(styleEl instanceof HTMLStyleElement) || !(chrome instanceof HTMLElement)) return;
        if (styleEl.textContent !== css) {
          styleEl.textContent = css;
        }
        chrome.innerHTML = body;
        const card = this.shadowRoot.querySelector(".media-player-card");
        const controlArtworkUrl = this._activeTvChipArtwork && !artOptions.hasAlbumBackground ? "" : artOptions.artworkUrl || "";
        void applyArtworkControlTheme(card instanceof HTMLElement ? card : null, this._config?.artwork?.dynamic_colors === false ? "" : controlArtworkUrl);
        if (card instanceof HTMLElement && artOptions.hasAlbumBackground) {
          const stage = previousArt instanceof HTMLElement ? previousArt : this._createArtworkStage();
          this._artworkStageEl = stage;
          if (stage.parentElement !== card || card.firstChild !== stage) {
            card.insertBefore(stage, card.firstChild);
          }
          this._syncArtworkLayer(stage, artOptions);
        } else if (this._artworkController) {
          if (previousArt instanceof HTMLElement) {
            previousArt.remove();
          }
          this._artworkStageEl = null;
          this._artworkController.clear();
          this._artworkController.detach();
        }
      }
      _createArtworkStage() {
        const stage = document.createElement("div");
        stage.className = "media-player__art-stage";
        stage.setAttribute("data-media-art-stage", "");
        stage.innerHTML = `
      <div class="media-player__album-bg media-player__art-layer is-current" data-media-art-current></div>
      <div class="media-player__album-bg media-player__art-layer is-incoming" data-media-art-incoming></div>
    `;
        return stage;
      }
      _syncArtworkLayer(stage, artOptions = {}) {
        if (!(stage instanceof HTMLElement)) {
          return;
        }
        const current = stage.querySelector("[data-media-art-current]");
        const incoming = stage.querySelector("[data-media-art-incoming]");
        if (!(current instanceof HTMLElement) || !(incoming instanceof HTMLElement)) {
          return;
        }
        this._artworkController.attach({ stage, current, incoming });
        const config = this._config || {};
        const idleConfig = config.idle_artwork || {};
        const playing = !artOptions.idle;
        const artworkUrl = String(artOptions.artworkUrl || "").trim();
        const entityId = String(artOptions.entityId || this._activePlayerEntity || "");
        const entityRecent = this._artworkController.recentFor(entityId);
        if (this._idleSlideshowUrl && !entityRecent.includes(this._idleSlideshowUrl)) {
          this._idleSlideshowUrl = "";
        }
        if (artworkUrl) {
          this._artworkController.remember(artworkUrl, idleConfig.max_items, entityId);
          this._artworkController.stopSlideshow();
          void this._artworkController.show(artworkUrl, {
            crossfade: config.artwork?.crossfade !== false,
            duration: config.artwork?.crossfade_duration,
            idle: Boolean(artOptions.idle) && idleConfig.animation === "subtle",
            animation: idleConfig.animation,
            connected: this.isConnected,
            entityId
          });
          return;
        }
        if (playing || idleConfig.enabled === false || !entityRecent.length) {
          this._artworkController.clear();
          return;
        }
        const first = (this._idleSlideshowUrl && entityRecent.includes(this._idleSlideshowUrl) ? this._idleSlideshowUrl : entityRecent[0]) || "";
        if (first) {
          void this._artworkController.show(first, {
            crossfade: config.artwork?.crossfade !== false,
            duration: Math.max(config.artwork?.crossfade_duration || 500, 700),
            idle: true,
            animation: idleConfig.animation,
            connected: this.isConnected,
            entityId
          });
        }
        const generation = this._generation;
        this._artworkController.startSlideshow(idleConfig, (url) => {
          if (!this._isCurrent(generation)) {
            return;
          }
          this._idleSlideshowUrl = url;
          void this._artworkController.show(url, {
            crossfade: true,
            duration: Math.max(config.artwork?.crossfade_duration || 500, 700),
            idle: true,
            animation: idleConfig.animation,
            connected: this.isConnected,
            entityId
          });
        }, entityId);
      }
      _progressTrackKey(state) {
        const attrs = state?.attributes;
        return JSON.stringify([attrs?.media_content_id, attrs?.media_content_type, attrs?.media_title, attrs?.media_artist, attrs?.media_album_name, attrs?.media_duration]);
      }
      _validProgressDrag(drag) {
        const state = this._hass?.states[drag.entityId];
        return this.isConnected && supportsMediaSeek(state) && this._progressTrackKey(state) === drag.trackKey && this._getVisiblePlayers().some((player) => player.entity === drag.entityId);
      }
      _onShadowKeyDown(event) {
        if (!(event instanceof KeyboardEvent)) return;
        const track = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset.mediaProgress === "seek");
        if (!track || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        const entityId = track.dataset.entity || "";
        const state = this._hass?.states[entityId];
        const progress = this._getPlayerProgress(state);
        if (!progress || !supportsMediaSeek(state)) return;
        event.preventDefault();
        event.stopPropagation();
        const position = event.key === "Home" ? 0 : event.key === "End" ? progress.duration : clamp(progress.position + (event.key === "ArrowRight" ? 5 : -5), 0, progress.duration);
        this._updateProgressFill(track, position / progress.duration * 100, progress.duration);
        this._callInternalMediaService("media_seek", { entity_id: entityId, seek_position: position });
      }
      _startProgressDrag(track, clientX, event = null, pointerId = null) {
        if (!(track instanceof HTMLElement) || track.dataset.mediaProgress !== "seek") {
          return;
        }
        const entityId = track.dataset.entity || "";
        const state = this._hass?.states?.[entityId];
        const progress = state ? this._getPlayerProgress(state) : null;
        if (!progress || !supportsMediaSeek(state)) {
          return;
        }
        const percent = progressPercentFromClientX(track, clientX);
        this._activeProgressDrag = { entityId, trackKey: this._progressTrackKey(state), duration: progress.duration, percent, pointerId, track };
        this._attachWindowDragListeners();
        this._updateProgressFill(track, percent, progress.duration);
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
      }
      _updateProgressFill(track, percent, duration) {
        const fill = track.querySelector(".media-player__progress-fill");
        if (fill instanceof HTMLElement) {
          fill.style.width = `${percent}%`;
        }
        track.setAttribute("aria-valuenow", String(seekPositionFromPercent(percent, duration)));
      }
      _moveProgressDrag(clientX) {
        const drag = this._activeProgressDrag;
        if (!drag) {
          return;
        }
        if (!this._validProgressDrag(drag)) {
          this._cancelDrag();
          return;
        }
        const duration = drag.duration;
        drag.percent = progressPercentFromClientX(drag.track, clientX);
        this._updateProgressFill(drag.track, drag.percent, duration);
      }
      _commitProgressDrag() {
        const drag = this._activeProgressDrag;
        if (!drag) {
          return;
        }
        if (!this._validProgressDrag(drag)) {
          this._cancelDrag();
          return;
        }
        const duration = drag.duration;
        const seekPosition = seekPositionFromPercent(drag.percent, duration);
        this._activeProgressDrag = null;
        this._detachWindowDragListeners();
        if (duration > 0 && drag.entityId) {
          this._callInternalMediaService("media_seek", {
            entity_id: drag.entityId,
            seek_position: seekPosition
          });
        }
        if (this._pendingRenderAfterDrag) {
          this._pendingRenderAfterDrag = false;
          this._render();
        }
      }
    }
    _lazyNodaliaMediaPlayer = NodaliaMediaPlayer;
    return NodaliaMediaPlayer;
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
  function isNativeEditorInput(node) {
    return node instanceof HTMLInputElement || node instanceof HTMLSelectElement || node instanceof HTMLTextAreaElement;
  }
  function editorControlValue(event, control) {
    const detail = event instanceof CustomEvent ? event.detail : void 0;
    if (detail && typeof detail === "object" && "value" in detail && typeof detail.value === "string") return detail.value;
    return "value" in control ? control.value : void 0;
  }

  // src/cards/media-player/media-player-editor.ts
  var _lazyNodaliaMediaPlayerEditor;
  function loadNodaliaMediaPlayerEditor() {
    if (_lazyNodaliaMediaPlayerEditor) {
      return _lazyNodaliaMediaPlayerEditor;
    }
    class NodaliaMediaPlayerEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(getMediaPlayerStubConfig());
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
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorFilteredStatesSignature?.(hass, this._config?.language, (id) => id.startsWith("media_player.")) ?? "";
      }
      _getEntityOptions(field = "players.0.entity", domains = []) {
        const normalizedDomains = Array.isArray(domains) ? domains.map((domain) => String(domain || "").trim()).filter(Boolean) : [];
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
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
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
      }
      _emitConfig() {
        const focusState = this._captureFocusState();
        const nextConfig = cloneConfigValue(this._config);
        if (!Array.isArray(nextConfig.players)) {
          nextConfig.players = [];
        }
        delete nextConfig.entity;
        this._config = normalizeConfig(compactConfig3(nextConfig));
        this._render();
        this._restoreFocusState(focusState);
        fireEvent(this, "config-changed", {
          config: compactConfig3(window.NodaliaUtils.stripEqualToDefaults?.(nextConfig, DEFAULT_CONFIG) ?? {})
        });
      }
      _setFieldValue(path, value) {
        const normalizedPath = String(path || "").trim();
        const parts = normalizedPath.split(".");
        if (parts[0] === "players" && parts.length > 1) {
          const index = parseFiniteNumericValue(parts[1]);
          if (index === null || !Number.isInteger(index) || index < 0 || index >= this._config.players.length) return;
          const field = parts[2] || "";
          const actionFields2 = ["tap_action", "power_action_off", "power_action_on", "power_action_unavailable"];
          const isActionField = actionFields2.includes(field) && parts.length === 4 && ["action", "entity", "navigation_path", "url", "new_tab", "service", "service_data"].includes(parts[3] || "");
          const isPlayerField = parts.length === 3 && ["entity", "icon", "label", "title", "subtitle", "tv_mode", "show_source_controls", "show", "max_sources", "browse_path", "image", "show_states"].includes(field);
          if (!isActionField && !isPlayerField) return;
        }
        const isEntityField = normalizedPath === "entity" || normalizedPath.endsWith(".entity");
        if (normalizedPath === "artwork.blur_gradient") {
          setByPath(this._config, "artwork.mode", value ? "blur" : "immersive");
          return;
        }
        if (normalizedPath === "album_cover_background") {
          setByPath(this._config, normalizedPath, Boolean(value));
          if (value && this._config?.artwork?.mode === "off") {
            setByPath(this._config, "artwork.mode", "immersive");
          }
          return;
        }
        if (isEntityField && (value === void 0 || value === null || value === "")) {
          setByPath(this._config, normalizedPath, "");
          return;
        }
        if (value === void 0 || value === null || value === "") {
          deleteByPath(this._config, normalizedPath);
          if (parts[0] === "players" && parts.length === 4) {
            const alias = parts[3] === "service_data" ? "data" : parts[3] === "url" ? "url_path" : "";
            if (alias) deleteByPath(this._config, [...parts.slice(0, 3), alias].join("."));
          }
          return;
        }
        setByPath(this._config, normalizedPath, value);
      }
      _readFieldValue(input) {
        const valueType = input.dataset.valueType || "string";
        switch (valueType) {
          case "boolean":
            return input instanceof HTMLInputElement && input.checked;
          case "number": {
            const trimmed = String(input.value || "").trim();
            if (!trimmed) {
              return void 0;
            }
            const parsed = Number(trimmed);
            return Number.isFinite(parsed) ? parsed : trimmed;
          }
          case "csv": {
            const values = arrayFromCsv(input.value);
            return values.length ? values : void 0;
          }
          case "color":
            return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
          case "json": {
            const parsed = parseEditorJsonObject(input.value);
            if (!parsed.valid) {
              input.setCustomValidity(this._editorLabel("ed.media_player.invalid_json_object"));
              input.setAttribute("aria-invalid", "true");
              return INVALID_EDITOR_VALUE;
            }
            input.setCustomValidity("");
            input.removeAttribute("aria-invalid");
            return parsed.value;
          }
          case "tristate":
            if (input.value === "true") {
              return true;
            }
            if (input.value === "false") {
              return false;
            }
            return void 0;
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
        if (nextValue === INVALID_EDITOR_VALUE) {
          return;
        }
        this._setFieldValue(input.dataset.field, nextValue);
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
        this._emitConfig();
      }
      _onShadowClick(event) {
        const toggleButton = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorToggle));
        if (toggleButton) {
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
          return;
        }
        const button = event.composedPath().find((node) => node instanceof HTMLButtonElement && Boolean(node.dataset.action));
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const action = button.dataset.action;
        const index = parseFiniteNumericValue(button.dataset.index) ?? -1;
        if (action === "add-player") {
          this._config.players = Array.isArray(this._config.players) ? this._config.players : [];
          this._config.players.push({
            entity: "",
            label: "",
            tap_action: {
              action: "more-info"
            },
            power_action_off: {
              action: "default"
            },
            power_action_on: {
              action: "default"
            },
            power_action_unavailable: {
              action: "default"
            }
          });
          this._emitConfig();
          return;
        }
        if (!Number.isInteger(index) || index < 0 || index >= this._config.players.length) {
          return;
        }
        if (action === "remove-player") {
          this._config.players.splice(index, 1);
          this._emitConfig();
          return;
        }
        if (action === "move-player-up") {
          moveItem(this._config.players, index, index - 1);
          this._emitConfig();
          return;
        }
        if (action === "move-player-down") {
          moveItem(this._config.players, index, index + 1);
          this._emitConfig();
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
        const tag = options.multiline ? "textarea" : "input";
        const inputType = options.type || "text";
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const valueType = options.valueType || "string";
        const inputValue = valueType === "json" ? formatEditorJsonValue(value) : value === void 0 || value === null ? "" : String(value);
        if (tag === "textarea") {
          return `
        <label class="editor-field editor-field--full">
          <span>${escapeHtml(tLabel)}</span>
          <textarea data-field="${escapeHtml(field)}" data-value-type="${escapeHtml(valueType)}" rows="${options.rows || 2}" ${placeholder}>${escapeHtml(inputValue)}</textarea>
        </label>
      `;
        }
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
      _renderTextareaField(label, field, value, options = {}) {
        return this._renderTextField(label, field, value, {
          ...options,
          multiline: true,
          fullWidth: options.fullWidth !== false
        });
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
      _horizontalLayoutAllowed() {
        const grid = isObject(this._config?.grid_options) ? this._config.grid_options : void 0;
        const columns = Number(grid && "columns" in grid ? grid.columns : void 0);
        return !(Number.isFinite(columns) && columns > 0 && columns < 7);
      }
      _renderSelectField(label, field, value, options, valueType = "string") {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-field">
        <span>${escapeHtml(tLabel)}</span>
        <select data-field="${escapeHtml(field)}" data-value-type="${escapeHtml(valueType)}">
          ${options.map((option) => {
          const optionValue = option.value === void 0 ? "auto" : String(option.value);
          const isSelected = value === option.value || option.value === void 0 && value === void 0;
          return `
                <option value="${escapeHtml(optionValue)}" ${isSelected ? "selected" : ""} ${option.disabled ? "disabled" : ""}>
                  ${escapeHtml(this._editorLabel(option.label))}
                </option>
              `;
        }).join("")}
        </select>
      </label>
    `;
      }
      _renderActionConfigFields(titleKey, path, rawAction = {}) {
        const action = isObject(rawAction) ? rawAction : {};
        return `
      <div class="player-editor-subgroup">
        <div class="player-editor-subgroup__title">${escapeHtml(this._editorLabel(titleKey))}</div>
        <div class="editor-grid">
          ${this._renderSelectField(
          "ed.media_player.action_block",
          `${path}.action`,
          action?.action || "default",
          [
            { value: "default", label: "ed.media_player.action_default" },
            { value: "none", label: "ed.entity.tap_none" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "navigate", label: "ed.media_player.action_navigate" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "call-service", label: "ed.entity.tap_service" }
          ]
        )}
          ${this._renderEntityField("ed.media_player.more_info_entity", `${path}.entity`, action?.entity, {
          placeholder: "media_player.salon"
        })}
          ${this._renderTextField("ed.media_player.navigation_path", `${path}.navigation_path`, action?.navigation_path, {
          placeholder: "/lovelace/salon"
        })}
          ${this._renderTextField("ed.entity.tap_url_field", `${path}.url`, action?.url || action?.url_path, {
          placeholder: "https://example.com"
        })}
          ${this._renderCheckboxField("ed.entity.tap_new_tab", `${path}.new_tab`, action?.new_tab === true)}
          ${this._renderTextField("ed.entity.tap_service_field", `${path}.service`, action?.service, {
          placeholder: "input_boolean.turn_off"
        })}
          ${this._renderTextareaField("ed.entity.tap_service_data_json", `${path}.service_data`, action?.service_data ?? action?.data, {
          placeholder: '{"entity_id":"input_boolean.media_power"}',
          rows: 4,
          valueType: "json"
        })}
        </div>
      </div>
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
          data-placeholder="${escapeHtml(options.placeholder || "")}"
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
      _renderPlayerCard(player, index) {
        const phShort = this._editorLabel("ed.media_player.name_placeholder");
        return `
      <div class="player-editor-card">
        <div class="player-editor-card__header">
          <div class="player-editor-card__title">${escapeHtml(this._editorLabel("ed.media_player.player_prefix"))} ${index + 1}</div>
          <div class="player-editor-card__actions">
            <button type="button" data-action="move-player-up" data-index="${index}" ${index === 0 ? "disabled" : ""}>${escapeHtml(this._editorLabel("ed.notifications.move_up"))}</button>
            <button type="button" data-action="move-player-down" data-index="${index}" ${index === this._config.players.length - 1 ? "disabled" : ""}>${escapeHtml(this._editorLabel("ed.notifications.move_down"))}</button>
            <button type="button" data-action="remove-player" data-index="${index}" class="danger">${escapeHtml(this._editorLabel("ed.notifications.remove"))}</button>
          </div>
        </div>
        <div class="player-editor-subgroup">
          <div class="player-editor-subgroup__title">${escapeHtml(this._editorLabel("ed.media_player.primary_subgroup"))}</div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderEntityField("ed.entity.quick_entity", `players.${index}.entity`, player.entity, {
          domains: ["media_player"],
          fullWidth: true
        })}
            ${this._renderIconPickerField("ed.entity.icon", `players.${index}.icon`, player.icon, {
          placeholder: "mdi:speaker",
          fullWidth: true
        })}
            ${this._renderTextField("ed.media_player.short_label", `players.${index}.label`, player.label, {
          placeholder: phShort,
          fullWidth: true
        })}
            ${this._renderTextField("ed.media_player.title_fixed", `players.${index}.title`, player.title, {
          fullWidth: true
        })}
            ${this._renderTextField("ed.media_player.subtitle_fixed", `players.${index}.subtitle`, player.subtitle, {
          fullWidth: true
        })}
          </div>
        </div>
        <div class="player-editor-subgroup">
          <div class="player-editor-subgroup__title">${escapeHtml(this._editorLabel("ed.media_player.behavior_subgroup"))}</div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.media_player.tv_mode", `players.${index}.tv_mode`, player.tv_mode === true)}
            ${this._renderCheckboxField("ed.media_player.show_sources", `players.${index}.show_source_controls`, player.show_source_controls !== false)}
            ${this._renderSelectField(
          "ed.media_player.visibility_subgroup",
          `players.${index}.show`,
          player.show,
          [
            { value: void 0, label: "ed.media_player.tristate_auto" },
            { value: true, label: "ed.media_player.tristate_always" },
            { value: false, label: "ed.media_player.tristate_never" }
          ],
          "tristate"
        )}
            ${this._renderTextField("ed.media_player.max_sources", `players.${index}.max_sources`, player.max_sources, {
          type: "number",
          valueType: "number"
        })}
            ${this._renderTextField("ed.media_player.browse_path", `players.${index}.browse_path`, player.browse_path, {
          placeholder: "/media-browser/browser"
        })}
            ${this._renderTextField("ed.media_player.custom_image", `players.${index}.image`, player.image, {
          placeholder: "/local/cover.png"
        })}
            ${this._renderTextField("ed.media_player.show_states", `players.${index}.show_states`, Array.isArray(player.show_states) ? player.show_states.join(", ") : "", {
          placeholder: "playing, paused",
          valueType: "csv",
          fullWidth: true
        })}
          </div>
        </div>
        <div class="editor-tap-actions-subsection editor-field--full">
          ${window.NodaliaUtils.renderEditorCollapsibleSectionHeaderHtml({
          titleKey: "ed.media_player.tap_on_card",
          hintKey: "ed.light.tap_actions_section_hint",
          toggleId: "tap_actions",
          expanded: this._showTapActionsSection === true,
          escapeHtml,
          editorLabel: (key) => this._editorLabel(key)
        })}
          ${this._showTapActionsSection ? `${this._renderActionConfigFields("ed.media_player.tap_on_card", `players.${index}.tap_action`, player.tap_action)}` : ""}</div>
        ${this._renderActionConfigFields("ed.media_player.power_action_off", `players.${index}.power_action_off`, player.power_action_off)}
        ${this._renderActionConfigFields("ed.media_player.power_action_active", `players.${index}.power_action_on`, player.power_action_on)}
        ${this._renderActionConfigFields("ed.media_player.power_action_unavailable", `players.${index}.power_action_unavailable`, player.power_action_unavailable)}
      </div>
    `;
      }
      _mountEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "players.0.entity";
        const nextValue = host.dataset.value || "";
        const placeholder = host.dataset.placeholder || "";
        const allowedDomains = String(host.dataset.domains || "").split(",").map((domain) => domain.trim()).filter(Boolean);
        let control;
        if (customElements.get("ha-entity-picker")) {
          control = document.createElement("ha-entity-picker");
          if (allowedDomains.length) {
            Object.assign(control, { includeDomains: allowedDomains });
            Object.assign(control, { entityFilter: (stateObj) => allowedDomains.some((domain) => String(stateObj?.entity_id || "").startsWith(`${domain}.`)) });
          }
          Object.assign(control, { allowCustomEntity: true });
          if (placeholder) {
            control.setAttribute("placeholder", placeholder);
          }
        } else if (customElements.get("ha-selector")) {
          control = document.createElement("ha-selector");
          Object.assign(control, { selector: {
            entity: allowedDomains.length === 1 ? { domain: allowedDomains[0] } : {}
          } });
        } else {
          control = document.createElement("select");
          const emptyOption = document.createElement("option");
          emptyOption.value = "";
          const entityLabel = this._editorLabel("ed.entity.quick_entity");
          emptyOption.textContent = String(entityLabel || "Select entity");
          control.appendChild(emptyOption);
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
        if ("hass" in control) Object.assign(control, { hass: this._hass });
        if ("value" in control) Object.assign(control, { value: nextValue });
        if (control.tagName !== "SELECT") {
          control.addEventListener("value-changed", this._onShadowValueChanged);
        }
        host.replaceChildren(control);
      }
      _mountIconPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        const field = host.dataset.field || "players.0.icon";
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
          Object.assign(control, { selector: {
            icon: {}
          } });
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
        if ("hass" in control) Object.assign(control, { hass: this._hass });
        if ("value" in control) Object.assign(control, { value: nextValue });
        if (control.tagName !== "INPUT") {
          control.addEventListener("value-changed", this._onShadowValueChanged);
        }
        host.replaceChildren(control);
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
        const hapticStyle = haptics.style || "medium";
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_section_action_default}
        ${EDITOR_TOGGLE_STYLES}
        .editor-field textarea[aria-invalid="true"] {
          border-color: color-mix(in srgb, var(--error-color, #ef4444) 75%, transparent);
        }
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.media_player.general_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.media_player.show_card",
          "show",
          config.show,
          [
            { value: void 0, label: "ed.media_player.tristate_auto" },
            { value: true, label: "ed.media_player.tristate_always" },
            { value: false, label: "ed.media_player.tristate_never" }
          ],
          "tristate"
        )}
            ${this._renderCheckboxField("ed.media_player.show_state_text", "show_state", config.show_state === true)}
            ${this._renderCheckboxField("ed.media_player.album_cover_background", "album_cover_background", config.album_cover_background !== false)}
            ${this._renderCheckboxField("ed.media_player.show_unavailable_badge", "show_unavailable_badge", config.show_unavailable_badge !== false)}
            ${this._renderCheckboxField("ed.media_player.show_desktop", "layout.show_desktop", config.layout.show_desktop === true)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.media_player.players_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.media_player.players_section_hint"))}</div>
          </div>
          <div class="player-editor-list">
            ${Array.isArray(config.players) && config.players.length ? config.players.map((player, index) => this._renderPlayerCard(player, index)).join("") : `<div class="empty-note">${escapeHtml(this._editorLabel("ed.media_player.players_empty"))}</div>`}
          </div>
          <div class="editor-actions">
            <button type="button" data-action="add-player">${escapeHtml(this._editorLabel("ed.media_player.add_player"))}</button>
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.media_player.layout_section"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.media_player.layout_dashboard_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.media_player.presentation_mode",
          "layout.mode",
          config.layout.mode || "auto",
          [
            { value: "auto", label: "ed.media_player.layout_auto" },
            { value: "standard", label: "ed.media_player.layout_standard" },
            { value: "square", label: "ed.media_player.layout_square" },
            { value: "chip", label: "ed.media_player.layout_chip", disabled: !this._horizontalLayoutAllowed() },
            { value: "compact", label: "ed.media_player.layout_compact" },
            { value: "artwork", label: "ed.media_player.layout_artwork" }
          ]
        )}
            ${this._renderCheckboxField("ed.media_player.fixed_card", "layout.fixed", config.layout.fixed === true)}
            ${this._renderCheckboxField("ed.media_player.reserve_space", "layout.reserve_space", config.layout.reserve_space === true)}
            ${this._renderSelectField(
          "ed.media_player.layout_position",
          "layout.position",
          config.layout.position,
          [
            { value: "bottom", label: "ed.media_player.position_bottom" },
            { value: "top", label: "ed.media_player.position_top" }
          ]
        )}
            ${this._renderTextField("ed.media_player.reserve_height", "layout.reserve_height", config.layout.reserve_height)}
            ${this._renderTextField("ed.media_player.layout_offset", "layout.offset", config.layout.offset)}
            ${this._renderTextField("ed.media_player.side_margin", "layout.side_margin", config.layout.side_margin)}
            ${this._renderTextField("ed.media_player.layout_max_width", "layout.max_width", config.layout.max_width)}
            ${this._renderTextField("ed.media_player.mobile_breakpoint", "layout.mobile_breakpoint", config.layout.mobile_breakpoint, {
          type: "number",
          valueType: "number"
        })}
            ${this._renderTextField("ed.media_player.layout_z_index", "layout.z_index", config.layout.z_index, {
          type: "number",
          valueType: "number"
        })}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.media_player.artwork_section"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.media_player.artwork_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField(
          "ed.media_player.artwork_blur_gradient",
          "artwork.blur_gradient",
          config.artwork?.mode === "blur"
        )}
            ${config.artwork?.mode === "blur" ? this._renderTextField("ed.media_player.artwork_blur", "artwork.blur", config.artwork?.blur, { type: "number", valueType: "number" }) : ""}
            ${this._renderTextField("ed.media_player.artwork_dim", "artwork.dim", config.artwork?.dim, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.media_player.artwork_saturation", "artwork.saturation", config.artwork?.saturation, { type: "number", valueType: "number" })}
            ${this._renderCheckboxField("ed.media_player.artwork_dynamic_colors", "artwork.dynamic_colors", config.artwork?.dynamic_colors !== false)}
            ${this._renderCheckboxField("ed.media_player.artwork_crossfade", "artwork.crossfade", config.artwork?.crossfade !== false)}
            ${this._renderCheckboxField("ed.media_player.progress_show", "progress.show", config.progress?.show !== false)}
            ${this._renderCheckboxField("ed.media_player.progress_draggable", "progress.draggable", config.progress?.draggable !== false)}
            ${this._renderCheckboxField("ed.media_player.idle_artwork_enabled", "idle_artwork.enabled", config.idle_artwork?.enabled !== false)}
            ${this._renderCheckboxField("ed.media_player.idle_artwork_slideshow", "idle_artwork.slideshow", config.idle_artwork?.slideshow !== false)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.person.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.media_player.haptics_section_hint"))}</div>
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
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.animations_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.media_player.animations_section_hint"))}</div>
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
                  ${this._renderTextField("ed.media_player.panel_tv_ms", "animations.panel_duration", animations.panel_duration, {
          type: "number"
        })}
                  ${this._renderTextField("ed.media_player.browser_duration_ms", "animations.browser_duration", animations.browser_duration, {
          type: "number"
        })}
                  ${this._renderTextField("ed.media_player.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, {
          type: "number"
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.media_player.styles_section_hint"))}</div>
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
                  ${this._renderColorField("ed.media_player.style_player_background", "styles.player.background", config.styles.player.background)}
                  ${this._renderTextField("ed.media_player.style_player_border", "styles.player.border", config.styles.player.border)}
                  ${this._renderTextField("ed.media_player.style_player_radius", "styles.player.border_radius", config.styles.player.border_radius)}
                  ${this._renderTextField("ed.media_player.style_player_shadow", "styles.player.box_shadow", config.styles.player.box_shadow)}
                  ${this._renderTextField("ed.media_player.style_player_padding", "styles.player.padding", config.styles.player.padding)}
                  ${this._renderTextField("ed.media_player.style_player_min_height", "styles.player.min_height", config.styles.player.min_height)}
                  ${this._renderTextField("ed.media_player.style_artwork_size", "styles.player.artwork_size", config.styles.player.artwork_size)}
                  ${this._renderTextField("ed.media_player.style_tv_artwork_size", "styles.player.tv_artwork_size", config.styles.player.tv_artwork_size)}
                  ${this._renderTextField("ed.media_player.style_control_size", "styles.player.control_size", config.styles.player.control_size)}
                  ${this._renderTextField("ed.media_player.style_title_size", "styles.player.title_size", config.styles.player.title_size)}
                  ${this._renderTextField("ed.media_player.style_subtitle_size", "styles.player.subtitle_size", config.styles.player.subtitle_size)}
                  ${this._renderTextField("ed.media_player.style_slider_wrap_height", "styles.player.slider_wrap_height", config.styles.player.slider_wrap_height)}
                  ${this._renderTextField("ed.media_player.style_slider_height", "styles.player.slider_height", config.styles.player.slider_height)}
                  ${this._renderTextField("ed.media_player.style_slider_thumb", "styles.player.slider_thumb_size", config.styles.player.slider_thumb_size)}
                  ${this._renderColorField("ed.media_player.style_progress_color", "styles.player.progress_color", config.styles.player.progress_color)}
                  ${this._renderColorField("ed.media_player.style_progress_background", "styles.player.progress_background", config.styles.player.progress_background)}
                  ${this._renderColorField("ed.media_player.style_overlay_color", "styles.player.overlay_color", config.styles.player.overlay_color)}
                  ${this._renderColorField("ed.media_player.style_active_tint", "styles.player.active_tint_color", config.styles.player.active_tint_color)}
                  ${this._renderTextField("ed.media_player.style_dot_size", "styles.player.dot_size", config.styles.player.dot_size)}
                  ${this._renderColorField("ed.media_player.style_accent_color", "styles.player.accent_color", config.styles.player.accent_color)}
                  ${this._renderColorField("ed.media_player.style_accent_background", "styles.player.accent_background", config.styles.player.accent_background)}
                  ${this._renderColorField("ed.media_player.style_browser_background", "styles.browser.background", config.styles.browser.background)}
                  ${this._renderTextField("ed.media_player.style_browser_border", "styles.browser.border", config.styles.browser.border)}
                  ${this._renderTextField("ed.media_player.style_browser_radius", "styles.browser.border_radius", config.styles.browser.border_radius)}
                  ${this._renderTextField("ed.media_player.style_browser_shadow", "styles.browser.box_shadow", config.styles.browser.box_shadow)}
                  ${this._renderColorField("ed.media_player.style_browser_backdrop", "styles.browser.backdrop", config.styles.browser.backdrop)}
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
    _lazyNodaliaMediaPlayerEditor = NodaliaMediaPlayerEditor;
    return NodaliaMediaPlayerEditor;
  }

  // src/cards/media-player/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaMediaPlayer, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaMediaPlayerEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Media Player",
    description: "This module turns your media player cards into the artwork of what is playing.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig,
    formatEditorJsonValue,
    parseEditorJsonObject,
    resolvePresentationMode,
    interpolatePlaybackProgress,
    supportsMediaSeek,
    rememberRecentArtwork,
    extractArtworkPalette,
    resetArtworkLayers,
    MediaPlayerArtworkController
  };
  window.__NODALIA_MEDIA_PLAYER__ = publicApi;
})();
