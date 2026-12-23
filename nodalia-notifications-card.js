/* Generated from src/cards/notifications. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.5";

  // src/cards/notifications/notifications-constants.ts
  var CARD_TAG = "nodalia-notifications-card";
  var EDITOR_TAG = "nodalia-notifications-card-editor";
  var STORAGE_KEY = "nodalia_notifications_dismissed_v1";
  var BACKGROUND_MOBILE_NATIVE_HEALTH_TTL_MS = 3e4;
  var LEGACY_BACKGROUND_MOBILE_TOGGLE = "input_boolean.nodalia_background_mobile_notifications";
  var HAPTIC_PATTERNS = {
    selection: 8,
    light: 10,
    medium: 16,
    heavy: 24,
    success: [10, 40, 10],
    warning: [20, 50, 12],
    failure: [12, 40, 12, 40, 18]
  };

  // src/shared/config-values.ts
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function cloneConfigValue(value) {
    const cloned = window.NodaliaUtils.deepClone(value);
    if (Array.isArray(value)) return Array.isArray(cloned) ? cloned : [];
    if (isRecord(value)) return isRecord(cloned) ? cloned : {};
    return cloned;
  }

  // src/cards/notifications/notifications-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var mobile = window.NodaliaNotificationsMobilePolicy;
  var BACKGROUND_MOBILE_MAX_CHUNKS = mobile.BACKGROUND_MOBILE_MAX_CHUNKS;
  var MOBILE_COOLDOWN_STORAGE_KEY = mobile.MOBILE_COOLDOWN_STORAGE_KEY;
  var MOBILE_DELIVERY_STATES = mobile.MOBILE_DELIVERY_STATES;
  var normalizeMobilePolicy = mobile.normalizeMobilePolicy;
  var resolveSmartEntityMobilePolicy = mobile.resolveSmartEntityMobilePolicy;
  var backgroundMobilePayloadOverLimit = mobile.backgroundMobilePayloadOverLimit;
  var normalizeSmartEntityMobile = mobile.normalizeSmartEntityMobile;
  var normalizeSmartEntityOverrideMobile = mobile.normalizeSmartEntityOverrideMobile;
  var isExplicitSmartEntityMobile = mobile.isExplicitSmartEntityMobile;
  var isWithinQuietHours = mobile.isWithinQuietHours;
  var getNextQuietHoursBoundaryDelay = mobile.getNextQuietHoursBoundaryDelay;
  var normalizeQuietHours = mobile.normalizeQuietHours;
  var normalizeMobileContext = mobile.normalizeMobileContext;
  var resolvePresenceOccupancy = mobile.resolvePresenceOccupancy;
  var passesPresenceContext = mobile.passesPresenceContext;
  var buildMobileAlertIdentity = mobile.buildMobileAlertIdentity;
  var buildMobileGroupIdentity = mobile.buildMobileGroupIdentity;
  var resolveMobileDeliveryState = mobile.resolveMobileDeliveryState;
  var legacyMobilePolicyLabel = mobile.legacyMobilePolicyLabel;

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  // src/cards/notifications/notifications-defaults.ts
  var DEFAULT_CONFIG = {
    title: "Notifications",
    language: "auto",
    icon: "mdi:bell-badge-outline",
    empty_title: "All quiet",
    empty_message: "You have no current alerts",
    max_visible: 1,
    refresh_interval: 300,
    storage_key: STORAGE_KEY,
    dismissed_entity: "",
    calendar_entities: [],
    vacuum_entities: [],
    vacuum_error_entities: [],
    fan_entities: [],
    climate_entities: [],
    humidifier_entities: [],
    media_player_entities: [],
    weather_entities: [],
    motion_entities: [],
    door_entities: [],
    window_entities: [],
    temperature_entities: [],
    humidity_entities: [],
    outdoor_temperature_entities: [],
    outdoor_humidity_entities: [],
    battery_entities: [],
    humidifier_fill_entities: [],
    humidifier_full_entities: [],
    ink_entities: [],
    custom_notifications: [],
    smart_entity_overrides: [],
    presence_entity: "",
    mobile_context: {
      only_when_away: false,
      only_when_home: false,
      quiet_hours: {
        enabled: false,
        start: "23:00",
        end: "08:00",
        allow_critical: true
      }
    },
    external_alerts: [],
    thresholds: {
      hot_temperature: 27,
      cold_temperature: 17,
      humidity_high: 70,
      humidity_low: 30,
      rain_probability: 50,
      rain_lookahead_hours: 6,
      media_absence_minutes: 10,
      battery_low: 20,
      humidifier_fill_low: 20,
      humidifier_fill_full: 90,
      ink_low: 15
    },
    smart_recommendations: true,
    smart_notifications: {
      hot: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      cold: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      humidity_high: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      humidity_low: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      rain: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      media_left_on: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      battery_low: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      humidifier_fill_low: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      humidifier_fill_full: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } },
      ink_low: { title: "", message: "", tint_color: "", url: "", action_label: "", tap_action: { action: "none" } }
    },
    mobile_notifications: {
      enabled: false,
      entities: [],
      services: [],
      min_severity: "warning",
      critical_alerts: false,
      default_policy: "auto",
      cooldown_minutes: 30,
      group_similar: true
    },
    background_mobile: {
      enabled: false,
      profile_id: "default",
      webhook: "",
      chunk_size: 240
    },
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: [],
      allow_webhooks_for_non_admin: false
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
        background: "var(--ha-card-background, var(--card-background-color, rgba(32, 34, 42, 0.94)))",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "18px",
        gap: "14px"
      },
      icon: {
        background: "color-mix(in srgb, var(--primary-color) 18%, transparent)",
        color: "var(--primary-color)",
        size: "54px"
      },
      title_size: "22px",
      item_radius: "var(--nodalia-card-border-radius, 28px)",
      accent: "var(--primary-color)"
    }
  };

  // src/cards/notifications/notifications-normalization.ts
  function mergeDeep(base, override) {
    const out = cloneConfigValue(base);
    if (!isObject(override)) {
      return out;
    }
    Object.entries(override).forEach(([key, value]) => {
      if (isUnsafeConfigPathKey(key)) {
        return;
      }
      const previous = out[key];
      if (isObject(value) && isObject(previous)) {
        out[key] = mergeDeep(previous, value);
      } else if (value !== void 0) {
        out[key] = cloneConfigValue(value);
      }
    });
    return out;
  }
  function entityDomain(entityId) {
    const raw = String(entityId || "").trim();
    const dot = raw.indexOf(".");
    return dot > 0 ? raw.slice(0, dot) : "";
  }
  function normalizeEntityList(value, domains = []) {
    const allowed = new Set(domains);
    const rows = Array.isArray(value) ? value : String(value || "").split(/[\n,]/).map((item) => item.trim());
    const seen = /* @__PURE__ */ new Set();
    return rows.map((item) => {
      if (isObject(item)) {
        return String(item.entity || item.entity_id || "").trim();
      }
      return String(item || "").trim();
    }).filter((entityId) => {
      if (!entityId || seen.has(entityId)) {
        return false;
      }
      if (allowed.size && !allowed.has(entityDomain(entityId))) {
        return false;
      }
      seen.add(entityId);
      return true;
    });
  }
  function normalizeStringList(value) {
    const rows = Array.isArray(value) ? value : String(value || "").split(/[\n,]/).map((item) => item.trim());
    const seen = /* @__PURE__ */ new Set();
    return rows.map((item) => String(item || "").trim().toLowerCase()).filter((item) => {
      if (!item || seen.has(item)) {
        return false;
      }
      seen.add(item);
      return true;
    });
  }
  function normalizeNotifyServices(value) {
    return normalizeStringList(value).map((item) => item.includes(".") ? item : `notify.${item}`).filter((item) => item.startsWith("notify.") && item.length > "notify.".length);
  }
  function normalizeBoolean(value) {
    if (value === true || value === false) {
      return value;
    }
    const normalized = String(value ?? "").trim().toLowerCase();
    if (["true", "on", "yes", "1"].includes(normalized)) {
      return true;
    }
    if (["false", "off", "no", "0"].includes(normalized)) {
      return false;
    }
    return false;
  }
  function normalizeNotificationTapAction(value) {
    const row = isObject(value) ? value : {};
    let action = String(row.action || "none").trim().toLowerCase().replaceAll("_", "-");
    if (action === "more-info-dialog") {
      action = "more-info";
    }
    if (action === "open-url") {
      action = "url";
    }
    const allowed = /* @__PURE__ */ new Set(["none", "more-info", "navigate", "url", "toggle"]);
    if (!allowed.has(action)) {
      action = "none";
    }
    const out = { action };
    const entity = String(row.entity || row.entity_id || "").trim();
    const navigationPath = String(row.navigation_path || row.path || "").trim();
    const urlPath = String(row.url_path || row.url || "").trim();
    if ((action === "more-info" || action === "toggle") && entity) {
      out.entity = entity;
    }
    if (action === "navigate" && navigationPath) {
      out.navigation_path = navigationPath;
    }
    if (action === "url" && urlPath) {
      out.url_path = urlPath;
    }
    if (action === "url" && row.new_tab !== void 0) {
      out.new_tab = normalizeBoolean(row.new_tab);
    }
    return out;
  }
  function hasNotificationTapAction(value) {
    const action = normalizeNotificationTapAction(value);
    switch (action.action) {
      case "more-info":
      case "toggle":
        return true;
      case "navigate":
        return Boolean(action.navigation_path);
      case "url":
        return Boolean(action.url_path);
      default:
        return false;
    }
  }
  function normalizeSmartNotificationOptions(value) {
    const row = isObject(value) ? value : {};
    return {
      title: String(row.title || "").trim(),
      message: String(row.message || "").trim(),
      tint_color: String(row.tint_color || "").trim(),
      url: String(row.url || "").trim(),
      action_label: String(row.action_label || "").trim(),
      tap_action: normalizeNotificationTapAction(row.tap_action),
      mobile: normalizeSmartEntityMobile(row.mobile ?? row.mobile_notifications ?? row.mobile_enabled)
    };
  }
  function normalizeExternalAlerts(value, options = {}) {
    const rows = Array.isArray(value) ? value : [];
    const keepDrafts = options.keepDrafts === true;
    const seen = /* @__PURE__ */ new Set();
    return rows.map((item) => {
      const row = isObject(item) ? item : {};
      const id = String(row.id || "").trim();
      const type = String(row.type || "external_alert").trim().toLowerCase() || "external_alert";
      const mobileRaw = row.mobile ?? row.mobile_notifications ?? row.mobile_enabled;
      const normalized = {
        id,
        type,
        title: String(row.title || "").trim(),
        message: String(row.message || "").trim(),
        severity: normalizeSeverity(row.severity || "info"),
        entity: String(row.entity || "").trim(),
        source: String(row.source || "").trim(),
        icon: String(row.icon || "").trim(),
        tint_color: String(row.tint_color || "").trim(),
        mobile: normalizeMobilePolicy(mobileRaw),
        tap_action: normalizeNotificationTapAction(row.tap_action),
        url: String(row.url || "").trim(),
        action_label: String(row.action_label || "").trim(),
        ...keepDrafts && row._draft === true ? { _draft: true } : {}
      };
      return normalized;
    }).filter((item) => {
      if (keepDrafts && item._draft === true) {
        return true;
      }
      if (!item.id || !item.title || seen.has(item.id)) {
        return false;
      }
      seen.add(item.id);
      return true;
    });
  }
  function normalizeSmartEntityOverrideOptions(value) {
    const row = isObject(value) ? value : {};
    return {
      entity: String(row.entity || row.entity_id || "").trim(),
      title: String(row.title || "").trim(),
      message: String(row.message || "").trim(),
      tint_color: String(row.tint_color || "").trim(),
      url: String(row.url || "").trim(),
      action_label: String(row.action_label || "").trim(),
      tap_action: normalizeNotificationTapAction(row.tap_action),
      mobile: normalizeSmartEntityOverrideMobile(row.mobile ?? row.mobile_notifications ?? row.mobile_enabled)
    };
  }
  function normalizeSmartEntityOverrides(value) {
    const rows = Array.isArray(value) ? value : isObject(value) ? Object.entries(value).map(([entity, row]) => ({ ...isObject(row) ? row : {}, entity })) : [];
    const seen = /* @__PURE__ */ new Set();
    return rows.map(normalizeSmartEntityOverrideOptions).filter((item) => {
      if (!item.entity || seen.has(item.entity)) {
        return false;
      }
      seen.add(item.entity);
      return Boolean(item.title || item.message || item.tint_color || item.url || item.action_label || hasNotificationTapAction(item.tap_action) || isExplicitSmartEntityMobile(item.mobile));
    });
  }
  function normalizeSmartNotifications(value) {
    const rows = isObject(value) ? value : {};
    const out = {};
    Object.keys(DEFAULT_CONFIG.smart_notifications).forEach((key) => {
      out[key] = normalizeSmartNotificationOptions(rows[key]);
    });
    return out;
  }
  function normalizeCustomNotifications(value, options = {}) {
    const keepDrafts = options.keepDrafts === true;
    return (Array.isArray(value) ? value : []).map((item) => {
      const row = isObject(item) ? item : {};
      const normalized = {
        title: String(row.title || "").trim(),
        message: String(row.message || "").trim(),
        icon: String(row.icon || "mdi:bell-outline").trim(),
        tint_color: String(row.tint_color || "").trim(),
        severity: normalizeSeverity(row.severity || "info"),
        entity: String(row.entity || "").trim(),
        attribute: String(row.attribute || "").trim(),
        condition: String(row.condition || "always").trim(),
        value: String(row.value || "").trim(),
        action_label: String(row.action_label || "").trim(),
        action_type: String(row.action_type || "none").trim(),
        service: String(row.service || "").trim(),
        service_data: typeof row.service_data === "string" ? row.service_data : row.service_data ? JSON.stringify(row.service_data) : "",
        url: String(row.url || "").trim(),
        tap_action: normalizeNotificationTapAction(row.tap_action),
        mobile: normalizeSmartEntityMobile(row.mobile ?? row.mobile_notifications ?? row.mobile_enabled),
        ...keepDrafts && row._draft === true ? { _draft: true } : {}
      };
      return normalized;
    }).filter((item) => {
      const hasContent = item.title || item.message || item.entity;
      const placeholderTitle = normalizeMatchText(item.title) === normalizeMatchText("New notification");
      const isPlaceholder = placeholderTitle && !item.message && !item.entity;
      return keepDrafts && item._draft === true ? true : hasContent && !isPlaceholder;
    });
  }
  function finiteNumber(value, fallback) {
    return parseFiniteNumericValue(value) ?? fallback;
  }
  function normalizeMatchText(value) {
    return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  }
  function normalizeSeverity(value) {
    const key = String(value || "info").trim().toLowerCase();
    return ["info", "success", "warning", "critical"].includes(key) ? key : "info";
  }

  // src/cards/notifications/notifications-config.ts
  function normalizeConfig(rawConfig = {}, options = {}) {
    const config = mergeDeep(DEFAULT_CONFIG, rawConfig);
    const calendar_entities = normalizeEntityList(config.calendar_entities, ["calendar"]);
    const vacuum_entities = normalizeEntityList(config.vacuum_entities, ["vacuum"]);
    const vacuum_error_entities = normalizeEntityList(config.vacuum_error_entities, ["sensor"]);
    const fan_entities = normalizeEntityList(config.fan_entities, ["fan"]);
    const climate_entities = normalizeEntityList(config.climate_entities, ["climate"]);
    const humidifier_entities = normalizeEntityList(config.humidifier_entities, ["humidifier"]);
    const media_player_entities = normalizeEntityList(config.media_player_entities, ["media_player"]);
    const weather_entities = normalizeEntityList(config.weather_entities, ["weather"]);
    const motion_entities = normalizeEntityList(config.motion_entities, ["binary_sensor"]);
    const door_entities = normalizeEntityList(config.door_entities, ["binary_sensor"]);
    const window_entities = normalizeEntityList(config.window_entities, ["binary_sensor"]);
    const temperature_entities = normalizeEntityList(config.temperature_entities, ["sensor"]);
    const humidity_entities = normalizeEntityList(config.humidity_entities, ["sensor"]);
    const outdoor_temperature_entities = normalizeEntityList(config.outdoor_temperature_entities, ["sensor"]);
    const outdoor_humidity_entities = normalizeEntityList(config.outdoor_humidity_entities, ["sensor"]);
    const battery_entities = normalizeEntityList(config.battery_entities, ["sensor"]);
    const humidifier_fill_entities = normalizeEntityList(config.humidifier_fill_entities, ["sensor"]);
    const humidifier_full_entities = normalizeEntityList(config.humidifier_full_entities, ["sensor"]);
    const ink_entities = normalizeEntityList(config.ink_entities, ["sensor"]);
    const custom_notifications = normalizeCustomNotifications(config.custom_notifications, {
      keepDrafts: options.keepDrafts === true
    });
    const max_visible = Math.max(1, Math.min(8, Number(config.max_visible) || 1));
    const refresh_interval = Math.max(30, Math.min(3600, Number(config.refresh_interval) || 300));
    const storage_key = String(config.storage_key || STORAGE_KEY).trim() || STORAGE_KEY;
    const dismissed_entity = entityDomain(config.dismissed_entity) === "input_text" ? String(config.dismissed_entity).trim() : "";
    const smart_recommendations = config.smart_recommendations !== false;
    const language = String(config.language || "auto").trim() || "auto";
    const rawThresholds = isObject(config.thresholds) ? config.thresholds : {};
    const thresholds = {
      hot_temperature: finiteNumber(rawThresholds.hot_temperature, DEFAULT_CONFIG.thresholds.hot_temperature),
      cold_temperature: finiteNumber(rawThresholds.cold_temperature, DEFAULT_CONFIG.thresholds.cold_temperature),
      humidity_high: finiteNumber(rawThresholds.humidity_high, DEFAULT_CONFIG.thresholds.humidity_high),
      humidity_low: finiteNumber(rawThresholds.humidity_low, DEFAULT_CONFIG.thresholds.humidity_low),
      rain_probability: Math.max(0, Math.min(100, finiteNumber(rawThresholds.rain_probability, DEFAULT_CONFIG.thresholds.rain_probability))),
      rain_lookahead_hours: Math.max(1, Math.min(24, finiteNumber(rawThresholds.rain_lookahead_hours, DEFAULT_CONFIG.thresholds.rain_lookahead_hours))),
      media_absence_minutes: Math.max(1, Math.min(240, finiteNumber(rawThresholds.media_absence_minutes, DEFAULT_CONFIG.thresholds.media_absence_minutes))),
      battery_low: Math.max(0, Math.min(100, finiteNumber(rawThresholds.battery_low, DEFAULT_CONFIG.thresholds.battery_low))),
      humidifier_fill_low: Math.max(0, Math.min(100, finiteNumber(rawThresholds.humidifier_fill_low, DEFAULT_CONFIG.thresholds.humidifier_fill_low))),
      humidifier_fill_full: Math.max(0, Math.min(100, finiteNumber(rawThresholds.humidifier_fill_full, DEFAULT_CONFIG.thresholds.humidifier_fill_full))),
      ink_low: Math.max(0, Math.min(100, finiteNumber(rawThresholds.ink_low, DEFAULT_CONFIG.thresholds.ink_low)))
    };
    const smart_notifications = normalizeSmartNotifications(config.smart_notifications);
    const smart_entity_overrides = normalizeSmartEntityOverrides(config.smart_entity_overrides);
    const presence_entity = String(config.presence_entity || "").trim();
    const mobile_context = normalizeMobileContext(config.mobile_context);
    const external_alerts = normalizeExternalAlerts(config.external_alerts, {
      keepDrafts: options.keepDrafts === true
    });
    const rawMobile = mergeDeep(DEFAULT_CONFIG.mobile_notifications, config.mobile_notifications || {});
    const mobile_notifications = {
      ...rawMobile,
      enabled: rawMobile.enabled === true,
      entities: normalizeEntityList(rawMobile.entities, ["notify"]),
      services: normalizeNotifyServices(rawMobile.services),
      critical_alerts: rawMobile.critical_alerts === true,
      default_policy: normalizeMobilePolicy(rawMobile.default_policy ?? "auto"),
      cooldown_minutes: Math.max(0, Math.min(1440, finiteNumber(rawMobile.cooldown_minutes, DEFAULT_CONFIG.mobile_notifications.cooldown_minutes) || DEFAULT_CONFIG.mobile_notifications.cooldown_minutes)),
      group_similar: rawMobile.group_similar !== false,
      min_severity: ["info", "success", "warning", "critical"].includes(String(rawMobile.min_severity || "").toLowerCase()) ? String(rawMobile.min_severity).toLowerCase() : DEFAULT_CONFIG.mobile_notifications.min_severity
    };
    const rawBackground = mergeDeep(DEFAULT_CONFIG.background_mobile, config.background_mobile || {});
    const background_mobile = {
      ...rawBackground,
      enabled: rawBackground.enabled === true,
      profile_id: String(rawBackground.profile_id || "default").trim() || "default",
      webhook: String(rawBackground.webhook || "").trim(),
      chunk_size: Math.max(120, Math.min(240, finiteNumber(rawBackground.chunk_size, DEFAULT_CONFIG.background_mobile.chunk_size) || DEFAULT_CONFIG.background_mobile.chunk_size))
    };
    const security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? mergeDeep(DEFAULT_CONFIG.security, config.security || {});
    if (security.allow_webhooks_for_non_admin === void 0) {
      security.allow_webhooks_for_non_admin = DEFAULT_CONFIG.security.allow_webhooks_for_non_admin;
    }
    security.allow_webhooks_for_non_admin = security.allow_webhooks_for_non_admin === true;
    const haptics = mergeDeep(DEFAULT_CONFIG.haptics, config.haptics || {});
    const animations = mergeDeep(DEFAULT_CONFIG.animations, config.animations || {});
    animations.enabled = animations.enabled !== false;
    animations.content_duration = Math.max(120, Math.min(1800, Number(animations.content_duration) || DEFAULT_CONFIG.animations.content_duration));
    animations.button_bounce_duration = Math.max(120, Math.min(1200, Number(animations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration));
    const styles = mergeDeep(DEFAULT_CONFIG.styles, config.styles || {});
    const cardStyles = isObject(styles.card) ? styles.card : {};
    const familyRadius = DEFAULT_CONFIG.styles.card.border_radius;
    if (String(cardStyles.border_radius ?? "").trim() === "28px") {
      cardStyles.border_radius = familyRadius;
      styles.card = cardStyles;
    }
    const itemRadius = String(styles?.item_radius ?? "").trim();
    if (itemRadius === "18px" || itemRadius === "28px") {
      styles.item_radius = familyRadius;
    }
    const fields = {
      ...config,
      calendar_entities,
      vacuum_entities,
      vacuum_error_entities,
      fan_entities,
      climate_entities,
      humidifier_entities,
      media_player_entities,
      weather_entities,
      motion_entities,
      door_entities,
      window_entities,
      temperature_entities,
      humidity_entities,
      outdoor_temperature_entities,
      outdoor_humidity_entities,
      battery_entities,
      humidifier_fill_entities,
      humidifier_full_entities,
      ink_entities,
      custom_notifications,
      max_visible,
      refresh_interval,
      storage_key,
      dismissed_entity,
      smart_recommendations,
      language,
      thresholds,
      smart_notifications,
      smart_entity_overrides,
      presence_entity,
      mobile_context,
      external_alerts,
      haptics,
      mobile_notifications,
      background_mobile,
      security,
      animations,
      styles
    };
    const normalized = fields;
    return normalized;
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/cards/notifications/notifications-motion.css
  var notifications_motion_default = ".notifications-footer{align-items:center;display:flex;justify-content:center;margin-top:-7px;position:relative;z-index:8}.notifications-stack-toggle{background:color-mix(in srgb,var(--primary-text-color) 12%,var(--nodalia-user-card-bg, var(--nodalia-surface-soft)));border-color:color-mix(in srgb,var(--primary-text-color) 14%,var(--nodalia-border, rgba(255, 255, 255, 0.12)));box-shadow:0 8px 18px rgba(0,0,0,0.16);gap:4px;font-size:11px;font-weight:700;height:28px;min-height:28px;padding:0 9px}.notifications-stack-toggle ha-icon{--mdc-icon-size: 16px}.notifications-card--animated.notifications-card--enter .notifications-empty-inline,.notifications-card--animated.notifications-card--enter .notification-item{animation:notifications-card-fade-up calc(var(--notifications-content-duration, 420ms) * 0.96) cubic-bezier(0.22,1,0.36,1) both;animation-delay:calc(70ms + (var(--notification-index, 0) * 40ms))}.notifications-card--animated.notifications-card--enter .notification-item__icon{animation:notifications-card-bubble-bloom calc(var(--notifications-content-duration, 420ms) * 0.92) cubic-bezier(0.2,0.9,0.24,1) both;animation-delay:calc(40ms + (var(--notification-index, 0) * 40ms))}.notifications-card--animated.notifications-card--enter .notification-item__title,.notifications-card--animated.notifications-card--enter .notification-item__message,.notifications-card--animated.notifications-card--enter .notification-item__actions{animation:notifications-card-fade-up calc(var(--notifications-content-duration, 420ms) * 0.72) cubic-bezier(0.22,1,0.36,1) both;animation-delay:calc(92ms + (var(--notification-index, 0) * 40ms))}.notifications-card--animated.notifications-card--enter .notification-item__chip{animation:notifications-card-chip-pop calc(var(--notifications-content-duration, 420ms) * 0.58) cubic-bezier(0.18,0.9,0.22,1.18) both;animation-delay:calc(116ms + (var(--notification-index, 0) * 40ms))}.notifications-card--animated.notifications-card--stack-expand .notifications-list,.notifications-card--animated.notifications-card--stack-collapse-final .notifications-list{animation:notifications-stack-reflow calc(var(--notifications-content-duration, 420ms) * 0.72) cubic-bezier(0.18,0.9,0.22,1.08) both}.notifications-card--animated.notifications-card--stack-expand .notification-item{animation:notifications-card-item-rise calc(var(--notifications-content-duration, 420ms) * 0.74) cubic-bezier(0.18,0.9,0.22,1.08) both;animation-delay:calc(var(--notification-index, 0) * 34ms)}.notifications-card--animated.notifications-card--stack-collapse .notification-item--collapsing-tail{animation:notifications-stack-tail-out calc(var(--notifications-content-duration, 420ms) * 0.62) cubic-bezier(0.22,1,0.36,1) both;animation-delay:calc(var(--notification-exit-index, 0) * 28ms);transform-origin:center top}.notifications-card--animated.notifications-card--stack-collapse-final .notification-stack-card,.notifications-card--animated.notifications-card--stack-collapse-final .notifications-stack-toggle{animation:notifications-stack-collapse calc(var(--notifications-content-duration, 420ms) * 0.66) cubic-bezier(0.22,1,0.36,1) both}.notifications-card--animated .notifications-stack-toggle.is-pressing,.notifications-card--animated .notification-item__dismiss.is-pressing,.notifications-card--animated .notification-item__action.is-pressing{animation:notifications-button-bounce var(--notifications-button-bounce-duration, 320ms) cubic-bezier(0.2,0.9,0.25,1.35) both}@keyframes notifications-card-fade-up{0%{opacity:0;transform:translate3d(0,7px,0) scale(0.988)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes notifications-card-item-rise{0%{opacity:0;transform:translate3d(0,6px,0) scale(0.986)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes notifications-card-chip-pop{0%{opacity:0;transform:translate3d(0,3px,0) scale(0.94)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes notifications-card-bubble-bloom{0%{opacity:0;transform:scale(0.94)}65%{opacity:1;transform:scale(1.015)}100%{opacity:1;transform:scale(1)}}@keyframes notifications-stack-reflow{0%{opacity:0.78;transform:translate3d(0,-5px,0) scale(0.99)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes notifications-stack-collapse{0%{opacity:0;transform:translate3d(0,6px,0) scale(0.975)}100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}@keyframes notifications-stack-tail-out{0%{opacity:1;transform:translate3d(0,0,0) scale(1)}100%{opacity:0;transform:translate3d(0,-8px,0) scale(0.975)}}@keyframes notifications-button-bounce{0%{transform:scale(1)}36%{transform:scale(0.935)}72%{transform:scale(1.022)}100%{transform:scale(1)}}";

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

  // src/shared/date-time-format.ts
  var CACHE_LIMIT = 48;
  var dateTimeFormatterCache = /* @__PURE__ */ new Map();
  function getDateTimeFormatter(locale, options) {
    const key = `${String(locale || "default")}|${JSON.stringify(options)}`;
    let formatter = dateTimeFormatterCache.get(key);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat(locale, options);
      dateTimeFormatterCache.set(key, formatter);
      if (dateTimeFormatterCache.size > CACHE_LIMIT) {
        const oldest = dateTimeFormatterCache.keys().next().value;
        if (oldest !== void 0) dateTimeFormatterCache.delete(oldest);
      }
    }
    return formatter;
  }

  // src/shared/editor-array-paths.ts
  var isObject2 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  var isUnsafeConfigPathKey2 = (key) => key === "__proto__" || key === "constructor" || key === "prototype";
  var readNode = (node, key) => {
    if (!Object.prototype.hasOwnProperty.call(node, key)) return void 0;
    return Array.isArray(node) ? /^\d+$/.test(key) ? node[Number(key)] : void 0 : node[key];
  };
  function writeNode(node, key, value) {
    if (!Array.isArray(node)) {
      Object.defineProperty(node, key, { configurable: true, enumerable: true, writable: true, value });
      return true;
    }
    if (!/^\d+$/.test(key)) return false;
    const index = Number(key);
    if (!Number.isSafeInteger(index) || index >= 4294967295) return false;
    node[index] = value;
    return true;
  }
  function setByPath(target, path, value) {
    if (!isObject2(target) && !Array.isArray(target) || typeof path !== "string") return;
    const parts = String(path || "").split(".");
    if (!parts.length || parts.some((part) => isUnsafeConfigPathKey2(part))) return;
    let cursor = target;
    for (let index = 0; index < parts.length - 1; index += 1) {
      const key = parts[index];
      if (key === void 0) return;
      const child = readNode(cursor, key);
      if (isObject2(child) || Array.isArray(child)) {
        cursor = child;
      } else {
        const next = /^\d+$/.test(parts[index + 1] ?? "") ? [] : {};
        if (!writeNode(cursor, key, next)) return;
        cursor = next;
      }
    }
    const leaf = parts[parts.length - 1];
    if (leaf !== void 0) writeNode(cursor, leaf, value);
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

  // src/cards/notifications/notifications-helpers.ts
  function compactConfig(value) {
    if (Array.isArray(value)) {
      const rows = value.map((item) => compactConfig(item)).filter((item) => {
        if (item === void 0 || item === null || item === "") {
          return false;
        }
        return !(isObject(item) && !Object.keys(item).length);
      });
      return rows.length ? rows : void 0;
    }
    if (isObject(value)) {
      const out = {};
      Object.entries(value).forEach(([key, child]) => {
        if (isUnsafeConfigPathKey(key)) {
          return;
        }
        const next = compactConfig(child);
        if (next !== void 0 && next !== "") {
          out[key] = next;
        }
      });
      return Object.keys(out).length ? out : void 0;
    }
    return value;
  }
  function escapeHtml(value) {
    return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function sanitizeCssRuntimeValue(value, fallback) {
    return sanitizeCssRuntimeText(value, fallback);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField.endsWith("background")) {
      return normalizedField.includes(".card.") ? "var(--ha-card-background)" : "color-mix(in srgb, var(--primary-color) 18%, transparent)";
    }
    if (normalizedField.endsWith("icon.color") || normalizedField.endsWith("accent") || normalizedField.endsWith("tint_color")) {
      return "var(--primary-color)";
    }
    return "#71c0ff";
  }
  function shouldDarkenNotificationIconGlyph(state, accentColor) {
    const contrast = typeof window !== "undefined" ? window.NodaliaBubbleContrast : null;
    if (contrast?.shouldDarkenBubbleIconGlyph?.(state, accentColor)) {
      return true;
    }
    const hue = contrast?.parseCssColorHue?.(accentColor);
    if (hue === null || hue === void 0 || Number.isNaN(hue)) {
      return false;
    }
    return hue >= 35 && hue <= 165 || (hue >= 300 || hue <= 20);
  }
  function fireEvent(node, type, detail = {}, options = {}) {
    node.dispatchEvent(new CustomEvent(type, {
      bubbles: options.bubbles !== false,
      cancelable: Boolean(options.cancelable),
      composed: options.composed !== false,
      detail
    }));
  }
  function setByPath2(target, path, value) {
    const parts = String(path || "").split(".").filter(Boolean);
    if (parts.length) setByPath(target, parts.join("."), value);
  }
  function getByPath(target, path) {
    const parts = String(path || "").split(".").filter(Boolean);
    if (parts.some((part) => isUnsafeConfigPathKey(part))) return void 0;
    let cursor = target;
    for (const part of parts) {
      if (Array.isArray(cursor)) {
        cursor = /^\d+$/.test(part) && Object.prototype.hasOwnProperty.call(cursor, part) ? cursor[Number(part)] : void 0;
      } else if (isObject(cursor) && Object.prototype.hasOwnProperty.call(cursor, part)) {
        cursor = cursor[part];
      } else return void 0;
    }
    return cursor;
  }
  function deleteByPath(target, path) {
    const parts = String(path || "").split(".").filter(Boolean);
    if (!parts.length || parts.some((part) => isUnsafeConfigPathKey(part))) return;
    const leaf = parts.pop();
    const cursor = parts.length ? getByPath(target, parts.join(".")) : target;
    if (leaf === void 0) return;
    if (Array.isArray(cursor)) {
      if (/^\d+$/.test(leaf)) delete cursor[Number(leaf)];
    } else if (isObject(cursor)) delete cursor[leaf];
  }
  function parseServiceData(value) {
    if (!value) {
      return {};
    }
    if (isObject(value)) {
      return cloneConfigValue(value);
    }
    try {
      const parsed = JSON.parse(String(value));
      return isObject(parsed) ? parsed : {};
    } catch (_error) {
      return {};
    }
  }
  function friendlyName(hass, entityId) {
    const state = hass?.states?.[entityId];
    return String(state?.attributes?.friendly_name || entityId || "").trim();
  }
  function areaRecordName(hass, areaId) {
    const rawId = String(areaId || "").trim();
    if (!rawId) {
      return "";
    }
    const areas = hass?.areas;
    if (Array.isArray(areas)) {
      const area2 = areas.filter((item) => isObject(item)).find((item) => String(item.area_id || item.id || "") === rawId);
      return String(area2?.name || rawId).trim();
    }
    const area = isObject(areas) && isObject(areas[rawId]) ? areas[rawId] : null;
    return String(area?.name || rawId).trim();
  }
  function entityRegistryEntry(hass, entityId) {
    for (const registry of [hass?.entities, hass?.entityRegistry, hass?.entity_registry]) {
      const entry = isObject(registry) ? registry[entityId] : void 0;
      if (isObject(entry)) return entry;
    }
    return null;
  }
  function deviceRegistryEntry(hass, deviceId) {
    const rawId = String(deviceId || "").trim();
    if (!rawId) {
      return null;
    }
    const devices = hass?.devices;
    if (Array.isArray(devices)) {
      return devices.filter((item) => isObject(item)).find((item) => String(item.id || item.device_id || "") === rawId) || null;
    }
    return isObject(devices) && isObject(devices[rawId]) ? devices[rawId] : null;
  }
  function entityAreaName(hass, entityId) {
    const state = hass?.states?.[entityId];
    const entity = entityRegistryEntry(hass, entityId);
    const device = deviceRegistryEntry(hass, entity?.device_id || state?.attributes?.device_id);
    const areaId = entity?.area_id || device?.area_id || state?.attributes?.area_id;
    const areaName = areaRecordName(hass, areaId);
    if (areaName) {
      return areaName;
    }
    const attrArea = state?.attributes?.area || state?.attributes?.area_name || state?.attributes?.room || state?.attributes?.room_name;
    if (attrArea) {
      return String(attrArea).trim();
    }
    const searchable = normalizeMatchText(`${entityId} ${friendlyName(hass, entityId)}`);
    const areas = hass?.areas;
    const areaList = (Array.isArray(areas) ? areas : isObject(areas) ? Object.values(areas) : []).filter((item) => isObject(item));
    const matched = areaList.find((area) => {
      const name = normalizeMatchText(area?.name || area?.area_id || area?.id || "");
      return name && searchable.includes(name);
    });
    return String(matched?.name || matched?.area_id || matched?.id || "").trim();
  }
  function entityAreaKey(hass, entityId) {
    return normalizeMatchText(entityAreaName(hass, entityId));
  }
  function entityMatchTokens(hass, entityId) {
    const stopWords = /* @__PURE__ */ new Set(["sensor", "temperatura", "temperature", "humidity", "humedad", "fan", "ventilador", "weather", "clima"]);
    return normalizeMatchText(`${entityId} ${friendlyName(hass, entityId)}`).split(" ").filter((token) => token.length > 2 && !stopWords.has(token));
  }
  function stateValue(stateObj, attribute = "") {
    if (!stateObj) {
      return "";
    }
    if (attribute) {
      return stateObj.attributes?.[attribute];
    }
    return stateObj.state;
  }
  var NOTIFICATION_TEMPLATE_TOKEN_PATTERN = /\{([^{}]+)\}/g;
  var NOTIFICATION_TEMPLATE_ENTITY_PATTERN = /^([a-zA-Z0-9_]+\.[a-zA-Z0-9_]+)(?:\.([a-zA-Z0-9_]+))?$/;
  function stringifyNotificationTemplateValue(value) {
    if (value === void 0 || value === null) {
      return "";
    }
    if (Array.isArray(value)) {
      return value.map((item) => stringifyNotificationTemplateValue(item)).filter(Boolean).join(", ");
    }
    if (isObject(value)) {
      try {
        return JSON.stringify(value);
      } catch (_error) {
        return String(value);
      }
    }
    return String(value);
  }
  function notificationTemplateMeasurement(value, unit = "") {
    const text = stringifyNotificationTemplateValue(value);
    return text ? `${text}${unit || ""}` : "";
  }
  function referencedNotificationTemplateEntities(template) {
    const entities = /* @__PURE__ */ new Set();
    for (const match of String(template || "").matchAll(NOTIFICATION_TEMPLATE_TOKEN_PATTERN)) {
      const entityMatch = String(match[1] || "").trim().match(NOTIFICATION_TEMPLATE_ENTITY_PATTERN);
      if (entityMatch?.[1]) {
        entities.add(entityMatch[1]);
      }
    }
    return [...entities];
  }
  function entityNotificationTemplateValue(hass, token) {
    const match = String(token || "").trim().match(NOTIFICATION_TEMPLATE_ENTITY_PATTERN);
    if (!match) {
      return void 0;
    }
    const [, entityId, attribute] = match;
    if (!entityId) return "";
    const stateObj = hass?.states?.[entityId];
    if (!stateObj) {
      return "";
    }
    if (attribute === "state") {
      return stateObj.state;
    }
    if (attribute) {
      return stateObj.attributes?.[attribute];
    }
    const domain = entityId.split(".")[0];
    if (domain === "media_player") {
      return stateObj.attributes?.friendly_name || entityId;
    }
    if (domain === "calendar") {
      return stateObj.attributes?.message || stateObj.attributes?.summary || stateObj.attributes?.friendly_name || stateObj.state;
    }
    const rawValue = stateObj.state;
    const unit = stateObj.attributes?.unit_of_measurement || "";
    return parseFiniteNumericValue(rawValue) !== null ? notificationTemplateMeasurement(rawValue, unit) : rawValue;
  }
  function formatNotificationTemplate(template, hass, values = {}) {
    return String(template || "").replace(NOTIFICATION_TEMPLATE_TOKEN_PATTERN, (_match, rawKey) => {
      const key = String(rawKey || "").trim();
      if (Object.prototype.hasOwnProperty.call(values, key)) {
        return stringifyNotificationTemplateValue(values[key]);
      }
      return stringifyNotificationTemplateValue(entityNotificationTemplateValue(hass, key));
    });
  }
  function customNotificationTemplateValues(hass, rawItem = {}, fanEntityId = "") {
    const item = isObject(rawItem) ? rawItem : {};
    const entityId = String(item.entity || "").trim();
    const stateObj = hass?.states?.[entityId];
    const rawValue = stateValue(stateObj, String(item.attribute || ""));
    const unit = stateObj?.attributes?.unit_of_measurement || "";
    const value = parseFiniteNumericValue(rawValue) !== null ? notificationTemplateMeasurement(rawValue, unit) : stringifyNotificationTemplateValue(rawValue);
    const threshold = parseFiniteNumericValue(item?.value) !== null ? notificationTemplateMeasurement(item.value, unit) : String(item?.value || "");
    const changedAt = new Date(stateObj?.last_changed || stateObj?.last_updated || "");
    return {
      ...stateObj?.attributes || {},
      source: entityId ? friendlyName(hass, entityId) : "",
      entity: entityId,
      state: stateObj?.state || "",
      value,
      threshold,
      fan: fanEntityId ? friendlyName(hass, fanEntityId) : "",
      time: formatTime(changedAt)
    };
  }
  function numericState(stateObj, attribute = "") {
    const raw = stateValue(stateObj, attribute);
    return parseFiniteNumericValue(raw);
  }
  function stateIsOn(stateObj) {
    const state = String(stateObj?.state || "").toLowerCase();
    return ["on", "open", "opening", "detected", "motion", "home"].includes(state);
  }
  function stateIsOff(stateObj) {
    const state = String(stateObj?.state || "").toLowerCase();
    return ["off", "closed", "clear", "idle", "docked"].includes(state);
  }
  function stateIsVacant(stateObj) {
    const state = String(stateObj?.state || "").toLowerCase();
    return ["off", "clear", "not_home", "closed", "0"].includes(state);
  }
  function minutesSinceChanged(stateObj) {
    const changed = Date.parse(stateObj?.last_changed || stateObj?.last_updated || "");
    return Number.isFinite(changed) ? (Date.now() - changed) / 6e4 : 0;
  }
  var cachedNotificationNumberFormatter = null;
  var NOTIFICATION_TIME_OPTIONS = {
    hour: "2-digit",
    minute: "2-digit"
  };
  function formatNumber(value, unit = "") {
    const number = parseFiniteNumericValue(value);
    if (number === null) {
      return "";
    }
    if (!cachedNotificationNumberFormatter) {
      cachedNotificationNumberFormatter = new Intl.NumberFormat(void 0, { maximumFractionDigits: 1 });
    }
    const formatted = cachedNotificationNumberFormatter.format(number);
    return `${formatted}${unit || ""}`;
  }
  function calendarEventDate(value) {
    if (!value) {
      return null;
    }
    if (typeof value === "string") {
      const date = new Date(value.length <= 10 ? `${value}T00:00:00` : value);
      if (Number.isNaN(date.getTime())) return null;
      if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        const [year, month, day] = value.split("-").map(Number);
        if (date.getFullYear() !== year || date.getMonth() + 1 !== month || date.getDate() !== day) return null;
      }
      return date;
    }
    if (isObject(value)) {
      return calendarEventDate(value.dateTime || value.date || value.datetime);
    }
    return null;
  }
  function isSameLocalDay(a, b) {
    return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
  function formatTime(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      return "";
    }
    return getDateTimeFormatter(void 0, NOTIFICATION_TIME_OPTIONS).format(date);
  }
  function normalizeCalendarFetchResult(raw) {
    if (Array.isArray(raw)) {
      return raw.filter((item) => isObject(item));
    }
    if (!isObject(raw)) return [];
    if (Array.isArray(raw.events)) {
      return raw.events.filter((item) => isObject(item));
    }
    if (Array.isArray(raw?.calendar_events)) {
      return raw.calendar_events.filter((item) => isObject(item));
    }
    return [];
  }
  function normalizeWeatherForecastResult(raw, entityId) {
    if (Array.isArray(raw)) {
      return raw.filter((item) => isObject(item));
    }
    if (!isObject(raw)) return [];
    if (Array.isArray(raw.forecast)) {
      return raw.forecast.filter((item) => isObject(item));
    }
    const nested = raw[entityId];
    if (isObject(nested) && Array.isArray(nested.forecast)) {
      return nested.forecast.filter((item) => isObject(item));
    }
    return [];
  }
  function forecastDate(raw) {
    const value = isObject(raw) ? raw : {};
    return calendarEventDate(value?.datetime || value?.dateTime || value?.date || value?.time || value?.start);
  }
  function forecastNumber(rawValue, fields) {
    const value = isObject(rawValue) ? rawValue : {};
    for (const field of fields) {
      const raw = value?.[field];
      const number = parseFiniteNumericValue(raw);
      if (number !== null) {
        return number;
      }
    }
    return null;
  }
  function forecastRainProbability(row) {
    for (const field of ["precipitation_probability", "precipitationProbability", "probability_of_precipitation", "rain_probability", "precip_probability"]) {
      const value = forecastNumber(row, [field]);
      if (value !== null && value >= 0 && value <= 100) return value;
    }
    return null;
  }
  function forecastLooksRainy(raw) {
    const row = isObject(raw) ? raw : {};
    const condition = normalizeMatchText(row?.condition || row?.state || row?.weather || "");
    if (condition.includes("rain") || condition.includes("lluv") || condition.includes("pouring") || condition.includes("storm")) {
      return true;
    }
    const precipitation = forecastNumber(row, ["precipitation", "rain", "precipitation_amount", "native_precipitation"]);
    return precipitation !== null && precipitation > 0.2;
  }
  function notificationHash(value) {
    const input = String(value || "");
    let hash = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
  }
  function resolveBackgroundMobileLanguage(rawConfig, hass = null) {
    const config = isObject(rawConfig) ? rawConfig : {};
    const configured = String(config?.language || "auto").trim();
    const translated = typeof window !== "undefined" ? window.NodaliaI18n?.resolveLanguage?.(hass, configured) : "";
    const candidates = [
      translated,
      configured.toLowerCase() !== "auto" ? configured : "",
      hass?.locale?.language,
      hass?.language,
      hass?.config?.language
    ];
    for (const candidate of candidates) {
      const language = String(candidate || "").trim().toLowerCase().replace("_", "-").split("-", 1)[0];
      if (language) {
        return language;
      }
    }
    return "en";
  }
  function getBackgroundMobileConfigPayload(rawConfig, hass = null) {
    const config = normalizeConfig(rawConfig || {});
    const overrides = {};
    (config.smart_entity_overrides || []).forEach((item) => {
      const entity = String(item?.entity || "").trim();
      if (!entity) {
        return;
      }
      overrides[entity] = {
        title: String(item.title || ""),
        message: String(item.message || ""),
        tint_color: String(item.tint_color || ""),
        url: String(item.url || ""),
        action_label: String(item.action_label || ""),
        tap_action: normalizeNotificationTapAction(item.tap_action),
        ...isExplicitSmartEntityMobile(item.mobile) ? { mobile: normalizeMobilePolicy(item.mobile) } : {}
      };
    });
    return {
      version: 2,
      template_version: 3,
      card_version: CARD_VERSION,
      source: CARD_TAG,
      language: resolveBackgroundMobileLanguage(config, hass),
      enabled: config.background_mobile?.enabled === true,
      smart_recommendations: config.smart_recommendations !== false,
      notify: {
        enabled: config.mobile_notifications?.enabled === true,
        entities: config.mobile_notifications?.entities || [],
        services: config.mobile_notifications?.services || [],
        min_severity: config.mobile_notifications?.min_severity || "warning",
        critical_alerts: config.mobile_notifications?.critical_alerts === true,
        default_policy: normalizeMobilePolicy(config.mobile_notifications?.default_policy ?? "auto"),
        cooldown_minutes: config.mobile_notifications?.cooldown_minutes ?? 30,
        group_similar: config.mobile_notifications?.group_similar !== false
      },
      context: {
        presence_entity: config.presence_entity || "",
        only_when_away: config.mobile_context?.only_when_away === true,
        only_when_home: config.mobile_context?.only_when_home === true,
        quiet_hours: normalizeQuietHours(config.mobile_context?.quiet_hours)
      },
      smart: Object.fromEntries(
        Object.entries(config.smart_notifications || {}).map(([key, item]) => [
          key,
          {
            title: String(item?.title || ""),
            message: String(item?.message || ""),
            mobile: normalizeMobilePolicy(item?.mobile),
            url: String(item?.url || ""),
            action_label: String(item?.action_label || ""),
            tap_action: normalizeNotificationTapAction(item?.tap_action)
          }
        ])
      ),
      custom: (config.custom_notifications || []).map((item) => ({
        id: notificationHash(`${item.title}|${item.message}|${item.entity}|${item.attribute}|${item.condition}|${item.value}|${item.url}|${JSON.stringify(item.tap_action || {})}`),
        title: String(item.title || ""),
        message: String(item.message || ""),
        severity: normalizeSeverity(item.severity || "info"),
        entity: String(item.entity || ""),
        attribute: String(item.attribute || ""),
        condition: String(item.condition || "always"),
        value: String(item.value || ""),
        mobile: normalizeMobilePolicy(item.mobile),
        url: String(item.url || ""),
        action_label: String(item.action_label || ""),
        tap_action: normalizeNotificationTapAction(item.tap_action)
      })),
      external_alerts: (config.external_alerts || []).map((item) => ({
        id: item.id,
        type: item.type,
        title: item.title,
        message: item.message,
        severity: item.severity,
        entity: item.entity,
        source: item.source,
        mobile: normalizeMobilePolicy(item.mobile),
        url: String(item.url || ""),
        action_label: String(item.action_label || ""),
        tap_action: normalizeNotificationTapAction(item.tap_action)
      })),
      thresholds: {
        hot_temperature: config.thresholds?.hot_temperature,
        cold_temperature: config.thresholds?.cold_temperature,
        humidity_high: config.thresholds?.humidity_high,
        humidity_low: config.thresholds?.humidity_low,
        battery_low: config.thresholds?.battery_low,
        humidifier_fill_low: config.thresholds?.humidifier_fill_low,
        humidifier_fill_full: config.thresholds?.humidifier_fill_full,
        ink_low: config.thresholds?.ink_low,
        rain_probability: config.thresholds?.rain_probability,
        rain_lookahead_hours: config.thresholds?.rain_lookahead_hours,
        media_absence_minutes: config.thresholds?.media_absence_minutes
      },
      entities: {
        calendar: config.calendar_entities || [],
        vacuum: config.vacuum_entities || [],
        vacuum_error: config.vacuum_error_entities || [],
        door: config.door_entities || [],
        window: config.window_entities || [],
        motion: config.motion_entities || [],
        fan: config.fan_entities || [],
        climate: config.climate_entities || [],
        humidifier: config.humidifier_entities || [],
        media_player: config.media_player_entities || [],
        weather: config.weather_entities || [],
        temperature: config.temperature_entities || [],
        humidity: config.humidity_entities || [],
        outdoor_temperature: config.outdoor_temperature_entities || [],
        outdoor_humidity: config.outdoor_humidity_entities || [],
        battery: config.battery_entities || [],
        humidifier_fill: config.humidifier_fill_entities || [],
        humidifier_full: config.humidifier_full_entities || [],
        ink: config.ink_entities || []
      },
      overrides
    };
  }
  function buildBackgroundMobileWebhookPayload(rawConfig, hass = null, options = {}) {
    const config = normalizeConfig(rawConfig || {});
    const background = config.background_mobile || {};
    const chunkSize = Math.max(120, Math.min(240, Number(background.chunk_size) || 240));
    const profile = getBackgroundMobileConfigPayload(config, hass);
    if (typeof options.enabled === "boolean") {
      profile.enabled = options.enabled;
    }
    const json = JSON.stringify(profile);
    const chunks = [];
    for (let index = 0; index < json.length; index += chunkSize) {
      chunks.push(json.slice(index, index + chunkSize));
    }
    return {
      version: 2,
      template_version: 3,
      card_version: CARD_VERSION,
      source: CARD_TAG,
      chunk_count: chunks.length,
      max_chunks: BACKGROUND_MOBILE_MAX_CHUNKS,
      over_limit: chunks.length > BACKGROUND_MOBILE_MAX_CHUNKS,
      config_hash: notificationHash(json),
      chunks
    };
  }
  function getBackgroundMobileNativeSignature(rawConfig, hass = null) {
    const config = normalizeConfig(rawConfig || {});
    const profileId = String(config.background_mobile?.profile_id || "default").trim() || "default";
    const profile = getBackgroundMobileConfigPayload(config, hass);
    return {
      profile,
      profileId,
      signature: `${profileId}:${notificationHash(JSON.stringify(profile))}`
    };
  }
  async function syncBackgroundMobileNative(hass, rawConfig, options = {}) {
    const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
    if (!backend || !hass) {
      return { available: false, synced: false, signature: "", transient: false };
    }
    if (options.isCurrent?.() === false) return { available: false, synced: false, signature: "", transient: true };
    const status = await backend.status(hass, { silent: true });
    if (options.isCurrent?.() === false) return { available: false, synced: false, signature: "", transient: true };
    if (!status?.available || !status.capabilities?.includes("notifications_background")) {
      return {
        available: false,
        synced: false,
        signature: "",
        transient: status?.transient === true
      };
    }
    const { profile, profileId, signature } = getBackgroundMobileNativeSignature(rawConfig, hass);
    try {
      if (hass.user?.is_admin) {
        const current2 = await backend.setNotificationProfile(hass, profile, profileId);
        return {
          available: true,
          synced: true,
          signature,
          dismissed: isObject(current2) && Array.isArray(current2.dismissed) ? current2.dismissed : []
        };
      }
      const current = await backend.getNotificationProfile(hass, profileId);
      const currentRecord = isObject(current) ? current : {};
      const activeProfile = isObject(currentRecord.profile) ? currentRecord.profile : {};
      const notify = isObject(activeProfile.notify) ? activeProfile.notify : {};
      const active = activeProfile.enabled === true && notify.enabled === true;
      return {
        available: true,
        synced: active,
        signature: active ? `active:${profileId}` : "",
        dismissed: isObject(current) && Array.isArray(current.dismissed) ? current.dismissed : []
      };
    } catch (error) {
      if (typeof console !== "undefined" && typeof console.warn === "function") {
        console.warn("Nodalia Notifications Card: native background synchronization failed; keeping Engine ownership.", error);
      }
      return { available: true, synced: false, signature: "", transient: true };
    }
  }
  async function setLegacyBackgroundMobileFallback(hass, enabled) {
    const state = hass?.states?.[LEGACY_BACKGROUND_MOBILE_TOGGLE];
    if (!state) {
      return true;
    }
    if (typeof hass?.callService !== "function") {
      return false;
    }
    const desiredState = enabled ? "on" : "off";
    if (String(state.state || "").toLowerCase() === desiredState) {
      return true;
    }
    try {
      await hass.callService(
        "input_boolean",
        enabled ? "turn_on" : "turn_off",
        { entity_id: LEGACY_BACKGROUND_MOBILE_TOGGLE }
      );
      return true;
    } catch (error) {
      if (typeof console !== "undefined" && typeof console.warn === "function") {
        console.warn(
          `Nodalia Notifications Card: could not ${enabled ? "activate" : "pause"} the legacy background package.`,
          error
        );
      }
      return false;
    }
  }
  function pushExternalAlerts(target, alerts = []) {
    if ((target === null || typeof target !== "object") && typeof target !== "function") return false;
    if (!("_ingestRuntimeExternalAlerts" in target) || typeof target._ingestRuntimeExternalAlerts !== "function") return false;
    target._ingestRuntimeExternalAlerts(alerts);
    return true;
  }

  // src/shared/home-assistant-services.ts
  async function requestHassService(host, hass, domain, service, data = {}, target = null) {
    if (hass?.callService) return target !== null ? hass.callService(domain, service, data, target) : hass.callService(domain, service, data);
    const utils2 = window.NodaliaUtils;
    return utils2?.invokeHomeAssistantService?.call(utils2, host, hass, domain, service, data, target);
  }

  // src/cards/notifications/notifications-card.ts
  var notificationRecord = (value) => isObject(value) ? value : {};
  var _lazyNodaliaNotificationsCard;
  function loadNodaliaNotificationsCard() {
    if (_lazyNodaliaNotificationsCard) {
      return _lazyNodaliaNotificationsCard;
    }
    class NodaliaNotificationsCard extends HTMLElement {
      static getStubConfig(hass) {
        const first = (prefix) => Object.keys(hass?.states || {}).find((entityId) => entityId.startsWith(`${prefix}.`)) || "";
        return {
          title: "Notifications",
          calendar_entities: normalizeEntityList([first("calendar")], ["calendar"]),
          weather_entities: normalizeEntityList([first("weather")], ["weather"]),
          fan_entities: normalizeEntityList([first("fan")], ["fan"]),
          vacuum_entities: normalizeEntityList([first("vacuum")], ["vacuum"])
        };
      }
      static getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this._generation = 0;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._contextAdmin = false;
        this._mobileDraining = false;
        this._backgroundSyncInFlight = false;
        this._backgroundSyncQueued = false;
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig({});
        this._hass = null;
        this._expanded = false;
        this._dismissed = /* @__PURE__ */ new Set();
        this._calendarEvents = [];
        this._calendarLoading = false;
        this._calendarError = "";
        this._calendarRefreshTimer = 0;
        this._calendarRefreshInFlight = false;
        this._lastCalendarRefresh = 0;
        this._calendarEventsSignature = "";
        this._weatherForecasts = {};
        this._weatherForecastsSignature = "";
        this._weatherRefreshTimer = 0;
        this._weatherRefreshInFlight = false;
        this._lastWeatherRefresh = 0;
        this._lastDismissedHelperState = "";
        this._mobileSent = /* @__PURE__ */ new Set();
        this._mobileCooldownMap = {};
        this._runtimeExternalAlerts = [];
        this._mobileNotifyTimer = 0;
        this._mobileNotifyQueue = [];
        this._quietHoursWakeTimer = 0;
        this._lastRenderSignature = "";
        this._trackedEntityIdsCache = null;
        this._trackedEntityRevision = null;
        this._trackedEntitiesStamp = "";
        this._trackedEntityIdsLength = 0;
        this._lastNotificationIdsSignature = "";
        this._lastNotifications = [];
        this._backgroundMobileSyncTimer = 0;
        this._pendingBackgroundMobileSync = false;
        this._forceNextBackgroundMobileSync = false;
        this._lastBackgroundMobileSyncSignature = "";
        this._lastBackgroundMobileNativeSignature = "";
        this._lastBackgroundMobileNativeCheckAt = 0;
        this._engineInbox = [];
        this._animateContentOnNextRender = true;
        this._entranceAnimationTimer = 0;
        this._renderPendingAfterEntrance = false;
        this._stackTransition = "";
        this._stackCollapseTimer = 0;
        this._collapsingStack = false;
        this._viewportResizeTimer = 0;
        this._viewVisibilityObserver = null;
        this._hasObservedViewport = false;
        this._wasInViewport = false;
        this._wasHiddenByLayout = false;
        this._lastEntranceReplayAt = 0;
        this._lastRouteKey = "";
        this._onDocVisibility = this._onDocVisibility.bind(this);
        this._onClick = this._onClick.bind(this);
        this._onViewportResize = this._onViewportResize.bind(this);
        this.shadowRoot?.addEventListener("click", this._onClick);
      }
      _isCurrent(generation) {
        return this.isConnected && generation === this._generation;
      }
      _releaseViewWork() {
        this._generation++;
        for (const key of ["_stackCollapseTimer", "_viewportResizeTimer", "_calendarRefreshTimer", "_weatherRefreshTimer", "_mobileNotifyTimer", "_quietHoursWakeTimer", "_backgroundMobileSyncTimer", "_entranceAnimationTimer"]) {
          if (this[key]) window.clearTimeout(this[key]);
          this[key] = 0;
        }
        this._detachViewVisibilityObserver();
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._renderPendingAfterEntrance = false;
        this._collapsingStack = false;
        this._stackTransition = "";
        this._calendarRefreshInFlight = false;
        this._weatherRefreshInFlight = false;
        this._backgroundSyncInFlight = false;
        this._backgroundSyncQueued = false;
        this._mobileDraining = false;
        this._mobileNotifyQueue = [];
      }
      _resetContext() {
        this._releaseViewWork();
        this._expanded = false;
        this._calendarEvents = [];
        this._calendarLoading = false;
        this._calendarError = "";
        this._calendarEventsSignature = "";
        this._lastCalendarRefresh = 0;
        this._weatherForecasts = {};
        this._weatherForecastsSignature = "";
        this._lastWeatherRefresh = 0;
        this._runtimeExternalAlerts = [];
        this._engineInbox = [];
        this._lastNotifications = [];
        this._lastDismissedHelperState = "";
        this._lastBackgroundMobileSyncSignature = "";
        this._lastBackgroundMobileNativeSignature = "";
        this._lastBackgroundMobileNativeCheckAt = 0;
        this._pendingBackgroundMobileSync = false;
        this._forceNextBackgroundMobileSync = false;
        this._lastNotificationIdsSignature = "";
        this._invalidateTrackedEntityStampCache();
        this._lastRenderSignature = "";
        this._loadDismissed();
        this._loadMobileSent();
        this._loadMobileCooldown();
        this.shadowRoot?.replaceChildren();
        if (this.isConnected) this._attachViewVisibilityObserver();
      }
      connectedCallback() {
        if (typeof document !== "undefined") {
          document.addEventListener("visibilitychange", this._onDocVisibility);
        }
        this._attachViewVisibilityObserver();
        this._loadDismissed();
        this._loadMobileSent();
        this._loadMobileCooldown();
        this._syncSharedDismissedFromHass(true);
        this._lastRouteKey = this._getRouteKey();
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
        if (this._hass && this.isConnected) {
          this._renderIfChanged(true);
        }
        this._scheduleBackgroundMobileSync(this._pendingBackgroundMobileSync ? 0 : 320);
        this._refreshCalendarEventsSoon(0);
        this._refreshWeatherForecastsSoon(0);
        this._scheduleQuietHoursWake();
        window.addEventListener("resize", this._onViewportResize, { passive: true });
        window.addEventListener("orientationchange", this._onViewportResize, { passive: true });
      }
      disconnectedCallback() {
        this._releaseViewWork();
        document.removeEventListener("visibilitychange", this._onDocVisibility);
        window.removeEventListener("resize", this._onViewportResize);
        window.removeEventListener("orientationchange", this._onViewportResize);
      }
      _scheduleEntranceAnimationReset(delay) {
        if (this._entranceAnimationTimer) return;
        const safeDelay = clamp(Math.round(Number(delay) || 0), 0, 3e3);
        if (!safeDelay || typeof window === "undefined") {
          this._animateContentOnNextRender = false;
          return;
        }
        const generation = this._generation;
        this._entranceAnimationTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._entranceAnimationTimer = 0;
          if (!this.isConnected) {
            return;
          }
          this._animateContentOnNextRender = false;
          if (this._renderPendingAfterEntrance) {
            this._renderPendingAfterEntrance = false;
            this._renderIfChanged(true);
          }
        }, safeDelay);
      }
      _replayEntranceAnimation(options = {}) {
        const force = options?.force === true;
        const now = Date.now();
        if (!force && now - this._lastEntranceReplayAt < 260) {
          return;
        }
        this._lastEntranceReplayAt = now;
        if (this._entranceAnimationTimer) {
          window.clearTimeout(this._entranceAnimationTimer);
          this._entranceAnimationTimer = 0;
        }
        this._renderPendingAfterEntrance = false;
        this._animateContentOnNextRender = true;
        this._lastNotificationIdsSignature = "";
        this._lastRenderSignature = "";
        if (this._hass && this.isConnected) {
          this._renderIfChanged(true);
        }
      }
      _getRouteKey() {
        if (typeof window === "undefined" || !window.location) {
          return "";
        }
        const { pathname = "", search = "", hash = "" } = window.location;
        return `${pathname}${search}${hash}`;
      }
      _onDocVisibility() {
        if (typeof document === "undefined" || document.visibilityState !== "visible") {
          return;
        }
        this._replayEntranceAnimation();
      }
      _attachViewVisibilityObserver() {
        if (this._viewVisibilityObserver || typeof IntersectionObserver !== "function") {
          return;
        }
        const generation = this._generation;
        const observer = new IntersectionObserver(
          (entries) => {
            if (!this._isCurrent(generation) || this._viewVisibilityObserver !== observer) return;
            if (!this.isConnected) {
              return;
            }
            const visible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio > 0);
            const hadViewportObservation = this._hasObservedViewport;
            this._hasObservedViewport = true;
            if (visible === this._wasInViewport) {
              return;
            }
            this._wasInViewport = visible;
            if (!visible) {
              this._wasHiddenByLayout = entries.some((entry) => {
                const rect = entry.boundingClientRect;
                return rect && rect.width === 0 && rect.height === 0;
              });
              return;
            }
            this._wasHiddenByLayout = false;
            if (!hadViewportObservation) {
              return;
            }
            this._replayEntranceAnimation();
          },
          { threshold: [0, 0.01] }
        );
        this._viewVisibilityObserver = observer;
        observer.observe(this);
      }
      _detachViewVisibilityObserver() {
        if (!this._viewVisibilityObserver) {
          return;
        }
        this._viewVisibilityObserver.disconnect();
        this._viewVisibilityObserver = null;
        this._hasObservedViewport = false;
        this._wasInViewport = false;
        this._wasHiddenByLayout = false;
      }
      _onViewportResize() {
        if (this._viewportResizeTimer) {
          window.clearTimeout(this._viewportResizeTimer);
        }
        const generation = this._generation;
        this._viewportResizeTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._viewportResizeTimer = 0;
          if (!this.isConnected) {
            return;
          }
          const nextSignature = this._getRenderSignature();
          if (nextSignature === this._lastRenderSignature && this.shadowRoot?.firstChild) {
            fireEvent(this, "iron-resize", {});
            return;
          }
          this._lastRenderSignature = "";
          this._renderIfChanged(true);
          fireEvent(this, "iron-resize", {});
        }, 160);
      }
      setConfig(config) {
        this._config = normalizeConfig(config || {});
        this._resetContext();
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._expanded = false;
        this._animateContentOnNextRender = true;
        this._loadDismissed();
        this._loadMobileSent();
        this._loadMobileCooldown();
        this._syncSharedDismissedFromHass(true);
        this._invalidateTrackedEntityStampCache();
        this._lastRenderSignature = "";
        if (this._hass && this.isConnected) {
          this._renderIfChanged(true);
        }
        this._scheduleBackgroundMobileSync(320, { force: true });
        this._refreshCalendarEventsSoon(0);
        this._refreshWeatherForecastsSoon(0);
        this._scheduleQuietHoursWake();
      }
      set hass(hass) {
        const changed = this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== (hass?.user?.id || "") || this._contextAdmin !== Boolean(hass?.user?.is_admin);
        this._hass = hass;
        this._contextConnection = hass?.connection;
        this._contextAuth = hass?.auth;
        this._contextUser = hass?.user?.id || "";
        this._contextAdmin = Boolean(hass?.user?.is_admin);
        if (changed) this._resetContext();
        if (!this.isConnected) {
          return;
        }
        const nextRouteKey = this._getRouteKey();
        if (nextRouteKey && nextRouteKey !== this._lastRouteKey) {
          this._lastRouteKey = nextRouteKey;
          this._replayEntranceAnimation({ force: true });
        }
        this._syncTrackedEntitiesStamp(hass);
        this._syncSharedDismissedFromHass();
        const nextSignature = this._getRenderSignature(hass);
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          const nativeHealthFresh = Boolean(this._lastBackgroundMobileNativeSignature) && Date.now() - this._lastBackgroundMobileNativeCheckAt < BACKGROUND_MOBILE_NATIVE_HEALTH_TTL_MS;
          if (this._pendingBackgroundMobileSync || !nativeHealthFresh) {
            this._scheduleBackgroundMobileSync(this._pendingBackgroundMobileSync ? 0 : 320);
          }
          return;
        }
        this._refreshCalendarEventsSoon();
        this._refreshWeatherForecastsSoon();
        this._lastRenderSignature = nextSignature;
        this._renderIfChanged(true);
        this._scheduleBackgroundMobileSync();
      }
      getCardSize() {
        const count = this._getNotifications().length;
        const hiddenCount = Math.max(0, count - (this._config?.max_visible || 1));
        const collapsedStackDepth = this._expanded ? 0 : Math.min(4, hiddenCount);
        return Math.max(3, Math.min(10, 2 + Math.ceil(Math.min(count, this._expanded ? 5 : 2) * 1.2) + collapsedStackDepth));
      }
      getGridOptions() {
        return {
          columns: "full",
          min_columns: 2,
          min_rows: 2,
          rows: "auto"
        };
      }
      _buildBackgroundMobileWebhookPayload(options = {}) {
        return buildBackgroundMobileWebhookPayload(this._config, this._hass, options);
      }
      _scheduleBackgroundMobileSync(delay = 320, options = {}) {
        const config = this._config?.background_mobile || {};
        if (options.force === true) {
          this._forceNextBackgroundMobileSync = true;
        }
        if (config.enabled !== true || !this._hass || !this.isConnected) {
          this._pendingBackgroundMobileSync = config.enabled === true;
          return;
        }
        this._pendingBackgroundMobileSync = false;
        if (this._backgroundSyncInFlight) {
          this._backgroundSyncQueued = true;
          return;
        }
        if (this._backgroundMobileSyncTimer) {
          window.clearTimeout(this._backgroundMobileSyncTimer);
        }
        const generation = this._generation;
        this._backgroundMobileSyncTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._backgroundMobileSyncTimer = 0;
          void this._syncBackgroundMobileConfig();
        }, Math.max(0, Math.min(3e3, Number(delay) || 0)));
      }
      async _syncBackgroundMobileConfig() {
        const generation = this._generation;
        const hass = this._hass;
        const config = this._config;
        if (!hass || !this._isCurrent(generation)) return false;
        if (this._backgroundSyncInFlight) {
          this._backgroundSyncQueued = true;
          return false;
        }
        this._backgroundSyncInFlight = true;
        try {
          const webhookId = String(config?.background_mobile?.webhook || "").trim();
          if (config?.background_mobile?.enabled !== true || !this.isConnected) {
            return false;
          }
          const expectedNative = getBackgroundMobileNativeSignature(config, hass);
          const previousNative = String(this._lastBackgroundMobileNativeSignature || "");
          const force = this._forceNextBackgroundMobileSync === true;
          this._forceNextBackgroundMobileSync = false;
          const nativeRecentlyChecked = Date.now() - this._lastBackgroundMobileNativeCheckAt < BACKGROUND_MOBILE_NATIVE_HEALTH_TTL_MS;
          if (!force && nativeRecentlyChecked && (previousNative === expectedNative.signature || previousNative === `active:${expectedNative.profileId}`)) {
            const helperStandby = await setLegacyBackgroundMobileFallback(hass, false);
            if (!this._isCurrent(generation)) return false;
            const webhookStandby = webhookId ? await this._syncLegacyBackgroundMobileFallback(webhookId, false) : true;
            if (!this._isCurrent(generation)) return false;
            const legacyStandby = helperStandby && webhookStandby;
            this._pendingBackgroundMobileSync = !legacyStandby;
            return true;
          }
          this._lastBackgroundMobileNativeCheckAt = Date.now();
          const native = await syncBackgroundMobileNative(hass, config, { isCurrent: () => this._isCurrent(generation) });
          if (!this._isCurrent(generation)) return false;
          if (native.synced) {
            const dismissalsChanged = this._mergeNativeDismissed(native.dismissed);
            this._lastBackgroundMobileNativeSignature = native.signature;
            const helperStandby = await setLegacyBackgroundMobileFallback(hass, false);
            if (!this._isCurrent(generation)) return false;
            const webhookStandby = webhookId ? await this._syncLegacyBackgroundMobileFallback(webhookId, false, force) : true;
            if (!this._isCurrent(generation)) return false;
            const legacyStandby = helperStandby && webhookStandby;
            this._pendingBackgroundMobileSync = !legacyStandby;
            void this._loadEngineInbox();
            if (dismissalsChanged) {
              this._renderIfChanged(true);
            }
            return true;
          }
          if (native.transient === true || native.available === true) {
            if (!this._isCurrent(generation)) return false;
            this._pendingBackgroundMobileSync = true;
            return false;
          }
          this._lastBackgroundMobileNativeSignature = "";
          if (!webhookId) {
            await setLegacyBackgroundMobileFallback(hass, true);
            if (!this._isCurrent(generation)) return false;
            this._pendingBackgroundMobileSync = true;
            return false;
          }
          if (config?.security?.allow_webhooks_for_non_admin === false && !hass?.user?.is_admin) {
            if (typeof console !== "undefined" && typeof console.warn === "function") {
              console.warn("Nodalia Notifications Card: background mobile sync webhook blocked for non-admin user (security.allow_webhooks_for_non_admin=false).");
            }
            await setLegacyBackgroundMobileFallback(hass, true);
            return false;
          }
          const payload = buildBackgroundMobileWebhookPayload(config, hass, { enabled: true });
          if (backgroundMobilePayloadOverLimit(payload)) {
            if (typeof console !== "undefined" && typeof console.warn === "function") {
              console.warn(
                `Nodalia Notifications Card: background mobile config exceeds ${BACKGROUND_MOBILE_MAX_CHUNKS} chunks (${payload.chunk_count}); sync skipped.`
              );
            }
            this._lastBackgroundMobileSyncSignature = "";
            if (!this._isCurrent(generation)) return false;
            this._pendingBackgroundMobileSync = true;
            await setLegacyBackgroundMobileFallback(hass, true);
            return false;
          }
          const signature = `${webhookId}:${payload.config_hash}:${payload.chunk_count}`;
          if (!force && signature === this._lastBackgroundMobileSyncSignature) {
            await setLegacyBackgroundMobileFallback(hass, true);
            return true;
          }
          const post = typeof window !== "undefined" && window.NodaliaUtils?.postHomeAssistantWebhook;
          if (typeof post !== "function") {
            if (!this._isCurrent(generation)) return false;
            this._pendingBackgroundMobileSync = true;
            return false;
          }
          try {
            const ok = Boolean(await post(webhookId, payload, hass));
            if (!this._isCurrent(generation)) return false;
            if (ok) {
              this._lastBackgroundMobileSyncSignature = signature;
              this._pendingBackgroundMobileSync = false;
              await setLegacyBackgroundMobileFallback(hass, true);
            } else {
              if (!this._isCurrent(generation)) return false;
              this._pendingBackgroundMobileSync = true;
            }
            return ok;
          } catch (_error) {
            if (!this._isCurrent(generation)) return false;
            this._pendingBackgroundMobileSync = true;
            return false;
          }
        } catch {
          return false;
        } finally {
          if (this._isCurrent(generation)) {
            this._backgroundSyncInFlight = false;
            if (this._backgroundSyncQueued) {
              this._backgroundSyncQueued = false;
              this._scheduleBackgroundMobileSync(320);
            }
          }
        }
      }
      async _syncLegacyBackgroundMobileFallback(webhookId, enabled, force = false) {
        const hass = this._hass;
        const config = this._config;
        const generation = this._generation;
        if (!this._isCurrent(generation)) return false;
        if (this._config?.security?.allow_webhooks_for_non_admin === false && !hass?.user?.is_admin) {
          return false;
        }
        const payload = buildBackgroundMobileWebhookPayload(config, hass, { enabled });
        if (backgroundMobilePayloadOverLimit(payload)) {
          return false;
        }
        const signature = `${webhookId}:${payload.config_hash}:${payload.chunk_count}`;
        if (!force && signature === this._lastBackgroundMobileSyncSignature) {
          return true;
        }
        const post = typeof window !== "undefined" && window.NodaliaUtils?.postHomeAssistantWebhook;
        if (typeof post !== "function") {
          return false;
        }
        try {
          const ok = Boolean(await post(webhookId, payload, hass));
          if (!this._isCurrent(generation)) return false;
          if (ok) {
            this._lastBackgroundMobileSyncSignature = signature;
          }
          return ok;
        } catch (_error) {
          return false;
        }
      }
      /**
       * Pulls the Engine inbox after a successful background sync so dismissals recorded on other
       * devices are reflected here. The Engine remains the authority for delivered-alert history.
       */
      async _loadEngineInbox() {
        const backend = window.NodaliaBackend;
        const hass = this._hass;
        const generation = this._generation;
        if (!backend || typeof backend.listNotificationInbox !== "function" || !hass || !this._isCurrent(generation)) return false;
        const profileId = backend.notificationProfileId(this._config);
        try {
          const status = await backend.status(hass, { silent: true });
          if (!this._isCurrent(generation) || !backend.hasCapability(status, "notifications_inbox")) return false;
          const result = await backend.listNotificationInbox(hass, profileId);
          if (!this._isCurrent(generation)) return false;
          const rawInbox = notificationRecord(result).inbox;
          const inbox = Array.isArray(rawInbox) ? rawInbox.filter((item) => isObject(item)) : [];
          this._engineInbox = inbox;
          if (this._mergeNativeDismissed(inbox.filter((entry) => entry.dismissed === true).map((entry) => String(entry.alert_id || entry.id || "")).filter(Boolean))) this._renderIfChanged(true);
          return true;
        } catch {
          return false;
        }
      }
      _getStorageKey() {
        const prefix = this._config.storage_key || STORAGE_KEY;
        const server = this._hass?.hassUrl?.("") || (typeof window !== "undefined" ? window.location?.origin : "") || "local";
        const user = this._hass?.user?.id || "anonymous";
        return `${prefix}:${encodeURIComponent(server)}:${encodeURIComponent(user)}`;
      }
      _getMobileStorageKey() {
        return `${this._getStorageKey()}:mobile_sent`;
      }
      _dismissKey(id) {
        return notificationHash(id);
      }
      _nativeDismissalIds(id) {
        const raw = String(id || "").trim();
        if (!raw) {
          return [];
        }
        const result = [raw];
        const comfort = raw.match(/^comfort:(hot|cold):(?:climate:)?([^:]+)/);
        if (comfort) {
          result.push(`${comfort[1]}:${comfort[2]}`);
        }
        const humidity = raw.match(/^humidity:([^:]+):(high|low)(?:$|:)/);
        if (humidity) {
          result.push(`humidity_${humidity[2]}:${humidity[1]}`);
        }
        const match = raw.match(
          /^(hot|cold|humidity_high|humidity_low|battery_low|humidifier_fill_low|humidifier_fill_full|ink_low|door|window|motion|vacuum|rain|media_absence|outdoor_hot|outdoor_cold):([^:]+)(?::|$)/
        );
        if (match) {
          result.push(`${match[1]}:${match[2]}`);
        }
        return [...new Set(result)];
      }
      _mergeNativeDismissed(tokens) {
        if (!Array.isArray(tokens) || !tokens.length) {
          return false;
        }
        let changed = false;
        tokens.forEach((token) => {
          const value = String(token || "").trim();
          if (value && !this._dismissed.has(value)) {
            this._dismissed.add(value);
            changed = true;
          }
        });
        if (changed && typeof localStorage !== "undefined") {
          try {
            localStorage.setItem(this._getStorageKey(), JSON.stringify([...this._dismissed].slice(-250)));
          } catch (_error) {
          }
        }
        return changed;
      }
      _saveNativeDismissed(ids) {
        const backend = window.NodaliaBackend;
        const hass = this._hass;
        const generation = this._generation;
        if (!backend || !hass) return;
        const profileId = backend.notificationProfileId(this._config);
        const tokens = [...new Set((Array.isArray(ids) ? ids : [ids]).flatMap((id) => this._nativeDismissalIds(id)))];
        void backend.status(hass, { silent: true }).then((status) => {
          if (!this._isCurrent(generation) || !backend.hasCapability(status, "notifications_shared_dismissals")) return;
          return Promise.all(tokens.map((id) => backend.dismissNotification(hass, id, profileId)));
        }).catch(() => {
        });
      }
      _parseDismissedTokens(value) {
        const raw = String(value || "").trim();
        if (!raw) {
          return [];
        }
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            return parsed.map((item) => String(item || "").trim()).filter(Boolean);
          }
        } catch (_error) {
        }
        const body = raw.startsWith("v1:") ? raw.slice(3) : raw;
        return body.split(/[|,\n]/).map((item) => String(item || "").trim()).filter(Boolean);
      }
      _loadDismissed() {
        if (typeof localStorage === "undefined") {
          this._dismissed = /* @__PURE__ */ new Set();
          return;
        }
        try {
          const raw = JSON.parse(localStorage.getItem(this._getStorageKey()) || "[]");
          this._dismissed = new Set(Array.isArray(raw) ? raw.map(String) : []);
        } catch (_error) {
          this._dismissed = /* @__PURE__ */ new Set();
        }
      }
      _loadMobileSent() {
        if (typeof localStorage === "undefined") {
          this._mobileSent = /* @__PURE__ */ new Set();
          return;
        }
        try {
          const raw = JSON.parse(localStorage.getItem(this._getMobileStorageKey()) || "[]");
          this._mobileSent = new Set(Array.isArray(raw) ? raw.map(String) : []);
        } catch (_error) {
          this._mobileSent = /* @__PURE__ */ new Set();
        }
      }
      _saveDismissed() {
        if (typeof localStorage === "undefined") {
          this._saveSharedDismissed();
          return;
        }
        try {
          localStorage.setItem(this._getStorageKey(), JSON.stringify([...this._dismissed].slice(-250)));
        } catch (_error) {
        }
        this._saveSharedDismissed();
      }
      _saveMobileSent() {
        if (typeof localStorage === "undefined") {
          return;
        }
        try {
          localStorage.setItem(this._getMobileStorageKey(), JSON.stringify([...this._mobileSent].slice(-180)));
        } catch (_error) {
        }
      }
      _getMobileCooldownStorageKey() {
        return `${this._getStorageKey()}:${MOBILE_COOLDOWN_STORAGE_KEY}`;
      }
      _loadMobileCooldown() {
        if (typeof localStorage === "undefined") {
          this._mobileCooldownMap = {};
          return;
        }
        try {
          const raw = JSON.parse(localStorage.getItem(this._getMobileCooldownStorageKey()) || "{}");
          this._mobileCooldownMap = isObject(raw) ? raw : {};
        } catch (_error) {
          this._mobileCooldownMap = {};
        }
      }
      _saveMobileCooldown() {
        if (typeof localStorage === "undefined") {
          return;
        }
        try {
          const entries = Object.entries(this._mobileCooldownMap || {}).sort((left, right) => Number(right[1]) - Number(left[1])).slice(0, 240);
          this._mobileCooldownMap = Object.fromEntries(entries);
          localStorage.setItem(this._getMobileCooldownStorageKey(), JSON.stringify(this._mobileCooldownMap));
        } catch (_error) {
        }
      }
      _isMobileCooldownActive(item) {
        const mobileCfg = this._config?.mobile_notifications || {};
        const cooldownMinutes = Math.max(0, Number(mobileCfg.cooldown_minutes) || 0);
        if (!cooldownMinutes) {
          return false;
        }
        const windowMs = cooldownMinutes * 60 * 1e3;
        const now = Date.now();
        const keys = [buildMobileAlertIdentity(item)];
        if (mobileCfg.group_similar === true) {
          keys.push(buildMobileGroupIdentity(item));
        }
        return keys.some((key) => {
          const timestamp = Number(this._mobileCooldownMap?.[key]);
          return Number.isFinite(timestamp) && now - timestamp < windowMs;
        });
      }
      _recordMobileCooldown(item) {
        const mobileCfg = this._config?.mobile_notifications || {};
        const cooldownMinutes = Math.max(0, Number(mobileCfg.cooldown_minutes) || 0);
        if (!cooldownMinutes || !item) {
          return;
        }
        const now = Date.now();
        const keys = [buildMobileAlertIdentity(item)];
        if (mobileCfg.group_similar === true) {
          keys.push(buildMobileGroupIdentity(item));
        }
        keys.forEach((key) => {
          if (key) {
            this._mobileCooldownMap[key] = now;
          }
        });
        this._saveMobileCooldown();
      }
      _resolveMobileDeliveryForItem(item) {
        const mobileCfg = this._config?.mobile_notifications || {};
        const targets = [
          ...Array.isArray(mobileCfg.entities) ? mobileCfg.entities : [],
          ...Array.isArray(mobileCfg.services) ? mobileCfg.services : []
        ];
        return resolveMobileDeliveryState({
          alertPolicy: item?.mobilePolicy,
          defaultPolicy: mobileCfg.default_policy,
          globalMobileEnabled: mobileCfg.enabled === true,
          minSeverity: mobileCfg.min_severity,
          alertSeverity: item?.severity,
          backgroundMobileEnabled: this._config?.background_mobile?.enabled === true,
          notifyTargetsConfigured: targets.length > 0,
          mobileContext: this._config?.mobile_context,
          quietHours: this._config?.mobile_context?.quiet_hours,
          presenceOccupancy: resolvePresenceOccupancy(this._hass, this._config?.presence_entity),
          cooldownActive: this._isMobileCooldownActive(item),
          now: /* @__PURE__ */ new Date()
        });
      }
      _enrichMobileDelivery(item) {
        const mobileDeliveryState = this._resolveMobileDeliveryForItem(item);
        return {
          ...item,
          mobileDeliveryState,
          mobilePolicy: normalizeMobilePolicy(item?.mobilePolicy ?? "auto")
        };
      }
      static pushExternalAlerts(target, alerts = []) {
        return pushExternalAlerts(target, alerts);
      }
      _ingestRuntimeExternalAlerts(alerts = []) {
        this._runtimeExternalAlerts = normalizeExternalAlerts(alerts);
        this._renderIfChanged(true);
      }
      _syncSharedDismissedFromHass(force = false) {
        const entityId = this._config.dismissed_entity;
        if (!entityId || !this._hass) {
          return false;
        }
        const rawState = String(this._hass.states?.[entityId]?.state || "").trim();
        if (!force && rawState === this._lastDismissedHelperState) {
          return false;
        }
        this._lastDismissedHelperState = rawState;
        const tokens = this._parseDismissedTokens(rawState);
        if (!tokens.length) {
          return false;
        }
        let changed = false;
        tokens.forEach((token) => {
          if (!this._dismissed.has(token)) {
            this._dismissed.add(token);
            changed = true;
          }
        });
        if (changed && typeof localStorage !== "undefined") {
          try {
            localStorage.setItem(this._getStorageKey(), JSON.stringify([...this._dismissed].slice(-250)));
          } catch (_error) {
          }
        }
        return changed;
      }
      _saveSharedDismissed() {
        const entityId = this._config.dismissed_entity;
        const hass = this._hass;
        const generation = this._generation;
        if (!entityId || !hass?.callService) return;
        const hashes = [...new Set([...this._dismissed].map((id) => id.includes(":") ? this._dismissKey(id) : id).filter(Boolean))].slice(-30);
        const value = hashes.length ? `v1:${hashes.join("|")}` : "";
        if (value === this._lastDismissedHelperState) return;
        this._lastDismissedHelperState = value;
        void Promise.resolve().then(() => this._isCurrent(generation) ? hass.callService?.("input_text", "set_value", { entity_id: entityId, value }) : void 0).catch(() => {
        });
      }
      _calendarDismissalsHydrated() {
        return !this._config.calendar_entities.length || this._lastCalendarRefresh > 0;
      }
      _weatherDismissalsHydrated() {
        return !this._config.weather_entities.length || this._lastWeatherRefresh > 0;
      }
      _canPruneDismissedToken(id) {
        const text = String(id || "");
        if (!text) {
          return true;
        }
        if (!text.includes(":")) {
          return this._calendarDismissalsHydrated() && this._weatherDismissalsHydrated();
        }
        if (text.startsWith("calendar:")) {
          return this._calendarDismissalsHydrated();
        }
        if (text.startsWith("weather:")) {
          return this._weatherDismissalsHydrated();
        }
        return true;
      }
      _pruneDismissed(currentIds) {
        const keep = new Set(currentIds);
        currentIds.forEach((id) => {
          keep.add(this._dismissKey(id));
          this._nativeDismissalIds(id).forEach((nativeId) => keep.add(nativeId));
        });
        let changed = false;
        this._dismissed.forEach((id) => {
          if (!this._canPruneDismissedToken(id)) {
            return;
          }
          if (!keep.has(id)) {
            this._dismissed.delete(id);
            changed = true;
          }
        });
        if (changed) {
          this._saveDismissed();
        }
      }
      _isDismissed(item) {
        if (!item?.id) {
          return false;
        }
        return this._dismissed.has(item.id) || this._dismissed.has(this._dismissKey(item.id)) || this._nativeDismissalIds(item.id).some((id) => this._dismissed.has(id));
      }
      _refreshCalendarEventsSoon(delay = null) {
        if (!this.isConnected || !this._hass || !this._config.calendar_entities.length || this._calendarRefreshInFlight) return;
        if (this._calendarRefreshTimer && delay === null) return;
        const generation = this._generation;
        const now = /* @__PURE__ */ new Date();
        const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
        const intervalMs = this._config.refresh_interval * 1e3;
        const nextDelay = delay === null ? Math.min(Math.max(0, intervalMs - (Date.now() - this._lastCalendarRefresh)), Math.max(0, midnight - Date.now() + 50)) : Math.max(0, delay);
        if (this._calendarRefreshTimer) window.clearTimeout(this._calendarRefreshTimer);
        this._calendarRefreshTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._calendarRefreshTimer = 0;
          void this._refreshCalendarEvents();
        }, nextDelay);
      }
      async _refreshCalendarEvents() {
        const hass = this._hass;
        const generation = this._generation;
        const config = this._config;
        if (!hass || !config.calendar_entities.length || this._calendarRefreshInFlight || !this._isCurrent(generation)) return;
        if (this._calendarRefreshTimer) window.clearTimeout(this._calendarRefreshTimer);
        this._calendarRefreshTimer = 0;
        if (!hass.callApi) {
          this._calendarEvents = [];
          this._rebuildCalendarEventsSignature();
          this._calendarError = this._text("messages.calendarQueryFailed", "Could not query calendars.");
          this._renderIfChanged(true);
          return;
        }
        const query = hass.callApi.bind(hass);
        this._calendarRefreshInFlight = true;
        this._calendarLoading = true;
        this._renderIfChanged(true);
        const now = /* @__PURE__ */ new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const events = [];
        try {
          for (const entityId of config.calendar_entities) {
            if (!this._isCurrent(generation)) return;
            const path = `calendars/${encodeURIComponent(entityId)}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
            const raw = await query("GET", path);
            if (!this._isCurrent(generation)) return;
            normalizeCalendarFetchResult(raw).forEach((event) => events.push({ ...event, _entity: entityId }));
          }
          events.sort((a, b) => (calendarEventDate(a.start)?.getTime() ?? 0) - (calendarEventDate(b.start)?.getTime() ?? 0));
          this._calendarEvents = events;
          this._calendarError = "";
        } catch {
          if (!this._isCurrent(generation)) return;
          this._calendarEvents = [];
          this._calendarError = this._text("messages.calendarTodayLoadFailed", "Could not load today's calendar events.");
        } finally {
          if (this._isCurrent(generation)) {
            if (Date.now() >= end.getTime()) {
              this._calendarEvents = [];
              this._calendarError = "";
              this._lastCalendarRefresh = 0;
            } else this._lastCalendarRefresh = Date.now();
            this._rebuildCalendarEventsSignature();
            this._calendarLoading = false;
            this._calendarRefreshInFlight = false;
            this._renderIfChanged(true);
            this._refreshCalendarEventsSoon();
          }
        }
      }
      _refreshWeatherForecastsSoon(delay = null) {
        if (!this.isConnected || !this._hass || !this._config.weather_entities.length || this._weatherRefreshInFlight) return;
        if (this._weatherRefreshTimer && delay === null) return;
        const generation = this._generation;
        const intervalMs = Math.max(this._config.refresh_interval * 1e3, 10 * 60 * 1e3);
        const nextDelay = delay === null ? Math.max(0, intervalMs - (Date.now() - this._lastWeatherRefresh)) : Math.max(0, delay);
        if (this._weatherRefreshTimer) window.clearTimeout(this._weatherRefreshTimer);
        this._weatherRefreshTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._weatherRefreshTimer = 0;
          void this._refreshWeatherForecasts();
        }, nextDelay);
      }
      async _refreshWeatherForecasts() {
        const hass = this._hass;
        const config = this._config;
        const generation = this._generation;
        if (!hass || !config.weather_entities.length || this._weatherRefreshInFlight || !this._isCurrent(generation)) return;
        if (this._weatherRefreshTimer) window.clearTimeout(this._weatherRefreshTimer);
        this._weatherRefreshTimer = 0;
        this._weatherRefreshInFlight = true;
        const next = {};
        try {
          for (const entityId of config.weather_entities) {
            for (const forecastType of ["hourly", "daily"]) {
              if (!this._isCurrent(generation)) return;
              try {
                const response = hass.callWS ? await hass.callWS({ type: "call_service", domain: "weather", service: "get_forecasts", service_data: { type: forecastType }, target: { entity_id: entityId }, return_response: true }) : hass.callService ? await hass.callService("weather", "get_forecasts", { type: forecastType }, { entity_id: entityId }, false, true) : null;
                if (!this._isCurrent(generation)) return;
                const root = notificationRecord(response);
                const data = isObject(root.response) ? root.response : root;
                const row = notificationRecord(data[entityId]);
                if (Array.isArray(row.forecast)) {
                  next[entityId] = normalizeWeatherForecastResult(row.forecast, entityId);
                  break;
                }
              } catch {
                if (!this._isCurrent(generation)) return;
              }
            }
            if (!this._isCurrent(generation)) return;
            if (next[entityId] === void 0) next[entityId] = normalizeWeatherForecastResult(hass.states[entityId]?.attributes.forecast, entityId);
          }
          this._weatherForecasts = next;
          this._lastWeatherRefresh = Date.now();
          this._rebuildWeatherForecastsSignature();
        } finally {
          if (this._isCurrent(generation)) {
            this._weatherRefreshInFlight = false;
            this._renderIfChanged(true);
            this._refreshWeatherForecastsSoon();
          }
        }
      }
      _getRawNotifications() {
        const items = [];
        const hass = this._hass;
        const now = /* @__PURE__ */ new Date();
        const add = (item) => {
          if (!item?.id || !item.title) {
            return;
          }
          const severity = normalizeSeverity(item.severity || "info");
          items.push({
            action: null,
            createdAt: Date.now(),
            icon: "mdi:bell-outline",
            message: "",
            source: "",
            ...item,
            severity
          });
        };
        this._calendarEvents.forEach((event) => {
          const start = calendarEventDate(event.start);
          const end = calendarEventDate(event.end) || start;
          if (!start || !isSameLocalDay(start, now) || end && end.getTime() < now.getTime()) {
            return;
          }
          const summary = String(event.summary || event.title || this._text("fallbackEvent", "Event")).trim();
          const allDay = String(notificationRecord(event.start).date || "").length > 0 || typeof event.start === "string" && event.start.length <= 10;
          const timeText = allDay ? this._text("allDay", "All day") : formatTime(start);
          const startsSoon = !allDay && start.getTime() - now.getTime() <= 90 * 60 * 1e3 && start.getTime() >= now.getTime();
          const eventKey = `${event._entity || ""}|${event.uid || event.id || ""}|${start.toISOString()}|${summary}`;
          add({
            id: `calendar:${event._entity}:${notificationHash(`${summary}|${start.toISOString()}`)}`,
            title: startsSoon ? this._smartTitle("calendar", "titles.calendarSoon", "Event soon", { source: friendlyName(hass, event._entity), time: timeText, value: summary }, event._entity) : this._smartTitle("calendar", "titles.calendarToday", "Event due today", { source: friendlyName(hass, event._entity), time: timeText, value: summary }, event._entity),
            message: this._smartMessage("calendar", "", `${timeText} · ${summary}`, { source: friendlyName(hass, event._entity), time: timeText, value: summary }, event._entity),
            icon: "mdi:calendar-clock",
            severity: startsSoon ? "warning" : "info",
            source: friendlyName(hass, event._entity),
            entity: event._entity,
            tintColor: this._smartTint("calendar", event._entity),
            mobilePolicy: this._smartMobilePolicyForKind("calendar", event._entity),
            createdAt: start.getTime(),
            action: this._smartAction("calendar", {
              label: this._text("actions.openCalendar", "Open calendar"),
              type: "calendar-popup",
              entity: event._entity,
              date: start.toISOString(),
              eventKey
            }, "", event._entity)
          });
        });
        if (this._calendarError) {
          add({
            id: `calendar:error:${notificationHash(this._calendarError)}`,
            title: this._text("titles.calendarUnavailable", "Calendar unavailable"),
            message: this._calendarError,
            icon: "mdi:calendar-alert",
            severity: "warning",
            createdAt: Date.now()
          });
        }
        this._config.vacuum_entities.forEach((entityId) => {
          const state = hass?.states?.[entityId];
          const value = String(state?.state || "").toLowerCase();
          if (!state) {
            return;
          }
          const name = friendlyName(hass, entityId);
          const errorState = this._getVacuumErrorState(entityId);
          const errorValue = this._getVacuumErrorValue(errorState);
          const errorLabel = this._translateVacuumError(errorValue);
          if (errorLabel || ["error", "unavailable"].includes(value)) {
            const displayState = errorLabel || this._translateVacuumState(value, state.state);
            add({
              id: `vacuum:${entityId}:${errorValue || value}`,
              title: this._smartTitle("vacuum", "titles.vacuumAttention", "Robot needs attention", { source: name, name, state: displayState }, entityId),
              message: this._smartMessage("vacuum", "messages.vacuumAttention", "{name} is in state {state}.", { source: name, name, state: displayState }, entityId),
              icon: "mdi:robot-vacuum-alert",
              severity: "critical",
              source: name,
              entity: entityId,
              tintColor: this._smartTint("vacuum", entityId),
              mobilePolicy: this._smartMobilePolicyForKind("vacuum", entityId),
              createdAt: Date.parse(state.last_changed || "") || Date.now(),
              action: this._smartAction("vacuum", { label: this._text("actions.viewRobot", "View robot"), type: "more-info", entity: entityId }, "", entityId)
            });
          } else if (["paused", "idle"].includes(value)) {
            const stateLabel = this._translateVacuumState(value, state.state);
            add({
              id: `vacuum:${entityId}:${value}`,
              title: this._smartTitle("vacuum", "titles.vacuumPaused", "Robot paused", { source: name, name, state: stateLabel }, entityId),
              message: this._smartMessage("vacuum", "messages.vacuumPaused", "{name} is paused or waiting.", { source: name, name, state: stateLabel }, entityId),
              icon: "mdi:pause-circle-outline",
              severity: "warning",
              source: name,
              entity: entityId,
              tintColor: this._smartTint("vacuum", entityId),
              mobilePolicy: this._smartMobilePolicyForKind("vacuum", entityId),
              createdAt: Date.parse(state.last_changed || "") || Date.now(),
              action: this._smartAction("vacuum", { label: this._text("actions.continue", "Continue"), type: "service", service: "vacuum.start", entity: entityId, internal: true }, "", entityId)
            });
          } else if (["cleaning", "returning"].includes(value)) {
            const stateLabel = this._translateVacuumState(value, state.state);
            add({
              id: `vacuum:${entityId}:${value}`,
              title: value === "cleaning" ? this._smartTitle("vacuum", "titles.cleaningStarted", "Cleaning started", { source: name, name, state: stateLabel }, entityId) : this._smartTitle("vacuum", "titles.returningDock", "Robot returning to dock", { source: name, name, state: stateLabel }, entityId),
              message: this._smartMessage("vacuum", "messages.vacuumState", "{name}: {state}.", { source: name, name, state: stateLabel }, entityId),
              icon: value === "cleaning" ? "mdi:robot-vacuum" : "mdi:home-import-outline",
              severity: "info",
              source: name,
              entity: entityId,
              tintColor: this._smartTint("vacuum", entityId),
              mobilePolicy: this._smartMobilePolicyForKind("vacuum", entityId),
              createdAt: Date.parse(state.last_changed || "") || Date.now(),
              action: this._smartAction("vacuum", { label: this._text("actions.viewRobot", "View robot"), type: "more-info", entity: entityId }, "", entityId)
            });
          }
        });
        this._config.motion_entities.forEach((entityId) => {
          const state = hass?.states?.[entityId];
          if (state && stateIsOn(state)) {
            const sourceName = friendlyName(hass, entityId);
            add({
              id: `motion:${entityId}:${state.state}`,
              title: this._smartTitle("motion", "titles.motionDetected", "Motion detected", { source: sourceName }, entityId),
              message: this._smartMessage("motion", "", sourceName, { source: sourceName }, entityId),
              icon: "mdi:motion-sensor",
              severity: "info",
              source: sourceName,
              entity: entityId,
              tintColor: this._smartTint("motion", entityId),
              mobilePolicy: this._smartMobilePolicyForKind("motion", entityId),
              createdAt: Date.parse(state.last_changed || "") || Date.now(),
              action: this._smartAction("motion", { label: this._text("actions.viewSensor", "View sensor"), type: "more-info", entity: entityId }, "", entityId)
            });
          }
        });
        const openings = [
          ["door", this._config.door_entities, "titles.doorOpen", "Door open", "mdi:door-open"],
          ["window", this._config.window_entities, "titles.windowOpen", "Window open", "mdi:window-open-variant"]
        ];
        openings.forEach(([kind, entities, titleKey, fallbackTitle, icon]) => {
          entities.forEach((entityId) => {
            const state = hass?.states?.[entityId];
            if (state && stateIsOn(state)) {
              const sourceName = friendlyName(hass, entityId);
              add({
                id: `${kind}:${entityId}:${state.state}`,
                title: this._smartTitle(kind, titleKey, fallbackTitle, { source: sourceName }, entityId),
                message: this._smartMessage(kind, "", sourceName, { source: sourceName }, entityId),
                icon,
                severity: "warning",
                source: sourceName,
                entity: entityId,
                tintColor: this._smartTint(kind, entityId),
                mobilePolicy: this._smartMobilePolicyForKind(kind, entityId),
                createdAt: Date.parse(state.last_changed || "") || Date.now(),
                action: this._smartAction(kind, { label: this._text("actions.viewSensor", "View sensor"), type: "more-info", entity: entityId }, "", entityId)
              });
            }
          });
        });
        this._buildComfortNotifications(add);
        this._buildMediaPlayerPresenceNotifications(add);
        this._buildWeatherNotifications(add);
        this._buildLevelNotifications(add);
        this._buildCustomNotifications(add);
        this._buildExternalNotifications(add);
        return items.map((item) => this._enrichMobileDelivery(item)).sort((left, right) => {
          const severityScore = { critical: 4, warning: 3, success: 2, info: 1 };
          return (Number(right.createdAt) || 0) - (Number(left.createdAt) || 0) || (severityScore[right.severity] || 0) - (severityScore[left.severity] || 0) || String(right.id).localeCompare(String(left.id));
        });
      }
      _buildComfortNotifications(add) {
        if (!this._config.smart_recommendations || !this._hass) {
          return;
        }
        const hass = this._hass;
        const tempSources = [
          ...this._config.temperature_entities.map((entityId) => ({
            entityId,
            state: hass.states?.[entityId],
            value: numericState(hass.states?.[entityId]),
            unit: hass.states?.[entityId]?.attributes?.unit_of_measurement || "°"
          }))
        ].filter((item) => Boolean(item.state) && item.value !== null);
        const hotCandidates = tempSources.filter((item) => item.value >= this._config.thresholds.hot_temperature).filter((item) => this._presenceAllowsComfortNotification(item.entityId)).map((item) => ({ ...item, fanTarget: this._getFanTargetForSource(item.entityId) })).filter((item) => item.fanTarget).sort((left, right) => right.value - left.value);
        const hottest = hotCandidates[0] || [...tempSources].filter((item) => item.value >= this._config.thresholds.hot_temperature).filter((item) => this._presenceAllowsComfortNotification(item.entityId)).sort((left, right) => right.value - left.value).map((item) => ({ ...item, fanTarget: null }))[0];
        const coolingClimateTarget = hottest && hottest.value >= this._config.thresholds.hot_temperature ? this._getClimateTargetForSource(hottest.entityId, "cool") : null;
        const coldest = [...tempSources].sort((left, right) => left.value - right.value)[0];
        const heatingClimateTarget = coldest && coldest.value <= this._config.thresholds.cold_temperature ? this._getClimateTargetForSource(coldest.entityId, "heat") : null;
        if (hottest && hottest.value >= this._config.thresholds.hot_temperature && hottest.fanTarget) {
          const sourceName = friendlyName(this._hass, hottest.entityId);
          const fanName = friendlyName(this._hass, hottest.fanTarget);
          add({
            id: `comfort:hot:${hottest.entityId}:${hottest.fanTarget}:${Math.floor(hottest.value)}`,
            title: this._smartTitle("hot", "titles.hot", "Hot inside", { source: sourceName, value: formatNumber(hottest.value, hottest.unit), fan: fanName }, hottest.entityId),
            message: this._smartMessage("hot", "messages.hot", "{source} reads {value}. You can turn on {fan}.", {
              source: sourceName,
              value: formatNumber(hottest.value, hottest.unit),
              fan: fanName
            }, hottest.entityId),
            icon: "mdi:fan",
            severity: "warning",
            source: sourceName,
            entity: hottest.entityId,
            tintColor: this._smartTint("hot", hottest.entityId),
            mobilePolicy: this._smartMobilePolicyForKind("hot", hottest.entityId),
            createdAt: Date.parse(hottest.state.last_changed || "") || Date.now(),
            action: this._smartAction("hot", { label: this._text("actions.turnOnFan", "Turn on fan"), type: "service", service: "fan.turn_on", entity: hottest.fanTarget, internal: true }, "", hottest.entityId)
          });
        } else if (hottest && hottest.value >= this._config.thresholds.hot_temperature && coolingClimateTarget) {
          const sourceName = friendlyName(this._hass, hottest.entityId);
          const climateName = friendlyName(this._hass, coolingClimateTarget);
          add({
            id: `comfort:hot:climate:${hottest.entityId}:${coolingClimateTarget}:${Math.floor(hottest.value)}`,
            title: this._smartTitle("hot", "titles.hot", "Hot inside", { source: sourceName, value: formatNumber(hottest.value, hottest.unit), climate: climateName, fan: climateName }, hottest.entityId),
            message: this._smartMessage("hot", "messages.hotClimate", "{source} reads {value}. You can enable cooling on {climate}.", {
              source: sourceName,
              value: formatNumber(hottest.value, hottest.unit),
              climate: climateName,
              fan: climateName
            }, hottest.entityId),
            icon: "mdi:snowflake",
            severity: "warning",
            source: sourceName,
            entity: hottest.entityId,
            tintColor: this._smartTint("hot", hottest.entityId),
            mobilePolicy: this._smartMobilePolicyForKind("hot", hottest.entityId),
            createdAt: Date.parse(hottest.state.last_changed || "") || Date.now(),
            action: this._smartAction("hot", { label: this._text("actions.turnOnCooling", "Enable cooling"), type: "service", service: "climate.set_hvac_mode", entity: coolingClimateTarget, serviceData: { hvac_mode: "cool" }, internal: true }, "", hottest.entityId)
          });
        } else if (coldest && coldest.value <= this._config.thresholds.cold_temperature) {
          const sourceName = friendlyName(this._hass, coldest.entityId);
          add({
            id: `comfort:cold:${coldest.entityId}:${Math.floor(coldest.value)}`,
            title: this._smartTitle("cold", "titles.cold", "Low temperature", { source: sourceName, value: formatNumber(coldest.value, coldest.unit) }, coldest.entityId),
            message: this._smartMessage("cold", "messages.sensorValue", "{source} reads {value}.", {
              source: sourceName,
              value: formatNumber(coldest.value, coldest.unit)
            }, coldest.entityId),
            icon: "mdi:thermometer-low",
            severity: "info",
            source: sourceName,
            entity: coldest.entityId,
            tintColor: this._smartTint("cold", coldest.entityId),
            mobilePolicy: this._smartMobilePolicyForKind("cold", coldest.entityId),
            createdAt: Date.parse(coldest.state.last_changed || "") || Date.now(),
            action: this._smartAction("cold", heatingClimateTarget ? { label: this._text("actions.turnOnHeat", "Enable heating"), type: "service", service: "climate.set_hvac_mode", entity: heatingClimateTarget, serviceData: { hvac_mode: "heat" }, internal: true } : null, "", coldest.entityId)
          });
        }
        this._config.humidity_entities.forEach((entityId) => {
          const state = hass.states?.[entityId];
          const value = numericState(state);
          if (!state || value === null) {
            return;
          }
          if (value >= this._config.thresholds.humidity_high || value <= this._config.thresholds.humidity_low) {
            const high = value >= this._config.thresholds.humidity_high;
            const sourceName = friendlyName(this._hass, entityId);
            const smartKind = high ? "humidity_high" : "humidity_low";
            const dehumidifierTarget = high ? this._getHumidifierTargetForSource(entityId, "dehumidifier") : null;
            add({
              id: `humidity:${entityId}:${high ? "high" : "low"}:${Math.round(value)}`,
              title: high ? this._smartTitle(smartKind, "titles.humidityHigh", "High humidity", { source: sourceName, value: formatNumber(value, state.attributes?.unit_of_measurement || "%") }, entityId) : this._smartTitle(smartKind, "titles.humidityLow", "Low humidity", { source: sourceName, value: formatNumber(value, state.attributes?.unit_of_measurement || "%") }, entityId),
              message: this._smartMessage(smartKind, "messages.sensorValue", "{source} reads {value}.", {
                source: sourceName,
                value: formatNumber(value, state.attributes?.unit_of_measurement || "%")
              }, entityId),
              icon: high ? "mdi:water-percent-alert" : "mdi:water-percent",
              severity: high ? "warning" : "info",
              source: sourceName,
              entity: entityId,
              tintColor: this._smartTint(smartKind, entityId),
              mobilePolicy: this._smartMobilePolicyForKind(smartKind, entityId),
              createdAt: Date.parse(state.last_changed || "") || Date.now(),
              action: this._smartAction(
                smartKind,
                dehumidifierTarget ? { label: this._text("actions.turnOnDehumidifier", "Turn on dehumidifier"), type: "service", service: "humidifier.turn_on", entity: dehumidifierTarget, internal: true } : { label: this._text("actions.viewSensor", "View sensor"), type: "more-info", entity: entityId },
                "",
                entityId
              )
            });
          }
        });
      }
      _translateVacuumState(stateKey, fallback = "") {
        return window.NodaliaI18n?.translateAdvanceVacuumReportedState ? window.NodaliaI18n.translateAdvanceVacuumReportedState(this._hass, this._config?.language ?? "auto", stateKey, fallback) : fallback;
      }
      _translateVacuumError(errorValue) {
        return window.NodaliaI18n?.translateVacuumErrorState ? window.NodaliaI18n.translateVacuumErrorState(this._hass, this._config?.language ?? "auto", errorValue, "") : "";
      }
      _getVacuumErrorValue(stateObj) {
        const raw = String(stateObj?.state || "").trim();
        if (!raw || !window.NodaliaI18n?.isVacuumErrorState?.(raw)) {
          return "";
        }
        return raw;
      }
      _getVacuumErrorState(vacuumEntityId) {
        const explicit = this._config.vacuum_error_entities.map((entityId) => this._hass?.states?.[entityId]).find((stateObj) => this._getVacuumErrorValue(stateObj));
        if (explicit) {
          return explicit;
        }
        const vacuumObject = String(vacuumEntityId || "").split(".")[1] || "";
        if (!vacuumObject || !this._hass?.states) {
          return null;
        }
        const sortLoc = window.NodaliaUtils?.editorSortLocale?.(this._hass, this._config?.language ?? "auto") ?? "en";
        const candidates = Object.keys(this._hass.states).filter((entityId) => entityId.startsWith("sensor.")).filter((entityId) => entityId.includes(vacuumObject) || entityId.includes("roborock")).filter((entityId) => ["error", "fault", "fallo", "erro"].some((token) => entityId.includes(token))).sort((left, right) => left.localeCompare(right, sortLoc));
        const hass = this._hass;
        return candidates.map((entityId) => hass.states[entityId]).find((stateObj) => this._getVacuumErrorValue(stateObj)) || null;
      }
      _getPresenceSensorForSource(sourceEntityId) {
        const sensors = this._config.motion_entities.filter((entityId) => this._hass?.states?.[entityId]);
        if (!sensors.length) {
          return null;
        }
        const sourceArea = entityAreaKey(this._hass, sourceEntityId);
        if (sourceArea) {
          const sameArea = sensors.find((entityId) => entityAreaKey(this._hass, entityId) === sourceArea);
          if (sameArea) {
            return sameArea;
          }
        }
        const sourceTokens = new Set(entityMatchTokens(this._hass, sourceEntityId));
        return sensors.find((entityId) => entityMatchTokens(this._hass, entityId).some((token) => sourceTokens.has(token))) || null;
      }
      _presenceAllowsComfortNotification(sourceEntityId) {
        const presenceEntityId = this._getPresenceSensorForSource(sourceEntityId);
        if (!presenceEntityId) {
          return true;
        }
        return stateIsOn(this._hass?.states?.[presenceEntityId]);
      }
      _getFanTargetForSource(sourceEntityId) {
        const offFans = this._config.fan_entities.filter((entityId) => stateIsOff(this._hass?.states?.[entityId]));
        if (!offFans.length) {
          return null;
        }
        const sourceArea = entityAreaKey(this._hass, sourceEntityId);
        if (sourceArea) {
          const sameArea = offFans.find((entityId) => entityAreaKey(this._hass, entityId) === sourceArea);
          return sameArea || null;
        }
        const sourceTokens = new Set(entityMatchTokens(this._hass, sourceEntityId));
        const tokenMatch = offFans.find((entityId) => entityMatchTokens(this._hass, entityId).some((token) => sourceTokens.has(token)));
        if (tokenMatch) {
          return tokenMatch;
        }
        return offFans.length === 1 ? offFans[0] : null;
      }
      _sameAreaTarget(sourceEntityId, entities, predicate = () => true) {
        const candidates = entities.filter((entityId) => predicate(entityId, this._hass?.states?.[entityId]));
        if (!candidates.length) {
          return null;
        }
        const sourceArea = entityAreaKey(this._hass, sourceEntityId);
        if (sourceArea) {
          const sameArea = candidates.find((entityId) => entityAreaKey(this._hass, entityId) === sourceArea);
          return sameArea || null;
        }
        const sourceTokens = new Set(entityMatchTokens(this._hass, sourceEntityId));
        const tokenMatch = candidates.find((entityId) => entityMatchTokens(this._hass, entityId).some((token) => sourceTokens.has(token)));
        return tokenMatch || (candidates.length === 1 ? candidates[0] : null);
      }
      _getClimateTargetForSource(sourceEntityId, mode) {
        return this._sameAreaTarget(sourceEntityId, this._config.climate_entities, (_entityId, stateObj) => {
          const modes = Array.isArray(stateObj?.attributes?.hvac_modes) ? stateObj.attributes.hvac_modes.map((item) => String(item).toLowerCase()) : [];
          return modes.includes(mode) && ["off", "idle", "unknown", "unavailable"].includes(String(stateObj?.state || "").toLowerCase());
        });
      }
      _getHumidifierTargetForSource(sourceEntityId, deviceClass = "dehumidifier") {
        return this._sameAreaTarget(sourceEntityId, this._config.humidifier_entities, (_entityId, stateObj) => {
          const klass = normalizeMatchText(stateObj?.attributes?.device_class || "");
          return klass === deviceClass && stateIsOff(stateObj);
        });
      }
      _buildMediaPlayerPresenceNotifications(add) {
        if (!this._config.smart_recommendations || !this._hass || !this._config.media_player_entities.length || !this._config.motion_entities.length) {
          return;
        }
        const hass = this._hass;
        const vacantSensors = this._config.motion_entities.map((entityId) => ({ entityId, state: hass.states?.[entityId] })).filter((item) => stateIsVacant(item.state) && minutesSinceChanged(item.state) >= this._config.thresholds.media_absence_minutes);
        vacantSensors.forEach((sensor) => {
          const mediaTarget = this._sameAreaTarget(sensor.entityId, this._config.media_player_entities, (_entityId, stateObj) => {
            const state = String(stateObj?.state || "").toLowerCase();
            return ["on", "playing", "paused", "idle", "standby"].includes(state);
          });
          if (!mediaTarget) {
            return;
          }
          const sourceName = friendlyName(this._hass, sensor.entityId);
          const mediaName = friendlyName(this._hass, mediaTarget);
          add({
            id: `media-left-on:${sensor.entityId}:${mediaTarget}:${String(hass.states?.[mediaTarget]?.state || "")}`,
            title: this._smartTitle("media_left_on", "titles.mediaLeftOn", "Media on with no presence", { source: sourceName, media: mediaName }, mediaTarget),
            message: this._smartMessage("media_left_on", "messages.mediaLeftOn", "{media} is still on and {source} shows no presence.", { source: sourceName, media: mediaName }, mediaTarget),
            icon: "mdi:television-off",
            severity: "warning",
            source: mediaName,
            entity: mediaTarget,
            tintColor: this._smartTint("media_left_on", mediaTarget),
            mobilePolicy: this._smartMobilePolicyForKind("media_left_on", mediaTarget),
            createdAt: Date.now(),
            action: this._smartAction("media_left_on", { label: this._text("actions.turnOff", "Turn off"), type: "service", service: "media_player.turn_off", entity: mediaTarget, internal: true }, "", mediaTarget)
          });
        });
      }
      _formatTemplate(template, values = {}) {
        return formatNotificationTemplate(template, this._hass, values);
      }
      _smartEntityOverride(entityId) {
        const target = String(entityId || "").trim();
        if (!target) {
          return null;
        }
        return (this._config.smart_entity_overrides || []).find((item) => item.entity === target) || null;
      }
      _smartConfig(kind, entityId = "") {
        const base = notificationRecord(this._config.smart_notifications[kind]);
        const override = this._smartEntityOverride(entityId);
        if (!override) {
          return base;
        }
        return {
          ...base,
          ...Object.fromEntries(
            ["title", "message", "tint_color", "url", "action_label"].map((key) => [key, override[key]]).filter(([, value]) => String(value || "").trim())
          ),
          ...hasNotificationTapAction(override.tap_action) ? { tap_action: override.tap_action } : {},
          mobile: resolveSmartEntityMobilePolicy(override?.mobile, base.mobile ?? "auto")
        };
      }
      _smartTitle(kind, path, fallback, values = {}, entityId = "") {
        const configured = this._smartConfig(kind, entityId).title;
        return configured ? this._formatTemplate(configured, values) : this._text(path, fallback, values);
      }
      _smartMessage(kind, path, fallback, values = {}, entityId = "") {
        const configured = this._smartConfig(kind, entityId).message;
        return configured ? this._formatTemplate(configured, values) : this._text(path, fallback, values);
      }
      _smartTint(kind, entityId = "") {
        return this._smartConfig(kind, entityId).tint_color || "";
      }
      _smartAction(kind, fallbackAction = null, fallbackUrlLabel = "", entityId = "") {
        const config = this._smartConfig(kind, entityId);
        const tapAction = this._buildNativeNotificationAction(config.tap_action, {
          entityId,
          label: String(config.action_label || fallbackUrlLabel || this._text("actions.open", "Open"))
        });
        if (tapAction) {
          return tapAction;
        }
        const url = window.NodaliaUtils?.sanitizeActionUrl?.(config.url, { allowRelative: true }) || "";
        if (url) {
          return {
            label: String(config.action_label || fallbackUrlLabel || this._text("actions.open", "Open")),
            type: "url",
            url,
            newTab: true
          };
        }
        return fallbackAction;
      }
      _buildNativeNotificationAction(tapAction, options = {}) {
        const action = normalizeNotificationTapAction(tapAction);
        const label = options.label || this._text("actions.open", "Open");
        const fallbackEntity = String(options.entityId || "").trim();
        if (!hasNotificationTapAction(action)) {
          return null;
        }
        if (action.action === "more-info") {
          const entity = action.entity || fallbackEntity;
          return entity ? { label, type: "more-info", entity } : null;
        }
        if (action.action === "toggle") {
          const entity = action.entity || fallbackEntity;
          return entity ? { label: options.label || this._text("actions.toggle", "Toggle"), type: "toggle", entity } : null;
        }
        if (action.action === "navigate") {
          return {
            label,
            type: "navigate",
            navigationPath: action.navigation_path
          };
        }
        if (action.action === "url") {
          return {
            label,
            type: "url",
            url: action.url_path,
            newTab: action.new_tab === true
          };
        }
        return null;
      }
      _smartMobilePolicyForKind(kind, entityId = "") {
        return normalizeMobilePolicy(this._smartConfig(kind, entityId).mobile ?? "auto");
      }
      _buildExternalNotifications(add) {
        const configured = this._config.external_alerts || [];
        const runtime = this._runtimeExternalAlerts || [];
        const alerts = normalizeExternalAlerts([...configured, ...runtime]);
        alerts.forEach((alert) => {
          const sourceName = alert.source || (alert.entity ? friendlyName(this._hass, alert.entity) : "");
          const icon = alert.icon || (alert.type === "camera_event" ? "mdi:cctv" : alert.type === "security_event" ? "mdi:shield-alert" : "mdi:bell-alert-outline");
          const nativeAction = this._buildNativeNotificationAction(alert.tap_action, {
            entityId: alert.entity,
            label: alert.action_label || this._text("actions.open", "Open")
          });
          const url = window.NodaliaUtils?.sanitizeActionUrl?.(alert.url, { allowRelative: true }) || "";
          add({
            id: `external:${alert.id}`,
            alertType: alert.type,
            type: alert.type,
            title: alert.title,
            message: alert.message || sourceName,
            icon,
            severity: alert.severity,
            source: sourceName,
            entity: alert.entity,
            tintColor: alert.tint_color,
            mobilePolicy: alert.mobile,
            createdAt: Date.now(),
            action: nativeAction || (url ? {
              label: alert.action_label || this._text("actions.open", "Open"),
              type: "url",
              url,
              newTab: true
            } : null)
          });
        });
      }
      _buildWeatherNotifications(add) {
        if (!this._config.smart_recommendations || !this._hass || !this._config.weather_entities.length) {
          return;
        }
        const hass = this._hass;
        const now = Date.now();
        const lookaheadMs = this._config.thresholds.rain_lookahead_hours * 60 * 60 * 1e3;
        this._config.weather_entities.forEach((entityId) => {
          const attributes = hass.states?.[entityId]?.attributes;
          const rows = (this._weatherForecasts?.[entityId] || normalizeWeatherForecastResult(attributes?.forecast, entityId)).map((row) => ({ row, date: forecastDate(row) })).filter((item) => Boolean(item.date) && (item.date?.getTime() ?? -Infinity) >= now && (item.date?.getTime() ?? Infinity) <= now + lookaheadMs).sort((left, right) => left.date.getTime() - right.date.getTime());
          const rainy = rows.find(({ row }) => {
            const probability2 = forecastRainProbability(row);
            return forecastLooksRainy(row) || probability2 !== null && probability2 >= this._config.thresholds.rain_probability;
          });
          if (!rainy) {
            return;
          }
          const sourceName = friendlyName(this._hass, entityId);
          const probability = forecastRainProbability(rainy.row);
          const temperature = forecastNumber(attributes, ["temperature", "native_temperature"]);
          const templateValues = {
            ...attributes,
            source: sourceName,
            time: formatTime(rainy.date),
            value: formatNumber(probability, "%"),
            precipitation_probability: formatNumber(probability, "%"),
            temperature: temperature ?? "",
            temperature_unit: temperature === null ? "" : attributes?.temperature_unit || ""
          };
          add({
            id: `weather:rain:${entityId}:${rainy.date.toISOString().slice(0, 13)}`,
            title: this._smartTitle("rain", "titles.rainSoon", "Rain soon", templateValues, entityId),
            message: this._smartMessage("rain", probability === null ? "messages.rainSoon" : "messages.rainProbability", probability === null ? "{source} expects rain around {time}." : "{source} reports a {precipitation_probability} chance of rain around {time}.", templateValues, entityId),
            icon: "mdi:weather-pouring",
            severity: "warning",
            source: sourceName,
            entity: entityId,
            tintColor: this._smartTint("rain", entityId),
            mobilePolicy: this._smartMobilePolicyForKind("rain", entityId),
            createdAt: rainy.date.getTime(),
            action: this._smartAction("rain", { label: this._text("actions.viewWeather", "View weather"), type: "more-info", entity: entityId }, "", entityId)
          });
        });
      }
      _buildLevelNotifications(add) {
        if (!this._config.smart_recommendations || !this._hass) {
          return;
        }
        const hass = this._hass;
        const groups = [
          {
            entities: this._config.battery_entities,
            icon: "mdi:battery-alert-variant-outline",
            kind: "battery_low",
            titleKey: "titles.batteryLow",
            titleFallback: "Low battery",
            messageKey: "messages.lowLevel",
            messageFallback: "{source} is at {value}.",
            threshold: this._config.thresholds.battery_low,
            urlLabel: this._text("actions.buyBattery", "Buy batteries")
          },
          {
            entities: this._config.humidifier_fill_entities,
            icon: "mdi:air-humidifier",
            kind: "humidifier_fill_low",
            titleKey: "titles.humidifierFillLow",
            titleFallback: "Low tank",
            messageKey: "messages.lowLevel",
            messageFallback: "{source} is at {value}.",
            threshold: this._config.thresholds.humidifier_fill_low,
            urlLabel: this._text("actions.open", "Open")
          },
          {
            entities: this._config.humidifier_full_entities,
            icon: "mdi:cup-water",
            kind: "humidifier_fill_full",
            titleKey: "titles.humidifierFillFull",
            titleFallback: "Tank full",
            messageKey: "messages.highLevel",
            messageFallback: "{source} is at {value}.",
            threshold: this._config.thresholds.humidifier_fill_full,
            mode: "above",
            urlLabel: this._text("actions.open", "Open")
          },
          {
            entities: this._config.ink_entities,
            icon: "mdi:printer-alert",
            kind: "ink_low",
            titleKey: "titles.inkLow",
            titleFallback: "Low ink",
            messageKey: "messages.lowLevel",
            messageFallback: "{source} is at {value}.",
            threshold: this._config.thresholds.ink_low,
            urlLabel: this._text("actions.buyInk", "Buy ink")
          }
        ];
        groups.forEach((group) => {
          group.entities.forEach((entityId) => {
            const state = hass.states?.[entityId];
            const value = numericState(state);
            if (!state || value === null) return;
            const matchesThreshold = group.mode === "above" ? value >= group.threshold : value <= group.threshold;
            if (!matchesThreshold) {
              return;
            }
            const sourceName = friendlyName(this._hass, entityId);
            const unit = state.attributes?.unit_of_measurement || "%";
            const formattedValue = formatNumber(value, unit);
            add({
              id: `${group.kind}:${entityId}:${Math.round(value)}`,
              title: this._smartTitle(group.kind, group.titleKey, group.titleFallback, {
                source: sourceName,
                threshold: formatNumber(group.threshold, unit),
                value: formattedValue
              }, entityId),
              message: this._smartMessage(group.kind, group.messageKey, group.messageFallback, {
                source: sourceName,
                threshold: formatNumber(group.threshold, unit),
                value: formattedValue
              }, entityId),
              icon: group.icon,
              severity: "warning",
              source: sourceName,
              entity: entityId,
              tintColor: this._smartTint(group.kind, entityId),
              mobilePolicy: this._smartMobilePolicyForKind(group.kind, entityId),
              createdAt: Date.parse(state.last_changed || "") || Date.now(),
              action: this._smartAction(group.kind, { label: this._text("actions.viewSensor", "View sensor"), type: "more-info", entity: entityId }, group.urlLabel, entityId)
            });
          });
        });
      }
      _buildCustomNotifications(add) {
        this._config.custom_notifications.forEach((item) => {
          if (!item.title && !item.message && !item.entity) {
            return;
          }
          if (!this._customNotificationMatches(item)) {
            return;
          }
          const entityName = item.entity ? friendlyName(this._hass, item.entity) : "";
          const templateValues = this._customNotificationTemplateValues(item);
          const resolvedItem = {
            ...item,
            title: this._formatTemplate(item.title, templateValues),
            message: this._formatTemplate(item.message, templateValues),
            action_label: this._formatTemplate(item.action_label, templateValues),
            url: this._formatTemplate(item.url, templateValues)
          };
          add({
            id: `custom:${notificationHash(`${item.title}|${item.message}|${item.entity}|${item.attribute}|${item.condition}|${item.value}|${item.url}|${JSON.stringify(item.tap_action || {})}`)}`,
            title: resolvedItem.title || entityName || this._text("titles.customFallback", "Notification"),
            message: resolvedItem.message || entityName,
            icon: item.icon || "mdi:bell-outline",
            tintColor: item.tint_color || "",
            severity: item.severity || "info",
            source: entityName,
            mobilePolicy: item.mobile || "auto",
            createdAt: item.entity ? Date.parse(this._hass?.states?.[item.entity]?.last_changed || "") || Date.now() : Date.now(),
            action: this._buildCustomAction(resolvedItem)
          });
        });
      }
      _customNotificationTemplateValues(item) {
        const entityId = String(item?.entity || "").trim();
        const fanEntity = entityId ? this._getFanTargetForSource(entityId) || this._config.fan_entities[0] : this._config.fan_entities[0];
        return customNotificationTemplateValues(this._hass, item, fanEntity);
      }
      _customNotificationMatches(item) {
        const condition = String(item.condition || "always").toLowerCase();
        if (condition === "always") {
          return true;
        }
        const state = this._hass?.states?.[item.entity];
        if (!state) {
          return condition === "missing";
        }
        const raw = stateValue(state, item.attribute);
        const text = String(raw ?? "").trim().toLowerCase();
        const expected = String(item.value || "").trim().toLowerCase();
        const num = Number(raw);
        const expectedNum = Number(item.value);
        switch (condition) {
          case "on":
            return stateIsOn(state);
          case "off":
            return stateIsOff(state);
          case "unavailable":
            return ["unavailable", "unknown"].includes(String(state.state).toLowerCase());
          case "equals":
            return text === expected;
          case "not_equals":
            return text !== expected;
          case "above":
            return Number.isFinite(num) && Number.isFinite(expectedNum) && num > expectedNum;
          case "below":
            return Number.isFinite(num) && Number.isFinite(expectedNum) && num < expectedNum;
          default:
            return false;
        }
      }
      _buildCustomAction(item) {
        const nativeAction = this._buildNativeNotificationAction(item.tap_action, {
          entityId: item.entity,
          label: item.action_label || this._text("actions.open", "Open")
        });
        if (nativeAction) {
          return nativeAction;
        }
        const type = String(item.action_type || "none").trim();
        if (type === "none") {
          return null;
        }
        return {
          label: item.action_label || (type === "service" ? this._text("actions.run", "Run") : type === "toggle" ? this._text("actions.toggle", "Toggle") : this._text("actions.open", "Open")),
          type,
          entity: item.entity,
          service: item.service,
          serviceData: parseServiceData(item.service_data),
          url: item.url,
          newTab: true
        };
      }
      _backgroundMobileSuppressesForeground() {
        const background = this._config?.background_mobile || {};
        if (background.enabled !== true) {
          return false;
        }
        const nativeSignature = String(this._lastBackgroundMobileNativeSignature || "");
        const currentNative = getBackgroundMobileNativeSignature(this._config, this._hass);
        if (nativeSignature === currentNative.signature || nativeSignature === `active:${currentNative.profileId}`) {
          return true;
        }
        const lastSignature = String(this._lastBackgroundMobileSyncSignature || "");
        const webhookId = String(background.webhook || "").trim();
        if (!lastSignature || !webhookId) {
          return false;
        }
        const payload = this._buildBackgroundMobileWebhookPayload();
        if (backgroundMobilePayloadOverLimit(payload)) {
          return false;
        }
        const currentSignature = `${webhookId}:${payload.config_hash}:${payload.chunk_count}`;
        return currentSignature === lastSignature;
      }
      _shouldSendMobileNotification(item) {
        if (this._backgroundMobileSuppressesForeground()) {
          return false;
        }
        if (!item?.id) {
          return false;
        }
        const deliveryState = this._resolveMobileDeliveryForItem(item);
        if (deliveryState !== "allowed") {
          return false;
        }
        return !this._mobileSent.has(this._dismissKey(item.id));
      }
      _enqueueMobileNotifications(items) {
        const queue = this._mobileNotifyQueue || (this._mobileNotifyQueue = []);
        for (const item of items) {
          if (!item?.id) {
            continue;
          }
          const key = this._dismissKey(item.id);
          if (queue.some((entry) => this._dismissKey(entry.id) === key)) {
            continue;
          }
          queue.push(item);
        }
      }
      _scheduleMobileNotifyDrain() {
        if (!this.isConnected || this._mobileDraining || this._mobileNotifyTimer || !this._mobileNotifyQueue?.length) {
          return;
        }
        const generation = this._generation;
        this._mobileNotifyTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._mobileNotifyTimer = 0;
          const batch = this._mobileNotifyQueue.splice(0, 4);
          if (!batch.length) {
            return;
          }
          this._mobileDraining = true;
          Promise.resolve().then(() => this._isCurrent(generation) ? this._flushMobileNotifications(batch) : void 0).catch((error) => {
            console.warn("Nodalia Notifications Card: mobile notification batch failed.", error);
          }).finally(() => {
            if (!this._isCurrent(generation)) return;
            this._mobileDraining = false;
            if (this._mobileNotifyQueue.length) {
              this._scheduleMobileNotifyDrain();
            }
          });
        }, 450);
      }
      _queueMobileNotifications(items) {
        const pending = items.filter((item) => this._shouldSendMobileNotification(item));
        if (!pending.length) {
          return;
        }
        this._enqueueMobileNotifications(pending);
        this._scheduleMobileNotifyDrain();
      }
      _buildLegacyMobilePayload(item, hash) {
        const payload = {
          title: item.title,
          message: item.message || item.source || item.title,
          data: {
            group: "nodalia_notifications",
            tag: hash
          }
        };
        if (this._config.mobile_notifications?.critical_alerts === true && item?.severity === "critical") {
          payload.data = {
            ...payload.data,
            ttl: 0,
            priority: "high",
            channel: "alarm_stream",
            push: {
              sound: {
                name: "default",
                critical: 1,
                volume: 1
              }
            }
          };
        }
        return payload;
      }
      async _flushMobileNotifications(items) {
        const hass = this._hass;
        const generation = this._generation;
        const config = this._config;
        if (!hass || typeof hass.callService !== "function" || !this.isConnected) {
          return;
        }
        for (const item of items) {
          if (!this._isCurrent(generation)) {
            return;
          }
          if (!this._shouldSendMobileNotification(item)) {
            continue;
          }
          const hash = this._dismissKey(item.id);
          if (this._mobileSent.has(hash) || this._isDismissed(item)) {
            continue;
          }
          const legacyPayload = this._buildLegacyMobilePayload(item, hash);
          const notifyEntities = Array.isArray(config.mobile_notifications.entities) ? config.mobile_notifications.entities : [];
          const legacyServices = Array.isArray(config.mobile_notifications.services) ? config.mobile_notifications.services : [];
          const entityPayload = {
            entity_id: notifyEntities,
            title: legacyPayload.title,
            message: legacyPayload.message
          };
          await Promise.all([
            notifyEntities.length ? Promise.resolve().then(() => this._isCurrent(generation) ? hass.callService?.("notify", "send_message", entityPayload) : Promise.reject(new Error("Retired notification context"))).then(() => true, () => false) : Promise.resolve(false),
            ...legacyServices.map((service) => Promise.resolve().then(() => this._isCurrent(generation) ? this._callInternalService(service, legacyPayload) : Promise.reject(new Error("Retired notification context"))).then(() => true, () => false))
          ]).then((results) => {
            if (!this._isCurrent(generation)) return;
            const delivered = results.some(Boolean);
            if (delivered) {
              this._mobileSent.add(hash);
              this._recordMobileCooldown(item);
            }
          });
        }
        if (this._isCurrent(generation)) this._saveMobileSent();
      }
      _getNotifications(options = {}) {
        const raw = this._getRawNotifications();
        this._pruneDismissed(raw.map((item) => item.id));
        const visible = raw.filter((item) => !this._isDismissed(item));
        this._lastNotifications = visible;
        if (options.notifyMobile === true) {
          this._queueMobileNotifications(visible);
        }
        return visible;
      }
      _invalidateTrackedEntityStampCache() {
        this._trackedEntityIdsCache = null;
        this._trackedEntityRevision = null;
        this._trackedEntitiesStamp = "";
        this._trackedEntityIdsLength = 0;
      }
      _getTrackedEntityIds() {
        if (this._trackedEntityIdsCache) {
          return this._trackedEntityIdsCache;
        }
        const configuredEntities = [
          ...this._config.vacuum_entities,
          ...this._config.vacuum_error_entities,
          ...this._config.fan_entities,
          ...this._config.climate_entities,
          ...this._config.humidifier_entities,
          ...this._config.media_player_entities,
          ...this._config.weather_entities,
          ...this._config.motion_entities,
          ...this._config.door_entities,
          ...this._config.window_entities,
          ...this._config.temperature_entities,
          ...this._config.humidity_entities,
          ...this._config.outdoor_temperature_entities,
          ...this._config.outdoor_humidity_entities,
          ...this._config.battery_entities,
          ...this._config.humidifier_fill_entities,
          ...this._config.humidifier_full_entities,
          ...this._config.ink_entities,
          this._config.presence_entity,
          this._config.dismissed_entity,
          ...this._config.custom_notifications.map((item) => item.entity).filter(Boolean),
          ...this._config.external_alerts.map((item) => item.entity).filter(Boolean)
        ];
        const templateEntities = [
          ...this._config.custom_notifications,
          ...this._config.smart_entity_overrides,
          ...Object.values(this._config.smart_notifications).map(notificationRecord)
        ].flatMap((item) => [
          item.title,
          item.message,
          item.action_label,
          item.url
        ].flatMap(referencedNotificationTemplateEntities));
        this._trackedEntityIdsCache = [...new Set([...configuredEntities, ...templateEntities].filter(Boolean))];
        return this._trackedEntityIdsCache;
      }
      _buildTrackedEntitiesStamp(hass = this._hass) {
        if (!hass || !this._config) {
          return "";
        }
        const chunks = [];
        for (const entityId of this._getTrackedEntityIds()) {
          const state = hass.states?.[entityId];
          chunks.push(`${entityId}:${state?.state ?? ""}:${state?.last_updated ?? state?.last_changed ?? ""}:${JSON.stringify(state?.attributes ?? {})}`);
        }
        for (const entityId of this._config.vacuum_entities) {
          const errorState = this._getVacuumErrorState(entityId);
          chunks.push(`vacuum-error:${entityId}:${errorState?.entity_id || ""}:${errorState?.state || ""}:${errorState?.last_changed || ""}`);
        }
        return chunks.join("|");
      }
      _syncTrackedEntitiesStamp(hass = this._hass) {
        if (!hass || !this._config) {
          this._trackedEntitiesStamp = "";
          return;
        }
        if (!this._trackedEntityRevision) {
          this._trackedEntityRevision = /* @__PURE__ */ new Map();
        }
        const ids = this._getTrackedEntityIds();
        let dirty = ids.length !== this._trackedEntityIdsLength;
        if (!dirty) {
          for (const entityId of ids) {
            const state = hass.states?.[entityId];
            const revision = `${state?.state ?? ""}:${state?.last_updated ?? state?.last_changed ?? ""}:${JSON.stringify(state?.attributes ?? {})}`;
            if (this._trackedEntityRevision.get(entityId) !== revision) {
              this._trackedEntityRevision.set(entityId, revision);
              dirty = true;
            }
          }
          if (!dirty) {
            for (const entityId of this._config.vacuum_entities) {
              const errorState = this._getVacuumErrorState(entityId);
              const key = `vacuum-error:${entityId}`;
              const revision = `${errorState?.entity_id || ""}:${errorState?.state || ""}:${errorState?.last_changed || ""}`;
              if (this._trackedEntityRevision.get(key) !== revision) {
                this._trackedEntityRevision.set(key, revision);
                dirty = true;
              }
            }
          }
        } else {
          this._trackedEntityRevision.clear();
          for (const entityId of ids) {
            const state = hass.states?.[entityId];
            this._trackedEntityRevision.set(
              entityId,
              `${state?.state ?? ""}:${state?.last_updated ?? state?.last_changed ?? ""}:${JSON.stringify(state?.attributes ?? {})}`
            );
          }
          for (const entityId of this._config.vacuum_entities) {
            const errorState = this._getVacuumErrorState(entityId);
            const key = `vacuum-error:${entityId}`;
            this._trackedEntityRevision.set(
              key,
              `${errorState?.entity_id || ""}:${errorState?.state || ""}:${errorState?.last_changed || ""}`
            );
          }
          this._trackedEntityIdsLength = ids.length;
          dirty = true;
        }
        if (dirty || !this._trackedEntitiesStamp) {
          this._trackedEntitiesStamp = this._buildTrackedEntitiesStamp(hass);
        }
      }
      _rebuildCalendarEventsSignature() {
        this._calendarEventsSignature = this._calendarEvents.map((event) => {
          const start = calendarEventDate(event.start);
          const startMs = start && !Number.isNaN(start.getTime()) ? start.getTime() : "";
          const uid = String(event.uid ?? event.id ?? "");
          const recurrence = String(event.recurrence_id ?? event.recurrenceId ?? "");
          return `${event._entity}:${String(event.summary || event.title || "")}:${startMs}:${uid}:${recurrence}`;
        }).join("|");
      }
      _rebuildWeatherForecastsSignature() {
        this._weatherForecastsSignature = Object.entries(this._weatherForecasts || {}).map(([entityId, rows]) => `${entityId}:${(rows || []).slice(0, 12).map((row) => `${row?.datetime || row?.dateTime || row?.date || ""}:${row?.condition || ""}:${row?.precipitation_probability ?? row?.precipitationProbability ?? ""}`).join(",")}`).join("|");
      }
      _getRenderSignature(hass = this._hass) {
        const parts = [
          CARD_VERSION,
          this._expanded ? "expanded" : "collapsed",
          [...this._dismissed].join(","),
          this._calendarLoading ? "loading" : "",
          this._calendarError,
          this._calendarEventsSignature || "",
          this._weatherForecastsSignature || "",
          isWithinQuietHours(this._config?.mobile_context?.quiet_hours, /* @__PURE__ */ new Date()) ? "quiet" : "awake"
        ];
        parts.push(this._config.language || "auto");
        parts.push(
          typeof window !== "undefined" && window.NodaliaI18n?.resolveLanguage?.(hass, this._config.language || "auto") || ""
        );
        if (!this._trackedEntitiesStamp && hass) {
          this._syncTrackedEntitiesStamp(hass);
        }
        parts.push(this._trackedEntitiesStamp);
        parts.push(JSON.stringify(hass?.entities ?? hass?.entityRegistry ?? hass?.entity_registry ?? {}), JSON.stringify(hass?.devices ?? {}), JSON.stringify(hass?.locale ?? {}));
        return parts.join("||");
      }
      _scheduleQuietHoursWake(now = /* @__PURE__ */ new Date()) {
        if (this._quietHoursWakeTimer) {
          window.clearTimeout(this._quietHoursWakeTimer);
          this._quietHoursWakeTimer = 0;
        }
        const delay = getNextQuietHoursBoundaryDelay(this._config?.mobile_context?.quiet_hours, now);
        if (!Number.isFinite(delay) || delay === null || !this.isConnected) {
          return;
        }
        const generation = this._generation;
        this._quietHoursWakeTimer = window.setTimeout(() => {
          if (!this._isCurrent(generation)) return;
          this._quietHoursWakeTimer = 0;
          if (!this.isConnected) {
            return;
          }
          this._lastRenderSignature = "";
          this._renderIfChanged(true);
          this._scheduleQuietHoursWake();
        }, Math.max(250, delay + 50));
      }
      _renderIfChanged(force = false) {
        if (!this.isConnected) {
          return;
        }
        const next = this._getRenderSignature();
        if (!force && next === this._lastRenderSignature) {
          return;
        }
        if (this._entranceAnimationTimer && this.shadowRoot?.querySelector?.(".notifications-card--enter")) {
          this._renderPendingAfterEntrance = true;
          return;
        }
        this._lastRenderSignature = next;
        this._render();
      }
      _triggerHaptic(kind = this._config.haptics?.style) {
        if (!this._config.haptics?.enabled) {
          return;
        }
        const style = String(kind || "medium");
        try {
          fireEvent(this, "haptic", style);
        } catch (_error) {
        }
        if (this._config.haptics?.fallback_vibrate && typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          navigator.vibrate(Object.entries(HAPTIC_PATTERNS).find(([key]) => key === style)?.[1] ?? HAPTIC_PATTERNS.medium);
        }
      }
      _getAnimationSettings() {
        const configuredAnimations = this._config?.animations || DEFAULT_CONFIG.animations;
        return {
          enabled: configuredAnimations.enabled !== false,
          contentDuration: clamp(
            Number(configuredAnimations.content_duration) || DEFAULT_CONFIG.animations.content_duration,
            120,
            1800
          ),
          buttonBounceDuration: clamp(
            Number(configuredAnimations.button_bounce_duration) || DEFAULT_CONFIG.animations.button_bounce_duration,
            120,
            1200
          )
        };
      }
      _triggerPressAnimation(element) {
        if (!(element instanceof HTMLElement)) {
          return;
        }
        const animations = this._getAnimationSettings();
        if (!animations.enabled) {
          return;
        }
        element.classList.remove("is-pressing");
        element.getBoundingClientRect();
        element.classList.add("is-pressing");
        const schedule = window.NodaliaUtils?.scheduleDeferTimer;
        const generation = this._generation;
        const done = () => {
          if (!this._isCurrent(generation)) return;
          if (!element.isConnected) {
            return;
          }
          element.classList.remove("is-pressing");
        };
        if (typeof schedule === "function") {
          schedule(this, done, animations.buttonBounceDuration + 40);
        } else {
          window.setTimeout(done, animations.buttonBounceDuration + 40);
        }
      }
      _text(path, fallback = "", values = {}) {
        const i18n = typeof window !== "undefined" ? window.NodaliaI18n : null;
        if (typeof i18n?.translateNotificationsUi === "function") {
          return i18n.translateNotificationsUi(this._hass, this._config?.language ?? "auto", path, fallback, values);
        }
        return String(fallback || "").replace(/\{([a-zA-Z0-9_]+)\}/g, (_match, key) => {
          const value = values?.[key];
          return value === void 0 || value === null ? "" : String(value);
        });
      }
      _onClick(event) {
        const button = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.action));
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        this._triggerPressAnimation(button);
        const action = button.dataset.action;
        if (action === "toggle-stack") {
          if (this._stackCollapseTimer) {
            window.clearTimeout(this._stackCollapseTimer);
            this._stackCollapseTimer = 0;
          }
          const animations = this._getAnimationSettings();
          if (this._expanded && animations.enabled) {
            this._collapsingStack = true;
            this._stackTransition = "collapse";
            this._triggerHaptic("selection");
            this._renderIfChanged(true);
            const collapseMs = Math.max(140, Math.round(animations.contentDuration * 0.68));
            const generation = this._generation;
            this._stackCollapseTimer = window.setTimeout(() => {
              if (!this._isCurrent(generation)) return;
              this._stackCollapseTimer = 0;
              this._expanded = false;
              this._collapsingStack = false;
              this._stackTransition = "collapse-final";
              this._renderIfChanged(true);
            }, collapseMs);
            return;
          }
          this._collapsingStack = false;
          this._expanded = !this._expanded;
          this._stackTransition = this._expanded ? "expand" : "collapse-final";
          this._triggerHaptic("selection");
          this._renderIfChanged(true);
          return;
        }
        if (action === "dismiss") {
          const id = button.dataset.id;
          if (id) {
            this._dismissed.add(id);
            this._saveDismissed();
            this._saveNativeDismissed(id);
            this._triggerHaptic("light");
            this._renderIfChanged(true);
          }
          return;
        }
        if (action === "clear-all") {
          const ids = this._getRawNotifications().map((item) => item.id);
          ids.forEach((id) => this._dismissed.add(id));
          this._saveDismissed();
          this._saveNativeDismissed(ids);
          this._triggerHaptic("success");
          this._renderIfChanged(true);
          return;
        }
        if (action === "run-notification") {
          const notification = this._lastNotifications.find((item) => item.id === button.dataset.id);
          void this._runNotificationAction(notification).catch((error) => console.warn("Nodalia Notifications Card: action failed.", error));
        }
      }
      async _runNotificationAction(notification) {
        const action = notification?.action;
        if (!action || !this._hass) {
          return;
        }
        this._triggerHaptic("medium");
        if (action.type === "more-info" && action.entity) {
          fireEvent(this, "hass-more-info", { entityId: action.entity });
          return;
        }
        if (action.type === "calendar-popup") {
          const detail = {
            entity_id: action.entity || "",
            date: action.date || "",
            event_key: action.eventKey || "",
            source: CARD_TAG
          };
          if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent("nodalia-calendar-card-open", {
              bubbles: false,
              cancelable: true,
              composed: false,
              detail
            }));
          }
          return;
        }
        if (action.type === "navigate" && action.navigationPath) {
          const path = window.NodaliaUtils?.sanitizeActionUrl?.(action.navigationPath, { allowRelative: true, allowHash: true }) || "";
          if (path && typeof window !== "undefined" && !/^(?:https?:)?\/\//i.test(path)) {
            window.history.pushState(null, "", path);
            window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
          }
          return;
        }
        if (action.type === "url" && action.url) {
          const url = window.NodaliaUtils?.sanitizeActionUrl?.(action.url, { allowRelative: true, allowHash: true }) || "";
          if (url && typeof window !== "undefined") {
            if (action.newTab === false) {
              window.location.assign(url);
            } else {
              window.open(url, "_blank", "noopener,noreferrer");
            }
          }
          return;
        }
        if (action.type === "toggle" && action.entity && typeof this._hass.callService === "function") {
          const data = { entity_id: action.entity };
          if (action.internal === true) {
            await this._callInternalService("homeassistant.toggle", data);
          } else {
            await this._callNamedService("homeassistant.toggle", data);
          }
          if (!this.isConnected) {
            return;
          }
          return;
        }
        if (action.type === "service" && action.service && typeof this._hass.callService === "function") {
          const data = {
            ...action.serviceData || {},
            ...action.entity ? { entity_id: action.entity } : {}
          };
          if (action.internal === true) {
            await this._callInternalService(action.service, data);
          } else {
            await this._callNamedService(action.service, data);
          }
          if (!this.isConnected) {
            return;
          }
        }
      }
      _isServiceAllowed(serviceValue) {
        const security = this._config?.security || {};
        if (security.strict_service_actions !== true) {
          return true;
        }
        const normalizedService = String(serviceValue || "").trim().toLowerCase();
        if (!normalizedService || !normalizedService.includes(".")) {
          return false;
        }
        const [domain] = normalizedService.split(".");
        const domains = Array.isArray(security.allowed_service_domains) ? security.allowed_service_domains : [];
        const services = Array.isArray(security.allowed_services) ? security.allowed_services : [];
        if (!domains.length && !services.length) {
          return false;
        }
        return services.includes(normalizedService) || domains.includes(domain || "");
      }
      _callNamedService(serviceValue, data = {}, target = null) {
        if (!this._hass || typeof this._hass.callService !== "function") {
          return Promise.resolve();
        }
        if (!this._isServiceAllowed(serviceValue)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Notifications Card", serviceValue);
          return Promise.resolve();
        }
        const [domain, service] = String(serviceValue || "").split(".");
        if (!domain || !service) {
          return Promise.resolve();
        }
        return requestHassService(this, this._hass, domain, service, data, target);
      }
      _callInternalService(serviceValue, data = {}, target = null) {
        if (!this._hass || typeof this._hass.callService !== "function") {
          return Promise.resolve();
        }
        const [domain, service] = String(serviceValue || "").split(".");
        if (!domain || !service) {
          return Promise.resolve();
        }
        return requestHassService(this, this._hass, domain, service, data, target);
      }
      _mobileDeliveryHint(item) {
        const state = String(item?.mobileDeliveryState || "");
        const policy = normalizeMobilePolicy(item?.mobilePolicy);
        if (state === "allowed") {
          return { icon: "mdi:cellphone", title: this._text("mobile.pushEnabled", "Push enabled") };
        }
        if (state === "card_only" || policy === "card_only") {
          return { icon: "mdi:cellphone-off", title: this._text("mobile.cardOnly", "Visible in card only") };
        }
        if (state === "blocked_by_quiet_hours") {
          return { icon: "mdi:bell-sleep", title: this._text("mobile.silencedQuietHours", "Silenced by quiet hours") };
        }
        if (state === "blocked_by_cooldown") {
          return { icon: "mdi:bell-off", title: this._text("mobile.silencedCooldown", "Silenced by cooldown") };
        }
        if (state === "blocked_by_severity") {
          return { icon: "mdi:volume-off", title: this._text("mobile.blockedSeverity", "Blocked by severity") };
        }
        if (state === "blocked_by_context") {
          return { icon: "mdi:home-account", title: this._text("mobile.blockedContext", "Blocked by context") };
        }
        if (policy === "off" || state === "off") {
          return { icon: "mdi:bell-off-outline", title: this._text("mobile.off", "Off") };
        }
        return null;
      }
      _notificationChips(item) {
        const chips = [];
        if (item?.severity && item.severity !== "info") {
          chips.push({ kind: "state", label: this._severityLabel(item.severity) });
        }
        return chips;
      }
      _severityAccent(severity) {
        switch (severity) {
          case "critical":
            return "var(--error-color, #db4437)";
          case "warning":
            return "var(--warning-color, #f59e0b)";
          case "success":
            return "var(--success-color, #43a047)";
          default:
            return sanitizeCssRuntimeValue(this._config.styles.accent, DEFAULT_CONFIG.styles.accent);
        }
      }
      _renderNotification(item, options = {}) {
        const action = item.action;
        const primary = options.primary === true;
        const tint = item.tintColor ? sanitizeCssRuntimeValue(item.tintColor, "") : "";
        const chips = this._notificationChips(item);
        const mobileHint = this._mobileDeliveryHint(item);
        const accent = tint || this._severityAccent(item.severity);
        const entityId = item.entity || action?.entity;
        const stateForIcon = entityId ? this._hass?.states[entityId] : void 0;
        const darkenIcon = shouldDarkenNotificationIconGlyph(stateForIcon, accent);
        const iconColor = darkenIcon ? `color-mix(in srgb, var(--primary-text-color) 60%, ${accent})` : "var(--notification-accent)";
        const index = Math.max(0, Number(options.index) || 0);
        const exiting = options.exiting === true;
        const exitIndex = Math.max(0, Number(options.exitIndex) || 0);
        return `
      <article class="notification-item notification-item--${escapeHtml(item.severity)} ${primary ? "notification-item--primary" : ""} ${exiting ? "notification-item--collapsing-tail" : ""}" style="${tint ? `--notification-accent:${escapeHtml(tint)};` : ""}--notification-icon-color:${escapeHtml(iconColor)}; --notification-index:${index}; --notification-exit-index:${exitIndex};">
        <div class="notification-item__icon">
          <ha-icon icon="${escapeHtml(item.icon)}"></ha-icon>
        </div>
        <div class="notification-item__body">
          <div class="notification-item__title-row">
            <div class="notification-item__title">${escapeHtml(item.title)}</div>
            ${mobileHint ? `<span class="notification-item__mobile-hint" title="${escapeHtml(mobileHint.title)}"><ha-icon icon="${escapeHtml(mobileHint.icon)}"></ha-icon></span>` : ""}
            ${chips.length ? `<div class="notification-item__chips notification-item__chips--top">
              ${chips.map((chip) => `<span class="notification-item__chip notification-item__chip--${escapeHtml(chip.kind)}">${escapeHtml(chip.label)}</span>`).join("")}
            </div>` : ""}
            <button type="button" class="notification-item__dismiss" data-action="dismiss" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(this._text("aria.dismiss", "Dismiss notification"))}">
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          ${item.message ? `<div class="notification-item__message">${escapeHtml(item.message)}</div>` : ""}
          ${action ? `
                <div class="notification-item__actions">
                  <button type="button" class="notification-item__action" data-action="run-notification" data-id="${escapeHtml(item.id)}">
                    ${escapeHtml(action.label || this._text("actions.open", "Open"))}
                  </button>
                </div>
              ` : ""}
        </div>
      </article>
    `;
      }
      _stackCardStyle(item, index) {
        const stackIndex = Math.max(1, Number(index) || 1);
        const accent = item?.tintColor ? sanitizeCssRuntimeValue(item.tintColor, "") : this._severityAccent(item?.severity);
        const clampedIndex = Math.min(4, stackIndex);
        const stackPeek = 9;
        const firstLayerPeekCorrection = clampedIndex === 1 ? 1 : 0;
        const inset = 5 + (clampedIndex - 1) * 5;
        const offset = clampedIndex * stackPeek + firstLayerPeekCorrection;
        const opacity = Math.max(0.38, 0.64 - (clampedIndex - 1) * 0.08);
        const zIndex = 4 - clampedIndex;
        return [
          `--stack-index:${clampedIndex}`,
          `--stack-accent:${escapeHtml(accent || "var(--primary-color)")}`,
          `--stack-inset:${inset}px`,
          `--stack-offset:${offset}px`,
          `--stack-opacity:${opacity}`,
          `--stack-z:${zIndex}`
        ].join(";");
      }
      _renderCollapsedStackCards(notifications, startIndex) {
        return notifications.slice(startIndex, startIndex + 4).map((item, index) => `<div class="notification-stack-card" style="${this._stackCardStyle(item, index + 1)}" aria-hidden="true"></div>`).join("");
      }
      _severityLabel(severity) {
        switch (severity) {
          case "critical":
            return this._text("severity.critical", "Critical");
          case "warning":
            return this._text("severity.warning", "Warning");
          case "success":
            return this._text("severity.success", "OK");
          default:
            return this._text("severity.info", "Info");
        }
      }
      _render() {
        const root = this.shadowRoot;
        const active = root?.activeElement;
        const action = active instanceof HTMLElement ? active.dataset.action : void 0;
        const id = active instanceof HTMLElement ? active.dataset.id : void 0;
        this._renderContent();
        if (action && root) {
          const controls = [...root.querySelectorAll("[data-action]")];
          const restored = controls.find((node) => node.dataset.action === action && node.dataset.id === id);
          (restored ?? controls.find((node) => node.dataset.action === action) ?? controls[0])?.focus({ preventScroll: true });
        }
      }
      _renderContent() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config;
        const styles = {
          card: {
            background: sanitizeCssRuntimeValue(notificationRecord(config.styles.card).background, DEFAULT_CONFIG.styles.card.background),
            border: sanitizeCssRuntimeValue(notificationRecord(config.styles.card).border, DEFAULT_CONFIG.styles.card.border),
            border_radius: sanitizeCssRuntimeValue(notificationRecord(config.styles.card).border_radius, DEFAULT_CONFIG.styles.card.border_radius),
            box_shadow: sanitizeCssRuntimeValue(notificationRecord(config.styles.card).box_shadow, DEFAULT_CONFIG.styles.card.box_shadow),
            padding: sanitizeCssRuntimeValue(notificationRecord(config.styles.card).padding, DEFAULT_CONFIG.styles.card.padding),
            gap: sanitizeCssRuntimeValue(notificationRecord(config.styles.card).gap, DEFAULT_CONFIG.styles.card.gap)
          },
          icon: {
            background: sanitizeCssRuntimeValue(notificationRecord(config.styles.icon).background, DEFAULT_CONFIG.styles.icon.background),
            color: sanitizeCssRuntimeValue(notificationRecord(config.styles.icon).color, DEFAULT_CONFIG.styles.icon.color),
            size: sanitizeCssRuntimeValue(notificationRecord(config.styles.icon).size, DEFAULT_CONFIG.styles.icon.size)
          },
          title_size: sanitizeCssRuntimeValue(config.styles.title_size, DEFAULT_CONFIG.styles.title_size),
          item_radius: sanitizeCssRuntimeValue(config.styles.item_radius, DEFAULT_CONFIG.styles.item_radius),
          accent: sanitizeCssRuntimeValue(config.styles.accent, DEFAULT_CONFIG.styles.accent)
        };
        const notifications = this._getNotifications({ notifyMobile: true });
        const hiddenCount = Math.max(0, notifications.length - config.max_visible);
        const shouldStack = notifications.length > config.max_visible;
        const collapsedStackDepth = shouldStack && !this._expanded ? Math.min(4, hiddenCount) : 0;
        const collapsedStackReserve = collapsedStackDepth ? 4 + collapsedStackDepth * 5 : 0;
        const isCollapsingStack = this._collapsingStack && this._expanded;
        const visible = this._expanded || isCollapsingStack ? notifications : notifications.slice(0, config.max_visible);
        const hasNotifications = notifications.length > 0;
        const customEmptyMessage = String(config.empty_message ?? "").trim();
        const emptyText = customEmptyMessage || this._text("empty.message", "");
        const animations = this._getAnimationSettings();
        const nextNotificationIdsSignature = notifications.map((item) => item.id).join("|");
        const animateEntrance = animations.enabled && this._animateContentOnNextRender;
        const stackTransition = animations.enabled ? this._stackTransition : "";
        this._lastNotificationIdsSignature = nextNotificationIdsSignature;
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          --nodalia-surface: var(--card-background-color, rgba(32, 34, 42, 0.92));
          --nodalia-surface-soft: var(--ha-card-background, var(--card-background-color, rgba(32, 34, 42, 0.88)));
          --nodalia-border: var(--divider-color, rgba(255, 255, 255, 0.12));
          --nodalia-text: var(--primary-text-color, #f4f4f7);
          --nodalia-muted: var(--secondary-text-color, rgba(244, 244, 247, 0.62));
          --nodalia-user-card-bg: ${styles.card.background};
          display: block;
          overflow: visible;
        }
        * {
          box-sizing: border-box;
        }
        ha-card {
          color: var(--primary-text-color);
          display: block;
        }
        .notifications-card--list {
          background: transparent;
          border: 0;
          box-shadow: none;
          color: var(--primary-text-color);
          display: block;
          overflow: visible;
          padding: 0;
        }
        .notifications-card--empty {
          --notifications-accent: var(--success-color, #43a047);
          --notifications-surface-base: var(--nodalia-user-card-bg, var(--nodalia-surface-soft));
          background:
            radial-gradient(circle at 14% 16%, color-mix(in srgb, var(--notifications-accent) 14%, transparent) 0%, transparent 56%),
            var(--notifications-surface-base);
          border: ${styles.card.border};
          border-radius: ${styles.card.border_radius};
          box-shadow:
            ${styles.card.box_shadow},
            0 12px 26px rgba(0, 0, 0, 0.14);
          isolation: isolate;
          overflow: hidden;
          position: relative;
          transform: translateZ(0);
        }
        .notifications-card--empty::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px);
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        .notifications-card--empty::after {
          background: transparent;
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        .notifications-empty-inline {
          align-items: center;
          display: grid;
          gap: 12px;
          grid-template-columns: auto minmax(0, 1fr);
          min-height: 64px;
          padding: 10px 14px;
          position: relative;
          z-index: 1;
        }
        .notifications-empty-inline__icon {
          align-items: center;
          background: color-mix(in srgb, var(--notifications-accent) 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
          border: 0 solid transparent;
          border-radius: 999px;
          color: color-mix(in srgb, var(--notifications-accent) 78%, var(--primary-text-color));
          display: inline-flex;
          height: 44px;
          justify-content: center;
          width: 44px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 6%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.12);
        }
        .notifications-empty-inline__icon ha-icon {
          --mdc-icon-size: 20px;
        }
        .notifications-empty-inline__text {
          font-size: clamp(12px, 1.1vw, 14px);
          font-weight: 650;
          line-height: 1.15;
          overflow-wrap: anywhere;
        }
        .notifications-stack {
          --notifications-stack-reserve: ${collapsedStackReserve}px;
          align-content: start;
          align-items: start;
          display: grid;
          isolation: isolate;
          padding-bottom: var(--notifications-stack-reserve, 0px);
          position: relative;
        }
        .notifications-stack-toggle,
        .notification-item__dismiss,
        .notification-item__action {
          -webkit-backdrop-filter: blur(18px);
          align-items: center;
          appearance: none;
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 6px 14px rgba(0, 0, 0, 0.12);
          color: var(--nodalia-text, var(--primary-text-color));
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          justify-content: center;
          margin: 0;
          min-height: 24px;
          padding: 0 10px;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .notifications-stack-toggle:hover,
        .notification-item__dismiss:hover,
        .notification-item__action:hover {
          transform: translateY(-1px);
        }
        .notifications-list {
          align-content: start;
          align-items: start;
          display: grid;
          gap: 8px;
          isolation: isolate;
          position: relative;
          z-index: 6;
        }
        .notification-item {
          --notification-accent: ${styles.accent};
          --notification-surface-base: var(--nodalia-user-card-bg, var(--nodalia-surface-soft));
          align-items: start;
          align-self: start;
          background:
            radial-gradient(circle at 18% 20%, color-mix(in srgb, var(--notification-accent) 10%, transparent) 0%, color-mix(in srgb, var(--notification-accent) 4%, transparent) 48%, transparent 86%),
            var(--notification-surface-base);
          border: ${styles.card.border};
          border-radius: ${styles.item_radius};
          box-shadow:
            ${styles.card.box_shadow},
            0 12px 26px rgba(0, 0, 0, 0.14);
          display: grid;
          gap: 10px;
          grid-template-columns: auto minmax(0, 1fr);
          isolation: isolate;
          min-width: 0;
          min-height: 64px;
          overflow: hidden;
          padding: 12px 14px;
          position: relative;
          transform: translateZ(0);
          transform-origin: center top;
          z-index: 4;
        }
        .notification-item--collapsing-tail {
          pointer-events: none;
        }
        .notification-item::before {
          background: linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4%, transparent), rgba(255, 255, 255, 0));
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        .notification-item::after {
          background: transparent;
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        .notification-item--success {
          --notification-accent: var(--success-color, #43a047);
        }
        .notification-item--warning {
          --notification-accent: var(--warning-color, #f59e0b);
        }
        .notification-item--critical {
          --notification-accent: var(--error-color, #db4437);
        }
        .notification-item__icon {
          align-items: center;
          background: color-mix(in srgb, var(--notification-accent) 18%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent),
            0 8px 18px rgba(0, 0, 0, 0.1);
          color: var(--notification-icon-color, var(--notification-accent));
          display: inline-flex;
          height: 44px;
          justify-content: center;
          position: relative;
          width: 44px;
          z-index: 1;
        }
        .notification-item__icon ha-icon {
          --mdc-icon-size: 20px;
          color: var(--notification-icon-color, var(--notification-accent));
        }
        .notification-item__body {
          display: grid;
          gap: 5px;
          min-width: 0;
          position: relative;
          z-index: 1;
        }
        .notification-item__title-row {
          align-items: start;
          display: grid;
          gap: 6px;
          grid-template-columns: minmax(0, 1fr) auto auto auto;
        }
        .notification-item__mobile-hint {
          align-items: center;
          color: color-mix(in srgb, var(--primary-text-color) 58%, transparent);
          display: inline-flex;
          height: 20px;
          justify-content: center;
          opacity: 0.82;
          width: 20px;
        }
        .notification-item__mobile-hint ha-icon {
          --mdc-icon-size: 14px;
        }
        .notification-item__title {
          font-size: clamp(12px, 1.25vw, 14px);
          font-weight: 700;
          line-height: 1.15;
          overflow-wrap: anywhere;
        }
        .notification-item__dismiss {
          height: 24px;
          min-height: 24px;
          padding: 0;
          width: 24px;
        }
        .notification-item__dismiss ha-icon {
          --mdc-icon-size: 14px;
        }
        .notification-item__message {
          color: var(--primary-text-color);
          font-size: 12px;
          line-height: 1.25;
          overflow-wrap: anywhere;
        }
        .notification-item__chips {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          min-width: 0;
        }
        .notification-item__chips--top {
          align-self: start;
          flex-wrap: nowrap;
          justify-content: flex-end;
          max-width: min(42vw, 160px);
          overflow: hidden;
          padding-top: 1px;
        }
        .notification-item__chips--top .notification-item__chip {
          max-width: 100%;
        }
        .notification-item__chip {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 8%, var(--nodalia-user-card-bg, var(--nodalia-surface-soft)));
          border: 0;
          border-radius: 999px;
          color: var(--nodalia-muted, var(--secondary-text-color));
          display: inline-flex;
          flex: 0 1 auto;
          font-size: 10.5px;
          font-weight: 600;
          line-height: 1;
          min-height: 22px;
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          padding: 0 8px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .notification-item__chip--state {
          color: var(--nodalia-text, var(--primary-text-color));
        }
        .notification-item__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding-top: 1px;
        }
        .notification-item__action {
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, var(--notification-accent) 28%, transparent) 0%, color-mix(in srgb, var(--notification-accent) 15%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.22),
            0 6px 14px color-mix(in srgb, var(--notification-accent) 16%, rgba(0, 0, 0, 0.12));
          color: var(--primary-text-color);
          font-size: 11px;
          font-weight: 700;
        }
        .notification-stack-card {
          --stack-surface: var(--nodalia-user-card-bg, var(--nodalia-surface-soft));
          background:
            linear-gradient(135deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.02)),
            linear-gradient(135deg, color-mix(in srgb, var(--stack-accent, var(--primary-color)) 12%, var(--stack-surface)) 0%, color-mix(in srgb, var(--stack-accent, var(--primary-color)) 6%, var(--stack-surface)) 58%, var(--stack-surface) 100%),
            var(--stack-surface);
          border: ${styles.card.border};
          border-radius: ${styles.item_radius};
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 4%, transparent),
            0 10px 24px rgba(0, 0, 0, 0.08);
          height: calc(100% - 2px);
          left: var(--stack-inset, 4px);
          opacity: var(--stack-opacity, 0.72);
          overflow: hidden;
          pointer-events: none;
          position: absolute;
          right: var(--stack-inset, 4px);
          top: var(--stack-offset, 7px);
          z-index: calc(var(--stack-z, 2) - 8);
        }
        ${notifications_motion_default}
      ${card_focus_default}
      </style>
      <ha-card
        class="notifications-card ${hasNotifications ? "notifications-card--list" : "notifications-card--empty"} ${animations.enabled ? "notifications-card--animated" : ""} ${animateEntrance ? "notifications-card--enter" : ""} ${stackTransition ? `notifications-card--stack-${stackTransition}` : ""}"
        style="--notifications-content-duration:${animations.enabled ? animations.contentDuration : 0}ms; --notifications-button-bounce-duration:${animations.enabled ? animations.buttonBounceDuration : 0}ms;"
      >
          ${hasNotifications ? `
                <div class="notifications-stack">
                  <div class="notifications-list">
                    ${shouldStack && !this._expanded ? this._renderCollapsedStackCards(notifications, config.max_visible) : ""}
                    ${visible.map((item, index) => this._renderNotification(item, {
          primary: index === 0,
          index,
          exiting: isCollapsingStack && index >= config.max_visible,
          exitIndex: Math.max(0, index - config.max_visible)
        })).join("")}
                  </div>
                  ${shouldStack ? `
                        <div class="notifications-footer">
                          <button type="button" class="notifications-stack-toggle" data-action="toggle-stack" aria-expanded="${this._expanded ? "true" : "false"}" aria-label="${escapeHtml(this._expanded ? this._text("aria.showLess", "Show less") : this._text("aria.showAll", "Show all notifications"))}">
                            <ha-icon icon="${this._expanded ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                            <span>${this._expanded ? escapeHtml(this._text("actions.less", "Menos")) : hiddenCount}</span>
                          </button>
                        </div>
                      ` : ""}
                </div>
              ` : `
                <div class="notifications-empty-inline">
                  <div class="notifications-empty-inline__icon">
                    <ha-icon icon="mdi:check"></ha-icon>
                  </div>
                  <div class="notifications-empty-inline__text">${escapeHtml(emptyText)}</div>
                </div>
              `}
      </ha-card>
    `;
        if (animateEntrance) {
          this._scheduleEntranceAnimationReset(animations.contentDuration + 120);
        }
        this._stackTransition = "";
      }
    }
    _lazyNodaliaNotificationsCard = NodaliaNotificationsCard;
    return NodaliaNotificationsCard;
  }

  // src/shared/hass-context.ts
  var captureHassContext = (hass) => ({
    present: Boolean(hass),
    connection: hass?.connection,
    auth: hass?.auth,
    user: hass?.user?.id || "",
    admin: hass?.user?.is_admin === true
  });
  var sameHassContext = (a, b) => a.present === b.present && a.connection === b.connection && a.auth === b.auth && a.user === b.user && a.admin === b.admin;

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

  // src/shared/editor-radius.css
  var editor_radius_default = ".editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option{align-items:center;border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:12px;cursor:pointer;display:inline-flex;gap:8px;padding:8px 12px}.editor-chip-radius__option:has(input:checked){background:color-mix(in srgb,var(--primary-color) 10%,transparent);border-color:var(--primary-color)}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);appearance:auto;margin:0;min-height:auto;padding:0;width:auto}";

  // src/shared/editor-color.css
  var editor_color_default = ".editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 8%,transparent);border-radius:999px;cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-picker:hover,.editor-color-picker:focus-within{border-color:color-mix(in srgb,var(--primary-text-color) 22%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}";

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

  // src/cards/notifications/notifications-editor.ts
  var _lazyNodaliaNotificationsCardEditor;
  function loadNodaliaNotificationsCardEditor() {
    if (_lazyNodaliaNotificationsCardEditor) {
      return _lazyNodaliaNotificationsCardEditor;
    }
    class NodaliaNotificationsCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig({});
        this._hass = null;
        this._hassContext = null;
        this._entityOptionsSignature = "";
        this._smartEntityEditorEntities = [];
        this._showStyleSection = false;
        this._showConnectionsSection = false;
        this._showSmartSection = false;
        this._showCustomSection = true;
        this._showContextSection = false;
        this._showExternalAlertsSection = false;
        this._showAnimationSection = false;
        this._pendingEditorControlTags = /* @__PURE__ */ new Set();
        this._backgroundMobileSyncTimer = 0;
        this._lastBackgroundMobileSyncSignature = "";
        this._lastBackgroundMobileNativeSignature = "";
        this._engineStatus = null;
        this._engineStatusSignature = "";
        this._engineStatusInFlight = false;
        this._engineRequestGeneration = 0;
        this._backgroundSyncGeneration = 0;
        this._lastEmittedConfigSignature = "";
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
        void this._refreshEngineStatus();
      }
      _cancelBackgroundSync() {
        this._backgroundSyncGeneration++;
        if (this._backgroundMobileSyncTimer) window.clearTimeout(this._backgroundMobileSyncTimer);
        this._backgroundMobileSyncTimer = 0;
      }
      disconnectedCallback() {
        this._detachEditorShadowListeners();
        window.NodaliaUtils?.releaseEditorDialogLayoutFix?.(this);
        this._cancelBackgroundSync();
        this._engineRequestGeneration++;
        this._engineStatusInFlight = false;
      }
      set hass(hass) {
        const context = captureHassContext(hass);
        const changedContext = !this._hassContext || !sameHassContext(this._hassContext, context);
        this._hassContext = context;
        if (changedContext) {
          this._cancelBackgroundSync();
          this._engineRequestGeneration++;
          this._engineStatusInFlight = false;
          this._engineStatus = null;
          this._engineStatusSignature = "";
          this._lastBackgroundMobileNativeSignature = "";
          this._lastBackgroundMobileSyncSignature = "";
        }
        const nextSignature = this._getEntityOptionsSignature(hass);
        const shouldRender = changedContext || !this._hass || nextSignature !== this._entityOptionsSignature || !this.shadowRoot?.firstChild;
        this._hass = hass;
        this._entityOptionsSignature = nextSignature;
        if (shouldRender) {
          const focus = this._captureFocusState();
          this._render();
          this._restoreFocusState(focus);
        }
        void this._refreshEngineStatus();
      }
      setConfig(config) {
        const focus = this._captureFocusState();
        const next = normalizeConfig(config || {});
        const isFeedback = this._lastEmittedConfigSignature && JSON.stringify(next) === this._lastEmittedConfigSignature;
        if (isFeedback) {
          next.custom_notifications = this._config.custom_notifications;
          next.external_alerts = this._config.external_alerts;
        } else {
          this._cancelBackgroundSync();
          this._lastEmittedConfigSignature = "";
        }
        this._config = next;
        window.NodaliaUtils?.applyDefaultConfigNameFromEntity?.(this._config, this._hass);
        this._render();
        this._restoreFocusState(focus);
        void this._refreshEngineStatus();
      }
      /** Engine status drives which delivery fields the editor exposes; the bridge caches it for 30s. */
      async _refreshEngineStatus() {
        const backend = typeof window !== "undefined" ? window.NodaliaBackend : null;
        if (!backend || typeof backend.getEditorEngineStatus !== "function" || !this._hass || this._engineStatusInFlight) {
          return;
        }
        if (!this.isConnected) return;
        const generation = this._engineRequestGeneration;
        const hass = this._hass;
        this._engineStatusInFlight = true;
        try {
          const engine = await backend.getEditorEngineStatus(hass);
          if (!this.isConnected || generation !== this._engineRequestGeneration) return;
          const signature = window.NodaliaUtils?.engineStatusSignature?.(engine) ?? "";
          if (signature === this._engineStatusSignature) {
            return;
          }
          this._engineStatus = engine;
          this._engineStatusSignature = signature;
          if (this.isConnected && this.shadowRoot) {
            const focus = this._captureFocusState();
            this._render();
            this._restoreFocusState(focus);
          }
        } catch (_error) {
        } finally {
          if (generation === this._engineRequestGeneration) this._engineStatusInFlight = false;
        }
      }
      _engineBackgroundActive() {
        return this._engineStatus?.available === true && this._engineStatus?.caps?.notificationsBackground === true;
      }
      _renderEngineBannerHtml() {
        return window.NodaliaUtils?.renderEditorEngineBannerHtml?.({
          engine: this._engineStatus,
          label: (key) => this._editorLabel(key),
          extraRows: this._engineStatus?.caps?.notificationsInbox === true ? [this._editorLabel("ed.engine.inbox_synced")] : []
        }) || "";
      }
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils?.editorFilteredStatesSignature ? window.NodaliaUtils.editorFilteredStatesSignature(hass, this._config?.language, (id) => id.startsWith("calendar.") || id.startsWith("vacuum.") || id.startsWith("fan.") || id.startsWith("climate.") || id.startsWith("humidifier.") || id.startsWith("media_player.") || id.startsWith("weather.") || id.startsWith("binary_sensor.") || id.startsWith("sensor.") || id.startsWith("input_text.") || id.startsWith("notify.")) : Object.keys(hass?.states || {}).join("|");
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
          if (this.isConnected && this._hass && this.shadowRoot) {
            const focus = this._captureFocusState();
            this._render();
            this._restoreFocusState(focus);
          }
        }).catch(() => this._pendingEditorControlTags.delete(tagName));
      }
      _ensureEditorControlsReady() {
        this._watchEditorControlTag("ha-entity-picker");
        this._watchEditorControlTag("ha-selector");
        this._watchEditorControlTag("ha-icon-picker");
      }
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
      }
      _emitConfig() {
        const focus = this._captureFocusState();
        const next = normalizeConfig(this._config, { keepDrafts: true });
        const emitted = normalizeConfig(next);
        this._config = next;
        this._render();
        this._restoreFocusState(focus);
        const stripped = window.NodaliaUtils?.stripEqualToDefaults ? window.NodaliaUtils.stripEqualToDefaults(emitted, DEFAULT_CONFIG) : emitted;
        const persisted = compactConfig(stripped) || {};
        this._lastEmittedConfigSignature = JSON.stringify(normalizeConfig(persisted));
        fireEvent(this, "config-changed", { config: persisted });
        this._scheduleBackgroundMobileSyncFromEditor(emitted);
      }
      _scheduleBackgroundMobileSyncFromEditor(config = this._config, delay = 700) {
        this._cancelBackgroundSync();
        const normalized = normalizeConfig(config || {});
        if (!this._hass || !this.isConnected) {
          return;
        }
        if (this._backgroundMobileSyncTimer) {
          window.clearTimeout(this._backgroundMobileSyncTimer);
        }
        this._backgroundMobileSyncTimer = window.setTimeout(() => {
          this._backgroundMobileSyncTimer = 0;
          void this._syncBackgroundMobileConfigFromEditor(normalized);
        }, Math.max(0, Math.min(3e3, Number(delay) || 0)));
      }
      async _syncBackgroundMobileConfigFromEditor(config = this._config) {
        const normalized = normalizeConfig(config || {});
        const background = normalized.background_mobile || {};
        const webhookId = String(background.webhook || "").trim();
        if (!this.isConnected) {
          return false;
        }
        const generation = this._backgroundSyncGeneration;
        const hass = this._hass;
        const isCurrent = () => this.isConnected && generation === this._backgroundSyncGeneration;
        const expectedNative = getBackgroundMobileNativeSignature(normalized, hass);
        const previousNative = String(this._lastBackgroundMobileNativeSignature || "");
        if (previousNative === expectedNative.signature || previousNative === `active:${expectedNative.profileId}`) {
          return webhookId ? this._syncLegacyBackgroundMobileFallbackFromEditor(normalized, webhookId, false, hass, generation) : true;
        }
        const native = await syncBackgroundMobileNative(hass, normalized, { isCurrent }).catch(() => ({
          available: false,
          synced: false,
          transient: true,
          signature: ""
        }));
        if (!isCurrent()) return false;
        if (native.synced) {
          this._lastBackgroundMobileNativeSignature = native.signature;
          if (webhookId) {
            await this._syncLegacyBackgroundMobileFallbackFromEditor(normalized, webhookId, false, hass, generation);
          }
          return true;
        }
        if (native.transient === true || native.available === true) {
          return false;
        }
        this._lastBackgroundMobileNativeSignature = "";
        if (background.enabled !== true) {
          return false;
        }
        if (!webhookId) {
          return false;
        }
        if (normalized.security?.allow_webhooks_for_non_admin === false && !hass?.user?.is_admin) {
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn("Nodalia Notifications Card editor: background mobile sync webhook blocked for non-admin user (security.allow_webhooks_for_non_admin=false).");
          }
          return false;
        }
        const payload = buildBackgroundMobileWebhookPayload(normalized, hass, { enabled: true });
        if (backgroundMobilePayloadOverLimit(payload)) {
          if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn(
              `Nodalia Notifications Card editor: background mobile config exceeds ${BACKGROUND_MOBILE_MAX_CHUNKS} chunks (${payload.chunk_count}); sync skipped.`
            );
          }
          this._lastBackgroundMobileSyncSignature = "";
          return false;
        }
        const signature = `${webhookId}:${payload.config_hash}:${payload.chunk_count}`;
        if (signature === this._lastBackgroundMobileSyncSignature) {
          return true;
        }
        const post = typeof window !== "undefined" && window.NodaliaUtils?.postHomeAssistantWebhook;
        if (typeof post !== "function") {
          return false;
        }
        try {
          const ok = Boolean(await post(webhookId, payload, hass));
          if (!isCurrent()) return false;
          if (ok) {
            this._lastBackgroundMobileSyncSignature = signature;
          }
          return ok;
        } catch (_error) {
          return false;
        }
      }
      async _syncLegacyBackgroundMobileFallbackFromEditor(config, webhookId, enabled, hass = this._hass, generation = this._backgroundSyncGeneration) {
        const isCurrent = () => this.isConnected && generation === this._backgroundSyncGeneration;
        if (!isCurrent()) return false;
        if (config.security?.allow_webhooks_for_non_admin === false && !hass?.user?.is_admin) {
          return false;
        }
        const payload = buildBackgroundMobileWebhookPayload(config, hass, { enabled });
        if (backgroundMobilePayloadOverLimit(payload)) {
          return false;
        }
        const signature = `${webhookId}:${payload.config_hash}:${payload.chunk_count}`;
        if (signature === this._lastBackgroundMobileSyncSignature) {
          return true;
        }
        const post = typeof window !== "undefined" && window.NodaliaUtils?.postHomeAssistantWebhook;
        if (typeof post !== "function") {
          return false;
        }
        try {
          const ok = Boolean(await post(webhookId, payload, hass));
          if (!isCurrent()) return false;
          if (ok) {
            this._lastBackgroundMobileSyncSignature = signature;
          }
          return ok;
        } catch (_error) {
          return false;
        }
      }
      _editorLabel(s) {
        if (typeof s !== "string" || !window.NodaliaI18n?.editorStr) {
          return s;
        }
        return window.NodaliaI18n.editorStr(this._hass, this._config?.language ?? "auto", s);
      }
      _readFieldValue(input) {
        const type = input.dataset.valueType || "string";
        if (type === "boolean") {
          return input instanceof HTMLInputElement && input.checked;
        }
        if (type === "number") {
          return parseFiniteNumericValue(input.value) ?? void 0;
        }
        if (type === "color") {
          return formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
        }
        if (type === "entity-list") {
          return normalizeEntityList(input.value);
        }
        if (type === "csv") {
          return normalizeStringList(input.value);
        }
        return input.value;
      }
      _entityDomainsForListField(field) {
        switch (String(field || "")) {
          case "calendar_entities":
            return ["calendar"];
          case "vacuum_entities":
            return ["vacuum"];
          case "vacuum_error_entities":
            return ["sensor"];
          case "fan_entities":
            return ["fan"];
          case "climate_entities":
            return ["climate"];
          case "humidifier_entities":
            return ["humidifier"];
          case "media_player_entities":
            return ["media_player"];
          case "weather_entities":
            return ["weather"];
          case "motion_entities":
          case "door_entities":
          case "window_entities":
            return ["binary_sensor"];
          case "temperature_entities":
          case "humidity_entities":
          case "outdoor_temperature_entities":
          case "outdoor_humidity_entities":
          case "battery_entities":
          case "humidifier_fill_entities":
          case "humidifier_full_entities":
          case "ink_entities":
            return ["sensor"];
          case "mobile_notifications.entities":
            return ["notify"];
          default:
            return [];
        }
      }
      _setFieldValue(path, value) {
        const parts = path.split(".");
        const root = parts[0];
        if (root === "custom_notifications" || root === "external_alerts") {
          const index = parseFiniteNumericValue(parts[1]);
          const rows = this._config[root];
          if (index === null || !Number.isInteger(index) || index < 0 || index >= rows.length) return;
          const field = parts[2] || "";
          const allowed = root === "custom_notifications" ? ["title", "message", "icon", "tint_color", "severity", "entity", "attribute", "condition", "value", "action_label", "action_type", "service", "service_data", "url", "mobile", "tap_action"] : ["id", "type", "title", "message", "severity", "mobile", "tap_action"];
          if (!allowed.includes(field) || parts.length !== 3 && (field !== "tap_action" || parts.length !== 4 || !["action", "entity", "navigation_path", "url_path", "new_tab"].includes(parts[3] || ""))) return;
        }
        const smartEntityMatch = String(path || "").match(/^smart_entity_overrides\.(\d+)\./);
        if (root === "smart_entity_overrides" && !smartEntityMatch) return;
        if (smartEntityMatch) {
          const index = Number(smartEntityMatch[1]);
          const entity = this._smartEntityEditorEntities?.[index] || "";
          const relativePath = String(path || "").split(".").slice(2).join(".");
          if (!entity || !["title", "message", "tint_color", "url", "action_label", "mobile", "tap_action"].includes(parts[2] || "") || parts.length !== 3 && (parts[2] !== "tap_action" || parts.length !== 4 || !["action", "entity", "navigation_path", "url_path", "new_tab"].includes(parts[3] || ""))) {
            return;
          }
          if (!Array.isArray(this._config.smart_entity_overrides)) {
            this._config.smart_entity_overrides = [];
          }
          let overrideIndex = this._config.smart_entity_overrides.findIndex((item) => item?.entity === entity);
          if (overrideIndex < 0) {
            overrideIndex = this._config.smart_entity_overrides.length;
            this._config.smart_entity_overrides.push(normalizeSmartEntityOverrideOptions({ entity }));
          }
          if (value === "" || value === void 0 || value === null) {
            deleteByPath(this._config.smart_entity_overrides[overrideIndex], relativePath);
          } else {
            setByPath2(this._config.smart_entity_overrides[overrideIndex], relativePath, value);
          }
          return;
        }
        if (value === "" || value === void 0 || value === null || Array.isArray(value) && !value.length) {
          deleteByPath(this._config, path);
          return;
        }
        setByPath2(this._config, path, value);
      }
      _setEntityListItem(field, index, value) {
        const key = String(field || "");
        if (!key || !this._entityDomainsForListField(key).length) {
          return;
        }
        const current = normalizeEntityList(getByPath(this._config, key));
        const nextValue = String(value || "").trim();
        const safeIndex = index;
        if (!Number.isInteger(index) || index < 0 || index > current.length) return;
        this._cancelBackgroundSync();
        if (nextValue) {
          current[safeIndex] = nextValue;
        } else {
          current.splice(safeIndex, 1);
        }
        const filtered = normalizeEntityList(current, this._entityDomainsForListField(key));
        this._setFieldValue(key, filtered);
      }
      _addEntityListItem(field) {
        const key = String(field || "");
        if (!key || !this._entityDomainsForListField(key).length) {
          return;
        }
        const current = normalizeEntityList(getByPath(this._config, key), this._entityDomainsForListField(key));
        current.push("");
        setByPath2(this._config, key, current);
        this._emitConfig();
      }
      _removeEntityListItem(field, index) {
        const key = String(field || "");
        if (!key || !this._entityDomainsForListField(key).length) {
          return;
        }
        const current = normalizeEntityList(getByPath(this._config, key), this._entityDomainsForListField(key));
        const safeIndex = Number(index);
        if (Number.isInteger(safeIndex) && safeIndex >= 0 && safeIndex < current.length) {
          current.splice(safeIndex, 1);
        } else return;
        this._setFieldValue(key, current);
        this._emitConfig();
      }
      _onShadowInput(event) {
        const input = event.composedPath().find(isNativeEditorInput);
        if (input?.dataset?.listField) {
          event.stopPropagation();
          this._setEntityListItem(input.dataset.listField, parseFiniteNumericValue(input.dataset.index) ?? -1, input.value);
          if (event.type === "change") {
            this._emitConfig();
          }
          return;
        }
        if (!input?.dataset?.field) {
          return;
        }
        event.stopPropagation();
        this._cancelBackgroundSync();
        this._setFieldValue(input.dataset.field, this._readFieldValue(input));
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
        if (typeof control.dataset.value === "string") {
          control.dataset.value = String(nextValue || "");
        }
        if (control.dataset.listField) {
          this._setEntityListItem(control.dataset.listField, parseFiniteNumericValue(control.dataset.index) ?? -1, nextValue);
          this._emitConfig();
          return;
        }
        this._setFieldValue(control.dataset.field, nextValue);
        this._emitConfig();
      }
      _onShadowClick(event) {
        const toggle = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorToggle));
        if (toggle) {
          event.preventDefault();
          event.stopPropagation();
          if (toggle.dataset.editorToggle === "styles") {
            this._showStyleSection = !this._showStyleSection;
          } else if (toggle.dataset.editorToggle === "connections") {
            this._showConnectionsSection = !this._showConnectionsSection;
          } else if (toggle.dataset.editorToggle === "smart") {
            this._showSmartSection = !this._showSmartSection;
          } else if (toggle.dataset.editorToggle === "custom") {
            this._showCustomSection = !this._showCustomSection;
          } else if (toggle.dataset.editorToggle === "context") {
            this._showContextSection = !this._showContextSection;
          } else if (toggle.dataset.editorToggle === "external") {
            this._showExternalAlertsSection = !this._showExternalAlertsSection;
          } else if (toggle.dataset.editorToggle === "animations") {
            this._showAnimationSection = !this._showAnimationSection;
          }
          this._render();
          return;
        }
        const button = event.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.editorAction));
        if (!button) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const index = parseFiniteNumericValue(button.dataset.index) ?? -1;
        if (!Array.isArray(this._config.custom_notifications)) {
          this._config.custom_notifications = [];
        }
        switch (button.dataset.editorAction) {
          case "add-entity-list-item":
            this._addEntityListItem(button.dataset.field || "");
            break;
          case "remove-entity-list-item":
            this._removeEntityListItem(button.dataset.field || "", index);
            break;
          case "add-custom":
            this._config.custom_notifications.push(...normalizeCustomNotifications([{
              _draft: true,
              title: "",
              message: "",
              icon: "mdi:bell-outline",
              severity: "info",
              condition: "always",
              action_type: "none"
            }], { keepDrafts: true }));
            this._emitConfig();
            break;
          case "remove-custom":
            if (Number.isInteger(index) && index >= 0 && index < this._config.custom_notifications.length) {
              this._config.custom_notifications.splice(index, 1);
              this._emitConfig();
            }
            break;
          case "move-custom-up":
            if (Number.isInteger(index) && index > 0 && index < this._config.custom_notifications.length) {
              const [item] = this._config.custom_notifications.splice(index, 1);
              this._config.custom_notifications.splice(index - 1, 0, ...item ? [item] : []);
              this._emitConfig();
            }
            break;
          case "move-custom-down":
            if (Number.isInteger(index) && index >= 0 && index < this._config.custom_notifications.length - 1) {
              const [item] = this._config.custom_notifications.splice(index, 1);
              this._config.custom_notifications.splice(index + 1, 0, ...item ? [item] : []);
              this._emitConfig();
            }
            break;
          case "add-external-alert":
            if (!Array.isArray(this._config.external_alerts)) {
              this._config.external_alerts = [];
            }
            this._config.external_alerts.push(...normalizeExternalAlerts([{
              _draft: true,
              id: "",
              type: "camera_event",
              title: "",
              message: "",
              severity: "warning",
              mobile: "auto"
            }], { keepDrafts: true }));
            this._showExternalAlertsSection = true;
            this._emitConfig();
            break;
          case "remove-external-alert":
            if (Number.isInteger(index) && index >= 0 && index < this._config.external_alerts.length) {
              this._config.external_alerts.splice(index, 1);
              this._emitConfig();
            }
            break;
          default:
            break;
        }
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tPlaceholder = options.placeholder ? this._editorLabel(options.placeholder) : "";
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <input
          type="${escapeHtml(options.type || "text")}"
          data-field="${escapeHtml(field)}"
          data-value-type="${escapeHtml(options.valueType || "string")}"
          value="${escapeHtml(value ?? "")}"
          ${tPlaceholder ? `placeholder="${escapeHtml(tPlaceholder)}"` : ""}
        />
      </label>
    `;
      }
      _renderTextareaField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tPlaceholder = options.placeholder ? this._editorLabel(options.placeholder) : "";
        return `
      <label class="editor-field editor-field--full">
        <span>${escapeHtml(tLabel)}</span>
        <textarea
          data-field="${escapeHtml(field)}"
          data-value-type="${escapeHtml(options.valueType || "string")}"
          ${tPlaceholder ? `placeholder="${escapeHtml(tPlaceholder)}"` : ""}
        >${escapeHtml(value ?? "")}</textarea>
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
      _renderCheckboxField(label, field, checked) {
        const tLabel = this._editorLabel(label);
        return `
      <label class="editor-toggle">
        <input type="checkbox" data-field="${escapeHtml(field)}" data-value-type="boolean" ${checked ? "checked" : ""} />
        <span class="editor-toggle__switch" aria-hidden="true"></span>
        <span>${escapeHtml(tLabel)}</span>
      </label>
    `;
      }
      _renderIconPickerField(label, field, value, options = {}) {
        const fullWidth = options.fullWidth !== false;
        const tLabel = this._editorLabel(label);
        return `
      <div class="editor-field ${fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="icon"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(value || "")}"
          data-placeholder="${escapeHtml(options.placeholder || "mdi:bell-outline")}"
        ></div>
      </div>
    `;
      }
      _renderColorField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tColorCustom = this._editorLabel("ed.notifications.custom_color");
        const fallbackValue = options.fallbackValue || getEditorColorFallbackValue(field);
        const currentValue = value === void 0 || value === null || value === "" ? fallbackValue : String(value);
        const color = getEditorColorModel(currentValue, fallbackValue);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div class="editor-color-field">
          <label class="editor-color-picker" title="${escapeHtml(tColorCustom)}">
            <input
              type="color"
              data-field="${escapeHtml(field)}"
              data-value-type="color"
              data-alpha="${escapeHtml(color.alpha)}"
              value="${escapeHtml(color.hex)}"
              aria-label="${escapeHtml(tLabel)}"
            />
            <span class="editor-color-swatch" style="--editor-swatch: ${escapeHtml(currentValue)};" aria-hidden="true"></span>
          </label>
        </div>
      </div>
    `;
      }
      _renderEntityPickerField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tPlaceholder = options.placeholder ? this._editorLabel(options.placeholder) : "";
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <div
          class="editor-control-host"
          data-mounted-control="entity"
          data-field="${escapeHtml(field)}"
          data-value="${escapeHtml(value || "")}"
          ${options.domains ? `data-domains="${escapeHtml(options.domains)}"` : ""}
          data-placeholder="${escapeHtml(tPlaceholder)}"
        ></div>
      </div>
    `;
      }
      _renderEntityListField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const tPlaceholder = options.placeholder ? this._editorLabel(options.placeholder) : "";
        const domains = options.domains || this._entityDomainsForListField(field).join(",");
        const items = normalizeEntityList(value, this._entityDomainsForListField(field));
        const rows = [...items, ""];
        return `
      <div class="editor-field editor-field--full editor-field--entity-list">
        <span>${escapeHtml(tLabel)}</span>
        <div class="editor-entity-list">
          ${rows.map((entityId, index) => {
          const isNewRow = index >= items.length;
          return `
              <div class="editor-entity-list__row">
                <div
                  class="editor-control-host"
                  data-mounted-control="entity"
                  data-field="${escapeHtml(`${field}.${index}`)}"
                  data-list-field="${escapeHtml(field)}"
                  data-index="${index}"
                  data-value="${escapeHtml(entityId)}"
                  data-domains="${escapeHtml(domains)}"
                  data-placeholder="${escapeHtml(tPlaceholder)}"
                ></div>
                ${isNewRow ? `<span class="editor-entity-list__spacer" aria-hidden="true"></span>` : `<button type="button" class="editor-entity-list__remove" data-editor-action="remove-entity-list-item" data-field="${escapeHtml(field)}" data-index="${index}" aria-label="${escapeHtml(`${this._editorLabel("ed.notifications.remove_entity_row")} ${tLabel}`)}">
                        <ha-icon icon="mdi:close"></ha-icon>
                      </button>`}
              </div>
            `;
        }).join("")}
        </div>
      </div>
    `;
      }
      _mountEntityPicker(host) {
        if (window.NodaliaUtils?.mountEntityPickerHost) {
          window.NodaliaUtils.mountEntityPickerHost(host, {
            hass: this._hass,
            field: host.dataset.field || "",
            value: host.dataset.value || "",
            placeholder: host.dataset.placeholder || "",
            onShadowInput: this._onShadowInput,
            onShadowValueChanged: this._onShadowValueChanged,
            copyDatasetFromHost: true
          });
        }
        const control = host.firstElementChild;
        if (!(control instanceof HTMLElement)) {
          return;
        }
        const allowedDomains = String(host.dataset.domains || "").split(",").map((domain) => domain.trim()).filter(Boolean);
        if (!allowedDomains.length) {
          return;
        }
        if (control.tagName === "HA-ENTITY-PICKER") {
          Object.assign(control, { includeDomains: allowedDomains });
          Object.assign(control, { entityFilter: (stateObj) => allowedDomains.some((domain) => String(stateObj?.entity_id || "").startsWith(`${domain}.`)) });
          return;
        }
        if (control.tagName === "HA-SELECTOR") {
          Object.assign(control, { selector: {
            entity: allowedDomains.length === 1 ? { domain: allowedDomains[0] } : { domain: allowedDomains }
          } });
        }
      }
      _mountIconPicker(host) {
        if (window.NodaliaUtils?.mountIconPickerHost) {
          window.NodaliaUtils.mountIconPickerHost(host, {
            hass: this._hass,
            value: host.dataset.value || "",
            placeholder: host.dataset.placeholder || "mdi:bell-outline",
            onShadowInput: this._onShadowInput,
            onShadowValueChanged: this._onShadowValueChanged,
            copyDatasetFromHost: true
          });
          const control = host.firstElementChild;
          if (control instanceof HTMLElement) {
            control.dataset.field = host.dataset.field || "";
          }
        }
      }
      _smartEntityEditorRows(config) {
        const labels = [
          ["calendar_entities", "ed.notifications.conn_label_calendar"],
          ["vacuum_entities", "ed.notifications.conn_label_vacuum"],
          ["vacuum_error_entities", "ed.notifications.conn_label_vacuum_error"],
          ["weather_entities", "ed.notifications.conn_label_weather"],
          ["media_player_entities", "ed.notifications.conn_label_media"],
          ["motion_entities", "ed.notifications.conn_label_motion"],
          ["door_entities", "ed.notifications.conn_label_door"],
          ["window_entities", "ed.notifications.conn_label_window"],
          ["temperature_entities", "ed.notifications.conn_label_temperature"],
          ["humidity_entities", "ed.notifications.conn_label_humidity"],
          ["outdoor_temperature_entities", "ed.notifications.conn_label_outdoor_temperature"],
          ["outdoor_humidity_entities", "ed.notifications.conn_label_outdoor_humidity"],
          ["climate_entities", "ed.notifications.conn_label_climate"],
          ["humidifier_entities", "ed.notifications.conn_label_humidifier"],
          ["battery_entities", "ed.notifications.conn_label_battery"],
          ["humidifier_fill_entities", "ed.notifications.conn_label_tank"],
          ["ink_entities", "ed.notifications.conn_label_ink"]
        ];
        const byEntity = new Map((config.smart_entity_overrides || []).map((item) => [item.entity, item]));
        const seen = /* @__PURE__ */ new Set();
        const rows = [];
        labels.forEach(([field, label]) => {
          normalizeEntityList(config[field]).forEach((entity) => {
            if (!entity || seen.has(entity)) {
              return;
            }
            seen.add(entity);
            rows.push({
              label,
              ...normalizeSmartEntityOverrideOptions({ entity, ...byEntity.get(entity) || {} })
            });
          });
        });
        (config.smart_entity_overrides || []).forEach((item) => {
          if (item.entity && !seen.has(item.entity)) {
            seen.add(item.entity);
            rows.push({ label: "ed.notifications.conn_label_manual", ...item });
          }
        });
        return rows.map((item) => ({
          entity: item.entity,
          label: item.label || "ed.notifications.conn_label_entity",
          title: item.title || "",
          message: item.message || "",
          tint_color: item.tint_color || "",
          url: item.url || "",
          action_label: item.action_label || "",
          tap_action: normalizeNotificationTapAction(item.tap_action),
          mobile: normalizeSmartEntityMobile(item.mobile)
        }));
      }
      _renderNotificationTapActionFields(fieldBase, tapAction, options = {}) {
        const action = normalizeNotificationTapAction(tapAction);
        const actionOptions = [
          { value: "none", label: "ed.notifications.action_none" },
          { value: "more-info", label: "ed.notifications.action_more_info" },
          { value: "navigate", label: "ed.notifications.action_navigate" },
          { value: "url", label: "ed.notifications.action_url" },
          { value: "toggle", label: "ed.notifications.action_toggle" }
        ];
        return `
      ${this._renderSelectField(options.label || "ed.notifications.field_tap_action", `${fieldBase}.action`, action.action, actionOptions, { fullWidth: true })}
      ${action.action === "navigate" ? this._renderTextField("ed.notifications.field_navigation_path", `${fieldBase}.navigation_path`, action.navigation_path, {
          placeholder: "#camera",
          fullWidth: true
        }) : ""}
      ${action.action === "url" ? `
            ${this._renderTextField("ed.notifications.field_url_path", `${fieldBase}.url_path`, action.url_path, {
          placeholder: "https://...",
          fullWidth: true
        })}
            ${this._renderCheckboxField("ed.notifications.field_new_tab", `${fieldBase}.new_tab`, action.new_tab === true)}
          ` : ""}
      ${action.action === "more-info" || action.action === "toggle" ? this._renderEntityPickerField("ed.notifications.field_action_entity", `${fieldBase}.entity`, action.entity, {
          placeholder: options.entityPlaceholder || "ed.notifications.placeholder_action_entity",
          fullWidth: true
        }) : ""}
    `;
      }
      _renderMobilePolicyField(field, value, options = {}) {
        return this._renderSelectField(options.label || "ed.notifications.field_mobile", field, normalizeMobilePolicy(value), [
          { value: "auto", label: "ed.notifications.mobile_policy_auto" },
          { value: "push", label: "ed.notifications.mobile_policy_push" },
          { value: "card_only", label: "ed.notifications.mobile_policy_card_only" },
          { value: "off", label: "ed.notifications.mobile_policy_off" }
        ], { fullWidth: options.fullWidth !== false });
      }
      _renderExternalAlerts(config) {
        const rows = config.external_alerts || [];
        if (!rows.length) {
          return `<div class="editor-empty">${escapeHtml(this._editorLabel("ed.notifications.external_alerts_empty"))}</div>`;
        }
        return rows.map((item, index) => `
      <div class="editor-action">
        <div class="editor-action__header">
          <div class="editor-action__title">${escapeHtml(this._editorLabel("ed.notifications.external_alert_n"))} ${index + 1}</div>
          <div class="editor-action__buttons">
            <button type="button" data-editor-action="remove-external-alert" data-index="${index}">${escapeHtml(this._editorLabel("ed.notifications.remove"))}</button>
          </div>
        </div>
        <div class="editor-grid">
          ${this._renderTextField("ed.notifications.external_alert_id", `external_alerts.${index}.id`, item.id, { placeholder: "entrance_person" })}
          ${this._renderSelectField("ed.notifications.external_alert_type", `external_alerts.${index}.type`, item.type || "external_alert", [
          { value: "camera_event", label: "ed.notifications.external_alert_camera" },
          { value: "security_event", label: "ed.notifications.external_alert_security" },
          { value: "external_alert", label: "ed.notifications.external_alert_generic" }
        ])}
          ${this._renderTextField("ed.notifications.field_title", `external_alerts.${index}.title`, item.title)}
          ${this._renderTextareaField("ed.notifications.field_message", `external_alerts.${index}.message`, item.message)}
          ${this._renderSelectField("ed.notifications.field_severity", `external_alerts.${index}.severity`, item.severity, [
          { value: "info", label: "ed.notifications.severity_info" },
          { value: "success", label: "ed.notifications.severity_ok" },
          { value: "warning", label: "ed.notifications.severity_warning" },
          { value: "critical", label: "ed.notifications.severity_critical" }
        ])}
          ${this._renderEntityPickerField("ed.notifications.field_optional_entity", `external_alerts.${index}.entity`, item.entity, { fullWidth: true })}
          ${this._renderMobilePolicyField(`external_alerts.${index}.mobile`, item.mobile)}
        </div>
      </div>
    `).join("");
      }
      _renderSmartNotificationOptions(config) {
        const rows = [
          ["hot", "ed.notifications.smart_hot", "ed.notifications.smart_ph_hot_title", "ed.notifications.smart_ph_hot_message"],
          ["cold", "ed.notifications.smart_cold", "ed.notifications.smart_ph_cold_title", "ed.notifications.smart_ph_cold_message"],
          ["humidity_high", "ed.notifications.smart_humidity_high", "ed.notifications.smart_ph_humidity_high_title", "ed.notifications.smart_ph_humidity_high_message"],
          ["humidity_low", "ed.notifications.smart_humidity_low", "ed.notifications.smart_ph_humidity_low_title", "ed.notifications.smart_ph_humidity_low_message"],
          ["rain", "ed.notifications.smart_rain", "ed.notifications.smart_ph_rain_title", "ed.notifications.smart_ph_rain_message"],
          ["media_left_on", "ed.notifications.smart_media_left_on", "ed.notifications.smart_ph_media_title", "ed.notifications.smart_ph_media_message"],
          ["battery_low", "ed.notifications.smart_battery_low", "ed.notifications.smart_ph_battery_title", "ed.notifications.smart_ph_battery_message"],
          ["humidifier_fill_low", "ed.notifications.smart_tank_low", "ed.notifications.smart_ph_tank_title", "ed.notifications.smart_ph_tank_message"],
          ["humidifier_fill_full", "ed.notifications.smart_tank_full", "ed.notifications.smart_ph_tank_full_title", "ed.notifications.smart_ph_tank_full_message"],
          ["ink_low", "ed.notifications.smart_ink_low", "ed.notifications.smart_ph_ink_title", "ed.notifications.smart_ph_ink_message"]
        ];
        return rows.map(([key, label, titlePlaceholder, messagePlaceholder]) => {
          const item = config.smart_notifications[key] ?? normalizeSmartNotificationOptions({});
          return `
        <div class="editor-action">
          <div class="editor-action__header">
            <div class="editor-action__title">${escapeHtml(this._editorLabel(label))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderTextField("ed.notifications.field_custom_title", `smart_notifications.${key}.title`, item.title, { placeholder: titlePlaceholder })}
            ${this._renderColorField("ed.notifications.field_tint_color", `smart_notifications.${key}.tint_color`, item.tint_color)}
            ${this._renderMobilePolicyField(`smart_notifications.${key}.mobile`, item.mobile)}
            ${this._renderTextareaField("ed.notifications.field_custom_message", `smart_notifications.${key}.message`, item.message, { placeholder: messagePlaceholder })}
            ${this._renderTextField("ed.notifications.field_url_label", `smart_notifications.${key}.action_label`, item.action_label, { placeholder: "ed.notifications.url_label_placeholder", fullWidth: true })}
            ${this._renderNotificationTapActionFields(`smart_notifications.${key}.tap_action`, item.tap_action)}
            ${this._renderTextField("ed.notifications.field_optional_url", `smart_notifications.${key}.url`, item.url, { placeholder: "https://...", fullWidth: true })}
          </div>
        </div>
      `;
        }).join("");
      }
      _renderSmartEntityOverrides(config) {
        const rows = this._smartEntityEditorRows(config);
        this._smartEntityEditorEntities = rows.map((item) => item.entity);
        if (!rows.length) {
          return `<div class="editor-empty">${escapeHtml(this._editorLabel("ed.notifications.smart_empty_connections"))}</div>`;
        }
        return rows.map((item, index) => `
      <div class="editor-action">
        <div class="editor-action__header">
          <div>
            <div class="editor-action__title">${escapeHtml(this._editorLabel(item.label))} · ${escapeHtml(friendlyName(this._hass, item.entity) || item.entity)}</div>
            <div class="editor-action__subtitle">${escapeHtml(item.entity)}</div>
          </div>
        </div>
        <div class="editor-grid">
          ${this._renderMobilePolicyField(`smart_entity_overrides.${index}.mobile`, item.mobile)}
          ${this._renderTextField("ed.notifications.field_title_entity_only", `smart_entity_overrides.${index}.title`, item.title, { placeholder: "ed.notifications.placeholder_use_global_title" })}
          ${this._renderColorField("ed.notifications.field_color_entity_only", `smart_entity_overrides.${index}.tint_color`, item.tint_color)}
          ${this._renderTextareaField("ed.notifications.field_message_entity_only", `smart_entity_overrides.${index}.message`, item.message, { placeholder: "ed.notifications.placeholder_use_global_message" })}
          ${this._renderTextField("ed.notifications.field_url_label", `smart_entity_overrides.${index}.action_label`, item.action_label, { placeholder: "ed.notifications.url_label_placeholder" })}
          ${this._renderNotificationTapActionFields(`smart_entity_overrides.${index}.tap_action`, item.tap_action)}
          ${this._renderTextField("ed.notifications.field_url_entity_only", `smart_entity_overrides.${index}.url`, item.url, { placeholder: "https://...", fullWidth: true })}
        </div>
      </div>
    `).join("");
      }
      _renderCustomNotifications(config) {
        if (!config.custom_notifications.length) {
          return `<div class="editor-empty">${escapeHtml(this._editorLabel("ed.notifications.custom_empty"))}</div>`;
        }
        return config.custom_notifications.map((item, index) => `
      <div class="editor-action">
        <div class="editor-action__header">
          <div class="editor-action__title">${escapeHtml(this._editorLabel("ed.notifications.custom_notification_n"))} ${index + 1}</div>
          <div class="editor-action__buttons">
            <button type="button" data-editor-action="move-custom-up" data-index="${index}">${escapeHtml(this._editorLabel("ed.notifications.move_up"))}</button>
            <button type="button" data-editor-action="move-custom-down" data-index="${index}">${escapeHtml(this._editorLabel("ed.notifications.move_down"))}</button>
            <button type="button" data-editor-action="remove-custom" data-index="${index}">${escapeHtml(this._editorLabel("ed.notifications.remove"))}</button>
          </div>
        </div>
        <div class="editor-grid">
          ${this._renderTextField("ed.notifications.field_title", `custom_notifications.${index}.title`, item.title, { placeholder: "ed.notifications.placeholder_notice" })}
          ${this._renderIconPickerField("ed.notifications.field_icon", `custom_notifications.${index}.icon`, item.icon)}
          ${this._renderTextareaField("ed.notifications.field_message", `custom_notifications.${index}.message`, item.message, { placeholder: "ed.notifications.placeholder_visible_text" })}
          ${this._renderSelectField("ed.notifications.field_severity", `custom_notifications.${index}.severity`, item.severity, [
          { value: "info", label: "ed.notifications.severity_info" },
          { value: "success", label: "ed.notifications.severity_ok" },
          { value: "warning", label: "ed.notifications.severity_warning" },
          { value: "critical", label: "ed.notifications.severity_critical" }
        ])}
          ${this._renderColorField("ed.notifications.field_custom_tint", `custom_notifications.${index}.tint_color`, item.tint_color, { fullWidth: true })}
          ${this._renderMobilePolicyField(`custom_notifications.${index}.mobile`, item.mobile)}
          ${this._renderEntityPickerField("ed.notifications.field_optional_entity", `custom_notifications.${index}.entity`, item.entity, { fullWidth: true })}
          ${this._renderTextField("ed.notifications.field_optional_attribute", `custom_notifications.${index}.attribute`, item.attribute, { placeholder: "temperature" })}
          ${this._renderSelectField("ed.notifications.field_condition", `custom_notifications.${index}.condition`, item.condition, [
          { value: "always", label: "ed.notifications.cond_always" },
          { value: "on", label: "ed.notifications.cond_on" },
          { value: "off", label: "ed.notifications.cond_off" },
          { value: "unavailable", label: "ed.notifications.cond_unavailable" },
          { value: "equals", label: "ed.notifications.cond_equals" },
          { value: "not_equals", label: "ed.notifications.cond_not_equals" },
          { value: "above", label: "ed.notifications.cond_above" },
          { value: "below", label: "ed.notifications.cond_below" },
          { value: "missing", label: "ed.notifications.cond_missing" }
        ])}
          ${this._renderTextField("ed.notifications.field_condition_value", `custom_notifications.${index}.value`, item.value, { placeholder: "27" })}
          ${this._renderSelectField("ed.notifications.field_action", `custom_notifications.${index}.action_type`, item.action_type, [
          { value: "none", label: "ed.notifications.action_none" },
          { value: "more-info", label: "ed.notifications.action_more_info" },
          { value: "url", label: "ed.notifications.action_url" },
          { value: "toggle", label: "ed.notifications.action_toggle" },
          { value: "service", label: "ed.notifications.action_service" }
        ])}
          ${this._renderTextField("ed.notifications.field_action_label", `custom_notifications.${index}.action_label`, item.action_label, { placeholder: "ed.notifications.placeholder_run" })}
          ${this._renderNotificationTapActionFields(`custom_notifications.${index}.tap_action`, item.tap_action)}
          ${item.action_type === "url" ? this._renderTextField("ed.notifications.field_url_plain", `custom_notifications.${index}.url`, item.url, {
          placeholder: "https://...",
          fullWidth: true
        }) : ""}
          ${item.action_type === "service" ? `
                ${this._renderTextField("ed.notifications.field_service", `custom_notifications.${index}.service`, item.service, {
          placeholder: "light.turn_on",
          fullWidth: true
        })}
                ${this._renderTextareaField("ed.notifications.field_service_data_json", `custom_notifications.${index}.service_data`, item.service_data, {
          placeholder: '{"brightness_pct": 80}'
        })}
              ` : ""}
        </div>
      </div>
    `).join("");
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || normalizeConfig({});
        const engineBackgroundActive = this._engineBackgroundActive();
        const cardStyles = isObject(config.styles.card) ? config.styles.card : DEFAULT_CONFIG.styles.card;
        const iconStyles = isObject(config.styles.icon) ? config.styles.icon : DEFAULT_CONFIG.styles.icon;
        this.shadowRoot.innerHTML = `
      <style>
        ${editor_radius_default}
        ${editor_color_default}
        ${window.NodaliaUtils?.renderEditorEngineBannerStyles?.() || ""}
        ${EDITOR_TOGGLE_STYLES}
        .editor {
          overflow-anchor: none;
        }
        .editor-section:last-child {
          margin-bottom: 0;
        }
        .editor-engine-banner {
          grid-column: 1 / -1;
        }
        .editor-engine-note {
          color: var(--secondary-text-color);
          font-size: 11px;
          line-height: 1.35;
          overflow-wrap: anywhere;
        }
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.general_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderTextField("ed.notifications.empty_message", "empty_message", config.empty_message, { fullWidth: true })}
            ${this._renderTextField("ed.notifications.max_visible_collapsed", "max_visible", config.max_visible, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.calendar_refresh_s", "refresh_interval", config.refresh_interval, { type: "number", valueType: "number" })}
            ${this._renderCheckboxField("ed.notifications.smart_recommendations", "smart_recommendations", config.smart_recommendations !== false)}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.connections_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.connections_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="connections"
                aria-expanded="${this._showConnectionsSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showConnectionsSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showConnectionsSection ? this._editorLabel("ed.notifications.hide") : this._editorLabel("ed.notifications.show"))}</span>
              </button>
            </div>
          </div>
          ${this._showConnectionsSection ? `
                <div class="editor-grid">
                  ${this._renderEntityListField("ed.notifications.entity_calendars", "calendar_entities", config.calendar_entities, { placeholder: "calendar.casa" })}
                  ${this._renderEntityListField("ed.notifications.entity_vacuums", "vacuum_entities", config.vacuum_entities, { placeholder: "vacuum.robot" })}
                  ${this._renderEntityListField("ed.notifications.entity_vacuum_errors", "vacuum_error_entities", config.vacuum_error_entities, { placeholder: "sensor.robot_error" })}
                  ${this._renderEntityListField("ed.notifications.entity_fans", "fan_entities", config.fan_entities, { placeholder: "fan.salon" })}
                  ${this._renderEntityListField("ed.notifications.entity_climates", "climate_entities", config.climate_entities, { placeholder: "climate.salon" })}
                  ${this._renderEntityListField("ed.notifications.entity_humidifiers", "humidifier_entities", config.humidifier_entities, { placeholder: "humidifier.deshumidificador" })}
                  ${this._renderEntityListField("ed.notifications.entity_media_players", "media_player_entities", config.media_player_entities, { placeholder: "media_player.tv_salon" })}
                  ${this._renderEntityListField("ed.notifications.entity_weather", "weather_entities", config.weather_entities, { placeholder: "weather.casa" })}
                  ${this._renderEntityListField("ed.notifications.entity_motion", "motion_entities", config.motion_entities, { placeholder: "binary_sensor.movimiento" })}
                  ${this._renderEntityListField("ed.notifications.entity_doors", "door_entities", config.door_entities, { placeholder: "binary_sensor.puerta" })}
                  ${this._renderEntityListField("ed.notifications.entity_windows", "window_entities", config.window_entities, { placeholder: "binary_sensor.ventana" })}
                  ${this._renderEntityListField("ed.notifications.entity_temperature", "temperature_entities", config.temperature_entities, { placeholder: "sensor.temperatura" })}
                  ${this._renderEntityListField("ed.notifications.entity_humidity", "humidity_entities", config.humidity_entities, { placeholder: "sensor.humedad" })}
                  ${this._renderEntityListField("ed.notifications.entity_outdoor_temperature", "outdoor_temperature_entities", config.outdoor_temperature_entities, { placeholder: "sensor.temperatura_exterior" })}
                  ${this._renderEntityListField("ed.notifications.entity_outdoor_humidity", "outdoor_humidity_entities", config.outdoor_humidity_entities, { placeholder: "sensor.humedad_exterior" })}
                  ${this._renderEntityListField("ed.notifications.entity_battery", "battery_entities", config.battery_entities, { placeholder: "sensor.pila_mando" })}
                  ${this._renderEntityListField("ed.notifications.entity_humidifier_tank", "humidifier_fill_entities", config.humidifier_fill_entities, { placeholder: "sensor.humidificador_deposito" })}
                  ${this._renderEntityListField("ed.notifications.entity_tank_full", "humidifier_full_entities", config.humidifier_full_entities, { placeholder: "sensor.deposito_sucio" })}
                  ${this._renderEntityListField("ed.notifications.entity_ink", "ink_entities", config.ink_entities, { placeholder: "sensor.impresora_tinta_negra" })}
                </div>
              ` : ""}
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.thresholds_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.thresholds_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderTextField("ed.notifications.thresh_hot", "thresholds.hot_temperature", config.thresholds.hot_temperature, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_cold", "thresholds.cold_temperature", config.thresholds.cold_temperature, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_humidity_high", "thresholds.humidity_high", config.thresholds.humidity_high, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_humidity_low", "thresholds.humidity_low", config.thresholds.humidity_low, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_rain_probability", "thresholds.rain_probability", config.thresholds.rain_probability, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_rain_hours", "thresholds.rain_lookahead_hours", config.thresholds.rain_lookahead_hours, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_media_absence_min", "thresholds.media_absence_minutes", config.thresholds.media_absence_minutes, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_battery_low", "thresholds.battery_low", config.thresholds.battery_low, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_tank_low", "thresholds.humidifier_fill_low", config.thresholds.humidifier_fill_low, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_tank_full", "thresholds.humidifier_fill_full", config.thresholds.humidifier_fill_full, { type: "number", valueType: "number" })}
            ${this._renderTextField("ed.notifications.thresh_ink_low", "thresholds.ink_low", config.thresholds.ink_low, { type: "number", valueType: "number" })}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.sync_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.sync_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderEntityPickerField("ed.notifications.dismissed_helper", "dismissed_entity", config.dismissed_entity, {
          domains: "input_text",
          fullWidth: true,
          placeholder: "input_text.nodalia_notifications_dismissed"
        })}
            <div class="editor-action editor-field--full">
              <div class="editor-action__header">
                <div class="editor-action__title">${escapeHtml(this._editorLabel("ed.notifications.mobile_delivery_section_title"))}</div>
                <div class="editor-action__subtitle">${escapeHtml(this._editorLabel("ed.notifications.mobile_delivery_section_hint"))}</div>
              </div>
              <div class="editor-grid">
                ${this._renderCheckboxField("ed.notifications.mobile_send", "mobile_notifications.enabled", config.mobile_notifications?.enabled === true)}
                ${config.mobile_notifications?.enabled === true ? `
                      ${this._renderEntityListField(
          "ed.notifications.mobile_notify_entities",
          "mobile_notifications.entities",
          config.mobile_notifications?.entities,
          { placeholder: "notify.mobile_app_iphone" }
        )}
                      ${this._renderTextField(
          "ed.notifications.mobile_notify_legacy",
          "mobile_notifications.services",
          Array.isArray(config.mobile_notifications?.services) ? config.mobile_notifications.services.join(", ") : "",
          { placeholder: "notify.mobile_app_iphone", valueType: "csv", fullWidth: true }
        )}
                      ${this._renderCheckboxField(
          "ed.notifications.mobile_critical_legacy",
          "mobile_notifications.critical_alerts",
          config.mobile_notifications?.critical_alerts === true
        )}
                    ` : ""}
                ${this._renderSelectField("ed.notifications.mobile_min_severity", "mobile_notifications.min_severity", config.mobile_notifications?.min_severity, [
          { value: "info", label: "ed.notifications.mobile_severity_all_info" },
          { value: "success", label: "ed.notifications.severity_ok" },
          { value: "warning", label: "ed.notifications.severity_warning" },
          { value: "critical", label: "ed.notifications.severity_critical" }
        ])}
                ${this._renderSelectField("ed.notifications.mobile_default_policy", "mobile_notifications.default_policy", config.mobile_notifications?.default_policy, [
          { value: "auto", label: "ed.notifications.mobile_policy_auto" },
          { value: "push", label: "ed.notifications.mobile_policy_push" },
          { value: "card_only", label: "ed.notifications.mobile_policy_card_only" },
          { value: "off", label: "ed.notifications.mobile_policy_off" }
        ])}
                ${this._renderTextField("ed.notifications.mobile_cooldown_minutes", "mobile_notifications.cooldown_minutes", config.mobile_notifications?.cooldown_minutes, { type: "number", valueType: "number" })}
                ${this._renderCheckboxField("ed.notifications.mobile_group_similar", "mobile_notifications.group_similar", config.mobile_notifications?.group_similar !== false)}
              </div>
            </div>
            <div class="editor-action editor-field--full">
              <div class="editor-action__header">
                <div>
                  <div class="editor-action__title">${escapeHtml(this._editorLabel("ed.notifications.background_mobile_title"))}</div>
                  <div class="editor-action__subtitle">${escapeHtml(
          engineBackgroundActive ? this._editorLabel("ed.engine.managed_hint") : this._editorLabel("ed.notifications.background_mobile_hint")
        )}</div>
                </div>
              </div>
              <div class="editor-grid">
                ${engineBackgroundActive ? this._renderEngineBannerHtml() : ""}
                ${this._renderCheckboxField(
          "ed.notifications.background_mobile_enabled",
          "background_mobile.enabled",
          config.background_mobile?.enabled === true
        )}
                ${config.background_mobile?.enabled === true ? `
                      ${this._renderTextField(
          "ed.notifications.background_mobile_profile",
          "background_mobile.profile_id",
          config.background_mobile?.profile_id,
          { placeholder: "default", fullWidth: true }
        )}
                      ${engineBackgroundActive ? "" : `
                            ${this._renderTextField(
          "ed.notifications.background_mobile_webhook",
          "background_mobile.webhook",
          config.background_mobile?.webhook,
          {
            placeholder: "nodalia_notifications_background_sync",
            fullWidth: true
          }
        )}
                            <div class="editor-engine-note editor-field--full">${escapeHtml(this._editorLabel("ed.engine.offline_hint"))}</div>
                          `}
                    ` : ""}
              </div>
            </div>
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.context_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.context_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="context"
                aria-expanded="${this._showContextSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showContextSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showContextSection ? this._editorLabel("ed.notifications.hide") : this._editorLabel("ed.notifications.show"))}</span>
              </button>
            </div>
          </div>
          ${this._showContextSection ? `
                <div class="editor-grid">
                  ${this._renderEntityPickerField("ed.notifications.presence_entity", "presence_entity", config.presence_entity, { fullWidth: true, placeholder: "binary_sensor.home_occupied" })}
                  ${this._renderCheckboxField("ed.notifications.only_when_away", "mobile_context.only_when_away", config.mobile_context?.only_when_away === true)}
                  ${this._renderCheckboxField("ed.notifications.only_when_home", "mobile_context.only_when_home", config.mobile_context?.only_when_home === true)}
                  ${this._renderCheckboxField("ed.notifications.quiet_hours_enabled", "mobile_context.quiet_hours.enabled", config.mobile_context?.quiet_hours?.enabled === true)}
                  ${this._renderTextField("ed.notifications.quiet_hours_start", "mobile_context.quiet_hours.start", config.mobile_context?.quiet_hours?.start, { placeholder: "23:00" })}
                  ${this._renderTextField("ed.notifications.quiet_hours_end", "mobile_context.quiet_hours.end", config.mobile_context?.quiet_hours?.end, { placeholder: "08:00" })}
                  ${this._renderCheckboxField("ed.notifications.quiet_hours_allow_critical", "mobile_context.quiet_hours.allow_critical", config.mobile_context?.quiet_hours?.allow_critical !== false)}
                </div>
              ` : ""}
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.smart_alerts_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.smart_alerts_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="smart"
                aria-expanded="${this._showSmartSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showSmartSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showSmartSection ? this._editorLabel("ed.notifications.hide") : this._editorLabel("ed.notifications.show"))}</span>
              </button>
            </div>
          </div>
          ${this._showSmartSection ? `
                <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.smart_alerts_subhint"))}</div>
                ${this._renderSmartNotificationOptions(config)}
                <div class="editor-section__header">
                  <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.per_entity_section_title"))}</div>
                  <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.per_entity_section_hint"))}</div>
                </div>
                ${this._renderSmartEntityOverrides(config)}
              ` : ""}
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.custom_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.custom_section_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" data-editor-action="add-custom">${escapeHtml(this._editorLabel("ed.notifications.add_notification"))}</button>
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="custom"
                aria-expanded="${this._showCustomSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showCustomSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showCustomSection ? this._editorLabel("ed.notifications.hide") : this._editorLabel("ed.notifications.show"))}</span>
              </button>
            </div>
          </div>
          ${this._showCustomSection ? this._renderCustomNotifications(config) : ""}
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.external_alerts_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.external_alerts_section_hint"))}</div>
            <div class="editor-section__actions">
              <button type="button" data-editor-action="add-external-alert">${escapeHtml(this._editorLabel("ed.notifications.add_external_alert"))}</button>
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="external"
                aria-expanded="${this._showExternalAlertsSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showExternalAlertsSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showExternalAlertsSection ? this._editorLabel("ed.notifications.hide") : this._editorLabel("ed.notifications.show"))}</span>
              </button>
            </div>
          </div>
          ${this._showExternalAlertsSection ? this._renderExternalAlerts(config) : ""}
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.animations_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.animations_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="animations"
                aria-expanded="${this._showAnimationSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showAnimationSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showAnimationSection ? this._editorLabel("ed.notifications.hide") : this._editorLabel("ed.notifications.show"))}</span>
              </button>
            </div>
          </div>
          ${this._showAnimationSection ? `
                <div class="editor-grid">
                  ${this._renderCheckboxField("ed.notifications.enable_animations", "animations.enabled", config.animations?.enabled !== false)}
                  ${this._renderTextField("ed.notifications.content_entrance_ms", "animations.content_duration", config.animations?.content_duration, { type: "number", valueType: "number" })}
                  ${this._renderTextField("ed.notifications.button_bounce_ms", "animations.button_bounce_duration", config.animations?.button_bounce_duration, { type: "number", valueType: "number" })}
                </div>
              ` : ""}
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.security_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.security_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderCheckboxField(
          "ed.notifications.security_strict",
          "security.strict_service_actions",
          config.security?.strict_service_actions === true
        )}
            ${config.security?.strict_service_actions === true ? this._renderTextField(
          "ed.notifications.security_allowed_services",
          "security.allowed_services",
          Array.isArray(config.security?.allowed_services) ? config.security.allowed_services.join(", ") : "",
          { placeholder: "light.turn_on, script.turn_on", valueType: "csv", fullWidth: true }
        ) : ""}
            ${config.security?.strict_service_actions === true ? this._renderTextField(
          "ed.notifications.security_allowed_domains",
          "security.allowed_service_domains",
          Array.isArray(config.security?.allowed_service_domains) ? config.security.allowed_service_domains.join(", ") : "",
          { placeholder: "light, script", valueType: "csv", fullWidth: true }
        ) : ""}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.notifications.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.notifications.styles_section_hint"))}</div>
            <div class="editor-section__actions">
              <button
                type="button"
                class="editor-section__toggle-button"
                data-editor-toggle="styles"
                aria-expanded="${this._showStyleSection ? "true" : "false"}"
              >
                <ha-icon icon="${this._showStyleSection ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
                <span>${escapeHtml(this._showStyleSection ? this._editorLabel("ed.notifications.hide") : this._editorLabel("ed.notifications.show"))}</span>
              </button>
            </div>
          </div>
          ${this._showStyleSection ? `
                <div class="editor-grid">
                  ${this._renderColorField("ed.notifications.card_background", "styles.card.background", cardStyles.background)}
                  ${this._renderTextField("ed.notifications.card_border", "styles.card.border", cardStyles.border)}
                  ${window.NodaliaUtils?.renderEditorCardBorderRadiusHtml?.({
          escapeHtml,
          field: "styles.card.border_radius",
          value: String(cardStyles.border_radius ?? ""),
          tHeading: this._editorLabel("ed.notifications.card_radius_presets"),
          labels: {
            pill: this._editorLabel("ed.entity.chip_radius_pill"),
            soft: this._editorLabel("ed.entity.chip_radius_soft"),
            round: this._editorLabel("ed.entity.chip_radius_round"),
            square: this._editorLabel("ed.entity.chip_radius_square")
          }
        }) || this._renderTextField("ed.notifications.card_radius", "styles.card.border_radius", cardStyles.border_radius)}
                  <div class="editor-section__hint editor-field--full" style="margin-top: -6px;">${escapeHtml(this._editorLabel("ed.notifications.card_radius_yaml_hint"))}</div>
                  ${this._renderTextField("ed.notifications.box_shadow", "styles.card.box_shadow", cardStyles.box_shadow)}
                  ${this._renderTextField("ed.notifications.padding", "styles.card.padding", cardStyles.padding)}
                  ${this._renderTextField("ed.notifications.gap", "styles.card.gap", cardStyles.gap)}
                  ${this._renderColorField("ed.notifications.icon_background", "styles.icon.background", iconStyles.background)}
                  ${this._renderColorField("ed.notifications.icon_color", "styles.icon.color", iconStyles.color)}
                  ${this._renderTextField("ed.notifications.icon_size", "styles.icon.size", iconStyles.size)}
                  ${this._renderTextField("ed.notifications.title_size", "styles.title_size", config.styles.title_size)}
                  ${window.NodaliaUtils?.renderEditorCardBorderRadiusHtml?.({
          escapeHtml,
          field: "styles.item_radius",
          value: String(config.styles.item_radius ?? ""),
          tHeading: this._editorLabel("ed.notifications.item_radius_presets"),
          labels: {
            pill: this._editorLabel("ed.entity.chip_radius_pill"),
            soft: this._editorLabel("ed.entity.chip_radius_soft"),
            round: this._editorLabel("ed.entity.chip_radius_round"),
            square: this._editorLabel("ed.entity.chip_radius_square")
          }
        }) || this._renderTextField("ed.notifications.item_radius", "styles.item_radius", config.styles.item_radius)}
                  <div class="editor-section__hint editor-field--full" style="margin-top: -6px;">${escapeHtml(this._editorLabel("ed.notifications.item_radius_yaml_hint"))}</div>
                  ${this._renderColorField("ed.notifications.visual_tint", "styles.accent", config.styles.accent, { fullWidth: true })}
                </div>
              ` : ""}
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="icon"]').forEach((host) => this._mountIconPicker(host));
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaNotificationsCardEditor = NodaliaNotificationsCardEditor;
    return NodaliaNotificationsCardEditor;
  }

  // src/cards/notifications/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaNotificationsCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaNotificationsCardEditor);
  try {
    window.NodaliaUtils?.registerCustomCard?.({
      type: CARD_TAG,
      name: "Nodalia Notifications Card",
      description: "Centro inteligente de notificaciones, recomendaciones y acciones.",
      preview: true
    });
  } catch {
  }
  var templatesApi = {
    customNotificationTemplateValues,
    formatNotificationTemplate,
    referencedNotificationTemplateEntities
  };
  var mobileApi = {
    MOBILE_DELIVERY_STATES,
    normalizeMobilePolicy,
    normalizeMobileContext,
    normalizeExternalAlerts,
    normalizeQuietHours,
    isWithinQuietHours,
    resolvePresenceOccupancy,
    passesPresenceContext,
    buildMobileAlertIdentity,
    buildMobileGroupIdentity,
    resolveMobileDeliveryState,
    getBackgroundMobileConfigPayload,
    buildBackgroundMobileWebhookPayload,
    backgroundMobilePayloadOverLimit,
    getNextQuietHoursBoundaryDelay,
    BACKGROUND_MOBILE_MAX_CHUNKS,
    resolveSmartEntityMobilePolicy,
    isExplicitSmartEntityMobile,
    pushExternalAlerts
  };
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig
  };
  var globalScope = globalThis;
  globalScope.__NODALIA_NOTIFICATIONS_TEMPLATES__ = templatesApi;
  globalScope.__NODALIA_NOTIFICATIONS_MOBILE__ = mobileApi;
  globalScope.__NODALIA_NOTIFICATIONS__ = publicApi;
  window.__NODALIA_NOTIFICATIONS_TEMPLATES__ = templatesApi;
  window.__NODALIA_NOTIFICATIONS_MOBILE__ = mobileApi;
  window.__NODALIA_NOTIFICATIONS__ = publicApi;
})();
