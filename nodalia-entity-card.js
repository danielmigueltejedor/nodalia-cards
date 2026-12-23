/* Generated from src/cards/entity. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/entity/entity-constants.ts
  var CARD_TAG = "nodalia-entity-card";
  var EDITOR_TAG = "nodalia-entity-card-editor";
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
  var COVER_SET_POSITION = 4;
  var LEGACY_ICON_OFF_COLOR_VALUES = [
    "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",
    "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 55%, transparent))"
  ];
  var AIR_QUALITY_METRIC_KEYS = [
    "pm1",
    "pm25",
    "pm4",
    "pm10",
    "tvoc",
    "co2",
    "temperature",
    "humidity"
  ];
  var AIR_QUALITY_GRAPH_SERIES_COLORS = Object.freeze({
    pm1: "#f29f05",
    pm25: "#42a5f5",
    pm4: "#7fd0c8",
    pm10: "#f56aa0",
    tvoc: "#b993ff",
    co2: "#7ad66f",
    temperature: "#d4783a",
    humidity: "#3f9d7a"
  });
  var AIR_QUALITY_ATTR_ALIASES = {
    pm1: ["pm1", "pm_1", "pm1_0", "pm_1_0"],
    pm25: ["pm25", "pm2_5", "pm2.5", "pm_2_5", "particulate_matter_2_5"],
    pm4: ["pm4", "pm_4", "pm4_0", "pm_4_0"],
    pm10: ["pm10", "pm_10", "pm10_0", "particulate_matter_10"],
    tvoc: ["tvoc", "voc", "total_voc", "total_volatile_organic_compounds"],
    co2: ["co2", "carbon_dioxide", "co2_ppm"],
    temperature: ["temperature", "temp"],
    humidity: ["humidity", "relative_humidity"]
  };
  var AIR_QUALITY_WHO_BANDS = {
    pm1: [
      { max: 15, level: "good" },
      { max: 25, level: "moderate" },
      { max: 37.5, level: "unhealthy_sensitive" },
      { max: 50, level: "unhealthy" },
      { max: 75, level: "very_unhealthy" },
      { max: Infinity, level: "hazardous" }
    ],
    pm25: [
      { max: 15, level: "good" },
      { max: 25, level: "moderate" },
      { max: 37.5, level: "unhealthy_sensitive" },
      { max: 50, level: "unhealthy" },
      { max: 75, level: "very_unhealthy" },
      { max: Infinity, level: "hazardous" }
    ],
    pm4: [
      { max: 20, level: "good" },
      { max: 35, level: "moderate" },
      { max: 50, level: "unhealthy_sensitive" },
      { max: 70, level: "unhealthy" },
      { max: 100, level: "very_unhealthy" },
      { max: Infinity, level: "hazardous" }
    ],
    pm10: [
      { max: 45, level: "good" },
      { max: 50, level: "moderate" },
      { max: 75, level: "unhealthy_sensitive" },
      { max: 100, level: "unhealthy" },
      { max: 150, level: "very_unhealthy" },
      { max: Infinity, level: "hazardous" }
    ],
    tvoc_ugm3: [
      { max: 300, level: "good" },
      { max: 1e3, level: "moderate" },
      { max: 3e3, level: "unhealthy_sensitive" },
      { max: 1e4, level: "unhealthy" },
      { max: 25e3, level: "very_unhealthy" },
      { max: Infinity, level: "hazardous" }
    ],
    tvoc_ppb: [
      { max: 220, level: "good" },
      { max: 660, level: "moderate" },
      { max: 2200, level: "unhealthy_sensitive" },
      { max: 5500, level: "unhealthy" },
      { max: 11e3, level: "very_unhealthy" },
      { max: Infinity, level: "hazardous" }
    ],
    co2: [
      { max: 800, level: "good" },
      { max: 1e3, level: "moderate" },
      { max: 1500, level: "unhealthy_sensitive" },
      { max: 2e3, level: "unhealthy" },
      { max: 5e3, level: "very_unhealthy" },
      { max: Infinity, level: "hazardous" }
    ]
  };
  var AIR_QUALITY_LEVEL_RANK = {
    good: 0,
    moderate: 1,
    unhealthy_sensitive: 2,
    unhealthy: 3,
    very_unhealthy: 4,
    hazardous: 5
  };
  var AIR_QUALITY_LEVEL_COLORS = {
    good: "#3f9d7a",
    moderate: "#c9a227",
    unhealthy_sensitive: "#d4783a",
    unhealthy: "#d4544c",
    very_unhealthy: "#a8324a",
    hazardous: "#6b2140",
    unknown: "var(--primary-text-color)"
  };
  var AIR_QUALITY_POLLUTION_KEYS = /* @__PURE__ */ new Set(["pm1", "pm25", "pm4", "pm10", "tvoc", "co2"]);
  var AIR_QUALITY_COMFORT_KEYS = /* @__PURE__ */ new Set(["temperature", "humidity"]);
  var AIR_QUALITY_HISTORY_REFRESH_MS = 18e4;
  var OVERVIEW_LAYOUTS = /* @__PURE__ */ new Set(["battery", "network"]);
  var NETWORK_ROLES = /* @__PURE__ */ new Set(["auto", "status", "download", "upload", "latency", "signal", "traffic"]);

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
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/entity/entity-runtime.ts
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
  var sanitizeCssValue = utils.sanitizeCssValue.bind(utils);

  // src/cards/entity/entity-config.ts
  var DEFAULT_CONFIG = {
    entity: "",
    name: "",
    icon: "",
    icon_active: "",
    icon_inactive: "",
    use_entity_icon: true,
    entity_picture: "",
    show_entity_picture: false,
    number_decimals: 2,
    tap_action: "auto",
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
    show_state: true,
    state_chip_on_title_row: false,
    state_position: "below",
    primary_attribute: "",
    secondary_attribute: "",
    show_primary_chip: true,
    show_secondary_chip: true,
    compact_layout_mode: "auto",
    layout: "default",
    air_quality: {
      pm1: "",
      pm25: "",
      pm4: "",
      pm10: "",
      tvoc: "",
      temperature: "",
      humidity: "",
      co2: "",
      guidelines: "who",
      show_graphs: false,
      graph_hours: 24,
      graph_points: 96,
      graph_series: {
        pm1: true,
        pm25: true,
        pm4: true,
        pm10: true,
        tvoc: true,
        co2: true,
        temperature: true,
        humidity: true
      },
      graph_colors: {
        pm1: "#f29f05",
        pm25: "#42a5f5",
        pm4: "#7fd0c8",
        pm10: "#f56aa0",
        tvoc: "#b993ff",
        co2: "#7ad66f",
        temperature: "#d4783a",
        humidity: "#3f9d7a"
      }
    },
    battery: {
      entities: []
    },
    network: {
      entities: []
    },
    quick_actions: [],
    language: "auto",
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: ["homeassistant"]
    },
    haptics: {
      enabled: true,
      style: "medium",
      fallback_vibrate: false
    },
    animations: {
      enabled: true,
      content_duration: 420,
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
      title_size: "12px"
    }
  };
  var STUB_CONFIG = {
    entity: "switch.lampara",
    name: "Lampara",
    number_decimals: 2,
    tap_action: "auto",
    show_state: true,
    state_chip_on_title_row: false,
    state_position: "below",
    quick_actions: [
      {
        icon: "mdi:power",
        type: "toggle",
        label: "Toggle"
      },
      {
        icon: "mdi:cog",
        type: "more-info",
        label: "Detalles"
      }
    ]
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
  function entityScalar(value) {
    return String(value ?? "").trim();
  }
  function normalizeAirQualityBlock(raw = {}) {
    const source = isObject(raw) ? raw : {};
    const hours = parseFiniteNumericValue(source.graph_hours);
    const points = parseFiniteNumericValue(source.graph_points);
    const graphSeries = isObject(source.graph_series) ? source.graph_series : {};
    const graphColors = isObject(source.graph_colors) ? source.graph_colors : {};
    return {
      pm1: entityScalar(source.pm1),
      pm25: entityScalar(source.pm25) || entityScalar(source.pm2_5 ?? source["pm2.5"]),
      pm4: entityScalar(source.pm4),
      pm10: entityScalar(source.pm10),
      tvoc: entityScalar(source.tvoc),
      temperature: entityScalar(source.temperature),
      humidity: entityScalar(source.humidity),
      co2: entityScalar(source.co2),
      guidelines: String(source.guidelines ?? "who").trim().toLowerCase() === "none" ? "none" : "who",
      show_graphs: source.show_graphs === true,
      graph_hours: hours !== null ? clamp(Math.round(hours), 1, 168) : 24,
      graph_points: points !== null ? clamp(Math.round(points), 8, 96) : 96,
      graph_series: Object.fromEntries(AIR_QUALITY_METRIC_KEYS.map((kind) => [
        kind,
        graphSeries[kind] !== false
      ])),
      graph_colors: Object.fromEntries(AIR_QUALITY_METRIC_KEYS.map((kind) => [
        kind,
        sanitizeCssValue(graphColors[kind], AIR_QUALITY_GRAPH_SERIES_COLORS[kind])
      ]))
    };
  }
  function normalizeOverviewEntities(raw, options = {}) {
    const entries = Array.isArray(raw) ? raw : [];
    return entries.filter((item) => typeof item === "string" || isObject(item)).map((item) => {
      const source = typeof item === "string" ? { entity: item } : item;
      const normalized = {
        entity: entityScalar(source.entity),
        name: String(source.name ?? "").trim(),
        icon: String(source.icon ?? "").trim()
      };
      if (options.network === true) {
        const role = String(source.role ?? "auto").trim().toLowerCase();
        normalized.role = NETWORK_ROLES.has(role) ? role : "auto";
      }
      return normalized;
    }).filter((item) => item.entity || item.name || item.icon).slice(0, 16);
  }
  function normalizeBatteryBlock(raw) {
    const source = isObject(raw) ? raw : {};
    return { entities: normalizeOverviewEntities(source.entities) };
  }
  function normalizeNetworkBlock(raw) {
    const source = isObject(raw) ? raw : {};
    return { entities: normalizeOverviewEntities(source.entities, { network: true }) };
  }
  function serializeActionObject(value) {
    return isObject(value) ? JSON.stringify(value) : String(value ?? "").trim();
  }
  function normalizeConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const defaults = DEFAULT_CONFIG;
    const config = mergeConfig(defaults, raw);
    const rawStyles = isObject(config.styles) ? config.styles : {};
    const iconStyles = isObject(rawStyles.icon) ? rawStyles.icon : cloneConfigValue(DEFAULT_CONFIG.styles.icon);
    rawStyles.icon = iconStyles;
    config.styles = rawStyles;
    iconStyles.background = window.NodaliaBubbleContrast?.normalizeNeutralBubbleBackground?.(
      iconStyles.background,
      DEFAULT_CONFIG.styles.icon.background
    ) || iconStyles.background;
    const normalizedStatePosition = String(config.state_position || "").toLowerCase();
    if (normalizedStatePosition === "right" || normalizedStatePosition === "below") {
      config.state_position = normalizedStatePosition;
    } else {
      config.state_position = config.state_chip_on_title_row === true ? "right" : "below";
    }
    const quickActions = Array.isArray(config.quick_actions) ? config.quick_actions.filter((item) => isObject(item)).map((action) => ({
      icon: typeof action.icon === "string" && action.icon ? action.icon : "mdi:flash",
      type: typeof action.type === "string" && action.type ? action.type : "toggle",
      label: typeof action.label === "string" ? action.label : "",
      entity: typeof action.entity === "string" ? action.entity : "",
      service: typeof action.service === "string" ? action.service : "",
      service_data: serializeActionObject(action.service_data)
    })) : [];
    migrateLegacyIconOffColor(iconStyles, DEFAULT_CONFIG.styles.icon.off_color);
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
      applyTap(config, {
        actionKey: "hold_action",
        serviceKey: "hold_service",
        serviceDataKey: "hold_service_data",
        serviceTargetKey: "hold_service_target",
        urlKey: "hold_url",
        navigationKey: "hold_navigation_path",
        newTabKey: "hold_new_tab"
      }, raw.hold_action ?? config.hold_action, "none");
      applyTap(config, {
        actionKey: "icon_tap_action",
        serviceKey: "icon_tap_service",
        serviceDataKey: "icon_tap_service_data",
        serviceTargetKey: "icon_tap_service_target",
        urlKey: "icon_tap_url",
        navigationKey: "icon_navigation_path",
        newTabKey: "icon_tap_new_tab"
      }, raw.icon_tap_action ?? config.icon_tap_action, "");
      applyTap(config, {
        actionKey: "icon_hold_action",
        serviceKey: "icon_hold_service",
        serviceDataKey: "icon_hold_service_data",
        serviceTargetKey: "icon_hold_service_target",
        urlKey: "icon_hold_url",
        navigationKey: "icon_hold_navigation_path",
        newTabKey: "icon_hold_new_tab"
      }, raw.icon_hold_action ?? config.icon_hold_action, "");
      applyTap(config, {
        actionKey: "double_tap_action",
        serviceKey: "double_tap_service",
        serviceDataKey: "double_tap_service_data",
        serviceTargetKey: "double_tap_service_target",
        urlKey: "double_tap_url",
        navigationKey: "double_tap_navigation_path",
        newTabKey: "double_tap_new_tab"
      }, raw.double_tap_action ?? config.double_tap_action, "none");
      applyTap(config, {
        actionKey: "icon_double_tap_action",
        serviceKey: "icon_double_tap_service",
        serviceDataKey: "icon_double_tap_service_data",
        serviceTargetKey: "icon_double_tap_service_target",
        urlKey: "icon_double_tap_url",
        navigationKey: "icon_double_tap_navigation_path",
        newTabKey: "icon_double_tap_new_tab"
      }, raw.icon_double_tap_action ?? config.icon_double_tap_action, "");
    }
    if (String(config.icon_tap_action || "").trim() === "") {
      config.icon_tap_action = "";
    }
    if (String(config.icon_hold_action || "").trim() === "") {
      config.icon_hold_action = "";
    }
    if (String(config.icon_double_tap_action || "").trim() === "") {
      config.icon_double_tap_action = "";
    }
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
    if (config.tap_action === "navigate" && !config.navigation_path && config.tap_url) {
      config.navigation_path = config.tap_url;
    }
    if (config.hold_action === "navigate" && !config.hold_navigation_path && config.hold_url) {
      config.hold_navigation_path = config.hold_url;
    }
    config.language = String(config.language ?? "auto").trim() || "auto";
    config.double_tap_service = String(config.double_tap_service ?? "").trim();
    config.double_tap_service_data = serializeActionObject(config.double_tap_service_data);
    config.double_tap_service_target = serializeActionObject(config.double_tap_service_target);
    config.double_tap_url = String(config.double_tap_url ?? "").trim();
    config.double_tap_navigation_path = String(config.double_tap_navigation_path ?? "").trim();
    config.double_tap_new_tab = config.double_tap_new_tab === true;
    config.icon_double_tap_service = String(config.icon_double_tap_service ?? "").trim();
    config.icon_double_tap_service_data = serializeActionObject(config.icon_double_tap_service_data);
    config.icon_double_tap_service_target = serializeActionObject(config.icon_double_tap_service_target);
    config.icon_double_tap_url = String(config.icon_double_tap_url ?? "").trim();
    config.icon_double_tap_navigation_path = String(config.icon_double_tap_navigation_path ?? "").trim();
    config.icon_double_tap_new_tab = config.icon_double_tap_new_tab === true;
    if (config.double_tap_action === "navigate" && !config.double_tap_navigation_path && config.double_tap_url) {
      config.double_tap_navigation_path = config.double_tap_url;
    }
    config.entity_picture = String(config.entity_picture ?? "").trim();
    config.show_entity_picture = config.show_entity_picture === true;
    const layoutKey = String(config.layout ?? "default").trim().toLowerCase();
    config.layout = layoutKey === "air_quality" || OVERVIEW_LAYOUTS.has(layoutKey) ? layoutKey : "default";
    config.security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? { ...DEFAULT_CONFIG.security, ...isObject(config.security) ? config.security : {} };
    const fields = {
      entity: typeof config.entity === "string" ? config.entity : "",
      language: String(config.language),
      layout: String(config.layout),
      quick_actions: quickActions,
      air_quality: normalizeAirQualityBlock(config.air_quality),
      battery: normalizeBatteryBlock(config.battery),
      network: normalizeNetworkBlock(config.network),
      styles: normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles)
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }

  // src/shared/history-geometry.ts
  var MAX_SAMPLES = 1e4;
  var clamp2 = (value, min, max) => Math.min(max, Math.max(min, value));
  var isObject2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function parseHistoryTimestamp(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value > 1e12 ? value : value * 1e3;
    const parsed = Date.parse(String(value ?? ""));
    return Number.isFinite(parsed) ? parsed : null;
  }
  function validPoints(value) {
    if (!Array.isArray(value)) return [];
    const points = Array.from(value);
    return points.every((point) => isObject2(point) && typeof point.x === "number" && Number.isFinite(point.x) && typeof point.y === "number" && Number.isFinite(point.y)) ? points : [];
  }
  function buildSmoothPath(value) {
    const points = validPoints(value);
    const first = points[0];
    if (!first) return "";
    if (points.length === 1) {
      return `M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`;
    }
    let path = `M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`;
    for (let index = 0; index < points.length - 1; index += 1) {
      const p0 = points[index - 1] || points[index];
      const p1 = points[index];
      const p2 = points[index + 1];
      const p3 = points[index + 2] || p2;
      if (!p0 || !p1 || !p2 || !p3) return "";
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return path;
  }
  function buildAreaPath(value, bottomY) {
    const points = validPoints(value);
    if (!Array.isArray(points) || points.length === 0) {
      return "";
    }
    const linePath = buildSmoothPath(points);
    const first = points[0];
    const last = points[points.length - 1];
    if (!first || !last || !Number.isFinite(bottomY)) return "";
    return `${linePath} L ${last.x.toFixed(2)} ${bottomY.toFixed(2)} L ${first.x.toFixed(2)} ${bottomY.toFixed(2)} Z`;
  }
  function buildInterpolatedSamples(value, startMs, endMs, pointsCount, fallbackValue = null) {
    if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs < startMs || !Number.isFinite(pointsCount) || pointsCount < 1) return [];
    pointsCount = Math.min(MAX_SAMPLES, Math.floor(pointsCount));
    const events = Array.isArray(value) ? value.filter((event) => isObject2(event) && typeof event.ts === "number" && Number.isFinite(event.ts) && typeof event.value === "number" && Number.isFinite(event.value)) : [];
    if (!events.length) {
      if (fallbackValue === null || !Number.isFinite(fallbackValue)) {
        return [];
      }
      return Array.from({ length: pointsCount }, (_item, index) => ({
        ts: startMs + (endMs - startMs) * index / Math.max(pointsCount - 1, 1),
        value: fallbackValue
      }));
    }
    const spanMs = Math.max(endMs - startMs, 1);
    const bucketSize = spanMs / Math.max(pointsCount - 1, 1);
    const buckets = Array.from({ length: pointsCount }, () => []);
    events.forEach((event) => {
      const clampedTs = clamp2(event.ts, startMs, endMs);
      const rawIndex = Math.floor((clampedTs - startMs) / Math.max(bucketSize, 1));
      const bucketIndex = clamp2(rawIndex, 0, pointsCount - 1);
      buckets[bucketIndex]?.push(event.value);
    });
    let lastValue = fallbackValue !== null && Number.isFinite(fallbackValue) ? fallbackValue : buckets.flat().find(Number.isFinite);
    return buckets.map((bucket, index) => {
      const sampleTs = startMs + (endMs - startMs) * index / Math.max(pointsCount - 1, 1);
      if (bucket.length) {
        lastValue = bucket.reduce((sum, value2) => sum + value2, 0) / bucket.length;
      }
      return {
        ts: sampleTs,
        value: lastValue !== void 0 && Number.isFinite(lastValue) ? lastValue : 0
      };
    });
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

  // src/cards/entity/entity-helpers.ts
  function resolveAirQualityLevelFromBands(value, bands) {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null || !Array.isArray(bands) || !bands.length) {
      return "unknown";
    }
    const validBands = [];
    for (const band of bands) {
      if (!isObject(band) || typeof band.level !== "string") continue;
      const max = band.max === Infinity ? Infinity : parseFiniteNumericValue(band.max);
      if (max !== null) validBands.push({ max, level: band.level });
    }
    for (const band of validBands) {
      if (numeric <= band.max) return band.level;
    }
    return validBands[validBands.length - 1]?.level || "unknown";
  }
  function resolveAirQualityLevelFromAqi(value) {
    const numeric = parseFiniteNumericValue(value);
    if (numeric === null) {
      return "unknown";
    }
    if (numeric <= 50) return "good";
    if (numeric <= 100) return "moderate";
    if (numeric <= 150) return "unhealthy_sensitive";
    if (numeric <= 200) return "unhealthy";
    if (numeric <= 300) return "very_unhealthy";
    return "hazardous";
  }
  function resolveMetricGuidelineBands(kind, unit = "") {
    const unitKey = String(unit || "").toLowerCase();
    if (kind === "tvoc") {
      if (unitKey.includes("ppb")) {
        return AIR_QUALITY_WHO_BANDS.tvoc_ppb;
      }
      return AIR_QUALITY_WHO_BANDS.tvoc_ugm3;
    }
    return typeof kind === "string" && isGuidelineKey(kind) ? AIR_QUALITY_WHO_BANDS[kind] : null;
  }
  function isGuidelineKey(key) {
    return Object.prototype.hasOwnProperty.call(AIR_QUALITY_WHO_BANDS, key);
  }
  function isLevel(key) {
    return typeof key === "string" && Object.prototype.hasOwnProperty.call(AIR_QUALITY_LEVEL_RANK, key);
  }
  function isMetric(key) {
    return typeof key === "string" && Object.prototype.hasOwnProperty.call(AIR_QUALITY_ATTR_ALIASES, key);
  }
  function worseAirQualityLevel(left, right) {
    const leftRank = isLevel(left) ? AIR_QUALITY_LEVEL_RANK[left] : void 0;
    const rightRank = isLevel(right) ? AIR_QUALITY_LEVEL_RANK[right] : void 0;
    if (leftRank === void 0) {
      return rightRank !== void 0 && isLevel(right) ? right : "unknown";
    }
    if (rightRank === void 0 && isLevel(left)) {
      return left;
    }
    return rightRank !== void 0 && rightRank > leftRank && isLevel(right) ? right : isLevel(left) ? left : "unknown";
  }
  function readAirQualityAttribute(state, kind) {
    const attrs = state?.attributes || {};
    for (const alias of isMetric(kind) ? AIR_QUALITY_ATTR_ALIASES[kind] : []) {
      if (attrs[alias] !== void 0 && attrs[alias] !== null && attrs[alias] !== "") {
        return attrs[alias];
      }
    }
    return null;
  }
  function parseAirQualityNumeric(value) {
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
    const match = String(value ?? "").trim().match(/-?\d+(?:[.,]\d+)?/);
    if (!match) {
      return Number.NaN;
    }
    return Number(match[0].replace(",", "."));
  }
  function finiteSample(value) {
    return isObject(value) && typeof value.ts === "number" && Number.isFinite(value.ts) && typeof value.value === "number" && Number.isFinite(value.value);
  }
  function buildAirQualityChartGeometry(seriesEntries = []) {
    const width = 100;
    const height = 42;
    const paddingX = 0;
    const paddingTop = 3;
    const paddingBottom = 3;
    const usable = [];
    for (const entry of Array.isArray(seriesEntries) ? seriesEntries : []) {
      if (!isObject(entry) || !Array.isArray(entry.samples)) continue;
      const samples = entry.samples.filter(finiteSample);
      if (samples.length) usable.push({ ...entry, samples });
    }
    let min = Infinity;
    let max = -Infinity;
    usable.forEach((entry) => {
      entry.samples.forEach((sample) => {
        if (Number.isFinite(sample?.value)) {
          min = Math.min(min, sample.value);
          max = Math.max(max, sample.value);
        }
      });
    });
    if (!Number.isFinite(min) || !Number.isFinite(max)) {
      return { width, height, paddingX, paddingTop, paddingBottom, min: null, max: null, paths: [] };
    }
    if (max <= min) {
      max = min + 1;
    }
    if (!Number.isFinite(max - min) || max <= min) {
      return { width, height, paddingX, paddingTop, paddingBottom, min: null, max: null, paths: [] };
    }
    const spanX = width - paddingX * 2;
    const paths = usable.map((entry) => {
      const points = entry.samples.map((sample, index) => {
        const x = paddingX + spanX * index / Math.max(entry.samples.length - 1, 1);
        const normalized = clamp((sample.value - min) / (max - min), 0, 1);
        const y = paddingTop + (height - paddingTop - paddingBottom) * (1 - normalized);
        return {
          x,
          y,
          ts: sample.ts,
          value: sample.value
        };
      });
      return {
        ...entry,
        points,
        linePath: buildSmoothPath(points),
        fillPath: buildAreaPath(points, height - paddingBottom)
      };
    });
    return { width, height, paddingX, paddingTop, paddingBottom, min, max, paths };
  }
  function getAirQualityHoverPayload(geometry, hoverState) {
    if (!geometry?.paths?.length || !isObject(hoverState)) {
      return null;
    }
    const path = geometry.paths.find((entry) => entry.kind === hoverState.kind);
    if (!path?.points?.length) {
      return null;
    }
    const requestedPosition = parseFiniteNumericValue(hoverState.position);
    const position = clamp(
      requestedPosition !== null ? requestedPosition : parseFiniteNumericValue(hoverState.index) || 0,
      0,
      path.points.length - 1
    );
    const leftIndex = Math.floor(position);
    const rightIndex = Math.ceil(position);
    const fraction = position - leftIndex;
    const leftPoint = path.points[leftIndex];
    const rightPoint = path.points[rightIndex] || leftPoint;
    if (!leftPoint || !rightPoint) return null;
    const interpolate = (key) => leftPoint[key] + (rightPoint[key] - leftPoint[key]) * fraction;
    const point = {
      x: interpolate("x"),
      y: interpolate("y"),
      ts: interpolate("ts"),
      value: interpolate("value")
    };
    const index = clamp(Math.round(position), 0, path.points.length - 1);
    return {
      kind: path.kind,
      index,
      position,
      label: path.label,
      unit: path.unit,
      color: path.color,
      ts: point.ts,
      value: point.value,
      x: point.x,
      y: point.y,
      xPercent: clamp(point.x / geometry.width * 100, 0, 100),
      yPercent: clamp(point.y / geometry.height * 100, 0, 100)
    };
  }
  function parseNumericValue(value) {
    if (typeof value === "number") {
      return Number.isFinite(value) ? value : null;
    }
    const rawValue = String(value ?? "").trim();
    if (!rawValue || !/^-?\d+(?:[.,]\d+)?$/.test(rawValue)) {
      return null;
    }
    const numericValue = Number(rawValue.replace(",", "."));
    return Number.isFinite(numericValue) ? numericValue : null;
  }
  function trimInsignificantZeros(value) {
    const mark = Math.max(value.lastIndexOf("."), value.lastIndexOf(","));
    if (mark < 0) return value;
    let end = value.length;
    while (end > mark + 1 && value.charCodeAt(end - 1) === 48) end -= 1;
    if (end === mark + 1) end = mark;
    return value.slice(0, end);
  }
  function formatNumericValue(value, maximumFractionDigits = 2) {
    const numericValue = parseNumericValue(value);
    if (numericValue === null) {
      return String(value ?? "");
    }
    const safeDigits = clamp(Math.round(parseFiniteNumericValue(maximumFractionDigits) ?? 2), 0, 6);
    return trimInsignificantZeros(numericValue.toFixed(safeDigits));
  }
  function formatNumericValueWithUnit(value, unit = "", maximumFractionDigits = 2) {
    const formattedValue = formatNumericValue(value, maximumFractionDigits);
    const normalizedUnit = String(unit || "").trim();
    if (!normalizedUnit) {
      return formattedValue;
    }
    return `${formattedValue}${normalizedUnit.startsWith("°") ? "" : " "}${normalizedUnit}`;
  }
  function getValueSignature(value) {
    if (value === void 0 || value === null) {
      return "";
    }
    if (Array.isArray(value)) {
      return `a:${value.length}|${value.map((item) => String(item ?? "")).join(",")}`;
    }
    if (isObject(value)) {
      const keys = Object.keys(value).sort((left, right) => left.localeCompare(right, "en"));
      return `o:${keys.length}|${keys.map((key) => `${key}=${String(value[key] ?? "")}`).join(",")}`;
    }
    return String(value);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("off_color")) {
      return "var(--primary-text-color)";
    }
    if (normalizedField.endsWith("accent_background")) {
      return "rgba(113, 192, 255, 0.18)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function shouldDarkenEntityBubbleIconGlyph(state, accentColor) {
    return Boolean(window.NodaliaBubbleContrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor));
  }
  function resolveEntityBubbleIconGlyphColor(accentColor, state) {
    const accent = String(accentColor || "").trim() || "var(--primary-color)";
    let accentWeight = 72;
    try {
      const resolver = window.NodaliaBubbleContrast?.resolveBubbleIconGlyphColor;
      if (typeof resolver === "function") {
        return resolver(state, accent);
      }
      accentWeight = shouldDarkenEntityBubbleIconGlyph(state, accent) ? 42 : 72;
    } catch (_error) {
    }
    return `color-mix(in srgb, ${accent} ${accentWeight}%, var(--primary-text-color))`;
  }
  function isUnavailableState(state) {
    return normalizeTextKey(state?.state) === "unavailable";
  }
  function getEntityDomain(state) {
    const entityId = String(state?.entity_id || "");
    return entityId.includes(".") ? entityId.split(".")[0] ?? "" : "";
  }
  function isSelectDomainEntity(state) {
    const domain = getEntityDomain(state);
    return domain === "select" || domain === "input_select";
  }
  function getSelectEntityOptions(state) {
    if (!state?.attributes) {
      return [];
    }
    const options = state.attributes.options;
    if (!Array.isArray(options)) {
      return [];
    }
    return options.map((item) => String(item ?? "").trim()).filter(Boolean);
  }
  function getSelectEntityCurrentValue(state) {
    return String(state?.state ?? "").trim();
  }
  function humanizeSelectOptionLabel(raw) {
    return String(raw ?? "").replace(/_/g, " ").replace(/\b\w/g, (match) => match.toUpperCase()).trim();
  }
  function getHomeAssistantStateDisplayValue(state, hass = null) {
    const attrs = state?.attributes || {};
    const rawState = String(state?.state ?? "").trim();
    const formatters = [
      hass?.formatEntityState,
      typeof window !== "undefined" ? window.hass?.formatEntityState : null
    ];
    for (const formatter of formatters) {
      if (typeof formatter !== "function") {
        continue;
      }
      if (!state) continue;
      try {
        const formatted = String(formatter.call(hass || window.hass, state) ?? "").trim();
        if (formatted && formatted !== rawState) {
          return formatted;
        }
      } catch (_error) {
      }
    }
    const candidates = [
      attrs.state_translated,
      attrs.translated_state,
      attrs.state_display,
      attrs.display_state,
      attrs.friendly_state
    ];
    return candidates.map((value) => String(value ?? "").trim()).find((value) => value && value !== rawState) || "";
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
    if (domain === "select" || domain === "input_select") {
      return "mdi:format-list-bulleted";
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
    return "";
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

  // src/cards/entity/entity-card.ts
  var entityActionElement = (node) => node instanceof HTMLElement;
  var isOverviewLayout = (value) => value === "battery" || value === "network";
  var airLevelColors = AIR_QUALITY_LEVEL_COLORS;
  var finiteEntityValue = (value) => typeof value === "number" && Number.isFinite(value);
  var _lazyNodaliaEntityCard;
  function loadNodaliaEntityCard() {
    if (_lazyNodaliaEntityCard) {
      return _lazyNodaliaEntityCard;
    }
    class NodaliaEntityCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        return applyStubEntity({ ...STUB_CONFIG }, hass, [], entities, entitiesFallback);
      }
      static getEntitySuggestion(hass, entityId) {
        if (!hass) return [];
        return [
          window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
            label: "Entity",
            buildConfig: (_hass, selectedEntityId) => ({
              entity: selectedEntityId,
              show_state: true,
              compact_layout_mode: "auto"
            })
          })
        ].filter(Boolean);
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._animationWork = createViewAnimationWork();
        this._aqHistoryGeneration = 0;
        this._viewGeneration = 0;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._config = normalizeConfig({});
        this._hass = null;
        this._optimisticToggle = null;
        this._optimisticToggleTimer = 0;
        this._aqHistoryCache = null;
        this._aqHistoryKey = "";
        this._aqHistoryAbort = null;
        this._aqHistoryTimer = 0;
        this._aqHistoryLoading = false;
        this._aqHoverPreview = null;
        this._aqHiddenSeries = /* @__PURE__ */ new Set();
        this._aqHoverTimeFormatter = null;
        this._aqHoverTimeFormatterLocale = "";
        this._cardWidth = 0;
        this._isCompactLayout = false;
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._entranceAnimationResetTimer = 0;
        this._suppressNextEntityTap = false;
        this._selectPickerOpen = false;
        this._selectPickerAnimating = false;
        this._selectPickerAnimationToken = 0;
        this._resizeObserver = null;
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowPointerDown = this._onShadowPointerDown.bind(this);
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
        this._onShadowPointerMove = this._onShadowPointerMove.bind(this);
        this._onShadowPointerLeave = this._onShadowPointerLeave.bind(this);
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("pointerdown", this._onShadowPointerDown);
        this.shadowRoot?.addEventListener("pointermove", this._onShadowPointerMove);
        this.shadowRoot?.addEventListener("pointerleave", this._onShadowPointerLeave);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
        this._detachHostHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const path = event.composedPath();
            const actionTarget = path.find(
              (node) => entityActionElement(node) && Boolean(node.dataset.entityAction)
            );
            const action = actionTarget?.dataset?.entityAction;
            return action === "body" || action === "icon" ? action : null;
          },
          shouldBeginHold: (zone) => {
            const state = this._getState();
            return Boolean(state && this._canRunHoldAction(state, zone));
          },
          onHold: (zone) => {
            const state = this._getState();
            if (!state) {
              return;
            }
            this._triggerPressAnimation(this.shadowRoot?.querySelector(".entity-card__content"));
            this._triggerPressAnimation(this.shadowRoot?.querySelector(".entity-card__icon"));
            this._performHoldAction(state, zone);
          },
          markHoldConsumedClick: () => {
            this._suppressNextEntityTap = true;
            window.NodaliaUtils?.cancelCardZoneTap?.(this);
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextEntityTap = false;
          }
        }) : () => {
        };
      }
      _observeWidth() {
        const observer = new ResizeObserver((entries) => {
          if (!this.isConnected || this._resizeObserver !== observer) return;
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
          const signature = this._getRenderSignature();
          if (signature === this._lastRenderSignature) {
            return;
          }
          this._lastRenderSignature = signature;
          this._render();
        });
        this._resizeObserver = observer;
        observer.observe(this);
      }
      connectedCallback() {
        this._detachHostHold?.reconnect?.();
        this._observeWidth();
        this._scheduleOptimisticToggleTimeout();
        this._animateContentOnNextRender = true;
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      disconnectedCallback() {
        this._releaseViewWork();
        this._detachHostHold?.();
        this._cardLayoutNotifier?.cancel();
        this._resizeObserver?.disconnect();
        this._resizeObserver = null;
        if (this._entranceAnimationResetTimer) {
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        this._animateContentOnNextRender = true;
        this._selectPickerOpen = false;
        this._selectPickerAnimating = false;
        this.classList.remove("entity-card-host--select-open");
        this._lastRenderSignature = "";
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._clearOptimisticToggleTimer();
        this._clearAirQualityHistory();
        this._aqHoverPreview = null;
        this._aqHoverTimeFormatter = null;
        this._aqHoverTimeFormatterLocale = "";
      }
      setConfig(config) {
        this._releaseViewWork();
        this._clearAirQualityHistory();
        this._aqHistoryCache = null;
        this._aqHistoryKey = "";
        this._clearOptimisticToggleState();
        this._config = normalizeConfig(config || {});
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._isCompactLayout = this._shouldUseCompactLayout(
          Math.round(this._cardWidth || this.clientWidth || 0)
        );
        this._lastRenderSignature = "";
        this._aqHoverPreview = null;
        this._aqHiddenSeries.clear();
        this._selectPickerOpen = false;
        this._animateContentOnNextRender = true;
        this._render();
      }
      set hass(hass) {
        const user = `${hass?.user?.id ?? ""}:${hass?.user?.is_admin === true}`;
        if (this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== user) {
          this._releaseViewWork();
          this._clearOptimisticToggleState();
          this._clearAirQualityHistory();
          this._aqHistoryKey = "";
          this._aqHistoryCache = null;
          this._aqHoverPreview = null;
          this._aqHiddenSeries.clear();
          this._lastRenderSignature = "";
          this._contextConnection = hass?.connection;
          this._contextAuth = hass?.auth;
          this._contextUser = user;
        }
        this._hass = hass;
        if (!this.isConnected) return;
        let nextSignature = this._getRenderSignature();
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature && !this._optimisticToggle) {
          return;
        }
        this._syncOptimisticToggleState(this._getActualState());
        nextSignature = this._getRenderSignature();
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        if (this._config?.layout === "air_quality") {
          return this._config?.air_quality?.show_graphs === true ? 5 : 3;
        }
        if (isOverviewLayout(this._config?.layout)) {
          const count = this._config?.[this._config.layout]?.entities?.length || 0;
          return Math.max(3, 2 + Math.ceil(count / 2));
        }
        return 3;
      }
      getGridOptions() {
        if (this._config?.layout === "air_quality" || isOverviewLayout(this._config?.layout)) {
          return {
            rows: "auto",
            columns: 12,
            min_rows: 3,
            min_columns: 4
          };
        }
        return {
          rows: "auto",
          columns: "full",
          min_rows: 2,
          min_columns: 4
        };
      }
      _getRenderSignature(hass = this._hass) {
        const entityId = this._config?.entity || "";
        const actualState = entityId ? hass?.states?.[entityId] || null : null;
        const state = hass === this._hass ? this._buildOptimisticToggleState(actualState) : actualState;
        const attrs = state?.attributes || {};
        const configuredStateAttribute = String(this._config?.state_attribute || "").trim();
        const configuredPrimaryAttribute = String(this._config?.primary_attribute || "").trim();
        const configuredSecondaryAttribute = String(this._config?.secondary_attribute || "").trim();
        const aq = this._config?.air_quality || {};
        const aqParts = AIR_QUALITY_METRIC_KEYS.map((key) => {
          const metricEntity = entityScalar(aq[key]);
          if (!metricEntity) {
            return `${key}====`;
          }
          const metricState = hass?.states?.[metricEntity];
          return [
            key,
            metricEntity,
            String(metricState?.state ?? ""),
            String(metricState?.last_updated || metricState?.last_changed || ""),
            metricState?.attributes ? JSON.stringify(metricState.attributes) : "{}"
          ].join("=");
        });
        const batteryEntities = this._config?.battery?.entities || [];
        const networkEntities = this._config?.network?.entities || [];
        const overviewParts = batteryEntities.length || networkEntities.length ? ["battery", "network"].flatMap((layout) => (this._config?.[layout]?.entities || []).map((item, index) => {
          const overviewState = item.entity ? hass?.states?.[item.entity] : null;
          const overviewAttrs = overviewState?.attributes || {};
          return [
            layout,
            index,
            item.entity,
            item.name,
            item.icon,
            item.role || "",
            String(overviewState?.state ?? ""),
            String(overviewAttrs.battery_level ?? overviewAttrs.battery ?? ""),
            String(overviewAttrs.unit_of_measurement ?? ""),
            String(overviewState?.last_updated || overviewState?.last_changed || ""),
            overviewState?.attributes ? JSON.stringify(overviewAttrs) : "{}"
          ].join("=");
        })) : [];
        return [
          `l:${window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language)}`,
          `e:${entityId}`,
          `s:${String(state?.state || "")}`,
          `sd:${getHomeAssistantStateDisplayValue(state, hass)}`,
          `attrs:${JSON.stringify(attrs)}`,
          `o:${String(attrs._nodalia_optimistic_toggle || "")}`,
          `lu:${String(state?.last_updated || state?.last_changed || "")}`,
          `sa:${configuredStateAttribute}`,
          `sv:${configuredStateAttribute ? String(attrs[configuredStateAttribute] ?? "") : ""}`,
          `pa:${configuredPrimaryAttribute}`,
          `pv:${configuredPrimaryAttribute ? getValueSignature(attrs[configuredPrimaryAttribute]) : ""}`,
          `xa:${configuredSecondaryAttribute}`,
          `xv:${configuredSecondaryAttribute ? getValueSignature(attrs[configuredSecondaryAttribute]) : ""}`,
          `uei:${this._config?.use_entity_icon ? 1 : 0}`,
          `sep:${this._config?.show_entity_picture ? 1 : 0}`,
          `ep:${String(this._config?.entity_picture || attrs.entity_picture_local || attrs.entity_picture || "")}`,
          `ci:${String(this._config?.icon || "")}`,
          `ia:${String(this._config?.icon_active || "")}`,
          `ii:${String(this._config?.icon_inactive || "")}`,
          `c:${this._isCompactLayout ? 1 : 0}`,
          `ct:${this._shouldShowCompactTitle() ? 1 : 0}`,
          `qa:${Array.isArray(this._config?.quick_actions) ? this._config.quick_actions.length : 0}`,
          `tap:${String(this._config?.tap_action || "")}`,
          `itap:${String(this._config?.icon_tap_action ?? "")}`,
          `ts:${String(this._config?.tap_service || "")}`,
          `its:${String(this._config?.icon_tap_service || "")}`,
          `tu:${String(this._config?.tap_url || "")}`,
          `itu:${String(this._config?.icon_tap_url || "")}`,
          `hold:${String(this._config?.hold_action || "")}`,
          `ihold:${String(this._config?.icon_hold_action ?? "")}`,
          `hs:${String(this._config?.hold_service || "")}`,
          `ihs:${String(this._config?.icon_hold_service || "")}`,
          `hu:${String(this._config?.hold_url || "")}`,
          `ihu:${String(this._config?.icon_hold_url || "")}`,
          `sn:${this._config?.show_name !== false ? 1 : 0}`,
          `ss:${this._config?.show_state !== false ? 1 : 0}`,
          `nm:${String(this._config?.name || "")}`,
          `sel:${isSelectDomainEntity(state) ? getSelectEntityOptions(state).join("") : ""}`,
          `ly:${String(this._config?.layout || "default")}`,
          `aqg:${String(aq.guidelines || "who")}`,
          `aqs:${aq.show_graphs === true ? 1 : 0}`,
          `aqh:${Number(aq.graph_hours) || 24}`,
          `aqsr:${AIR_QUALITY_METRIC_KEYS.map((key) => aq.graph_series?.[key] === false ? 0 : 1).join("")}`,
          `aqcl:${AIR_QUALITY_METRIC_KEYS.map((key) => String(aq.graph_colors?.[key] || "")).join(",")}`,
          `aqv:${[...this._aqHiddenSeries].sort((left, right) => left.localeCompare(right, "en")).join(",")}`,
          `aq:${aqParts.join(";")}`,
          `aqc:${this._aqHistoryCache ? 1 : 0}`,
          `ov:${overviewParts.join(";")}`
        ].join("|");
      }
      _getConfiguredGridColumns() {
        const numericColumns = Number(isObject(this._config.grid_options) ? this._config.grid_options.columns : void 0);
        return finiteEntityValue(numericColumns) ? numericColumns : null;
      }
      _getConfiguredGridRows() {
        const numericRows = Number(isObject(this._config.grid_options) ? this._config.grid_options.rows : void 0);
        return finiteEntityValue(numericRows) ? numericRows : null;
      }
      _shouldUseCompactLayout(width) {
        return window.NodaliaUtils.shouldUseCompactCardLayout({
          mode: this._config?.compact_layout_mode,
          width,
          gridColumns: this._getConfiguredGridColumns(),
          parentWidth: () => window.NodaliaUtils.resolveCompactLayoutParentWidth?.(this) || 0
        });
      }
      _shouldShowCompactTitle(width) {
        return window.NodaliaUtils.shouldShowCompactCardTitle({
          width: Math.round(width || this._cardWidth || this.clientWidth || 0)
        });
      }
      _getState() {
        return this._buildOptimisticToggleState(this._getActualState());
      }
      _getActualState(hass = this._hass) {
        return this._config?.entity ? hass?.states?.[this._config.entity] || null : null;
      }
      _createStateSnapshot(state) {
        if (!state) {
          return null;
        }
        return {
          ...state,
          attributes: { ...state.attributes || {} }
        };
      }
      _clearOptimisticToggleTimer() {
        if (this._optimisticToggleTimer) {
          window.clearTimeout(this._optimisticToggleTimer);
          this._optimisticToggleTimer = 0;
        }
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
        if (!actualState || !this._isBinaryOnOff(actualState) || actualKey === expectedKey) {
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
        if (!entityId || !this._isBinaryOnOff(actualState)) {
          return;
        }
        this._clearOptimisticToggleState();
        this._optimisticToggle = {
          entityId,
          expectedState,
          expiresAt: Date.now() + OPTIMISTIC_TOGGLE_TIMEOUT,
          stateSnapshot: this._createStateSnapshot(actualState)
        };
        this._scheduleOptimisticToggleTimeout();
      }
      _buildOptimisticToggleState(actualState = this._getActualState()) {
        if (!this._isOptimisticTogglePending(actualState)) {
          return actualState;
        }
        const draft = this._optimisticToggle;
        const snapshot = draft?.stateSnapshot || actualState;
        if (!snapshot || !draft) {
          return actualState;
        }
        return {
          ...snapshot,
          entity_id: snapshot.entity_id || actualState?.entity_id || this._config?.entity,
          state: draft.expectedState,
          attributes: {
            ...snapshot.attributes || {},
            ...actualState?.attributes || {},
            _nodalia_optimistic_toggle: draft.expectedState
          }
        };
      }
      _syncOptimisticToggleState(actualState = this._getActualState()) {
        if (!this._optimisticToggle) {
          return;
        }
        if (!this._isOptimisticTogglePending(actualState)) {
          this._clearOptimisticToggleTimer();
          return;
        }
        this._scheduleOptimisticToggleTimeout();
      }
      _getDomain(entityId = this._config?.entity) {
        return String(entityId || "").split(".")[0] || "";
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
      _canToggleEntity(state = this._getActualState()) {
        return this._isBinaryOnOff(state) || this._isHomeAssistantToggleable(state);
      }
      _usesDomainToggleService(state = this._getActualState()) {
        const domain = this._getDomain(state?.entity_id);
        return domain === "cover" || domain === "lock";
      }
      _isSelectEntity(state = this._getActualState()) {
        return isSelectDomainEntity(state) && getSelectEntityOptions(state).length > 0;
      }
      _getSelectOptions(state = this._getActualState()) {
        return getSelectEntityOptions(state);
      }
      _getSelectCurrentValue(state = this._getActualState()) {
        return getSelectEntityCurrentValue(state);
      }
      _formatSelectOptionLabel(option) {
        const chipLabel = window.NodaliaI18n?.translateEntityStateChip?.(
          this._hass,
          this._config?.language ?? "auto",
          String(option ?? "")
        );
        if (chipLabel) {
          return chipLabel;
        }
        return humanizeSelectOptionLabel(option);
      }
      _shouldOpenSelectPickerOnTap(state, zone = "body") {
        const tapAction = String(this._effectiveTapAction(zone) || "auto").trim().toLowerCase();
        if (tapAction !== "auto") {
          return false;
        }
        if (isUnavailableState(state)) {
          return false;
        }
        return this._isSelectEntity(state);
      }
      _getSelectPanelDuration(animations = this._getAnimationSettings()) {
        return animations.enabled ? Math.max(220, Math.round((animations.contentDuration || 420) * 0.72)) : 0;
      }
      _createMarkupNode(markup) {
        if (!markup || typeof document === "undefined") {
          return null;
        }
        const template = document.createElement("template");
        template.innerHTML = String(markup).trim();
        const node = template.content.firstElementChild;
        return node instanceof HTMLElement ? node : null;
      }
      _syncSelectPickerHostState(isOpen) {
        this.classList.toggle("entity-card-host--select-open", isOpen === true);
        const card = this.shadowRoot?.querySelector(".entity-card");
        if (card instanceof HTMLElement) {
          card.classList.toggle("entity-card--select-open", isOpen === true);
        }
      }
      _getSelectPickerShellHost() {
        return this.shadowRoot?.querySelector("[data-select-picker-shell]") || null;
      }
      _buildSelectPickerShellMarkup(state, accentColor, animationClass = "") {
        const panelMarkup = this._renderSelectPickerPanel(state, accentColor);
        if (!panelMarkup) {
          return "";
        }
        const shellClass = animationClass ? `entity-card__select-picker-shell ${animationClass}`.trim() : "entity-card__select-picker-shell";
        return `
      <div class="${shellClass}">
        <div class="entity-card__select-picker-inner">
          ${panelMarkup}
        </div>
      </div>
    `;
      }
      _refreshSelectPickerContent(state, accentColor) {
        const shellHost = this._getSelectPickerShellHost();
        if (!(shellHost instanceof HTMLElement) || !this._isSelectEntity(state)) {
          return;
        }
        const markup = this._buildSelectPickerShellMarkup(state, accentColor);
        if (!markup) {
          shellHost.replaceChildren();
          return;
        }
        const shellNode = this._createMarkupNode(markup);
        if (shellNode instanceof HTMLElement) {
          shellHost.replaceChildren(shellNode);
          return;
        }
        shellHost.innerHTML = markup;
      }
      _setSelectPickerVisibility(isOpen, state = this._getState()) {
        const nextOpen = isOpen === true;
        if (nextOpen === this._selectPickerOpen) {
          if (!nextOpen) {
            return;
          }
          if (!this._selectPickerAnimating) {
            this._refreshSelectPickerContent(state, this._getAccentColor(state));
          }
          return;
        }
        this._selectPickerOpen = nextOpen;
        this._syncSelectPickerHostState(nextOpen);
        const shellHost = this._getSelectPickerShellHost();
        if (!(shellHost instanceof HTMLElement) || !state || !this._isSelectEntity(state)) {
          this._lastRenderSignature = "";
          this._render();
          return;
        }
        const focused = this.shadowRoot?.activeElement;
        const returnFocus = focused instanceof HTMLElement && shellHost.contains(focused);
        const restoreFocus = () => {
          if (!returnFocus || !this.isConnected || this._selectPickerOpen) return;
          const primary = this.shadowRoot?.querySelector('[data-entity-action="body"]');
          if (primary instanceof HTMLElement) primary.focus({ preventScroll: true });
        };
        const animations = this._getAnimationSettings();
        const accentColor = this._getAccentColor(state);
        const panelDuration = this._getSelectPanelDuration(animations);
        const existingShell = shellHost.querySelector(".entity-card__select-picker-shell");
        cancelViewPanelAnimations(this._animationWork);
        const animationToken = ++this._selectPickerAnimationToken;
        const clearShellHost = () => {
          shellHost.replaceChildren();
        };
        const mountStaticShell = () => {
          this._refreshSelectPickerContent(state, accentColor);
        };
        const removeShell = (shell) => {
          if (!(shell instanceof HTMLElement)) {
            clearShellHost();
            this._selectPickerAnimating = false;
            return;
          }
          this._selectPickerAnimating = true;
          shell.classList.remove("entity-card__select-picker-shell--entering");
          shell.classList.add("entity-card__select-picker-shell--leaving");
          const finalizeRemoval = () => {
            if (animationToken !== this._selectPickerAnimationToken || this._selectPickerOpen) {
              return;
            }
            if (shell.isConnected) {
              shell.remove();
            }
            if (!shellHost.querySelector(".entity-card__select-picker-shell")) {
              clearShellHost();
            }
            this._selectPickerAnimating = false;
            restoreFocus();
          };
          waitForViewPanelAnimation(this._animationWork, shell, finalizeRemoval, panelDuration + 80);
        };
        const appendShell = () => {
          const markup = this._buildSelectPickerShellMarkup(
            state,
            accentColor,
            animations.enabled ? "entity-card__select-picker-shell--entering" : ""
          );
          const shellNode = this._createMarkupNode(markup);
          if (!(shellNode instanceof HTMLElement)) {
            this._lastRenderSignature = "";
            this._render();
            return;
          }
          clearShellHost();
          shellHost.appendChild(shellNode);
          this._selectPickerAnimating = animations.enabled;
          if (!animations.enabled) {
            this._selectPickerAnimating = false;
            return;
          }
          const finalizeEnter = () => {
            if (animationToken !== this._selectPickerAnimationToken || !this._selectPickerOpen || shellNode.classList.contains("entity-card__select-picker-shell--leaving")) {
              return;
            }
            if (shellNode.isConnected) {
              shellNode.classList.remove("entity-card__select-picker-shell--entering");
            }
            this._selectPickerAnimating = false;
          };
          waitForViewPanelAnimation(this._animationWork, shellNode, finalizeEnter, panelDuration + 80);
        };
        if (!animations.enabled) {
          if (existingShell instanceof HTMLElement) {
            existingShell.remove();
          }
          if (nextOpen) {
            mountStaticShell();
          } else {
            clearShellHost();
          }
          this._selectPickerAnimating = false;
          restoreFocus();
          return;
        }
        if (!nextOpen) {
          if (existingShell instanceof HTMLElement) {
            removeShell(existingShell);
          } else {
            clearShellHost();
            this._selectPickerAnimating = false;
          }
          return;
        }
        if (existingShell instanceof HTMLElement) {
          existingShell.classList.remove("entity-card__select-picker-shell--leaving");
          mountStaticShell();
          this._selectPickerAnimating = false;
          return;
        }
        appendShell();
      }
      _openSelectPicker() {
        if (this._selectPickerOpen) {
          return;
        }
        this._setSelectPickerVisibility(true);
      }
      _closeSelectPicker() {
        if (!this._selectPickerOpen) {
          return;
        }
        this._setSelectPickerVisibility(false);
      }
      _toggleSelectPicker() {
        if (this._selectPickerOpen) {
          this._closeSelectPicker();
          return;
        }
        this._openSelectPicker();
      }
      _selectEntityOption(optionValue) {
        const entityId = this._config?.entity;
        const state = this._getActualState();
        if (!entityId || !state || isUnavailableState(state)) {
          return;
        }
        const value = String(optionValue ?? "").trim();
        if (!value) {
          return;
        }
        const domain = this._getDomain(entityId);
        const serviceDomain = domain === "input_select" ? "input_select" : "select";
        this._invokeEntityService(serviceDomain, "select_option", entityId, { option: value });
        this._closeSelectPicker();
      }
      _invokeEntityService(domain, service, entityId, serviceData = {}) {
        return invokeHassService(this, this._hass, domain, service, {
          entity_id: entityId,
          ...serviceData
        });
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
      _isBinaryOnOff(state) {
        const stateKey = normalizeTextKey(state?.state);
        return stateKey === "on" || stateKey === "off";
      }
      _isActiveState(state) {
        const stateKey = normalizeTextKey(state?.state);
        if (!stateKey || ["off", "closed", "locked", "unavailable", "unknown", "none", "idle", "standby"].includes(stateKey)) {
          return false;
        }
        return true;
      }
      _getAccentColor(state) {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        return this._isActiveState(state) ? styles?.icon?.on_color || DEFAULT_CONFIG.styles.icon.on_color : styles?.icon?.off_color || DEFAULT_CONFIG.styles.icon.off_color;
      }
      _getNumberDecimals() {
        const configuredValue = Number(this._config?.number_decimals);
        return finiteEntityValue(configuredValue) ? clamp(Math.round(configuredValue), 0, 6) : 2;
      }
      _translateStateValue(state) {
        const displayValue = getHomeAssistantStateDisplayValue(state, this._hass);
        if (displayValue) {
          return displayValue;
        }
        const hass = window.NodaliaI18n?.resolveHass?.(this._hass) ?? this._hass;
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        return window.NodaliaI18n?.translateEntityState?.(
          lang,
          state,
          this._getNumberDecimals(),
          formatNumericValueWithUnit,
          formatNumericValue,
          parseNumericValue
        );
      }
      _formatAttributeValue(state, attributeName) {
        if (!state || !attributeName) {
          return null;
        }
        const value = state.attributes?.[String(attributeName)];
        if (value === void 0 || value === null || value === "") {
          return null;
        }
        const key = normalizeTextKey(attributeName);
        const numberDecimals = this._getNumberDecimals();
        if (typeof value === "boolean") {
          const hass = window.NodaliaI18n?.resolveHass?.(this._hass) ?? this._hass;
          const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
          const pack = window.NodaliaI18n?.strings?.(lang)?.entityCard;
          const labels = isObject(pack) && isObject(pack.boolean) ? pack.boolean : {};
          return String(value ? labels.yes ?? "Yes" : labels.no ?? "No");
        }
        if (Array.isArray(value)) {
          return value.map((item) => {
            if (isObject(item) && item.name) {
              return item.name;
            }
            return String(item ?? "").trim();
          }).filter(Boolean).join(", ");
        }
        if (isObject(value)) {
          if (value.name) {
            return String(value.name);
          }
          const keys = Object.keys(value).sort((left, right) => left.localeCompare(right, "en"));
          return keys.map((key2) => `${key2}:${String(value[key2] ?? "")}`).join(", ");
        }
        const numericValue = parseNumericValue(value);
        if (numericValue !== null) {
          if (["battery", "battery_level", "humidity", "current_humidity"].includes(key)) {
            return `${Math.round(numericValue)}%`;
          }
          if (key === "brightness") {
            return `${Math.round(numericValue / 255 * 100)}%`;
          }
          if (key === "volume_level") {
            return `${Math.round(numericValue * 100)}%`;
          }
          if (key.includes("temperature")) {
            const unit = state.attributes?.temperature_unit || "°C";
            return formatNumericValueWithUnit(numericValue, unit, numberDecimals);
          }
          return formatNumericValue(numericValue, numberDecimals);
        }
        return String(value);
      }
      _getTitle(state) {
        return this._config?.name || state?.attributes?.friendly_name || this._config?.entity || "Entity";
      }
      _getIcon(state) {
        const trimIcon = (value) => typeof value === "string" ? value.trim() : "";
        const iconActive = trimIcon(this._config?.icon_active);
        const iconInactive = trimIcon(this._config?.icon_inactive);
        const configuredIcon = trimIcon(this._config?.icon);
        const hasStateIcons = Boolean(iconActive || iconInactive);
        if (hasStateIcons) {
          const chosen = this._isActiveState(state) ? iconActive : iconInactive;
          if (chosen) {
            return chosen;
          }
        }
        if (configuredIcon) {
          return configuredIcon;
        }
        if (this._config?.use_entity_icon === true) {
          const resolvedEntityIcon = trimIcon(state?.attributes?.icon) || getDynamicEntityIcon(state);
          if (resolvedEntityIcon) {
            return resolvedEntityIcon;
          }
        }
        return trimIcon(state?.attributes?.icon) || "mdi:tune";
      }
      _getEntityPicture(state) {
        if (this._config?.show_entity_picture !== true) {
          return "";
        }
        return String(
          this._config?.entity_picture || state?.attributes?.entity_picture_local || state?.attributes?.entity_picture || ""
        ).trim();
      }
      _effectiveTapAction(zone) {
        if (zone === "icon") {
          const raw = this._config?.icon_tap_action;
          if (raw === void 0 || raw === null || String(raw).trim() === "") {
            return this._config?.tap_action || "auto";
          }
          return String(raw).trim() || "auto";
        }
        return String(this._config?.tap_action || "auto").trim() || "auto";
      }
      _effectiveHoldAction(zone) {
        if (zone === "icon") {
          const raw = this._config?.icon_hold_action;
          if (raw === void 0 || raw === null || String(raw).trim() === "") {
            return this._config?.hold_action || "none";
          }
          return String(raw).trim() || "none";
        }
        return String(this._config?.hold_action || "none").trim() || "none";
      }
      _canRunTapAction(state, zone = "body") {
        const tapAction = String(this._effectiveTapAction(zone) || "auto").trim().toLowerCase();
        if (tapAction === "none") {
          return false;
        }
        if (tapAction === "service") {
          const service = zone === "icon" ? this._config?.icon_tap_service : this._config?.tap_service;
          return Boolean(service && String(service).trim());
        }
        if (tapAction === "url") {
          const url = zone === "icon" ? this._config?.icon_tap_url : this._config?.tap_url;
          return Boolean(url && String(url).trim());
        }
        if (tapAction === "navigate") {
          return Boolean(this._navigationPathForZone(zone, "tap"));
        }
        if (tapAction === "toggle") {
          return this._canToggleEntity(this._getActualState());
        }
        if (tapAction === "more-info") {
          return Boolean(this._config?.entity);
        }
        if (tapAction === "auto") {
          return Boolean(this._config?.entity);
        }
        return false;
      }
      _canRunHoldAction(state, zone = "body") {
        const holdAction = String(this._effectiveHoldAction(zone) || "none").trim().toLowerCase();
        if (holdAction === "none") {
          return false;
        }
        if (holdAction === "service") {
          let service = zone === "icon" ? this._config?.icon_hold_service : this._config?.hold_service;
          if (zone === "icon" && !String(service || "").trim()) {
            service = this._config?.hold_service;
          }
          return Boolean(service && String(service).trim());
        }
        if (holdAction === "url") {
          let url = zone === "icon" ? this._config?.icon_hold_url : this._config?.hold_url;
          if (zone === "icon" && !String(url || "").trim()) {
            url = this._config?.hold_url;
          }
          return Boolean(url && String(url).trim());
        }
        if (holdAction === "navigate") {
          return Boolean(this._navigationPathForZone(zone, "hold"));
        }
        if (holdAction === "toggle") {
          return this._canToggleEntity(this._getActualState());
        }
        if (holdAction === "more-info") {
          return Boolean(this._config?.entity);
        }
        if (holdAction === "auto") {
          return Boolean(this._config?.entity);
        }
        return false;
      }
      _effectiveDoubleTapAction(zone) {
        if (zone === "icon") {
          const raw = this._config?.icon_double_tap_action;
          if (raw === void 0 || raw === null || String(raw).trim() === "") {
            return this._config?.double_tap_action || "none";
          }
          return String(raw).trim() || "none";
        }
        return String(this._config?.double_tap_action || "none").trim() || "none";
      }
      _canRunDoubleTapAction(state, zone = "body") {
        const doubleAction = String(this._effectiveDoubleTapAction(zone) || "none").trim().toLowerCase();
        if (doubleAction === "none") {
          return false;
        }
        if (doubleAction === "service") {
          let service = zone === "icon" ? this._config?.icon_double_tap_service : this._config?.double_tap_service;
          if (zone === "icon" && !String(service || "").trim()) {
            service = this._config?.double_tap_service;
          }
          return Boolean(service && String(service).trim());
        }
        if (doubleAction === "url") {
          let url = zone === "icon" ? this._config?.icon_double_tap_url : this._config?.double_tap_url;
          if (zone === "icon" && !String(url || "").trim()) {
            url = this._config?.double_tap_url;
          }
          return Boolean(url && String(url).trim());
        }
        if (doubleAction === "navigate") {
          return Boolean(this._navigationPathForZone(zone, "double"));
        }
        if (doubleAction === "toggle") {
          return this._canToggleEntity(this._getActualState());
        }
        if (doubleAction === "more-info" || doubleAction === "auto") {
          return Boolean(this._config?.entity);
        }
        return false;
      }
      _toggleEntity(entityId = this._config?.entity) {
        const state = this._hass?.states?.[entityId];
        const isPrimaryEntity = entityId && entityId === this._config?.entity;
        const actualState = isPrimaryEntity ? this._getActualState() : state;
        const effectiveState = isPrimaryEntity ? this._getState() : state;
        if (!this._hass || !entityId || !actualState) {
          return;
        }
        if (this._isBinaryOnOff(actualState)) {
          const service = normalizeTextKey(effectiveState?.state) === "on" ? "turn_off" : "turn_on";
          if (isPrimaryEntity) {
            this._startOptimisticToggle(service === "turn_on" ? "on" : "off", actualState);
          }
          this._invokeEntityService("homeassistant", service, entityId);
          if (isPrimaryEntity) {
            this._render();
          }
          return;
        }
        const domain = this._getDomain(entityId);
        if (domain === "cover") {
          this._toggleCoverEntity(actualState, entityId);
          if (isPrimaryEntity) {
            this._render();
          }
          return;
        }
        if (domain === "lock") {
          this._toggleLockEntity(actualState, entityId);
          if (isPrimaryEntity) {
            this._render();
          }
          return;
        }
        if (!this._isHomeAssistantToggleable(actualState)) {
          return;
        }
        this._invokeEntityService("homeassistant", "toggle", entityId);
        if (isPrimaryEntity) {
          this._render();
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
      _navigationPathForZone(zone = "body", actionKind = "tap") {
        const kind = actionKind === "hold" ? "hold" : actionKind === "double" ? "double" : "tap";
        const pathKey = kind === "tap" ? "navigation_path" : kind === "hold" ? "hold_navigation_path" : "double_tap_navigation_path";
        const iconPathKey = kind === "tap" ? "icon_navigation_path" : kind === "hold" ? "icon_hold_navigation_path" : "icon_double_tap_navigation_path";
        const urlKey = kind === "tap" ? "tap_url" : kind === "hold" ? "hold_url" : "double_tap_url";
        const iconUrlKey = kind === "tap" ? "icon_tap_url" : kind === "hold" ? "icon_hold_url" : "icon_double_tap_url";
        if (zone === "icon") {
          const iconPath = String(this._config?.[iconPathKey] ?? "").trim();
          if (iconPath) {
            return iconPath;
          }
          const inheritedBodyPath = String(this._config?.[pathKey] ?? "").trim();
          if (inheritedBodyPath) {
            return inheritedBodyPath;
          }
          return String(this._config?.[iconUrlKey] ?? "").trim() || String(this._config?.[urlKey] ?? "").trim();
        }
        const bodyPath = String(this._config?.[pathKey] ?? "").trim();
        if (bodyPath) {
          return bodyPath;
        }
        return String(this._config?.[urlKey] ?? "").trim();
      }
      _navigateToPath(path) {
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
        if (window?.history?.pushState && !navigationPath.includes("://")) {
          window.history.pushState(null, "", navigationPath);
          fireEvent(this, "location-changed", { replace: false });
          return;
        }
        fireEvent(this, "hass-navigate", { path: navigationPath });
      }
      _parseServiceData(rawValue) {
        if (!rawValue) {
          return {};
        }
        if (isObject(rawValue)) {
          return cloneConfigValue(rawValue);
        }
        try {
          const parsed = JSON.parse(String(rawValue));
          return isObject(parsed) ? parsed : {};
        } catch (_error) {
          return {};
        }
      }
      _isServiceAllowed(serviceValue) {
        const security = isObject(this._config.security) ? this._config.security : {};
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
        return services.includes(normalizedService) || domains.includes(domain ?? "");
      }
      _callConfiguredService(serviceValue, entityId = this._config?.entity, rawData = "", rawTarget = "") {
        if (!this._hass || !serviceValue) {
          return;
        }
        if (!this._isServiceAllowed(serviceValue)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Entity Card", serviceValue);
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
        invokeHassService(this, this._hass, domain, service, payload, hasExplicitTarget ? target : null);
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
      _performTapAction(state, zone = "body") {
        const tapAction = String(this._effectiveTapAction(zone) || "auto").trim().toLowerCase();
        const tapService = zone === "icon" ? this._config?.icon_tap_service : this._config?.tap_service;
        const tapServiceData = zone === "icon" ? this._config?.icon_tap_service_data : this._config?.tap_service_data;
        const tapServiceTarget = zone === "icon" ? this._config?.icon_tap_service_target : this._config?.tap_service_target;
        const tapUrl = zone === "icon" ? this._config?.icon_tap_url : this._config?.tap_url;
        const tapNewTab = zone === "icon" ? this._config?.icon_tap_new_tab === true : this._config?.tap_new_tab === true;
        switch (tapAction) {
          case "toggle":
            this._toggleEntity(this._config?.entity);
            break;
          case "more-info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "service":
            this._callConfiguredService(tapService, this._config?.entity, tapServiceData, tapServiceTarget);
            break;
          case "url":
            this._openConfiguredUrl(tapUrl, tapNewTab);
            break;
          case "navigate":
            this._navigateToPath(this._navigationPathForZone(zone, "tap"));
            break;
          case "auto":
          default:
            if (this._shouldOpenSelectPickerOnTap(state, zone)) {
              this._toggleSelectPicker();
              return;
            }
            if (this._isBinaryOnOff(state) || this._usesDomainToggleService(state)) {
              this._toggleEntity(this._config?.entity);
              return;
            }
            this._openMoreInfo(this._config?.entity);
            break;
        }
      }
      _performHoldAction(state, zone = "body") {
        const holdAction = String(this._effectiveHoldAction(zone) || "none").trim().toLowerCase();
        let holdService = zone === "icon" ? this._config?.icon_hold_service : this._config?.hold_service;
        let holdServiceData = zone === "icon" ? this._config?.icon_hold_service_data : this._config?.hold_service_data;
        let holdServiceTarget = zone === "icon" ? this._config?.icon_hold_service_target : this._config?.hold_service_target;
        let holdUrl = zone === "icon" ? this._config?.icon_hold_url : this._config?.hold_url;
        let holdNewTab = zone === "icon" ? this._config?.icon_hold_new_tab === true : this._config?.hold_new_tab === true;
        if (zone === "icon") {
          if (!String(holdService || "").trim()) {
            holdService = this._config?.hold_service;
            holdServiceData = this._config?.hold_service_data;
            holdServiceTarget = this._config?.hold_service_target;
          }
          if (!String(holdUrl || "").trim()) {
            holdUrl = this._config?.hold_url;
            holdNewTab = this._config?.hold_new_tab === true;
          }
        }
        switch (holdAction) {
          case "toggle":
            this._toggleEntity(this._config?.entity);
            break;
          case "more-info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "service":
            this._callConfiguredService(holdService, this._config?.entity, holdServiceData, holdServiceTarget);
            break;
          case "url":
            this._openConfiguredUrl(holdUrl, holdNewTab);
            break;
          case "navigate":
            this._navigateToPath(this._navigationPathForZone(zone, "hold"));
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
      _performDoubleTapAction(state, zone = "body") {
        const doubleAction = String(this._effectiveDoubleTapAction(zone) || "none").trim().toLowerCase();
        let doubleService = zone === "icon" ? this._config?.icon_double_tap_service : this._config?.double_tap_service;
        let doubleServiceData = zone === "icon" ? this._config?.icon_double_tap_service_data : this._config?.double_tap_service_data;
        let doubleServiceTarget = zone === "icon" ? this._config?.icon_double_tap_service_target : this._config?.double_tap_service_target;
        let doubleUrl = zone === "icon" ? this._config?.icon_double_tap_url : this._config?.double_tap_url;
        let doubleNewTab = zone === "icon" ? this._config?.icon_double_tap_new_tab === true : this._config?.double_tap_new_tab === true;
        if (zone === "icon") {
          if (!String(doubleService || "").trim()) {
            doubleService = this._config?.double_tap_service;
            doubleServiceData = this._config?.double_tap_service_data;
            doubleServiceTarget = this._config?.double_tap_service_target;
          }
          if (!String(doubleUrl || "").trim()) {
            doubleUrl = this._config?.double_tap_url;
            doubleNewTab = this._config?.double_tap_new_tab === true;
          }
        }
        switch (doubleAction) {
          case "toggle":
            this._toggleEntity(this._config?.entity);
            break;
          case "more-info":
            this._openMoreInfo(this._config?.entity);
            break;
          case "service":
            this._callConfiguredService(doubleService, this._config?.entity, doubleServiceData, doubleServiceTarget);
            break;
          case "url":
            this._openConfiguredUrl(doubleUrl, doubleNewTab);
            break;
          case "navigate":
            this._navigateToPath(this._navigationPathForZone(zone, "double"));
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
      _performQuickAction(action) {
        const targetEntity = action?.entity || this._config?.entity;
        switch (action?.type) {
          case "toggle":
            this._toggleEntity(targetEntity);
            break;
          case "more-info":
            this._openMoreInfo(targetEntity);
            break;
          case "service":
            this._callConfiguredService(action?.service, targetEntity, action?.service_data);
            break;
          default:
            break;
        }
      }
      _triggerHaptic(styleOverride = null) {
        const haptics = isObject(this._config.haptics) ? this._config.haptics : {};
        if (haptics.enabled !== true) {
          return;
        }
        const style = styleOverride || haptics.style || "medium";
        fireEvent(this, "haptic", style, {
          bubbles: true,
          cancelable: false,
          composed: true
        });
        if (haptics.fallback_vibrate === true && typeof navigator?.vibrate === "function") {
          navigator.vibrate(Object.entries(HAPTIC_PATTERNS).find(([key]) => key === style)?.[1] || HAPTIC_PATTERNS.selection);
        }
      }
      _getAnimationSettings() {
        const configuredAnimations = isObject(this._config.animations) ? this._config.animations : DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          buttonBounceDuration: clamp(
            Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration,
            120,
            1200
          ),
          contentDuration: clamp(
            Number(configuredAnimations.content_duration) || DEFAULT_CONFIG.animations.content_duration,
            140,
            1800
          )
        };
      }
      _triggerPressAnimation(element, className = "is-pressing") {
        if (!(element instanceof HTMLElement)) {
          return;
        }
        const animations = this._getAnimationSettings();
        if (!animations.enabled) {
          return;
        }
        element.classList.remove(className);
        element.getBoundingClientRect();
        element.classList.add(className);
        const generation = this._viewGeneration;
        scheduleViewFallback(this._animationWork, () => {
          if (generation === this._viewGeneration && this.isConnected && element.isConnected) element.classList.remove(className);
        }, animations.buttonBounceDuration + 40);
      }
      _releaseViewWork() {
        ++this._viewGeneration;
        releaseViewAnimationWork(this._animationWork);
        ++this._selectPickerAnimationToken;
        this._selectPickerOpen = false;
        this._selectPickerAnimating = false;
        this._syncSelectPickerHostState(false);
        this._detachHostHold?.();
        if (this.isConnected) this._detachHostHold?.reconnect?.();
        window.NodaliaUtils?.cancelCardZoneTap?.(this);
        window.NodaliaUtils?.clearDeferTimers?.(this);
        if (this._entranceAnimationResetTimer) window.clearTimeout(this._entranceAnimationResetTimer);
        this._entranceAnimationResetTimer = 0;
        this._suppressNextEntityTap = false;
      }
      _scheduleEntranceAnimationReset(delay) {
        if (this._entranceAnimationResetTimer) return;
        const safeDelay = clamp(Math.round(Number(delay) || 0), 0, 3e3);
        if (!safeDelay || typeof window === "undefined") {
          this._animateContentOnNextRender = false;
          return;
        }
        const generation = this._viewGeneration;
        this._entranceAnimationResetTimer = window.setTimeout(() => {
          if (generation !== this._viewGeneration) return;
          this._entranceAnimationResetTimer = 0;
          if (!this.isConnected) {
            return;
          }
          this.shadowRoot?.querySelectorAll([
            ".entity-card__content--entering",
            ".entity-card__hero--entering",
            ".entity-card__icon--entering",
            ".entity-card__copy--entering",
            ".entity-card__actions--entering"
          ].join(",")).forEach((element) => {
            const entranceClasses = Array.from(element.classList).filter((name) => name.endsWith("--entering"));
            element.classList.remove(...entranceClasses);
          });
          this._animateContentOnNextRender = false;
        }, safeDelay);
      }
      _triggerEntityPressFeedback(action, actionTarget) {
        const hapticStyle = action === "select-option" ? "selection" : null;
        this._triggerHaptic(hapticStyle);
        if (action === "body" || action === "icon") {
          const opensSelectPicker = this._shouldOpenSelectPickerOnTap(this._getState(), action);
          if (!opensSelectPicker) {
            this._triggerPressAnimation(this.shadowRoot?.querySelector(".entity-card__content"));
          }
          this._triggerPressAnimation(this.shadowRoot?.querySelector(".entity-card__icon"));
          return;
        }
        if (actionTarget instanceof HTMLElement) {
          this._triggerPressAnimation(actionTarget);
        }
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        if (typeof event.button === "number" && event.button !== 0) {
          return;
        }
        const actionTarget = event.composedPath().find((node) => entityActionElement(node) && Boolean(node.dataset.entityAction));
        if (!actionTarget) {
          return;
        }
        const action = actionTarget.dataset.entityAction;
        if (action === "body" || action === "icon") {
          if (this._suppressNextEntityTap) {
            return;
          }
          this._triggerEntityPressFeedback(action, actionTarget);
          return;
        }
        if (action === "select-option" || action === "quick" || action === "metric-info" || action === "graph-series-toggle") {
          this._triggerEntityPressFeedback(action, actionTarget);
        }
      }
      _onShadowClick(event) {
        if (!this.isConnected) return;
        const actionTarget = event.composedPath().find((node) => entityActionElement(node) && Boolean(node.dataset.entityAction));
        if (!actionTarget) {
          return;
        }
        const state = this._getState();
        const action = actionTarget.dataset.entityAction;
        event.preventDefault();
        event.stopPropagation();
        if (action === "graph-series-toggle") {
          const kind = String(actionTarget.dataset.seriesKind || "").trim();
          if (!AIR_QUALITY_METRIC_KEYS.some((key) => key === kind)) {
            return;
          }
          if (this._aqHiddenSeries.has(kind)) {
            this._aqHiddenSeries.delete(kind);
          } else {
            this._aqHiddenSeries.add(kind);
          }
          if (this._aqHoverPreview?.kind === kind) {
            this._aqHoverPreview = null;
          }
          this._lastRenderSignature = "";
          this._render();
          return;
        }
        if (action === "metric-info") {
          this._openMoreInfo(String(actionTarget.dataset.entity || "").trim());
          return;
        }
        if (action === "select-option") {
          const value = actionTarget.dataset.selectValue || "";
          this._selectEntityOption(value);
          return;
        }
        if (action === "body" || action === "icon") {
          if (this._suppressNextEntityTap) {
            this._suppressNextEntityTap = false;
            return;
          }
          const zone = action;
          const runTap = () => {
            if (!this._canRunTapAction(state, zone)) {
              return;
            }
            this._performTapAction(state, zone);
          };
          const runDouble = () => {
            if (!this._canRunDoubleTapAction(state, zone)) {
              return;
            }
            this._performDoubleTapAction(state, zone);
          };
          if (this._canRunDoubleTapAction(state, zone) && typeof window.NodaliaUtils?.scheduleCardZoneTap === "function") {
            window.NodaliaUtils.scheduleCardZoneTap(this, { zone, onSingle: runTap, onDouble: runDouble });
            return;
          }
          runTap();
          return;
        }
        if (action === "quick") {
          const index = Number(actionTarget.dataset.index);
          const quickAction = this._config?.quick_actions?.[index];
          if (!quickAction) {
            return;
          }
          this._performQuickAction(quickAction);
        }
      }
      _onShadowKeyDown(event) {
        if (event instanceof KeyboardEvent && event.target instanceof SVGSVGElement && event.target.dataset.airQualityChart === "true") {
          if (event.key === "Escape") {
            event.preventDefault();
            this._clearAirQualityHoverPreview();
            return;
          }
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
            event.preventDefault();
            const series = this._getAirQualityGraphSeries(this._collectAirQualityMetrics(this._getState()).metrics);
            const geometry = buildAirQualityChartGeometry(this._getAirQualityChartEntries(series).filter((entry) => !this._aqHiddenSeries.has(entry.kind)));
            const path = geometry.paths.find((entry) => entry.kind === this._aqHoverPreview?.kind) ?? geometry.paths[0];
            if (!path?.points.length) return;
            const last = path.points.length - 1;
            const current = this._aqHoverPreview?.position ?? 0;
            const position = event.key === "Home" ? 0 : event.key === "End" ? last : clamp(Math.round(current) + (event.key === "ArrowRight" ? 1 : -1), 0, last);
            const kind = String(path.kind ?? "");
            this._aqHoverPreview = { key: `${kind}:${position.toFixed(3)}`, kind, position };
            this._patchAirQualityHoverPreview(geometry, this._aqHoverPreview);
            return;
          }
        }
        if (event instanceof KeyboardEvent && event.key === "Escape" && this._selectPickerOpen) {
          event.preventDefault();
          event.stopPropagation();
          this._closeSelectPicker();
          return;
        }
        if (window.NodaliaUtils?.isKeyboardActivationEvent?.(event) !== true) {
          return;
        }
        this._onShadowClick(event);
      }
      _renderChip(label, tone = "default", options = {}) {
        if (!label) {
          return "";
        }
        const entityId = String(options.entityId || "").trim();
        if (entityId) {
          return `
        <button
          type="button"
          class="entity-card__chip entity-card__chip--${tone} entity-card__chip--clickable"
          data-entity-action="metric-info"
          data-entity="${escapeHtml(entityId)}"
          aria-label="${escapeHtml(options.ariaLabel || label)}"
        >${escapeHtml(label)}</button>
      `;
        }
        return `<div class="entity-card__chip entity-card__chip--${tone}">${escapeHtml(label)}</div>`;
      }
      _entityCardUi(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const candidate = window.NodaliaI18n?.strings?.(lang)?.entityCard;
        const fallbackPack = window.NodaliaI18n?.strings?.("en")?.entityCard;
        const pack = isObject(candidate) ? candidate : {};
        const enPack = isObject(fallbackPack) ? fallbackPack : {};
        const nested = key.includes(".") ? getByPath(pack, key) ?? getByPath(enPack, key) : void 0;
        const raw = nested ?? pack?.[key] ?? enPack?.[key];
        return String(raw != null && raw !== "" ? raw : fallback);
      }
      _airQualityLevelLabel(level) {
        const key = String(level || "unknown");
        return this._entityCardUi(`airQuality.levels.${key}`, key.replace(/_/g, " "));
      }
      _airQualityMetricLabel(kind) {
        return this._entityCardUi(`airQuality.metrics.${kind}`, kind.toUpperCase());
      }
      _collectAirQualityMetrics(primaryState) {
        const aq = this._config?.air_quality || normalizeAirQualityBlock();
        const guidelines = aq.guidelines === "none" ? "none" : "who";
        const decimals = this._getNumberDecimals();
        const metrics = [];
        for (const kind of AIR_QUALITY_METRIC_KEYS) {
          const entityId = entityScalar(aq[kind]);
          let stateObj = entityId ? this._hass?.states?.[entityId] : null;
          let rawValue = stateObj ? stateObj.state : null;
          let unit = String(stateObj?.attributes?.unit_of_measurement || "");
          if ((rawValue === null || rawValue === void 0 || rawValue === "" || rawValue === "unknown" || rawValue === "unavailable") && primaryState) {
            const attrValue = readAirQualityAttribute(primaryState, kind);
            if (attrValue !== null) {
              rawValue = attrValue;
              stateObj = primaryState;
              if (!unit) {
                const attrUnitKey = `${kind}_unit`;
                unit = String(primaryState.attributes?.[attrUnitKey] || primaryState.attributes?.unit_of_measurement || "");
                if (kind.startsWith("pm") && !unit) {
                  unit = "µg/m³";
                }
                if (kind === "humidity" && !unit) {
                  unit = "%";
                }
                if (kind === "temperature" && !unit) {
                  unit = "°C";
                }
                if (kind === "co2" && !unit) {
                  unit = "ppm";
                }
              }
            }
          }
          if (rawValue === null || rawValue === void 0 || rawValue === "" || rawValue === "unknown" || rawValue === "unavailable") {
            continue;
          }
          const numeric = parseAirQualityNumeric(rawValue);
          if (!finiteEntityValue(numeric)) {
            continue;
          }
          let level = "unknown";
          if (guidelines === "who" && AIR_QUALITY_POLLUTION_KEYS.has(kind)) {
            level = resolveAirQualityLevelFromBands(numeric, resolveMetricGuidelineBands(kind, unit));
          }
          const display = formatNumericValueWithUnit ? formatNumericValueWithUnit(numeric, unit, decimals) : `${Number(numeric.toFixed(decimals))}${unit ? ` ${unit}` : ""}`;
          metrics.push({
            kind,
            entityId,
            infoEntityId: entityId || stateObj?.entity_id || primaryState?.entity_id || "",
            numeric,
            unit,
            display,
            level,
            label: this._airQualityMetricLabel(kind)
          });
        }
        return { metrics, guidelines };
      }
      _resolveAirQualityOverall(primaryState, metrics, guidelines) {
        let overall = "unknown";
        if (guidelines === "who") {
          for (const metric of metrics) {
            if (!AIR_QUALITY_POLLUTION_KEYS.has(metric.kind)) {
              continue;
            }
            overall = worseAirQualityLevel(overall, metric.level);
          }
        }
        const primaryNumeric = parseAirQualityNumeric(primaryState?.state);
        const deviceClass = String(primaryState?.attributes?.device_class || "").toLowerCase();
        const primaryIsAqi = deviceClass === "aqi" || /aqi|air_quality_index/i.test(String(primaryState?.entity_id || "")) || /aqi|air_quality_index/i.test(String(primaryState?.attributes?.friendly_name || ""));
        if (guidelines === "who" && primaryIsAqi && finiteEntityValue(primaryNumeric)) {
          overall = worseAirQualityLevel(overall, resolveAirQualityLevelFromAqi(primaryNumeric));
        }
        return {
          overall,
          primaryNumeric: finiteEntityValue(primaryNumeric) ? primaryNumeric : null,
          primaryIsAqi,
          accent: airLevelColors[overall] || AIR_QUALITY_LEVEL_COLORS.unknown
        };
      }
      _commonAria(key, fallback = "") {
        const hass = this._hass ?? window.NodaliaI18n?.resolveHass?.(null);
        const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto") ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.common;
        const enPack = window.NodaliaI18n?.strings?.("en")?.common;
        const aria = isObject(pack) && isObject(pack.aria) ? pack.aria : {};
        const enAria = isObject(enPack) && isObject(enPack.aria) ? enPack.aria : {};
        return String(aria[key] ?? enAria[key] ?? fallback);
      }
      _renderSelectPickerPanel(state, accentColor) {
        const options = this._getSelectOptions(state);
        if (!options.length) {
          return "";
        }
        const current = this._getSelectCurrentValue(state);
        const pickerTitle = this._entityCardUi("selectPickerTitle", "Choose option");
        return `
      <div
        class="entity-card__select-picker"
        role="listbox"
        aria-label="${escapeHtml(pickerTitle)}"
      >
        <div class="entity-card__select-options">
          ${options.map((option) => {
          const isActive = normalizeTextKey(option) === normalizeTextKey(current);
          const label = this._formatSelectOptionLabel(option);
          return `
              <button
                type="button"
                class="entity-card__select-option${isActive ? " is-active" : ""}"
                data-entity-action="select-option"
                data-select-value="${escapeHtml(option)}"
                role="option"
                aria-selected="${isActive ? "true" : "false"}"
                style="--select-option-accent:${escapeHtml(accentColor)};"
              >
                <span class="entity-card__select-option-indicator" aria-hidden="true"></span>
                <span class="entity-card__select-option-label">${escapeHtml(label)}</span>
                ${isActive ? '<ha-icon class="entity-card__select-option-check" icon="mdi:check"></ha-icon>' : ""}
              </button>
            `;
        }).join("")}
        </div>
      </div>
    `;
      }
      _renderEmptyState() {
        const title = escapeHtml(this._entityCardUi("emptyTitle", "Nodalia Entity Card"));
        const body = escapeHtml(this._entityCardUi("emptyBody", "Set `entity` to show this card."));
        return `
      <ha-card class="entity-card entity-card--empty">
        <div class="entity-card__empty-title">${title}</div>
        <div class="entity-card__empty-text">${body}</div>
      </ha-card>
    `;
      }
      _airQualityMetricIcon(kind) {
        switch (kind) {
          case "pm1":
            return "mdi:dots-hexagon";
          case "pm25":
            return "mdi:blur";
          case "pm4":
            return "mdi:blur-linear";
          case "pm10":
            return "mdi:cloud";
          case "tvoc":
            return "mdi:molecule";
          case "co2":
            return "mdi:molecule-co2";
          case "temperature":
            return "mdi:thermometer";
          case "humidity":
            return "mdi:water-percent";
          default:
            return "mdi:gauge";
        }
      }
      _overviewTitle(layout) {
        const fallback = layout === "battery" ? "Batteries" : "Network";
        return String(this._config?.name || "").trim() || this._entityCardUi(`${layout}.title`, fallback);
      }
      _overviewIcon(layout) {
        return String(this._config?.icon || "").trim() || (layout === "battery" ? "mdi:battery-multiple" : "mdi:lan");
      }
      _resolveBatteryPercent(state) {
        const candidates = [
          state?.state,
          state?.attributes?.battery_level,
          state?.attributes?.battery,
          state?.attributes?.percentage
        ];
        for (const candidate of candidates) {
          const numeric = parseAirQualityNumeric(candidate);
          if (finiteEntityValue(numeric)) {
            return clamp(numeric, 0, 100);
          }
        }
        return null;
      }
      _batteryIcon(percent, state) {
        const charging = String(state?.state || "").toLowerCase() === "charging" || state?.attributes?.battery_charging === true || String(state?.attributes?.charging || "").toLowerCase() === "true";
        if (!finiteEntityValue(percent)) {
          return charging ? "mdi:battery-charging" : "mdi:battery-unknown";
        }
        const level = Math.max(10, Math.min(100, Math.round(percent / 10) * 10));
        return charging ? `mdi:battery-charging-${level}` : level === 100 ? "mdi:battery" : `mdi:battery-${level}`;
      }
      _batteryColor(percent) {
        if (!finiteEntityValue(percent)) {
          return "var(--secondary-text-color)";
        }
        if (percent <= 15) {
          return "var(--error-color, #ef5350)";
        }
        if (percent <= 35) {
          return "var(--warning-color, #f9a825)";
        }
        return "var(--success-color, #55b77e)";
      }
      _networkRole(item, state) {
        if (item.role && item.role !== "auto") {
          return item.role;
        }
        const deviceClass = String(state?.attributes?.device_class || "").toLowerCase();
        const unit = String(state?.attributes?.unit_of_measurement || "").toLowerCase();
        const key = `${item.entity} ${state?.attributes?.friendly_name || ""}`.toLowerCase();
        if (/latency|ping|round.trip|retardo/.test(key) || unit === "ms") return "latency";
        if (/signal|rssi|wifi.signal/.test(key) || unit === "dbm") return "signal";
        if (/upload|subida|tx\b|outbound/.test(key)) return "upload";
        if (/download|descarga|rx\b|inbound/.test(key)) return "download";
        if (/traffic|tr[aá]fico|data/.test(key) || deviceClass === "data_size") return "traffic";
        if (deviceClass === "data_rate") return "download";
        return "status";
      }
      _networkIcon(role, state) {
        const value = String(state?.state || "").trim().toLowerCase();
        if (role === "download") return "mdi:download-network-outline";
        if (role === "upload") return "mdi:upload-network-outline";
        if (role === "latency") return "mdi:timer-outline";
        if (role === "signal") return "mdi:wifi-strength-3";
        if (role === "traffic") return "mdi:chart-areaspline";
        return ["on", "online", "connected", "home", "true"].includes(value) ? "mdi:lan-connect" : "mdi:lan-disconnect";
      }
      _networkColor(role, state) {
        if (!state || isUnavailableState(state)) {
          return "var(--secondary-text-color)";
        }
        if (role === "status") {
          const value = normalizeTextKey(state.state);
          return ["on", "online", "connected", "home", "true", "ok"].includes(value) ? "var(--success-color, #55b77e)" : "var(--error-color, #ef5350)";
        }
        if (role === "download") return "var(--info-color, #42a5f5)";
        if (role === "upload") return "#a78bfa";
        if (role === "latency") return "var(--warning-color, #f6b73c)";
        if (role === "signal") return "#45c4a0";
        return "#e879b7";
      }
      _formatOverviewState(state) {
        const numeric = parseAirQualityNumeric(state?.state);
        const unit = String(state?.attributes?.unit_of_measurement || "").trim();
        if (finiteEntityValue(numeric) && unit) {
          return formatNumericValueWithUnit(numeric, unit, this._getNumberDecimals());
        }
        return this._translateStateValue(state);
      }
      _renderOverviewLayout(layout) {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || DEFAULT_CONFIG;
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const entries = config?.[layout]?.entities || [];
        const title = this._overviewTitle(layout);
        const icon = this._overviewIcon(layout);
        const available = entries.map((item, index) => ({
          item,
          index,
          state: this._hass?.states?.[item.entity] || null,
          role: ""
        }));
        const batteryValues = layout === "battery" ? available.map(({ state }) => this._resolveBatteryPercent(state)).filter(finiteEntityValue) : [];
        const average = batteryValues.length ? batteryValues.reduce((sum, value) => sum + value, 0) / batteryValues.length : null;
        const lowest = batteryValues.length ? Math.min(...batteryValues) : null;
        const lowCount = batteryValues.filter((value) => value <= 35).length;
        const networkEntries = layout === "network" ? available.map((entry) => ({ ...entry, role: this._networkRole(entry.item, entry.state) })) : [];
        const statusEntry = networkEntries.find((entry) => entry.role === "status");
        const accent = layout === "battery" ? this._batteryColor(finiteEntityValue(lowest) ? lowest : average) : statusEntry ? this._networkColor("status", statusEntry.state) : "var(--info-color, #42a5f5)";
        const contrastReferenceState = available.find((entry) => entry.state)?.state || {
          entity_id: layout === "battery" ? "sensor.battery" : "binary_sensor.network",
          state: "unknown",
          attributes: layout === "battery" ? { device_class: "battery" } : {}
        };
        const overviewIconGlyphColor = resolveEntityBubbleIconGlyphColor(accent, contrastReferenceState);
        const overviewChipGlyphColor = overviewIconGlyphColor;
        const animations = this._getAnimationSettings();
        const insightMarkup = layout === "battery" ? `
        <span class="entity-card__overview-chip"><ha-icon icon="mdi:battery-multiple"></ha-icon><strong>${available.length}</strong><span>${escapeHtml(this._entityCardUi("battery.devices", "devices"))}</span></span>
        ${finiteEntityValue(average) ? `<span class="entity-card__overview-chip"><ha-icon icon="mdi:chart-donut"></ha-icon><strong>${Math.round(average)}%</strong><span>${escapeHtml(this._entityCardUi("battery.average", "average"))}</span></span>` : ""}
        ${lowCount ? `<span class="entity-card__overview-chip entity-card__overview-chip--alert"><ha-icon icon="mdi:battery-alert-variant-outline"></ha-icon><strong>${lowCount}</strong><span>${escapeHtml(this._entityCardUi("battery.low", "low"))}</span></span>` : ""}
      ` : `
        ${statusEntry ? `<span class="entity-card__overview-chip" style="--overview-chip-accent:${escapeHtml(this._networkColor("status", statusEntry.state))};"><span class="entity-card__overview-live-dot"></span><strong>${escapeHtml(statusEntry.state ? this._formatOverviewState(statusEntry.state) : this._entityCardUi("overview.unavailable", "Unavailable"))}</strong></span>` : ""}
        <span class="entity-card__overview-chip"><ha-icon icon="mdi:chart-box-outline"></ha-icon><strong>${available.length}</strong><span>${escapeHtml(this._entityCardUi("network.metrics", "metrics"))}</span></span>
      `;
        const rowSource = layout === "network" ? networkEntries : available;
        const rows = rowSource.map(({ item, state, index, role: configuredRole }) => {
          const name = item.name || state?.attributes?.friendly_name || item.entity || this._entityCardUi("overview.unconfigured", "Not configured");
          const unavailable = !state || isUnavailableState(state);
          if (layout === "battery") {
            const percent = this._resolveBatteryPercent(state);
            const value2 = unavailable ? this._entityCardUi("overview.unavailable", "Unavailable") : finiteEntityValue(percent) ? `${Math.round(percent)}%` : this._translateStateValue(state);
            const color2 = this._batteryColor(percent);
            const rowIcon2 = item.icon || this._batteryIcon(percent, state);
            const rowGlyphColor2 = resolveEntityBubbleIconGlyphColor(color2, state || contrastReferenceState);
            const batteryStatus = unavailable ? this._entityCardUi("overview.unavailable", "Unavailable") : !finiteEntityValue(percent) ? this._entityCardUi("overview.unconfigured", "Not configured") : percent <= 15 ? this._entityCardUi("battery.critical", "Critical") : percent <= 35 ? this._entityCardUi("battery.low", "Low") : this._entityCardUi("battery.good", "Good");
            return `
          <button type="button" class="entity-card__overview-item entity-card__overview-item--battery${unavailable ? " is-unavailable" : ""}" data-entity-action="metric-info" data-entity="${escapeHtml(item.entity)}" style="--overview-accent:${escapeHtml(color2)};--overview-glyph:${escapeHtml(rowGlyphColor2)};--overview-index:${index};--battery-level:${finiteEntityValue(percent) ? percent : 0};">
            <span class="entity-card__battery-gauge" aria-hidden="true">
              <span class="entity-card__battery-gauge-ring"></span>
              <span class="entity-card__battery-gauge-inner"><ha-icon icon="${escapeHtml(rowIcon2)}"></ha-icon></span>
            </span>
            <span class="entity-card__overview-copy">
              <strong>${escapeHtml(name)}</strong>
              <span>${escapeHtml(batteryStatus)}</span>
              <span class="entity-card__battery-track" aria-hidden="true"><span class="entity-card__battery-fill"></span></span>
            </span>
            <strong class="entity-card__overview-value">${escapeHtml(value2)}</strong>
          </button>`;
          }
          const role = configuredRole || this._networkRole(item, state);
          const value = unavailable ? this._entityCardUi("overview.unavailable", "Unavailable") : this._formatOverviewState(state);
          const rowIcon = item.icon || this._networkIcon(role, state);
          const color = this._networkColor(role, state);
          const rowGlyphColor = resolveEntityBubbleIconGlyphColor(color, state || contrastReferenceState);
          const roleLabel = this._entityCardUi(`network.roles.${role}`, role);
          return `
        <button type="button" class="entity-card__overview-item entity-card__overview-item--network entity-card__overview-item--${escapeHtml(role)}${unavailable ? " is-unavailable" : ""}" data-entity-action="metric-info" data-entity="${escapeHtml(item.entity)}" style="--overview-accent:${escapeHtml(color)};--overview-glyph:${escapeHtml(rowGlyphColor)};--overview-index:${index};">
          <span class="entity-card__overview-icon"><ha-icon icon="${escapeHtml(rowIcon)}"></ha-icon></span>
          <span class="entity-card__overview-copy"><span class="entity-card__overview-role">${escapeHtml(roleLabel)}</span><strong>${escapeHtml(name)}</strong></span>
          <strong class="entity-card__overview-value">${escapeHtml(value)}</strong>
          <span class="entity-card__network-decoration" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>`;
        }).join("");
        this.shadowRoot.innerHTML = `
      <style>
        :host { --entity-card-overview-duration:${animations.enabled ? animations.contentDuration : 0}ms; display:block; position:relative; }
        * { box-sizing:border-box; }
        ha-card {
          --nodalia-entity-surface-base:${styles.card.background};
          background:
            radial-gradient(circle at 12% 0%, color-mix(in srgb,${accent} 18%, transparent), transparent 42%),
            radial-gradient(circle at 100% 100%, color-mix(in srgb,${accent} 10%, transparent), transparent 40%),
            var(--nodalia-entity-surface-base);
          border:1px solid color-mix(in srgb,${accent} 24%,var(--divider-color));
          border-radius:${styles.card.border_radius};
          box-shadow:${styles.card.box_shadow},0 18px 40px color-mix(in srgb,${accent} 14%,rgba(0,0,0,.16));
          color:var(--primary-text-color);
          isolation:isolate;
          overflow:hidden;
          position:relative;
        }
        ha-card::before {
          background:linear-gradient(180deg,color-mix(in srgb,${accent} 14%,color-mix(in srgb,var(--primary-text-color) 5%,transparent)),transparent 52%);
          content:"";
          inset:0;
          pointer-events:none;
          position:absolute;
          z-index:0;
        }
        ha-card::after {
          background:linear-gradient(135deg,color-mix(in srgb,var(--primary-text-color) 5%,transparent),transparent 48%);
          content:"";
          inset:0;
          pointer-events:none;
          position:absolute;
          z-index:0;
        }
        .entity-card__overview { display:grid; gap:12px; padding:${styles.card.padding}; position:relative; z-index:1; }
        .entity-card__overview.entity-card__content--entering { animation:entity-card-overview-enter var(--entity-card-overview-duration) cubic-bezier(0.22, 1, 0.36, 1) both; }
        .entity-card__overview-header {
          align-items:center;
          display:grid;
          gap:10px;
          grid-template-columns:44px minmax(0,1fr) minmax(0,auto);
          min-width:0;
        }
        .entity-card__overview-main-icon {
          align-items:center;
          background:
            linear-gradient(180deg, color-mix(in srgb, ${accent} 16%, transparent) 0%, transparent 54%),
            color-mix(in srgb,${accent} 14%,color-mix(in srgb,var(--primary-text-color) 7%,transparent));
          border:1px solid color-mix(in srgb,${accent} 30%,color-mix(in srgb,var(--primary-text-color) 9%,transparent));
          border-radius:999px;
          box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 10%,transparent),0 8px 18px color-mix(in srgb,${accent} 16%,rgba(0,0,0,.12));
          color:${overviewIconGlyphColor};
          display:flex;
          height:44px;
          justify-content:center;
          position:relative;
          width:44px;
        }
        .entity-card__overview-main-icon::after {
          background:${accent};
          border:2px solid var(--nodalia-entity-surface-base);
          border-radius:999px;
          bottom:1px;
          box-shadow:0 0 0 3px color-mix(in srgb,${accent} 12%,transparent);
          content:"";
          height:7px;
          position:absolute;
          right:0;
          width:7px;
        }
        .entity-card__overview-main-icon ha-icon { --mdc-icon-size:22px; }
        .entity-card__overview-title { display:grid; gap:2px; min-width:0; }
        .entity-card__overview-title strong { font-size:13px; font-weight:750; letter-spacing:-.02em; line-height:1.15; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .entity-card__overview-title span { color:var(--secondary-text-color); font-size:10px; font-weight:600; letter-spacing:.01em; }
        .entity-card__overview-insights { align-items:center; display:flex; flex-wrap:wrap; gap:5px; justify-content:flex-end; min-width:0; --overview-chip-glyph:${overviewChipGlyphColor}; }
        .entity-card__overview-chip {
          --overview-chip-accent:${accent};
          align-items:center;
          background:color-mix(in srgb,var(--overview-chip-accent) 10%,color-mix(in srgb,var(--primary-text-color) 4%,transparent));
          border:1px solid color-mix(in srgb,var(--overview-chip-accent) 20%,color-mix(in srgb,var(--primary-text-color) 8%,transparent));
          border-radius:${escapeHtml(String(styles.chip_border_radius || "999px"))};
          box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);
          display:inline-flex;
          font-size:10px;
          gap:4px;
          height:22px;
          padding:0 8px;
          white-space:nowrap;
        }
        .entity-card__overview-chip ha-icon { --mdc-icon-size:12px; color:var(--overview-chip-glyph,var(--overview-chip-accent)); }
        .entity-card__overview-chip strong { font-weight:750; }
        .entity-card__overview-chip span { color:var(--secondary-text-color); font-weight:600; }
        .entity-card__overview-chip--alert { --overview-chip-accent:var(--error-color,#ef5350); --overview-chip-glyph:color-mix(in srgb,var(--primary-text-color) 52%,var(--error-color,#ef5350)); }
        .entity-card__overview-live-dot { animation:entity-card-network-pulse 1.9s ease-in-out infinite; background:var(--overview-chip-accent, var(--overview-accent, ${accent})); border-radius:999px; box-shadow:0 0 0 3px color-mix(in srgb,var(--overview-chip-accent, var(--overview-accent, ${accent})) 12%,transparent); height:6px; width:6px; }
        .entity-card__overview-grid { display:grid; gap:8px; grid-template-columns:repeat(2,minmax(0,1fr)); }
        .entity-card__overview-item {
          -webkit-backdrop-filter:blur(14px);
          -webkit-tap-highlight-color:transparent;
          align-items:center;
          appearance:none;
          backdrop-filter:blur(14px);
          background:
            radial-gradient(circle at 10% 12%,color-mix(in srgb,var(--overview-accent) 16%,transparent),transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 6%, transparent), color-mix(in srgb, var(--primary-text-color) 2%, transparent));
          border:1px solid color-mix(in srgb,var(--overview-accent) 24%,color-mix(in srgb,var(--primary-text-color) 8%,transparent));
          border-radius:18px;
          box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 7%,transparent),0 8px 18px rgba(0,0,0,.08);
          color:inherit;
          cursor:pointer;
          font:inherit;
          min-width:0;
          overflow:hidden;
          position:relative;
          text-align:left;
          transform-origin:center;
          transition:transform 160ms ease,background 180ms ease,border-color 180ms ease,box-shadow 180ms ease;
        }
        .entity-card__overview-item::before {
          background:linear-gradient(125deg,color-mix(in srgb,var(--primary-text-color) 8%,transparent),transparent 42%);
          content:"";
          inset:0;
          pointer-events:none;
          position:absolute;
        }
        .entity-card__overview-item:hover {
          border-color:color-mix(in srgb,var(--overview-accent) 42%,transparent);
          box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 12px 24px color-mix(in srgb,var(--overview-accent) 12%,rgba(0,0,0,.1));
          transform:translateY(-1px);
        }
        .entity-card__overview-item:active { transform:scale(.975); }
        .entity-card__overview-item.is-unavailable { opacity:.62; }
        .entity-card__overview-item--battery { display:grid; gap:10px; grid-template-columns:48px minmax(0,1fr) auto; min-height:76px; padding:10px 12px 10px 10px; }
        .entity-card__battery-gauge {
          align-items:center;
          display:flex;
          height:46px;
          justify-content:center;
          position:relative;
          width:46px;
          z-index:1;
        }
        .entity-card__battery-gauge-ring {
          background:conic-gradient(var(--overview-accent) calc(var(--battery-level) * 1%), color-mix(in srgb,var(--primary-text-color) 10%,transparent) 0);
          border-radius:999px;
          box-shadow:0 0 0 1px color-mix(in srgb, var(--overview-accent) 16%, transparent), 0 8px 16px color-mix(in srgb,var(--overview-accent) 14%,rgba(0,0,0,.1));
          inset:0;
          mask:radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px));
          -webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 5px));
          position:absolute;
        }
        .entity-card__battery-gauge-inner {
          align-items:center;
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--overview-accent) 16%, transparent) 0%, transparent 54%),
            color-mix(in srgb,var(--nodalia-entity-surface-base) 88%,var(--overview-accent));
          border:1px solid color-mix(in srgb,var(--overview-accent) 20%,transparent);
          border-radius:999px;
          box-shadow:inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          color:var(--overview-glyph,var(--overview-accent));
          display:flex;
          height:32px;
          justify-content:center;
          position:relative;
          width:32px;
          z-index:1;
        }
        .entity-card__battery-gauge-inner ha-icon { --mdc-icon-size:17px; }
        .entity-card__battery-track {
          background:color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border-radius:999px;
          display:block;
          height:4px;
          margin-top:1px;
          overflow:hidden;
          width:100%;
        }
        .entity-card__battery-fill {
          background:linear-gradient(90deg, color-mix(in srgb, var(--overview-accent) 70%, transparent), var(--overview-accent));
          border-radius:inherit;
          display:block;
          height:100%;
          width:calc(var(--battery-level) * 1%);
        }
        .entity-card__overview-copy { display:grid; gap:2px; min-width:0; position:relative; z-index:1; }
        .entity-card__overview-copy strong,.entity-card__overview-copy span:not(.entity-card__battery-track):not(.entity-card__battery-fill) { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .entity-card__overview-copy strong { font-size:11px; font-weight:700; letter-spacing:-.01em; }
        .entity-card__overview-copy > span:not(.entity-card__overview-role):not(.entity-card__battery-track) { color:color-mix(in srgb,var(--overview-accent) 70%,var(--secondary-text-color)); font-size:9px; font-weight:650; }
        .entity-card__overview-value { font-size:14px; font-variant-numeric:tabular-nums; font-weight:750; letter-spacing:-.02em; max-width:96px; overflow:hidden; position:relative; text-overflow:ellipsis; white-space:nowrap; z-index:1; }
        .entity-card__overview-item--network { display:grid; gap:6px 10px; grid-template-columns:38px minmax(0,1fr); min-height:72px; padding:10px 12px; }
        .entity-card__overview-item--network .entity-card__overview-value { grid-column:2; line-height:1; }
        .entity-card__overview-grid--has-status .entity-card__overview-item--status {
          grid-column:1 / -1;
          grid-template-columns:38px minmax(0,1fr) auto;
          min-height:64px;
        }
        .entity-card__overview-grid--has-status .entity-card__overview-item--status .entity-card__overview-value { align-self:center; grid-column:3; grid-row:1 / span 2; padding-right:18px; }
        .entity-card__overview-grid--has-status .entity-card__overview-item--network:last-child:nth-child(even) { grid-column:1 / -1; }
        .entity-card__overview-item--download,.entity-card__overview-item--upload { min-height:82px; }
        .entity-card__overview-item--download .entity-card__overview-value,.entity-card__overview-item--upload .entity-card__overview-value { font-size:16px; letter-spacing:-.03em; }
        .entity-card__overview-icon {
          align-items:center;
          align-self:center;
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--overview-accent) 16%, transparent) 0%, transparent 54%),
            color-mix(in srgb,var(--overview-accent) 12%,transparent);
          border:1px solid color-mix(in srgb,var(--overview-accent) 24%,transparent);
          border-radius:999px;
          box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 7%,transparent),0 6px 14px color-mix(in srgb,var(--overview-accent) 12%,rgba(0,0,0,.08));
          color:var(--overview-glyph,var(--overview-accent));
          display:flex;
          grid-row:1 / span 2;
          height:38px;
          justify-content:center;
          position:relative;
          width:38px;
          z-index:1;
        }
        .entity-card__overview-icon ha-icon { --mdc-icon-size:18px; }
        .entity-card__overview-role { color:color-mix(in srgb,var(--overview-accent) 76%,var(--primary-text-color)); font-size:8px; font-weight:750; letter-spacing:.06em; text-transform:uppercase; }
        .entity-card__network-decoration { align-items:end; bottom:9px; display:flex; gap:2px; height:14px; opacity:.24; position:absolute; right:11px; }
        .entity-card__network-decoration i { background:var(--overview-accent); border-radius:999px; display:block; width:2px; }
        .entity-card__network-decoration i:nth-child(1) { height:5px; }
        .entity-card__network-decoration i:nth-child(2) { height:9px; }
        .entity-card__network-decoration i:nth-child(3) { height:14px; }
        .entity-card__overview-item--download .entity-card__network-decoration i,.entity-card__overview-item--upload .entity-card__network-decoration i { animation:entity-card-network-bars 1.35s ease-in-out infinite alternate; }
        .entity-card__overview-item--download .entity-card__network-decoration i:nth-child(2),.entity-card__overview-item--upload .entity-card__network-decoration i:nth-child(2) { animation-delay:.18s; }
        .entity-card__overview-item--download .entity-card__network-decoration i:nth-child(3),.entity-card__overview-item--upload .entity-card__network-decoration i:nth-child(3) { animation-delay:.36s; }
        .entity-card__overview-empty {
          background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);
          border:1px dashed color-mix(in srgb,${accent} 28%,var(--divider-color));
          border-radius:18px;
          color:var(--secondary-text-color);
          font-size:11px;
          padding:20px 12px;
          text-align:center;
        }
        @keyframes entity-card-overview-enter { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        @keyframes entity-card-network-pulse { 50% { box-shadow:0 0 0 6px color-mix(in srgb,var(--overview-chip-accent, var(--overview-accent, ${accent})) 4%,transparent); transform:scale(.92); } }
        @keyframes entity-card-network-bars { from { transform:scaleY(.55); transform-origin:bottom; } to { transform:scaleY(1); transform-origin:bottom; } }
        @media (prefers-reduced-motion:reduce) { .entity-card__overview-live-dot,.entity-card__network-decoration i { animation:none !important; } }
        @media (max-width:520px) {
          .entity-card__overview-header { grid-template-columns:40px minmax(0,1fr); }
          .entity-card__overview-main-icon { height:40px; width:40px; }
          .entity-card__overview-insights { grid-column:1 / -1; justify-content:flex-start; }
          .entity-card__overview-grid { grid-template-columns:1fr; }
        }
      ${card_focus_default}
      </style>
      <ha-card class="entity-card entity-card--${escapeHtml(layout)}">
        <div class="entity-card__overview${animations.enabled && this._animateContentOnNextRender ? " entity-card__content--entering" : ""}">
          <div class="entity-card__overview-header">
            <span class="entity-card__overview-main-icon"><ha-icon icon="${escapeHtml(icon)}"></ha-icon></span>
            <span class="entity-card__overview-title"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(this._entityCardUi(`${layout}.subtitle`, layout === "battery" ? "Battery overview" : "Connection overview"))}</span></span>
            <span class="entity-card__overview-insights">${insightMarkup}</span>
          </div>
          ${rows ? `<div class="entity-card__overview-grid${statusEntry ? " entity-card__overview-grid--has-status" : ""}">${rows}</div>` : `<div class="entity-card__overview-empty">${escapeHtml(this._entityCardUi("overview.empty", "Add entities in the visual editor."))}</div>`}
        </div>
      </ha-card>`;
        if (animations.enabled && this._animateContentOnNextRender) {
          this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
        }
      }
      _clearAirQualityHistory() {
        ++this._aqHistoryGeneration;
        if (this._aqHistoryTimer) {
          window.clearTimeout(this._aqHistoryTimer);
          this._aqHistoryTimer = 0;
        }
        if (this._aqHistoryAbort) {
          try {
            this._aqHistoryAbort.abort();
          } catch (_error) {
          }
          this._aqHistoryAbort = null;
        }
        this._aqHistoryLoading = false;
      }
      _getAirQualityGraphSeries(metrics = []) {
        const aq = this._config?.air_quality || normalizeAirQualityBlock();
        if (aq.show_graphs !== true) {
          return [];
        }
        return metrics.filter((metric) => metric?.entityId && aq.graph_series?.[metric.kind] !== false).slice(0, 8).map((metric) => ({
          kind: metric.kind,
          entityId: metric.entityId,
          label: metric.label,
          unit: metric.unit,
          color: aq.graph_colors?.[metric.kind] || AIR_QUALITY_GRAPH_SERIES_COLORS[metric.kind],
          currentValue: metric.numeric
        }));
      }
      _getAirQualityHistoryKey(series = []) {
        const aq = this._config?.air_quality || normalizeAirQualityBlock();
        return [
          aq.graph_hours,
          aq.graph_points,
          series.map((item) => item.entityId).join(",")
        ].join("|");
      }
      _scheduleAirQualityHistory(series = []) {
        if (!series.length) {
          this._clearAirQualityHistory();
          this._aqHistoryCache = null;
          this._aqHistoryKey = "";
          return;
        }
        if (typeof this._hass?.callWS !== "function" && typeof this._hass?.auth?.fetchWithAuth !== "function") {
          return;
        }
        const key = this._getAirQualityHistoryKey(series);
        if (key === this._aqHistoryKey && (this._aqHistoryLoading || this._aqHistoryCache && Date.now() - this._aqHistoryCache.endMs < AIR_QUALITY_HISTORY_REFRESH_MS)) return;
        if (key !== this._aqHistoryKey) {
          this._aqHistoryCache = null;
          this._aqHistoryKey = key;
        }
        void this._requestAirQualityHistory(series);
      }
      async _requestAirQualityHistory(series = []) {
        if (!series.length || !this._hass || !this.isConnected) {
          return;
        }
        const requestKey = this._getAirQualityHistoryKey(series);
        this._clearAirQualityHistory();
        const generation = this._aqHistoryGeneration;
        const hass = this._hass;
        const isCurrent = () => this.isConnected && generation === this._aqHistoryGeneration && requestKey === this._aqHistoryKey && this._config.layout === "air_quality";
        this._aqHistoryLoading = true;
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        this._aqHistoryAbort = controller;
        const aq = this._config?.air_quality || normalizeAirQualityBlock();
        const hours = Number(aq.graph_hours) || 24;
        const pointsCount = Number(aq.graph_points) || 96;
        const end = /* @__PURE__ */ new Date();
        const start = new Date(end.getTime() - hours * 60 * 60 * 1e3);
        try {
          const raw = await this._fetchAirQualityHistory(
            start,
            end,
            series.map((item) => item.entityId),
            controller?.signal,
            hass,
            isCurrent
          );
          if (!isCurrent()) {
            return;
          }
          const startMs = start.getTime();
          const endMs = end.getTime();
          const entries = series.map((item) => {
            const rows = raw[item.entityId] ?? [];
            const events = rows.map((row) => {
              const fields = isObject(row) ? row : {};
              const ts = parseHistoryTimestamp(fields.last_changed ?? fields.last_updated ?? fields.lc ?? fields.lu);
              const value = parseAirQualityNumeric(fields.state ?? fields.s ?? row);
              return { ts, value };
            }).filter((event) => finiteEntityValue(event.ts) && finiteEntityValue(event.value)).sort((left, right) => left.ts - right.ts);
            const live = this._hass?.states?.[item.entityId];
            const liveValue = parseAirQualityNumeric(live?.state);
            if (finiteEntityValue(liveValue)) {
              events.push({
                ts: parseHistoryTimestamp(live?.last_changed ?? live?.last_updated) ?? endMs,
                value: liveValue
              });
            }
            return {
              ...item,
              samples: buildInterpolatedSamples(
                events,
                startMs,
                endMs,
                pointsCount,
                finiteEntityValue(item.currentValue) ? item.currentValue : liveValue
              )
            };
          });
          this._aqHistoryCache = { startMs, endMs, entries };
          this._aqHistoryLoading = false;
          if (String(this._config?.layout || "").toLowerCase() === "air_quality") {
            this._lastRenderSignature = "";
            this._render();
          }
        } catch (_error) {
          if (isCurrent()) {
            this._aqHistoryLoading = false;
          }
        } finally {
          if (isCurrent()) {
            this._aqHistoryAbort = null;
            this._aqHistoryTimer = window.setTimeout(() => {
              this._aqHistoryTimer = 0;
              if (isCurrent()) {
                this._aqHistoryKey = "";
                this._scheduleAirQualityHistory(series);
              }
            }, AIR_QUALITY_HISTORY_REFRESH_MS);
          }
        }
      }
      async _fetchAirQualityHistory(start, end, entityIds, signal, hass, isCurrent) {
        const groups = await Promise.all(entityIds.map(async (entityId) => {
          if (typeof hass?.callWS === "function") {
            try {
              const result = await hass.callWS({
                type: "history/history_during_period",
                start_time: start.toISOString(),
                end_time: end.toISOString(),
                entity_ids: [entityId],
                significant_changes_only: false
              });
              const candidate = Array.isArray(result) ? result[0] : isObject(result) ? result[entityId] : null;
              const rows = Array.isArray(candidate) ? candidate : [];
              return [entityId, rows];
            } catch (_error) {
            }
          }
          if (!isCurrent()) return [entityId, []];
          if (typeof hass?.auth?.fetchWithAuth === "function") {
            const query = [
              `filter_entity_id=${encodeURIComponent(entityId)}`,
              `end_time=${encodeURIComponent(end.toISOString())}`
            ].join("&");
            const response = await hass.auth.fetchWithAuth(
              `/api/history/period/${encodeURIComponent(start.toISOString())}?${query}`,
              signal ? { signal } : void 0
            );
            if (!response.ok) {
              return [entityId, []];
            }
            const result = await response.json();
            const rows = Array.isArray(result) && Array.isArray(result[0]) ? result[0] : [];
            return [entityId, rows];
          }
          return [entityId, []];
        }));
        return Object.fromEntries(groups);
      }
      _buildAirQualityChartSvg(seriesEntries = [], hoverState = this._aqHoverPreview) {
        const geometry = buildAirQualityChartGeometry(seriesEntries);
        if (!geometry.paths.length) {
          return "";
        }
        const hover = getAirQualityHoverPayload(geometry, hoverState);
        const fills = geometry.paths.map((entry, index) => index === 0 && entry.fillPath ? `<path d="${escapeHtml(entry.fillPath)}" fill="${escapeHtml(entry.color)}" opacity="0.16"></path>` : "").join("");
        const strokes = geometry.paths.map((entry) => entry.linePath ? `<path d="${escapeHtml(entry.linePath)}" fill="none" stroke="${escapeHtml(entry.color)}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"></path>` : "").join("");
        const hoverX = hover?.x ?? 0;
        const hoverMarker = `
      <line class="entity-card__aq-hover-line" x1="${hoverX.toFixed(2)}" x2="${hoverX.toFixed(2)}" y1="${geometry.paddingTop}" y2="${geometry.height - geometry.paddingBottom}"${hover ? "" : " hidden"}></line>
    `;
        return `
      <svg class="entity-card__aq-chart" data-air-quality-chart="true" viewBox="0 0 ${geometry.width} ${geometry.height}" preserveAspectRatio="none" tabindex="0" role="img" aria-label="${escapeHtml(this._entityCardUi("airQuality.title", "Air quality"))}">
        ${fills}
        ${strokes}
        ${hoverMarker}
      </svg>
    `;
      }
      _getAirQualityChartEntries(graphSeries = this._getAirQualityGraphSeries(this._collectAirQualityMetrics(this._getState()).metrics)) {
        const cached = Array.isArray(this._aqHistoryCache?.entries) ? this._aqHistoryCache.entries : [];
        const currentByKind = new Map(graphSeries.map((entry) => [entry.kind, entry]));
        return cached.filter((entry) => currentByKind.has(entry.kind)).map((entry) => ({
          ...entry,
          label: currentByKind.get(entry.kind)?.label ?? entry.label,
          unit: currentByKind.get(entry.kind)?.unit ?? entry.unit,
          color: currentByKind.get(entry.kind)?.color || entry.color
        }));
      }
      _clearAirQualityHoverPreview() {
        if (!this._aqHoverPreview) {
          return;
        }
        this._aqHoverPreview = null;
        if (!this._patchAirQualityHoverPreview(null, null)) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      _patchAirQualityHoverPreview(geometry = null, hoverState = this._aqHoverPreview) {
        const line = this.shadowRoot?.querySelector?.(".entity-card__aq-hover-line");
        const point = this.shadowRoot?.querySelector?.(".entity-card__aq-hover-point");
        const chip = this.shadowRoot?.querySelector?.(".entity-card__aq-hover-chip");
        if (!line || !(point instanceof HTMLElement) || !(chip instanceof HTMLElement)) {
          return false;
        }
        let resolvedGeometry = geometry;
        if (!resolvedGeometry) {
          const graphSeries = this._getAirQualityGraphSeries(
            this._collectAirQualityMetrics(this._getState()).metrics
          );
          resolvedGeometry = buildAirQualityChartGeometry(
            this._getAirQualityChartEntries(graphSeries).filter((entry) => !this._aqHiddenSeries.has(entry.kind))
          );
        }
        const hover = getAirQualityHoverPayload(resolvedGeometry, hoverState);
        for (const element of [line, point, chip]) {
          element.toggleAttribute("hidden", !hover);
        }
        if (!hover) {
          return true;
        }
        const left = `${hover.xPercent.toFixed(3)}%`;
        const top = `${hover.yPercent.toFixed(3)}%`;
        line.setAttribute("x1", hover.x.toFixed(3));
        line.setAttribute("x2", hover.x.toFixed(3));
        point.style.setProperty("--aq-hover-left", left);
        point.style.setProperty("--aq-hover-top", top);
        point.style.setProperty("--aq-hover-color", String(hover.color ?? ""));
        chip.style.setProperty("--aq-hover-left", left);
        chip.style.setProperty("--aq-hover-top", top);
        chip.style.setProperty("--aq-hover-color", String(hover.color ?? ""));
        chip.dataset.aqHoverPlacement = hover.yPercent < 50 ? "below" : "above";
        const label = chip.querySelector("[data-aq-hover-label]");
        const value = chip.querySelector("[data-aq-hover-value]");
        const time = chip.querySelector("[data-aq-hover-time]");
        if (label) {
          label.textContent = String(hover.label ?? "");
        }
        if (value) {
          value.textContent = formatNumericValueWithUnit(
            hover.value,
            hover.unit,
            this._getNumberDecimals()
          );
        }
        if (time) {
          time.textContent = this._formatAirQualityHoverTime(hover.ts);
        }
        return true;
      }
      _onShadowPointerMove(event) {
        if (!(event instanceof PointerEvent)) return;
        if (event.pointerType && event.pointerType !== "mouse") {
          return;
        }
        if (String(this._config?.layout || "").toLowerCase() !== "air_quality") {
          return;
        }
        const chart = event.composedPath().find((node) => node instanceof SVGSVGElement && node.dataset.airQualityChart === "true");
        if (!chart) {
          this._clearAirQualityHoverPreview();
          return;
        }
        const graphSeries = this._getAirQualityGraphSeries(this._collectAirQualityMetrics(this._getState()).metrics);
        const geometry = buildAirQualityChartGeometry(
          this._getAirQualityChartEntries(graphSeries).filter((entry) => !this._aqHiddenSeries.has(entry.kind))
        );
        const rect = chart.getBoundingClientRect();
        if (!geometry.paths.length || !rect.width || !rect.height) {
          this._clearAirQualityHoverPreview();
          return;
        }
        const x = clamp((event.clientX - rect.left) / rect.width * geometry.width, 0, geometry.width);
        const y = clamp((event.clientY - rect.top) / rect.height * geometry.height, 0, geometry.height);
        let nearest = null;
        for (const path of geometry.paths) {
          if (!path.points.length) continue;
          const position = clamp(
            (x - geometry.paddingX) / Math.max(geometry.width - geometry.paddingX * 2, 1) * (path.points.length - 1),
            0,
            path.points.length - 1
          );
          const leftIndex = Math.floor(position);
          const rightIndex = Math.ceil(position);
          const fraction = position - leftIndex;
          const leftPoint = path.points[leftIndex];
          const rightPoint = path.points[rightIndex] || leftPoint;
          if (!leftPoint || !rightPoint) continue;
          const pointY = leftPoint.y + (rightPoint.y - leftPoint.y) * fraction;
          const distance = Math.abs(pointY - y);
          if (!nearest || distance < nearest.distance) {
            nearest = { kind: String(path.kind ?? ""), position, distance };
          }
        }
        if (!nearest) {
          this._clearAirQualityHoverPreview();
          return;
        }
        const key = `${nearest.kind}:${nearest.position.toFixed(3)}`;
        if (this._aqHoverPreview?.key === key) {
          return;
        }
        this._aqHoverPreview = { key, kind: nearest.kind, position: nearest.position };
        if (!this._patchAirQualityHoverPreview(geometry, this._aqHoverPreview)) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      _onShadowPointerLeave() {
        this._clearAirQualityHoverPreview();
      }
      _formatAirQualityHoverTime(timestamp) {
        const date = new Date(Number(timestamp));
        if (!finiteEntityValue(date.getTime())) {
          return "";
        }
        const locale = window.NodaliaI18n?.resolveLanguage?.(this._hass, this._config?.language) || void 0;
        try {
          const localeKey = String(locale || "");
          if (!this._aqHoverTimeFormatter || this._aqHoverTimeFormatterLocale !== localeKey) {
            this._aqHoverTimeFormatter = new Intl.DateTimeFormat(locale, {
              hour: "2-digit",
              minute: "2-digit"
            });
            this._aqHoverTimeFormatterLocale = localeKey;
          }
          return this._aqHoverTimeFormatter.format(date);
        } catch (_error) {
          return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        }
      }
      _renderAirQualityLayout() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || DEFAULT_CONFIG;
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const primaryEntity = entityScalar(config.entity);
        const primaryState = primaryEntity ? this._hass?.states?.[primaryEntity] : null;
        const aqConfig = config.air_quality || normalizeAirQualityBlock();
        const hasMetricEntity = AIR_QUALITY_METRIC_KEYS.some((key) => entityScalar(aqConfig[key]));
        if (!primaryState && !hasMetricEntity) {
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(
            this._renderEmptyState(),
            { card: styles?.card }
          ) ?? this._renderEmptyState();
          return;
        }
        if (primaryEntity && !primaryState) {
          const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
            this._hass,
            primaryEntity,
            { cardClass: "entity-card" }
          );
          if (entityGuard && !hasMetricEntity) {
            this.shadowRoot.innerHTML = entityGuard;
            return;
          }
        }
        const { metrics, guidelines } = this._collectAirQualityMetrics(primaryState);
        const summary = this._resolveAirQualityOverall(primaryState, metrics, guidelines);
        const title = primaryState ? this._getTitle(primaryState) : String(config.name || "").trim() || this._entityCardUi("airQuality.title", "Air quality");
        const icon = primaryState ? this._getIcon(primaryState) || "mdi:air-filter" : String(config.icon || "").trim() || "mdi:air-filter";
        const accentColor = summary.accent;
        const iconContrastState = primaryState || metrics.map((metric) => this._hass?.states?.[metric.infoEntityId]).find(Boolean);
        const darkenIconGlyph = iconContrastState ? shouldDarkenEntityBubbleIconGlyph(iconContrastState, accentColor) : false;
        const iconGlyphColor = darkenIconGlyph ? `color-mix(in srgb, var(--primary-text-color) 56%, ${accentColor})` : accentColor;
        const levelLabel = this._airQualityLevelLabel(summary.overall);
        const guidelinesLabel = guidelines === "who" ? this._entityCardUi("airQuality.whoGuidelines", "WHO 24h AQG") : "";
        const heroNumeric = summary.primaryNumeric != null ? formatNumericValue(summary.primaryNumeric, this._getNumberDecimals()) : null;
        const heroCaption = summary.primaryIsAqi ? this._entityCardUi("airQuality.aqi", "AQI") : metrics.find((metric) => metric.kind === "pm25")?.label || this._entityCardUi("airQuality.headline", "Air quality");
        const canRunBodyTap = primaryState ? this._canRunTapAction(primaryState, "body") : false;
        const canRunIconTap = primaryState ? this._canRunTapAction(primaryState, "icon") : false;
        const animations = this._getAnimationSettings();
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const chipHeight = escapeHtml(String(styles.chip_height ?? "24px"));
        const chipFontSize = escapeHtml(String(styles.chip_font_size ?? "11px"));
        const chipPadding = escapeHtml(String(styles.chip_padding ?? "0 9px"));
        const iconSize = escapeHtml(String(styles.icon?.size ?? "38px"));
        const titleSize = escapeHtml(String(styles.title_size ?? "12px"));
        const surfaceBase = styles.card.background;
        const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 52%, transparent 100%), ${surfaceBase}`;
        const cardBackground = onCardBackground;
        const cardBorder = styles.card.border;
        const cardShadow = `${styles.card.box_shadow}, 0 12px 28px rgba(0, 0, 0, 0.14)`;
        const surfaceGlaze = "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)";
        const surfaceAmbient = `
            radial-gradient(circle at 18% 20%, color-mix(in srgb, ${accentColor} 10%, transparent) 0%, color-mix(in srgb, ${accentColor} 4%, transparent) 48%, transparent 86%),
            linear-gradient(155deg, color-mix(in srgb, ${accentColor} 4%, transparent) 0%, transparent 72%)`;
        const comfortMetrics = metrics.filter((metric) => AIR_QUALITY_COMFORT_KEYS.has(metric.kind));
        const pollutionMetrics = metrics.filter((metric) => !AIR_QUALITY_COMFORT_KEYS.has(metric.kind));
        const graphSeries = this._getAirQualityGraphSeries(metrics);
        this._scheduleAirQualityHistory(graphSeries);
        const allChartEntries = this._getAirQualityChartEntries(graphSeries);
        const chartEntries = allChartEntries.filter((entry) => !this._aqHiddenSeries.has(entry.kind));
        const chartGeometry = buildAirQualityChartGeometry(chartEntries);
        const chartHover = getAirQualityHoverPayload(chartGeometry, this._aqHoverPreview);
        const chartSvg = aqConfig.show_graphs === true ? this._buildAirQualityChartSvg(chartEntries, this._aqHoverPreview) : "";
        const chartHoverPoint = chartSvg ? `
        <span
          class="entity-card__aq-hover-point"
          style="--aq-hover-left:${(chartHover?.xPercent ?? 0).toFixed(3)}%;--aq-hover-top:${(chartHover?.yPercent ?? 0).toFixed(3)}%;--aq-hover-color:${escapeHtml(chartHover?.color || "var(--primary-color)")};"
          ${chartHover ? "" : "hidden"}
          aria-hidden="true"
        ></span>
      ` : "";
        const chartHoverChip = chartSvg ? `
        <div
          class="entity-card__aq-hover-chip"
          style="--aq-hover-left:${(chartHover?.xPercent ?? 0).toFixed(3)}%;--aq-hover-top:${(chartHover?.yPercent ?? 0).toFixed(3)}%;--aq-hover-color:${escapeHtml(chartHover?.color || "var(--primary-color)")};"
          data-aq-hover-placement="${(chartHover?.yPercent ?? 0) < 50 ? "below" : "above"}"
          ${chartHover ? "" : "hidden"}
        >
          <span class="entity-card__aq-hover-swatch"></span>
          <span class="entity-card__aq-hover-label" data-aq-hover-label>${escapeHtml(chartHover?.label || "")}</span>
          <strong data-aq-hover-value>${escapeHtml(chartHover ? formatNumericValueWithUnit(chartHover.value, chartHover.unit, this._getNumberDecimals()) : "")}</strong>
          <time data-aq-hover-time>${escapeHtml(chartHover ? this._formatAirQualityHoverTime(chartHover.ts) : "")}</time>
        </div>
      ` : "";
        const rightChips = [
          this._renderChip(levelLabel, "state", { entityId: primaryEntity }),
          heroNumeric != null ? this._renderChip(
            summary.primaryIsAqi ? `${heroCaption} ${heroNumeric}` : String(heroNumeric),
            "value",
            { entityId: primaryEntity }
          ) : "",
          ...comfortMetrics.map((metric) => this._renderChip(metric.display, "value", {
            entityId: metric.infoEntityId,
            ariaLabel: `${metric.label}: ${metric.display}`
          }))
        ].filter(Boolean).join("");
        const statusChips = [
          guidelinesLabel ? this._renderChip(guidelinesLabel, "value") : ""
        ].filter(Boolean).join("");
        const metricBubbles = pollutionMetrics.map((metric) => {
          const metricAccent = metric.level !== "unknown" ? airLevelColors[metric.level] || accentColor : "var(--primary-text-color)";
          const compactValue = `${metric.label} ${metric.display}`;
          const bubbleTitle = guidelines === "who" && AIR_QUALITY_POLLUTION_KEYS.has(metric.kind) ? `${metric.label}: ${metric.display} · ${this._airQualityLevelLabel(metric.level)}` : `${metric.label}: ${metric.display}`;
          return `
        <button
          type="button"
          class="entity-card__aq-bubble"
          style="--aq-bubble-accent:${escapeHtml(metricAccent)};"
          title="${escapeHtml(bubbleTitle)}"
          data-entity-action="metric-info"
          data-entity="${escapeHtml(metric.infoEntityId)}"
          aria-label="${escapeHtml(bubbleTitle)}"
        >
          <ha-icon icon="${escapeHtml(this._airQualityMetricIcon(metric.kind))}"></ha-icon>
          <span>${escapeHtml(compactValue)}</span>
        </button>
      `;
        }).join("");
        const legendChips = allChartEntries.map((entry) => {
          const isVisible = !this._aqHiddenSeries.has(entry.kind);
          return `
      <button
        type="button"
        class="entity-card__aq-legend-item ${isVisible ? "" : "entity-card__aq-legend-item--hidden"}"
        style="--aq-series-color:${escapeHtml(entry.color)};"
        data-entity-action="graph-series-toggle"
        data-series-kind="${escapeHtml(entry.kind)}"
        aria-pressed="${String(isVisible)}"
        aria-label="${escapeHtml(entry.label)}"
      >
        <span class="entity-card__aq-legend-swatch"></span>
        <span>${escapeHtml(entry.label)}</span>
      </button>
    `;
        }).join("");
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --entity-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --entity-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          display: block;
          position: relative;
        }

        * { box-sizing: border-box; }

        ha-card {
          --nodalia-entity-surface-base: ${surfaceBase};
          background: ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          display: block;
          overflow: hidden;
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        ha-card::before {
          background: ${surfaceGlaze};
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        ha-card::after {
          background: ${surfaceAmbient};
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .entity-card--clickable { cursor: pointer; }
        .entity-card__icon.entity-card__icon--clickable { cursor: pointer; }

        .entity-card__content {
          display: grid;
          gap: ${styles.card.gap};
          min-width: 0;
          padding: ${styles.card.padding};
          position: relative;
          z-index: 1;
        }

        .entity-card__content--entering {
          animation: entity-card-fade-up calc(var(--entity-card-content-duration) * 0.88) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .entity-card__hero {
          align-items: center;
          display: grid;
          gap: 12px;
          grid-template-columns: ${iconSize} minmax(0, 1fr);
          min-width: 0;
        }

        .entity-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.16);
          color: ${iconGlyphColor};
          display: inline-flex;
          flex: 0 0 auto;
          height: ${iconSize};
          justify-content: center;
          line-height: 0;
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          width: ${iconSize};
        }

        .entity-card__icon > ha-icon {
          --mdc-icon-size: calc(${iconSize} * 0.46);
          color: ${iconGlyphColor};
          display: inline-flex;
          height: calc(${iconSize} * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${iconSize} * 0.46);
        }

        .entity-card__copy {
          display: grid;
          gap: 8px;
          min-width: 0;
        }

        .entity-card__headline {
          align-items: start;
          display: grid;
          gap: 10px;
          grid-template-columns: minmax(0, 1fr) auto;
          min-width: 0;
        }

        .entity-card__title {
          font-size: ${titleSize};
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.15;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .entity-card__chips {
          align-items: center;
          display: flex;
          flex: 0 0 auto;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-end;
          max-width: 100%;
          min-width: 0;
        }

        .entity-card__chip {
          appearance: none;
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: ${chipBorderRadius};
          color: var(--secondary-text-color);
          display: inline-flex;
          flex: 0 0 auto;
          font-size: ${chipFontSize};
          font-weight: 600;
          line-height: 1;
          max-width: 100%;
          min-height: ${chipHeight};
          min-width: 0;
          overflow: hidden;
          padding: ${chipPadding};
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .entity-card__chip--clickable {
          cursor: pointer;
          font-family: inherit;
          margin: 0;
        }


        .entity-card__chip--state {
          background: color-mix(in srgb, ${accentColor} 16%, transparent);
          border-color: color-mix(in srgb, ${accentColor} 22%, transparent);
          color: ${accentColor};
        }

        .entity-card__aq-metrics {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          min-width: 0;
        }

        .entity-card__aq-bubble {
          appearance: none;
          align-items: center;
          background: color-mix(in srgb, var(--aq-bubble-accent, var(--primary-text-color)) 18%, var(--nodalia-entity-surface-base));
          border: 1px solid color-mix(in srgb, var(--aq-bubble-accent, var(--primary-text-color)) 28%, transparent);
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent),
            0 8px 18px rgba(0, 0, 0, 0.13);
          color: color-mix(in srgb, var(--aq-bubble-accent, var(--primary-text-color)) 88%, var(--primary-text-color));
          cursor: pointer;
          display: inline-flex;
          font-size: 12px;
          font-family: inherit;
          font-weight: 700;
          gap: 5px;
          line-height: 1;
          margin: 0;
          min-height: 32px;
          padding: 0 11px 0 9px;
        }

        .entity-card__aq-bubble ha-icon {
          --mdc-icon-size: 15px;
          flex: 0 0 auto;
        }

        .entity-card__aq-chart-panel {
          display: grid;
          gap: 10px;
          min-width: 0;
        }

        .entity-card__aq-chart-wrap {
          background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 0;
          border-radius: 18px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          min-height: 112px;
          overflow: hidden;
          padding: 0;
          position: relative;
        }

        .entity-card__aq-chart {
          cursor: crosshair;
          display: block;
          height: 112px;
          width: 100%;
        }

        .entity-card__aq-hover-line {
          stroke: color-mix(in srgb, var(--primary-text-color) 36%, transparent);
          stroke-dasharray: 2 2;
          stroke-width: 0.7;
          vector-effect: non-scaling-stroke;
        }

        .entity-card__aq-hover-line[hidden],
        .entity-card__aq-hover-point[hidden],
        .entity-card__aq-hover-chip[hidden] {
          display: none;
        }

        .entity-card__aq-hover-point {
          background: var(--nodalia-entity-surface-base);
          border: 2px solid var(--aq-hover-color);
          border-radius: 50%;
          box-shadow: 0 0 0 2px color-mix(in srgb, var(--nodalia-entity-surface-base) 72%, transparent);
          height: 8px;
          left: clamp(4px, var(--aq-hover-left), calc(100% - 4px));
          pointer-events: none;
          position: absolute;
          top: clamp(4px, var(--aq-hover-top), calc(100% - 4px));
          transform: translate(-50%, -50%);
          width: 8px;
          z-index: 2;
        }

        .entity-card__aq-hover-chip {
          align-items: center;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          background: color-mix(in srgb, var(--nodalia-entity-surface-base) 88%, transparent);
          border: 1px solid color-mix(in srgb, var(--aq-hover-color) 38%, var(--divider-color));
          border-radius: 999px;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.2), inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          display: flex;
          font-size: 11px;
          gap: 6px;
          left: clamp(86px, var(--aq-hover-left), calc(100% - 86px));
          line-height: 1;
          max-width: calc(100% - 16px);
          min-height: 30px;
          padding: 0 10px;
          pointer-events: none;
          position: absolute;
          top: clamp(4px, var(--aq-hover-top), calc(100% - 4px));
          transform: translate(-50%, calc(-100% - 10px));
          white-space: nowrap;
          z-index: 3;
        }

        .entity-card__aq-hover-chip[data-aq-hover-placement="below"] {
          transform: translate(-50%, 10px);
        }

        .entity-card__aq-hover-swatch {
          background: var(--aq-hover-color);
          border-radius: 999px;
          flex: 0 0 auto;
          height: 8px;
          width: 8px;
        }

        .entity-card__aq-hover-label {
          color: var(--secondary-text-color);
          font-weight: 650;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .entity-card__aq-hover-chip strong {
          color: var(--primary-text-color);
          font-weight: 750;
        }

        .entity-card__aq-hover-chip time {
          color: var(--secondary-text-color);
          font-variant-numeric: tabular-nums;
        }

        .entity-card__aq-legend {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          min-width: 0;
        }

        .entity-card__aq-legend-item {
          appearance: none;
          align-items: center;
          background: none;
          border: 0;
          color: var(--secondary-text-color);
          cursor: pointer;
          display: inline-flex;
          font-size: 11px;
          font-family: inherit;
          font-weight: 650;
          gap: 6px;
          margin: 0;
          padding: 0;
          transition: color 140ms ease, opacity 140ms ease;
        }

        .entity-card__aq-legend-swatch {
          background: var(--aq-series-color);
          border-radius: 999px;
          display: inline-block;
          height: 8px;
          transition: background 140ms ease, box-shadow 140ms ease;
          width: 8px;
        }

        .entity-card__aq-legend-item--hidden {
          opacity: 0.44;
          text-decoration: line-through;
        }

        .entity-card__aq-legend-item--hidden .entity-card__aq-legend-swatch {
          background: transparent;
          box-shadow: inset 0 0 0 1.5px var(--aq-series-color);
        }

        .entity-card__aq-chart-empty {
          color: var(--secondary-text-color);
          font-size: 12px;
          font-weight: 600;
          padding: 18px 4px;
          text-align: center;
        }

        @media (max-width: 420px) {
          .entity-card__headline {
            grid-template-columns: minmax(0, 1fr);
          }

          .entity-card__chips {
            justify-content: flex-start;
          }
        }

        @keyframes entity-card-fade-up {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        ${animations.enabled ? "" : `
        ha-card, .entity-card__content, .entity-card__content * {
          animation: none !important;
          transition: none !important;
        }
        `}
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card
        class="entity-card entity-card--air-quality is-on ${canRunBodyTap ? "entity-card--clickable" : ""}"
        style="--accent-color:${escapeHtml(accentColor)};"
        ${canRunBodyTap ? `data-entity-action="body" role="button" tabindex="0" aria-label="${escapeHtml(title)}"` : ""}
      >
        <div class="entity-card__content ${shouldAnimateEntrance ? "entity-card__content--entering" : ""}">
          <div class="entity-card__hero">
            <button
              type="button"
              class="entity-card__icon ${canRunIconTap ? "entity-card__icon--clickable" : ""}"
              ${canRunIconTap ? 'data-entity-action="icon"' : ""}
              aria-label="${escapeHtml(title)}"
            >
              <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
            </button>
            <div class="entity-card__copy">
              <div class="entity-card__headline">
                <div class="entity-card__title">${escapeHtml(title)}</div>
                ${rightChips ? `<div class="entity-card__chips">${rightChips}</div>` : ""}
              </div>
              ${statusChips ? `<div class="entity-card__chips" style="justify-content:flex-start;">${statusChips}</div>` : ""}
            </div>
          </div>
          ${metricBubbles ? `<div class="entity-card__aq-metrics">${metricBubbles}</div>` : ""}
          ${aqConfig.show_graphs === true ? `
                <div class="entity-card__aq-chart-panel">
                  <div class="entity-card__aq-chart-wrap">
                    ${chartSvg ? `${chartSvg}${chartHoverPoint}${chartHoverChip}` : allChartEntries.length > 0 && chartEntries.length === 0 ? "" : `<div class="entity-card__aq-chart-empty">${escapeHtml(
          this._aqHistoryLoading ? this._entityCardUi("airQuality.loadingGraphs", "Loading history…") : this._entityCardUi("airQuality.emptyGraphs", "No history yet")
        )}</div>`}
                  </div>
                  ${legendChips ? `<div class="entity-card__aq-legend">${legendChips}</div>` : ""}
                </div>
              ` : ""}
        </div>
      </ha-card>
    `;
        if (shouldAnimateEntrance) {
          this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
        }
      }
      _render() {
        const focused = this.shadowRoot?.activeElement;
        const selector = "[data-entity-action], [data-air-quality-chart]";
        const keys = ["data-entity-action", "data-entity", "data-select-value", "data-index", "data-series-kind", "data-air-quality-chart"];
        const focusValues = focused && (focused instanceof HTMLElement || focused instanceof SVGSVGElement) && focused.matches(selector) ? keys.map((key) => focused.getAttribute(key)) : null;
        if (this._selectPickerAnimating) {
          cancelViewPanelAnimations(this._animationWork);
          ++this._selectPickerAnimationToken;
          this._selectPickerAnimating = false;
        }
        this._renderView();
        if (focusValues) {
          const replacement = [...this.shadowRoot?.querySelectorAll(selector) ?? []].find((element) => keys.every((key, index) => element.getAttribute(key) === focusValues[index]));
          if (replacement instanceof HTMLElement || replacement instanceof SVGSVGElement) replacement.focus({ preventScroll: true });
        }
      }
      _renderView() {
        if (!this.shadowRoot) {
          return;
        }
        if (String(this._config?.layout || "").toLowerCase() === "air_quality") {
          this._renderAirQualityLayout();
          return;
        }
        if (isOverviewLayout(this._config.layout)) {
          this._renderOverviewLayout(this._config.layout);
          return;
        }
        const entityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardCardHtml?.(
          this._hass,
          this._config?.entity,
          { cardClass: "entity-card" }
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
        const config = this._config;
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const quickActions = Array.isArray(config.quick_actions) ? config.quick_actions.filter((action) => action?.icon) : [];
        const configuredColumns = this._getConfiguredGridColumns();
        const configuredRows = this._getConfiguredGridRows();
        const singleRowLayout = configuredRows !== null ? configuredRows <= 1 : false;
        const narrowCard = configuredColumns !== null ? configuredColumns < 4 : (this._cardWidth || this.clientWidth || 0) <= 300;
        const compactMetrics = narrowCard || singleRowLayout;
        const singleRowPaddingY = singleRowLayout ? 4 : 0;
        const singleRowPaddingX = singleRowLayout ? 9 : 0;
        const effectivePadding = singleRowLayout ? `${singleRowPaddingY}px ${singleRowPaddingX}px` : compactMetrics ? "10px 12px" : styles.card.padding;
        const effectiveGap = singleRowLayout ? "2px" : compactMetrics ? "8px" : styles.card.gap;
        const effectiveIconSizePx = Math.max(30, Math.min(parseSizeToPixels(styles.icon.size, 58), singleRowLayout ? 38 : compactMetrics ? 46 : 58));
        const effectiveIconSize = `${effectiveIconSizePx}px`;
        const effectiveIconTrackSize = effectiveIconSize;
        const effectiveControlSize = `${Math.max(34, Math.min(parseSizeToPixels(styles.control.size, 40), compactMetrics ? 36 : 40))}px`;
        const effectiveTitleSize = `${Math.max(9.5, Math.min(parseSizeToPixels(styles.title_size, 14), singleRowLayout ? 10 : compactMetrics ? 12 : 14))}px`;
        const effectiveChipHeight = `${Math.max(15, Math.min(parseSizeToPixels(styles.chip_height, 24), singleRowLayout ? 16 : compactMetrics ? 22 : 24))}px`;
        const effectiveChipFontSize = `${Math.max(8, Math.min(parseSizeToPixels(styles.chip_font_size, 11), singleRowLayout ? 8.5 : compactMetrics ? 10 : 11))}px`;
        const effectiveChipPadding = singleRowLayout ? "0 6px" : compactMetrics ? "0 8px" : styles.chip_padding;
        const chipBorderRadius = escapeHtml(String(styles.chip_border_radius ?? "").trim() || "999px");
        const effectiveCardHeightPx = singleRowLayout ? Math.max(54, effectiveIconSizePx + singleRowPaddingY * 2) : 0;
        const effectiveCardMinHeight = singleRowLayout ? `${effectiveCardHeightPx}px` : "0px";
        const effectiveContentMinHeight = singleRowLayout ? `${Math.max(effectiveIconSizePx, effectiveCardHeightPx - singleRowPaddingY * 2)}px` : "0px";
        const title = this._getTitle(state);
        const icon = this._getIcon(state);
        const entityPicture = this._getEntityPicture(state);
        const isCompactLayout = this._isCompactLayout;
        const accentColor = this._getAccentColor(state);
        const showUnavailableBadge = isUnavailableState(state);
        const stateLabel = config.show_state ? this._translateStateValue(state) : null;
        const stateChip = this._renderChip(stateLabel, "state");
        const statePosition = config.state_position === "right" ? "right" : "below";
        const primaryValue = config.show_primary_chip !== false ? this._formatAttributeValue(state, config.primary_attribute) : null;
        const secondaryValue = config.show_secondary_chip !== false ? this._formatAttributeValue(state, config.secondary_attribute) : null;
        const showTitle = config.show_name !== false && (!isCompactLayout || this._shouldShowCompactTitle());
        const placeStateChipOnTitleRow = statePosition === "right" && Boolean(stateChip);
        const chips = [
          placeStateChipOnTitleRow ? "" : stateChip,
          this._renderChip(primaryValue, "value"),
          this._renderChip(secondaryValue, "value")
        ].filter(Boolean);
        const showCopyHeader = showTitle || placeStateChipOnTitleRow;
        const showCopyBlock = showCopyHeader || chips.length > 0;
        const canRunBodyTap = this._canRunTapAction(state, "body");
        const canRunIconTap = this._canRunTapAction(state, "icon");
        const isSelectEntity = this._isSelectEntity(state);
        const isActive = this._isActiveState(state);
        const entityBubbleIconGlyphColor = isActive ? resolveEntityBubbleIconGlyphColor(accentColor, state) : styles.icon.off_color;
        const surfaceBase = styles.card.background;
        const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, color-mix(in srgb, ${accentColor} 10%, transparent) 52%, transparent 100%), ${surfaceBase}`;
        const onCardShadow = `0 12px 26px rgba(0, 0, 0, 0.14)`;
        const cardBackground = isActive ? onCardBackground : surfaceBase;
        const cardBorder = styles.card.border;
        const cardShadow = isActive ? `${styles.card.box_shadow}, ${onCardShadow}` : styles.card.box_shadow;
        const surfaceGlaze = isActive ? "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)" : "linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px)";
        const surfaceAmbient = `
            radial-gradient(circle at 18% 20%, color-mix(in srgb, ${accentColor} 10%, transparent) 0%, color-mix(in srgb, ${accentColor} 4%, transparent) 48%, transparent 86%),
            linear-gradient(155deg, color-mix(in srgb, ${accentColor} 4%, transparent) 0%, transparent 72%)`;
        const animations = this._getAnimationSettings();
        const shouldAnimateEntrance = animations.enabled && this._animateContentOnNextRender;
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --entity-card-button-bounce-duration: ${animations.enabled ? animations.buttonBounceDuration : 0}ms;
          --entity-card-content-duration: ${animations.enabled ? animations.contentDuration : 0}ms;
          --entity-card-select-panel-duration: ${animations.enabled ? Math.max(220, Math.round(animations.contentDuration * 0.72)) : 0}ms;
          display: block;
          position: relative;
        }

        :host(.entity-card-host--select-open) {
          z-index: 2;
        }

        * {
          box-sizing: border-box;
        }

        ha-card {
          --nodalia-entity-surface-base: ${styles.card.background};
          background: ${cardBackground};
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          display: block;
          overflow: hidden;
          position: relative;
          transition: background 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .entity-card--single-row {
          min-height: ${effectiveCardMinHeight};
        }

        ha-card::before {
          background: ${surfaceGlaze};
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        ha-card::after {
          background: ${surfaceAmbient};
          content: "";
          inset: 0;
          opacity: ${isActive ? "1" : "0"};
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }

        .entity-card--clickable {
          cursor: pointer;
        }

        .entity-card__icon.entity-card__icon--clickable {
          cursor: pointer;
        }

        .entity-card__content {
          display: grid;
          gap: ${effectiveGap};
          min-width: 0;
          padding: ${effectivePadding};
          position: relative;
          transform-origin: center;
          transition: transform 160ms ease;
          z-index: 1;
        }

        .entity-card__content--entering {
          animation: entity-card-fade-up calc(var(--entity-card-content-duration) * 0.88) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .entity-card__content.is-pressing {
          animation: entity-card-content-bounce var(--entity-card-button-bounce-duration) cubic-bezier(0.2, 0.9, 0.24, 1) both;
        }

        .entity-card--single-row .entity-card__content {
          align-content: center;
          min-height: ${effectiveContentMinHeight};
        }

        .entity-card__hero {
          align-items: center;
          display: grid;
          gap: ${singleRowLayout || narrowCard ? "10px" : "12px"};
          grid-template-columns: ${effectiveIconTrackSize} minmax(0, 1fr);
          min-height: ${singleRowLayout ? effectiveContentMinHeight : "0px"};
          min-width: 0;
        }

        .entity-card__hero--entering {
          animation: entity-card-fade-up calc(var(--entity-card-content-duration) * 0.9) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .entity-card__icon {
          -webkit-tap-highlight-color: transparent;
          align-items: center;
          appearance: none;
          background: ${isActive ? `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))` : styles.icon.background};
          border: 0 solid transparent;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.16);
          color: ${entityBubbleIconGlyphColor};
          cursor: ${canRunIconTap || canRunBodyTap ? "pointer" : "default"};
          display: inline-flex;
          flex: 0 0 auto;
          height: ${effectiveIconSize};
          justify-content: center;
          line-height: 0;
          margin: 0;
          outline: none;
          padding: 0;
          position: relative;
          justify-self: start;
          transform-origin: center;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
          width: ${effectiveIconSize};
        }

        .entity-card__icon--entering {
          animation: entity-card-bubble-bloom calc(var(--entity-card-content-duration) * 0.92) cubic-bezier(0.2, 0.9, 0.24, 1) both;
          animation-delay: 40ms;
        }

        .entity-card__icon.is-pressing,
        .entity-card__control.is-pressing {
          animation: entity-card-bubble-bounce var(--entity-card-button-bounce-duration) cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
        }

        .entity-card__icon > ha-icon {
          --mdc-icon-size: calc(${effectiveIconSize} * 0.46);
          color: ${entityBubbleIconGlyphColor};
          display: inline-flex;
          height: calc(${effectiveIconSize} * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${effectiveIconSize} * 0.46);
        }

        .entity-card__picture {
          border-radius: inherit;
          height: 100%;
          inset: 0;
          object-fit: cover;
          position: absolute;
          width: 100%;
        }

        .entity-card__unavailable-badge {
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
          right: 0;
          top: 0;
          transform: translate(28%, -28%);
          width: 18px;
          z-index: 2;
        }

        .entity-card__unavailable-badge ha-icon {
          --mdc-icon-size: 11px;
          color:#fff;
          height: 11px;
          left: auto;
          position: static;
          top: auto;
          transform: none;
          width: 11px;
        }

        .entity-card__copy {
          display: grid;
          gap: ${singleRowLayout ? "0" : narrowCard ? "6px" : "10px"};
          min-width: 0;
        }

        .entity-card__copy--entering {
          animation: entity-card-fade-up calc(var(--entity-card-content-duration) * 0.92) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 70ms;
        }

        .entity-card--single-row .entity-card__copy {
          align-content: center;
          display: grid;
          gap: 3px;
          min-width: 0;
        }

        .entity-card--compact .entity-card__hero,
        .entity-card--compact:not(.entity-card--with-copy) .entity-card__hero {
          justify-items: start;
          grid-template-columns: ${effectiveIconTrackSize} minmax(0, 1fr);
        }

        .entity-card__copy-header {
          align-items: center;
          display: flex;
          gap: ${singleRowLayout ? "4px" : narrowCard ? "6px" : "8px"};
          min-width: 0;
        }

        .entity-card__title {
          flex: 1 1 auto;
          font-size: ${effectiveTitleSize};
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: ${singleRowLayout ? "1.02" : narrowCard ? "1.1" : "1.15"};
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .entity-card__copy-header-chip {
          display: flex;
          flex: 0 1 auto;
          justify-content: flex-end;
          margin-left: auto;
          max-width: 100%;
          min-width: 0;
        }

        .entity-card__copy-header-chip .entity-card__chip {
          max-width: 100%;
        }

        .entity-card__chips {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: ${singleRowLayout ? "0" : narrowCard ? "6px" : "8px"};
          min-width: 0;
        }

        .entity-card--single-row .entity-card__chips {
          flex-wrap: nowrap;
          gap: 3px;
          justify-content: flex-start;
          margin-left: 0;
        }

        .entity-card__chip {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: ${chipBorderRadius};
          color: var(--secondary-text-color);
          display: inline-flex;
          flex: 0 0 auto;
          font-size: ${effectiveChipFontSize};
          font-weight: 600;
          line-height: 1;
          min-height: ${effectiveChipHeight};
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          padding: ${effectiveChipPadding};
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .entity-card--single-row .entity-card__title {
          min-width: 0;
        }

        .entity-card__chip--state {
          color: var(--primary-text-color);
        }

        .entity-card__select-picker-shell-host {
          min-width: 0;
          width: 100%;
        }

        .entity-card:not(.entity-card--select-open) .entity-card__select-picker-shell-host {
          display: none;
        }

        .entity-card__select-picker-shell {
          border-radius: calc(${styles.card.border_radius} - 8px);
          overflow: hidden;
        }

        .entity-card__select-picker-inner {
          display: grid;
        }

        .entity-card__select-picker-shell--entering {
          animation: entity-card-select-shell-expand var(--entity-card-select-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .entity-card__select-picker-shell--entering .entity-card__select-picker-inner {
          animation: entity-card-select-panel-content-in var(--entity-card-select-panel-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .entity-card__select-picker-shell--leaving {
          animation: entity-card-select-shell-collapse var(--entity-card-select-panel-duration) cubic-bezier(0.38, 0, 0.24, 1) both;
          pointer-events: none;
        }

        .entity-card__select-picker-shell--leaving .entity-card__select-picker-inner {
          animation: entity-card-select-panel-content-out var(--entity-card-select-panel-duration) cubic-bezier(0.38, 0, 0.24, 1) both;
        }

        .entity-card__select-picker {
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--accent-color, var(--primary-color)) 8%, color-mix(in srgb, var(--primary-text-color) 3%, transparent)) 0%, color-mix(in srgb, var(--primary-text-color) 2%, transparent) 100%);
          border: 1px solid color-mix(in srgb, var(--accent-color, var(--primary-color)) 18%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          border-radius: calc(${styles.card.border_radius} - 8px);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent),
            0 14px 28px color-mix(in srgb, var(--accent-color, var(--primary-color)) 12%, rgba(0, 0, 0, 0.18));
          display: grid;
          gap: 10px;
          margin-top: 2px;
          overflow: hidden;
          padding: 10px;
        }

        .entity-card__select-options {
          display: grid;
          gap: 8px;
          max-height: min(240px, 42vh);
          overflow: auto;
          overscroll-behavior: contain;
          padding-right: 2px;
        }

        .entity-card__select-option {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border-radius: 14px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: grid;
          font: inherit;
          gap: 10px;
          grid-template-columns: auto minmax(0, 1fr) auto;
          min-height: 42px;
          padding: 10px 12px;
          text-align: left;
          transition: background 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
          width: 100%;
        }

        .entity-card__select-option:hover,
        .entity-card__select-option:focus-visible {
          background: color-mix(in srgb, var(--select-option-accent, var(--primary-color)) 10%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, var(--select-option-accent, var(--primary-color)) 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          outline: none;
        }

        .entity-card__select-option.is-active {
          background: color-mix(in srgb, var(--select-option-accent, var(--primary-color)) 14%, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
          border-color: color-mix(in srgb, var(--select-option-accent, var(--primary-color)) 34%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          box-shadow: 0 8px 18px color-mix(in srgb, var(--select-option-accent, var(--primary-color)) 14%, rgba(0, 0, 0, 0.12));
        }

        .entity-card__select-option-indicator {
          background: color-mix(in srgb, var(--primary-text-color) 16%, transparent);
          border-radius: 999px;
          height: 8px;
          width: 8px;
        }

        .entity-card__select-option.is-active .entity-card__select-option-indicator {
          background: var(--select-option-accent, var(--primary-color));
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--select-option-accent, var(--primary-color)) 18%, transparent);
        }

        .entity-card__select-option-label {
          font-size: 0.88rem;
          font-weight: 600;
          line-height: 1.25;
          min-width: 0;
        }

        .entity-card__select-option-check {
          --mdc-icon-size: 18px;
          color: var(--select-option-accent, var(--primary-color));
        }

        @keyframes entity-card-select-shell-expand {
          from {
            max-height: 0;
            opacity: 0;
          }
          to {
            max-height: 320px;
            opacity: 1;
          }
        }

        @keyframes entity-card-select-shell-collapse {
          from {
            max-height: 320px;
            opacity: 1;
          }
          to {
            max-height: 0;
            opacity: 0;
          }
        }

        @keyframes entity-card-select-panel-content-in {
          from {
            opacity: 0;
            transform: translate3d(0, -6px, 0) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes entity-card-select-panel-content-out {
          from {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            opacity: 0;
            transform: translate3d(0, -5px, 0) scale(0.985);
          }
        }

        .entity-card--select-open .entity-card__content {
          align-content: start;
        }

        .entity-card__actions {
          display: flex;
          flex-wrap: wrap;
          gap: ${narrowCard ? "8px" : "10px"};
          justify-content: center;
        }

        .entity-card__actions--entering {
          animation: entity-card-fade-up calc(var(--entity-card-content-duration) * 0.94) cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 110ms;
        }

        .entity-card__control {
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
          height: ${effectiveControlSize};
          justify-content: center;
          line-height: 0;
          margin: 0;
          min-width: ${effectiveControlSize};
          outline: none;
          padding: 0;
          position: relative;
          transform-origin: center;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
          width: ${effectiveControlSize};
        }

        .entity-card__control:hover {
          transform: translateY(-1px);
        }

        @keyframes entity-card-content-bounce {
          0% {
            transform: scale(1);
          }
          38% {
            transform: scale(0.988);
          }
          72% {
            transform: scale(1.004);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes entity-card-fade-up {
          0% {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes entity-card-bubble-bloom {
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

        @keyframes entity-card-bubble-bounce {
          0% {
            transform: scale(1);
          }
          48% {
            transform: scale(1.12);
          }
          72% {
            transform: scale(1.04);
          }
          100% {
            transform: scale(1);
          }
        }

        .entity-card__control ha-icon {
          --mdc-icon-size: calc(${effectiveControlSize} * 0.46);
          display: inline-flex;
          height: calc(${effectiveControlSize} * 0.46);
          left: 50%;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: calc(${effectiveControlSize} * 0.46);
        }

        .entity-card__empty-title {
          font-size: 15px;
          font-weight: 700;
        }

        .entity-card__empty-text {
          color: var(--secondary-text-color);
          font-size: 13px;
          line-height: 1.5;
        }

        .entity-card--empty {
          display: grid;
          gap: 8px;
          padding: 16px;
        }

        @media (max-width: 420px) {
          /* Compact selectors have higher specificity than the plain hero rule.
             Match the grid track to the full 50px mobile icon for every layout. */
          .entity-card__hero,
          .entity-card--compact .entity-card__hero,
          .entity-card--compact:not(.entity-card--with-copy) .entity-card__hero {
            gap: 10px;
            grid-template-columns: 50px minmax(0, 1fr);
          }

          .entity-card__icon {
            height: 50px;
            width: 50px;
          }
        }

        ${animations.enabled ? "" : `
        ha-card,
        .entity-card,
        .entity-card * {
          animation: none !important;
          transition: none !important;
        }
        `}
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${card_focus_default}
      </style>
      <ha-card
        class="entity-card ${isActive ? "is-on" : "is-off"} ${isCompactLayout ? "entity-card--compact" : ""} ${showCopyBlock ? "entity-card--with-copy" : ""} ${singleRowLayout ? "entity-card--single-row" : ""} ${isSelectEntity ? "entity-card--select" : ""} ${canRunBodyTap ? "entity-card--clickable" : ""}"
        style="--accent-color:${escapeHtml(accentColor)};"
        ${canRunBodyTap ? `data-entity-action="body" role="button" tabindex="0" aria-label="${escapeHtml(title)}"` : ""}
      >
        <div class="entity-card__content ${shouldAnimateEntrance ? "entity-card__content--entering" : ""}">
          <div class="entity-card__hero ${shouldAnimateEntrance ? "entity-card__hero--entering" : ""}">
            <button
              type="button"
              class="entity-card__icon ${shouldAnimateEntrance ? "entity-card__icon--entering" : ""} ${canRunIconTap ? "entity-card__icon--clickable" : ""}"
              ${canRunIconTap ? 'data-entity-action="icon"' : ""}
              aria-label="${escapeHtml(canRunIconTap || canRunBodyTap ? this._commonAria("primaryAction", "Primary action") : title)}"
            >
              ${entityPicture ? `<img class="entity-card__picture" src="${escapeHtml(entityPicture)}" alt="" loading="lazy" />` : `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>`}
              ${showUnavailableBadge ? `<span class="entity-card__unavailable-badge"><ha-icon icon="mdi:help"></ha-icon></span>` : ""}
            </button>
            ${showCopyBlock ? `
                <div class="entity-card__copy ${shouldAnimateEntrance ? "entity-card__copy--entering" : ""}">
                  ${showCopyHeader ? `
                      <div class="entity-card__copy-header">
                        ${showTitle ? `<div class="entity-card__title">${escapeHtml(title)}</div>` : ""}
                        ${placeStateChipOnTitleRow ? `
                          <div class="entity-card__copy-header-chip">
                            ${stateChip}
                          </div>
                        ` : ""}
                      </div>
                    ` : ""}
                  ${chips.length ? `<div class="entity-card__chips">${chips.join("")}</div>` : ""}
                </div>
              ` : ""}
          </div>

          ${isSelectEntity ? '<div class="entity-card__select-picker-shell-host" data-select-picker-shell></div>' : ""}

          ${quickActions.length ? `
                <div class="entity-card__actions ${shouldAnimateEntrance ? "entity-card__actions--entering" : ""}">
                  ${quickActions.map((action, index) => `
                      <button
                        type="button"
                        class="entity-card__control"
                        data-entity-action="quick"
                        data-index="${index}"
                        aria-label="${escapeHtml(action.label || action.type || "Accion")}"
                        title="${escapeHtml(action.label || action.type || "Accion")}"
                      >
                        <ha-icon icon="${escapeHtml(action.icon || "mdi:flash")}"></ha-icon>
                      </button>
                    `).join("")}
                </div>
              ` : ""}
        </div>
      </ha-card>
    `;
        if (shouldAnimateEntrance) {
          this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
        }
        if (isSelectEntity) {
          this._syncSelectPickerHostState(this._selectPickerOpen);
          if (this._selectPickerOpen && !this._selectPickerAnimating) {
            this._refreshSelectPickerContent(state, accentColor);
          }
        }
      }
    }
    _lazyNodaliaEntityCard = NodaliaEntityCard;
    return NodaliaEntityCard;
  }

  // src/shared/editor-controls.ts
  function isNativeEditorInput(node) {
    return node instanceof HTMLInputElement || node instanceof HTMLSelectElement || node instanceof HTMLTextAreaElement;
  }
  function editorControlValue(event, control) {
    const detail = event instanceof CustomEvent ? event.detail : void 0;
    if (detail && typeof detail === "object" && "value" in detail && typeof detail.value === "string") return detail.value;
    return "value" in control ? control.value : void 0;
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

  // src/cards/entity/entity-editor.ts
  var _lazyNodaliaEntityCardEditor;
  function loadNodaliaEntityCardEditor() {
    if (_lazyNodaliaEntityCardEditor) {
      return _lazyNodaliaEntityCardEditor;
    }
    class NodaliaEntityCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._entityOptionsSignature = "";
        this._showAnimationSection = false;
        this._showTapActionsSection = false;
        this._showStyleSection = false;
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
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils.editorStatesSignature?.(hass, this._config?.language) ?? "";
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
      _getEntityOptions(path = "entity") {
        const sortTag = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const options = Object.entries(this._hass?.states || {}).map(([entityId, state]) => {
          const friendlyName = String(state?.attributes?.friendly_name || "").trim();
          return {
            value: entityId,
            label: friendlyName || entityId,
            displayLabel: friendlyName && friendlyName !== entityId ? `${friendlyName} (${entityId})` : entityId
          };
        }).sort((left, right) => left.label.localeCompare(right.label, sortTag, { sensitivity: "base" }) || left.value.localeCompare(right.value, sortTag, { sensitivity: "base" }));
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
        const parts = path.split(".");
        if (parts[0] === "quick_actions" && parts.length > 1) {
          const index = parseFiniteNumericValue(parts[1]);
          if (index === null || !Number.isInteger(index) || index < 0 || index >= this._config.quick_actions.length || parts.length !== 3 || !["icon", "type", "label", "entity", "service", "service_data"].includes(parts[2] || "")) return;
        }
        if ((parts[0] === "battery" || parts[0] === "network") && parts[1] === "entities" && parts.length > 2) {
          const index = parseFiniteNumericValue(parts[2]);
          if (index === null || !Number.isInteger(index) || index < 0 || index >= this._config[parts[0]].entities.length || parts.length !== 4 || !["entity", "name", "icon", ...parts[0] === "network" ? ["role"] : []].includes(parts[3] || "")) return;
        }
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
      _moveAction(index, direction) {
        const list = this._config.quick_actions, nextIndex = index + direction;
        if (!Number.isInteger(index) || index < 0 || index >= list.length || !Number.isInteger(nextIndex) || nextIndex < 0 || nextIndex >= list.length) return;
        const action = list[index], target = list[nextIndex];
        if (!action || !target) return;
        list[index] = target;
        list[nextIndex] = action;
      }
      _moveOverviewEntity(layout, index, direction) {
        const entries = this._config[layout].entities, nextIndex = index + direction;
        if (!Number.isInteger(index) || index < 0 || index >= entries.length || !Number.isInteger(nextIndex) || nextIndex < 0 || nextIndex >= entries.length) return;
        const entry = entries[index], target = entries[nextIndex];
        if (!entry || !target) return;
        entries[index] = target;
        entries[nextIndex] = entry;
      }
      _findOverviewDefaultEntity(layout) {
        const states = Object.entries(this._hass?.states || {});
        const match = states.find(([entityId, state]) => {
          const deviceClass = String(state?.attributes?.device_class || "").toLowerCase();
          const key = `${entityId} ${state?.attributes?.friendly_name || ""}`.toLowerCase();
          if (layout === "battery") {
            return deviceClass === "battery" || /battery|bater[ií]a|akku/.test(key);
          }
          return /network|internet|router|wifi|speedtest|download|upload|latency|ping|signal|rssi|red\b/.test(key) || ["data_rate", "signal_strength"].includes(deviceClass);
        });
        return match?.[0] || states[0]?.[0] || "sensor.entity";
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
        if (toggleButton) {
          event.preventDefault();
          event.stopPropagation();
          if (toggleButton.dataset.editorToggle === "styles") {
            this._showStyleSection = !this._showStyleSection;
            this._render();
          } else if (toggleButton.dataset.editorToggle === "animations") {
            this._showAnimationSection = !this._showAnimationSection;
            this._render();
          } else if (toggleButton.dataset.editorToggle === "tap_actions") {
            this._showTapActionsSection = !this._showTapActionsSection;
            this._render();
          }
          return;
        }
        const button = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorAction));
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const action = button.dataset.editorAction;
        const index = parseFiniteNumericValue(button.dataset.index) ?? -1;
        if (!Array.isArray(this._config.quick_actions)) {
          this._config.quick_actions = [];
        }
        switch (action) {
          case "add-battery-entity":
          case "add-network-entity": {
            const layout = action === "add-battery-entity" ? "battery" : "network";
            const firstEntity = this._findOverviewDefaultEntity(layout);
            if (!Array.isArray(this._config?.[layout]?.entities)) {
              this._config[layout] = { entities: [] };
            }
            this._config[layout].entities.push({
              entity: firstEntity,
              name: "",
              icon: "",
              ...layout === "network" ? { role: "auto" } : {}
            });
            this._emitConfig();
            break;
          }
          case "remove-overview-entity": {
            const layout = String(button.dataset.layout || "");
            if ((layout === "battery" || layout === "network") && Number.isInteger(index) && index >= 0 && index < this._config[layout].entities.length) {
              this._config[layout].entities.splice(index, 1);
              this._emitConfig();
            }
            break;
          }
          case "move-overview-entity-up":
          case "move-overview-entity-down": {
            const layout = String(button.dataset.layout || "");
            if ((layout === "battery" || layout === "network") && Number.isInteger(index) && index >= 0 && index < this._config[layout].entities.length) {
              this._moveOverviewEntity(layout, index, action.endsWith("up") ? -1 : 1);
              this._emitConfig();
            }
            break;
          }
          case "add-action":
            this._config.quick_actions.push({
              icon: "mdi:flash",
              type: "toggle",
              label: "",
              entity: "",
              service: "",
              service_data: ""
            });
            this._emitConfig();
            break;
          case "remove-action":
            if (Number.isInteger(index) && index >= 0 && index < this._config.quick_actions.length) {
              this._config.quick_actions.splice(index, 1);
              this._emitConfig();
            }
            break;
          case "move-action-up":
            if (Number.isInteger(index) && index >= 0 && index < this._config.quick_actions.length) {
              this._moveAction(index, -1);
              this._emitConfig();
            }
            break;
          case "move-action-down":
            if (Number.isInteger(index) && index >= 0 && index < this._config.quick_actions.length) {
              this._moveAction(index, 1);
              this._emitConfig();
            }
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
        const tColorCustom = this._editorLabel("ed.entity.custom_color");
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
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity"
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
      _mountEntityPicker(host) {
        if (!(host instanceof HTMLElement)) {
          return;
        }
        if ((customElements.get("ha-entity-picker") || customElements.get("ha-selector")) && typeof window.NodaliaUtils.mountEntityPickerHost === "function") {
          window.NodaliaUtils.mountEntityPickerHost(host, {
            hass: this._hass,
            field: host.dataset.field || "entity",
            value: host.dataset.value || "",
            onShadowInput: this._onShadowInput,
            onShadowValueChanged: this._onShadowValueChanged,
            copyDatasetFromHost: true
          });
          return;
        }
        const field = host.dataset.field || "entity";
        const nextValue = host.dataset.value || "";
        const control = document.createElement("select");
        this._getEntityOptions(field).forEach((option) => {
          const optionElement = document.createElement("option");
          optionElement.value = option.value;
          optionElement.textContent = option.displayLabel;
          control.appendChild(optionElement);
        });
        control.addEventListener("change", this._onShadowInput);
        control.dataset.field = field;
        control.dataset.value = nextValue;
        if ("hass" in control) {
          control.hass = this._hass;
        }
        if ("value" in control) {
          control.value = nextValue;
        }
        host.replaceChildren(control);
      }
      _renderQuickActions(config) {
        if (!Array.isArray(config.quick_actions) || !config.quick_actions.length) {
          return `
        <div class="editor-empty">${escapeHtml(this._editorLabel("ed.entity.quick_actions_empty"))}</div>
      `;
        }
        return config.quick_actions.map((action, index) => {
          const actionType = action.type || "toggle";
          return `
          <div class="editor-action">
            <div class="editor-action__header">
              <div class="editor-action__title">${escapeHtml(this._editorLabel("ed.entity.action_block_title"))} ${index + 1}</div>
              <div class="editor-action__buttons">
                <button type="button" data-editor-action="move-action-up" data-index="${index}" aria-label="${escapeHtml(this._editorLabel("ed.notifications.move_up"))}">${escapeHtml(this._editorLabel("ed.notifications.move_up"))}</button>
                <button type="button" data-editor-action="move-action-down" data-index="${index}" aria-label="${escapeHtml(this._editorLabel("ed.notifications.move_down"))}">${escapeHtml(this._editorLabel("ed.notifications.move_down"))}</button>
                <button type="button" data-editor-action="remove-action" data-index="${index}" aria-label="${escapeHtml(this._editorLabel("ed.notifications.remove"))}">${escapeHtml(this._editorLabel("ed.notifications.remove"))}</button>
              </div>
            </div>
            <div class="editor-grid">
              ${this._renderIconPickerField("ed.entity.icon", `quick_actions.${index}.icon`, action.icon, {
            placeholder: "mdi:flash"
          })}
              ${this._renderTextField("ed.entity.quick_label", `quick_actions.${index}.label`, action.label, {
            placeholder: this._editorLabel("ed.entity.quick_label_placeholder")
          })}
              ${this._renderSelectField(
            "ed.entity.action_type",
            `quick_actions.${index}.type`,
            actionType,
            [
              { value: "toggle", label: "ed.entity.action_type_toggle" },
              { value: "more-info", label: "ed.entity.action_type_more_info" },
              { value: "service", label: "ed.entity.action_type_service" }
            ]
          )}
              ${this._renderEntityPickerField("ed.entity.quick_entity", `quick_actions.${index}.entity`, action.entity, {
            fullWidth: true
          })}
              ${actionType === "service" ? `
                    ${this._renderTextField("ed.entity.tap_service_field", `quick_actions.${index}.service`, action.service, {
            placeholder: "light.turn_on",
            fullWidth: true
          })}
                    ${this._renderTextareaField("ed.entity.tap_service_data_json", `quick_actions.${index}.service_data`, action.service_data, {
            placeholder: '{"brightness_pct": 50}'
          })}
                  ` : ""}
            </div>
          </div>
        `;
        }).join("");
      }
      _renderOverviewEntities(layout, config) {
        if (layout !== "battery" && layout !== "network") return "";
        const entries = config?.[layout]?.entities || [];
        if (!entries.length) {
          return `<div class="editor-empty">${escapeHtml(this._editorLabel("ed.entity.overview_entities_empty"))}</div>`;
        }
        return entries.map((entry, index) => `
      <div class="editor-action">
        <div class="editor-action__header">
          <div class="editor-action__title">${escapeHtml(this._editorLabel("ed.entity.entity_main"))} ${index + 1}</div>
          <div class="editor-action__buttons">
            <button type="button" data-editor-action="move-overview-entity-up" data-layout="${layout}" data-index="${index}" aria-label="${escapeHtml(this._editorLabel("ed.notifications.move_up"))}">${escapeHtml(this._editorLabel("ed.notifications.move_up"))}</button>
            <button type="button" data-editor-action="move-overview-entity-down" data-layout="${layout}" data-index="${index}" aria-label="${escapeHtml(this._editorLabel("ed.notifications.move_down"))}">${escapeHtml(this._editorLabel("ed.notifications.move_down"))}</button>
            <button type="button" data-editor-action="remove-overview-entity" data-layout="${layout}" data-index="${index}" aria-label="${escapeHtml(this._editorLabel("ed.notifications.remove"))}">${escapeHtml(this._editorLabel("ed.notifications.remove"))}</button>
          </div>
        </div>
        <div class="editor-grid">
          ${this._renderEntityPickerField("ed.entity.entity_main", `${layout}.entities.${index}.entity`, entry.entity, { fullWidth: true })}
          ${this._renderTextField("ed.entity.name", `${layout}.entities.${index}.name`, entry.name, { placeholder: this._editorLabel("ed.entity.name_placeholder") })}
          ${this._renderIconPickerField("ed.entity.icon", `${layout}.entities.${index}.icon`, entry.icon, { placeholder: layout === "battery" ? "mdi:battery" : "mdi:lan" })}
          ${layout === "network" ? this._renderSelectField(
          "ed.entity.network_role",
          `${layout}.entities.${index}.role`,
          entry.role || "auto",
          ["auto", "status", "download", "upload", "latency", "signal", "traffic"].map((role) => ({ value: role, label: `ed.entity.network_role_${role}` })),
          { fullWidth: true }
        ) : ""}
        </div>
      </div>
    `).join("");
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const isDefaultLayout = config.layout === "default";
        const isAirQualityLayout = config.layout === "air_quality";
        const isOverviewLayout2 = OVERVIEW_LAYOUTS.has(config.layout);
        const haptics = isObject(config.haptics) ? config.haptics : {};
        const hapticStyle = haptics.style || "medium";
        const tapAction = config.tap_action || "auto";
        const iconTapActionRaw = String(config.icon_tap_action ?? "").trim();
        const iconTapSelectValue = iconTapActionRaw;
        const showIconTapService = iconTapSelectValue === "service";
        const showCardTapService = tapAction === "service";
        const showIconTapNavigate = iconTapSelectValue === "navigate";
        const showCardTapNavigate = tapAction === "navigate";
        const holdAction = config.hold_action || "none";
        const iconHoldSelect = String(config.icon_hold_action ?? "").trim();
        const showIconHoldNavigate = iconHoldSelect === "navigate";
        const showCardHoldNavigate = holdAction === "navigate";
        const showCardHoldService = holdAction === "service";
        const showIconHoldService = iconHoldSelect === "service" || iconHoldSelect === "" && holdAction === "service";
        const doubleTapAction = config.double_tap_action || "none";
        const iconDoubleTapSelect = String(config.icon_double_tap_action ?? "").trim();
        const showIconDoubleTapNavigate = iconDoubleTapSelect === "navigate";
        const showCardDoubleTapNavigate = doubleTapAction === "navigate";
        const showCardDoubleTapService = doubleTapAction === "service";
        const showIconDoubleTapService = iconDoubleTapSelect === "service" || iconDoubleTapSelect === "" && doubleTapAction === "service";
        const security = isObject(config.security) ? config.security : {};
        const showTapServiceSecurity = showIconTapService || showCardTapService || showCardHoldService || showIconHoldService || showCardDoubleTapService || showIconDoubleTapService;
        const animations = isObject(config.animations) ? config.animations : DEFAULT_CONFIG.animations;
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.general_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderSelectField(
          "ed.entity.layout",
          "layout",
          config.layout || "default",
          [
            { value: "default", label: "ed.entity.layout_default" },
            { value: "air_quality", label: "ed.entity.layout_air_quality" },
            { value: "battery", label: "ed.entity.layout_battery" },
            { value: "network", label: "ed.entity.layout_network" }
          ],
          { fullWidth: true }
        )}
            ${!isOverviewLayout2 ? this._renderEntityPickerField("ed.entity.entity_main", "entity", config.entity, {
          fullWidth: true
        }) : ""}
            ${this._renderIconPickerField("ed.entity.icon", "icon", config.icon, {
          placeholder: "mdi:tune",
          fullWidth: true
        })}
            ${this._renderTextField("ed.entity.name", "name", config.name, {
          placeholder: this._editorLabel("ed.entity.name_placeholder"),
          fullWidth: true
        })}
            ${!isOverviewLayout2 ? this._renderCheckboxField("ed.entity.use_entity_icon", "use_entity_icon", config.use_entity_icon === true) : ""}
            ${isDefaultLayout ? this._renderCheckboxField("ed.entity.show_entity_picture", "show_entity_picture", config.show_entity_picture === true) : ""}
            ${isDefaultLayout ? this._renderTextField("ed.entity.entity_picture", "entity_picture", config.entity_picture, {
          placeholder: "/local/ikea_gu10_bulb.png",
          fullWidth: true
        }) : ""}
            ${!isOverviewLayout2 ? this._renderIconPickerField("ed.entity.icon_active", "icon_active", config.icon_active, {
          placeholder: "mdi:door-open",
          fullWidth: true
        }) : ""}
            ${!isOverviewLayout2 ? this._renderIconPickerField("ed.entity.icon_inactive", "icon_inactive", config.icon_inactive, {
          placeholder: "mdi:door-closed",
          fullWidth: true
        }) : ""}
            ${!isOverviewLayout2 ? `<div class="editor-section__hint editor-field--full" style="grid-column: 1 / -1; margin-top: -4px;">
              ${escapeHtml(this._editorLabel("ed.entity.icons_state_hint"))}
            </div>` : ""}
          </div>
        </section>

        ${isAirQualityLayout ? `
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.entity.air_quality_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.air_quality_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField(
          "ed.entity.air_quality_guidelines",
          "air_quality.guidelines",
          config.air_quality?.guidelines || "who",
          [
            { value: "who", label: "ed.entity.air_quality_guidelines_who" },
            { value: "none", label: "ed.entity.air_quality_guidelines_none" }
          ],
          { fullWidth: true }
        )}
            ${this._renderCheckboxField(
          "ed.entity.air_quality_show_graphs",
          "air_quality.show_graphs",
          config.air_quality?.show_graphs === true
        )}
            ${config.air_quality?.show_graphs === true ? `
                  ${this._renderTextField(
          "ed.entity.air_quality_graph_hours",
          "air_quality.graph_hours",
          config.air_quality?.graph_hours ?? 24,
          { placeholder: "24", type: "number" }
        )}
                  <div class="editor-field editor-field--full">
                    <span>${escapeHtml(this._editorLabel("ed.entity.air_quality_graph_series"))}</span>
                    <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.air_quality_graph_series_hint"))}</div>
                  </div>
                  ${AIR_QUALITY_METRIC_KEYS.map((kind) => this._renderCheckboxField(
          `ed.entity.air_quality_${kind}`,
          `air_quality.graph_series.${kind}`,
          config.air_quality?.graph_series?.[kind] !== false
        )).join("")}
                  <div class="editor-field editor-field--full">
                    <span>${escapeHtml(this._editorLabel("ed.entity.air_quality_graph_colors"))}</span>
                    <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.air_quality_graph_colors_hint"))}</div>
                  </div>
                  ${AIR_QUALITY_METRIC_KEYS.map((kind) => this._renderColorField(
          `ed.entity.air_quality_${kind}`,
          `air_quality.graph_colors.${kind}`,
          config.air_quality?.graph_colors?.[kind],
          { fallbackValue: AIR_QUALITY_GRAPH_SERIES_COLORS[kind] }
        )).join("")}
                ` : ""}
            ${this._renderEntityPickerField("ed.entity.air_quality_pm1", "air_quality.pm1", config.air_quality?.pm1 || "", { fullWidth: true })}
            ${this._renderEntityPickerField("ed.entity.air_quality_pm25", "air_quality.pm25", config.air_quality?.pm25 || "", { fullWidth: true })}
            ${this._renderEntityPickerField("ed.entity.air_quality_pm4", "air_quality.pm4", config.air_quality?.pm4 || "", { fullWidth: true })}
            ${this._renderEntityPickerField("ed.entity.air_quality_pm10", "air_quality.pm10", config.air_quality?.pm10 || "", { fullWidth: true })}
            ${this._renderEntityPickerField("ed.entity.air_quality_tvoc", "air_quality.tvoc", config.air_quality?.tvoc || "", { fullWidth: true })}
            ${this._renderEntityPickerField("ed.entity.air_quality_co2", "air_quality.co2", config.air_quality?.co2 || "", { fullWidth: true })}
            ${this._renderEntityPickerField("ed.entity.air_quality_temperature", "air_quality.temperature", config.air_quality?.temperature || "", { fullWidth: true })}
            ${this._renderEntityPickerField("ed.entity.air_quality_humidity", "air_quality.humidity", config.air_quality?.humidity || "", { fullWidth: true })}
          </div>
        </section>
            ` : ""}

        ${isOverviewLayout2 ? `
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel(config.layout === "battery" ? "ed.entity.battery_section_title" : "ed.entity.network_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel(config.layout === "battery" ? "ed.entity.battery_section_hint" : "ed.entity.network_section_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" class="editor-section__toggle-button" data-editor-action="add-${escapeHtml(config.layout)}-entity">
                <ha-icon icon="mdi:plus"></ha-icon>
                <span>${escapeHtml(this._editorLabel("ed.room_summary.add_entity"))}</span>
              </button>
            </div>
          </div>
          ${this._renderOverviewEntities(config.layout, config)}
        </section>` : ""}

        ${!isOverviewLayout2 ? `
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
            { value: "navigate", label: "ed.entity.tap_navigate" },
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
            { value: "navigate", label: "ed.entity.tap_navigate" },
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
                ` : ""}
            ${showIconTapNavigate ? this._renderTextField("ed.entity.navigation_path", "icon_navigation_path", config.icon_navigation_path, {
          placeholder: "/home-page/details",
          fullWidth: true
        }) : ""}
            ${showCardTapNavigate ? this._renderTextField("ed.entity.navigation_path", "navigation_path", config.navigation_path, {
          placeholder: "/home-page/matt-details",
          fullWidth: true
        }) : ""}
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
            { value: "navigate", label: "ed.entity.tap_navigate" },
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
            { value: "navigate", label: "ed.entity.tap_navigate" },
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
            ${showIconHoldNavigate || iconHoldSelect === "" && showCardHoldNavigate ? this._renderTextField("ed.entity.hold_navigation_path", "icon_hold_navigation_path", config.icon_hold_navigation_path, {
          placeholder: "/home-page/details",
          fullWidth: true
        }) : ""}
            ${showCardHoldNavigate ? this._renderTextField("ed.entity.hold_navigation_path", "hold_navigation_path", config.hold_navigation_path, {
          placeholder: "/home-page/matt-details",
          fullWidth: true
        }) : ""}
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
            <div class="editor-section__hint editor-field--full" style="margin-top: 8px;">${escapeHtml(this._editorLabel("ed.light.double_tap_actions_section_hint"))}</div>
            ${this._renderSelectField(
          "ed.light.card_double_tap_action",
          "double_tap_action",
          doubleTapAction,
          [
            { value: "none", label: "ed.entity.tap_none" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "navigate", label: "ed.entity.tap_navigate" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" }
          ],
          { fullWidth: true }
        )}
            ${this._renderSelectField(
          "ed.light.icon_double_tap_action",
          "icon_double_tap_action",
          iconDoubleTapSelect,
          [
            { value: "", label: "ed.entity.icon_tap_inherit" },
            { value: "none", label: "ed.entity.tap_none" },
            { value: "more-info", label: "ed.entity.tap_more_info" },
            { value: "toggle", label: "ed.entity.tap_toggle" },
            { value: "navigate", label: "ed.entity.tap_navigate" },
            { value: "url", label: "ed.entity.tap_open_url" },
            { value: "service", label: "ed.entity.tap_service" }
          ],
          { fullWidth: true }
        )}
            ${showCardDoubleTapNavigate ? this._renderTextField("ed.entity.double_tap_navigation_path", "double_tap_navigation_path", config.double_tap_navigation_path, { fullWidth: true, placeholder: "/home-page/details" }) : ""}
            ${showIconDoubleTapNavigate || iconDoubleTapSelect === "" && showCardDoubleTapNavigate ? this._renderTextField("ed.entity.icon_double_tap_navigation_path", "icon_double_tap_navigation_path", config.icon_double_tap_navigation_path, { fullWidth: true, placeholder: "/home-page/details" }) : ""}
            ${showCardDoubleTapService ? this._renderTextField("ed.entity.tap_service_field", "double_tap_service", config.double_tap_service, { fullWidth: true, placeholder: "light.turn_on" }) + this._renderTextareaField("ed.entity.tap_service_data_json", "double_tap_service_data", config.double_tap_service_data, { placeholder: '{"brightness_pct": 50}' }) : ""}
            ${showIconDoubleTapService ? this._renderTextField("ed.entity.tap_service_field", "icon_double_tap_service", config.icon_double_tap_service, { fullWidth: true, placeholder: "light.turn_on" }) + this._renderTextareaField("ed.entity.tap_service_data_json", "icon_double_tap_service_data", config.icon_double_tap_service_data, { placeholder: '{"brightness_pct": 50}' }) : ""}
            ${doubleTapAction === "url" ? this._renderTextField("ed.entity.tap_url_field", "double_tap_url", config.double_tap_url, { fullWidth: true, placeholder: "https://example.com" }) + this._renderCheckboxField("ed.entity.tap_new_tab", "double_tap_new_tab", config.double_tap_new_tab === true) : ""}
            ${iconDoubleTapSelect === "url" || iconDoubleTapSelect === "" && doubleTapAction === "url" ? this._renderTextField("ed.entity.tap_url_field", "icon_double_tap_url", config.icon_double_tap_url, { fullWidth: true, placeholder: "https://example.com" }) + this._renderCheckboxField("ed.entity.tap_new_tab", "icon_double_tap_new_tab", config.icon_double_tap_new_tab === true) : ""}
          </div>
              ` : ""}
        </section>
        ` : ""}

        ${isDefaultLayout ? `
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.entity.content_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.content_section_hint"))}</div>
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
            ${this._renderCheckboxField("ed.entity.show_state", "show_state", config.show_state !== false)}
            ${this._renderSelectField(
          "ed.entity.state_position",
          "state_position",
          config.state_position || (config.state_chip_on_title_row === true ? "right" : "below"),
          [
            { value: "below", label: "ed.entity.state_below" },
            { value: "right", label: "ed.entity.state_right" }
          ]
        )}
            ${this._renderTextField("ed.entity.number_decimals", "number_decimals", config.number_decimals, {
          placeholder: "2",
          type: "number"
        })}
            ${this._renderTextField("ed.entity.primary_attribute", "primary_attribute", config.primary_attribute, {
          placeholder: "battery_level"
        })}
            ${this._renderTextField("ed.entity.secondary_attribute", "secondary_attribute", config.secondary_attribute, {
          placeholder: "temperature"
        })}
            ${this._renderCheckboxField("ed.entity.show_primary_chip", "show_primary_chip", config.show_primary_chip !== false)}
            ${this._renderCheckboxField("ed.entity.show_secondary_chip", "show_secondary_chip", config.show_secondary_chip !== false)}
          </div>
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.entity.quick_actions_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.quick_actions_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" class="editor-section__toggle-button" data-editor-action="add-action">
                <ha-icon icon="mdi:plus"></ha-icon>
                <span>${escapeHtml(this._editorLabel("ed.entity.add_action"))}</span>
              </button>
            </div>
          </div>
          ${this._renderQuickActions(config)}
        </section>
        ` : ""}

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.animations_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.animations_section_hint"))}</div>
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
                  ${this._renderCheckboxField("ed.weather.enable_animations", "animations.enabled", animations.enabled !== false)}
                  ${this._renderTextField("ed.weather.content_entrance_ms", "animations.content_duration", animations.content_duration, {
          type: "number"
        })}
                  ${this._renderTextField("ed.weather.button_bounce_ms", "animations.button_bounce_duration", animations.button_bounce_duration, {
          type: "number"
        })}
                </div>
              ` : ""}
        </section>

        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.haptics_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.haptics_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField("ed.entity.enable_haptics", "haptics.enabled", haptics.enabled === true)}
            ${this._renderCheckboxField("ed.entity.fallback_vibrate", "haptics.fallback_vibrate", haptics.fallback_vibrate === true)}
            ${this._renderSelectField(
          "ed.weather.haptic_style",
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
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.styles_section_hint"))}</div>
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
                  ${isDefaultLayout ? this._renderTextField("ed.entity.style_card_border", "styles.card.border", config.styles.card.border) : ""}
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
                  ${!isOverviewLayout2 ? this._renderTextField("ed.entity.style_main_button_size", "styles.icon.size", config.styles.icon.size) : ""}
                  ${isDefaultLayout ? this._renderColorField("ed.entity.style_main_bubble_bg", "styles.icon.background", config.styles.icon.background, {
          fallbackValue: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"
        }) : ""}
                  ${isDefaultLayout ? this._renderColorField("ed.entity.style_icon_on", "styles.icon.on_color", config.styles.icon.on_color, {
          fallbackValue: "var(--info-color, #71c0ff)"
        }) : ""}
                  ${isDefaultLayout ? this._renderColorField("ed.entity.style_icon_off", "styles.icon.off_color", config.styles.icon.off_color, {
          fallbackValue: "var(--state-inactive-color, color-mix(in srgb, var(--primary-text-color) 50%, transparent))"
        }) : ""}
                  ${isDefaultLayout ? this._renderTextField("ed.entity.style_aux_button_size", "styles.control.size", config.styles.control.size) : ""}
                  ${isDefaultLayout ? this._renderColorField("ed.entity.style_accent_bg", "styles.control.accent_background", config.styles.control.accent_background, {
          fallbackValue: "rgba(113, 192, 255, 0.18)"
        }) : ""}
                  ${isDefaultLayout ? this._renderColorField("ed.entity.style_accent_color", "styles.control.accent_color", config.styles.control.accent_color, {
          fallbackValue: "var(--primary-text-color)"
        }) : ""}
                  ${!isOverviewLayout2 ? this._renderTextField("ed.entity.style_chip_height", "styles.chip_height", config.styles.chip_height) : ""}
                  ${!isOverviewLayout2 ? this._renderTextField("ed.entity.style_chip_font", "styles.chip_font_size", config.styles.chip_font_size) : ""}
                  ${!isOverviewLayout2 ? this._renderTextField("ed.entity.style_chip_padding", "styles.chip_padding", config.styles.chip_padding) : ""}
                  ${!isOverviewLayout2 ? window.NodaliaUtils.renderEditorChipBorderRadiusHtml({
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
        }) : ""}
                  ${this._renderTextField("ed.entity.style_title_size", "styles.title_size", config.styles.title_size)}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll("ha-icon-picker[data-field]").forEach((control) => {
          Object.assign(control, { hass: this._hass, value: control.dataset.value || "" });
          control.addEventListener("value-changed", this._onShadowValueChanged);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaEntityCardEditor = NodaliaEntityCardEditor;
    return NodaliaEntityCardEditor;
  }

  // src/cards/entity/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaEntityCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaEntityCardEditor);
  window.NodaliaUtils.registerCustomCard({
    type: CARD_TAG,
    name: "Nodalia Entity Card",
    description: "Flexible entity card for state, details, and quick actions.",
    preview: true
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  window.__NODALIA_ENTITY__ = publicApi;
  window.__NODALIA_ENTITY_AIR_QUALITY__ = {
    AIR_QUALITY_METRIC_KEYS,
    AIR_QUALITY_GRAPH_SERIES_COLORS,
    AIR_QUALITY_WHO_BANDS,
    AIR_QUALITY_COMFORT_KEYS,
    normalizeAirQualityBlock,
    resolveAirQualityLevelFromBands,
    resolveAirQualityLevelFromAqi,
    resolveMetricGuidelineBands,
    worseAirQualityLevel,
    parseAirQualityNumeric,
    buildAirQualitySmoothPath: buildSmoothPath,
    buildAirQualityAreaPath: buildAreaPath,
    buildAirQualityChartGeometry,
    getAirQualityHoverPayload,
    buildAirQualityInterpolatedSamples: buildInterpolatedSamples
  };
})();
