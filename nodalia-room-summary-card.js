/* Generated from src/cards/room-summary. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.4";

  // src/cards/room-summary/room-summary-constants.ts
  var CARD_TAG = "nodalia-room-summary-card";
  var EDITOR_TAG = "nodalia-room-summary-card-editor";
  var HUB_PANELS = /* @__PURE__ */ new Set(["home", "lights", "covers", "climate", "vacuum", "fans", "humidifiers", "camera", "security", "others"]);
  var COMFORT = { hot: 27, cold: 17, humid: 70, dry: 30 };
  var CUSTOMIZABLE_EMBED_LISTS = /* @__PURE__ */ new Set(["lights", "vacuums", "fans", "humidifiers", "others"]);
  var NORMALIZED_ROOM_CONFIG = /* @__PURE__ */ Symbol("nodalia-room-summary-normalized");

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

  // src/cards/room-summary/room-summary-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var escapeHtml = utils.escapeHtml.bind(utils);
  var clamp = utils.clamp.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);
  var getByPath = utils.getByPath.bind(utils);
  var model = window.NodaliaRoomSummaryModel;
  var normalizeEntityField = model.normalizeEntityField;
  var collectHubMediaPlayerIds = model.hubMediaPlayerIds;
  var finiteNumber = model.finiteNumber;
  var isUnavailable = model.isUnavailable;
  var stateIsOn = model.stateIsOn;
  var stateIsOpen = model.stateIsOpen;
  var stateIsUnlocked = model.stateIsUnlocked;
  var formatMetric = model.formatMetric;
  var getState = model.getState;
  var hasNormalizedRoomContent = model.hasRoomContent;
  var buildNormalizedRoomSummary = model.buildRoomSummary;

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

  // src/cards/room-summary/room-summary-defaults.ts
  var DEFAULT_CONFIG = {
    name: "",
    icon: "mdi:floor-plan",
    image: "",
    language: "auto",
    layout: "hub",
    collapsible: false,
    temperature: "",
    humidity: "",
    presence: "",
    occupancy: "",
    climate: "",
    camera: "",
    camera_config: {},
    media_player: "",
    media_players: [],
    media_config: {},
    vacuums: [],
    fans: [],
    humidifiers: [],
    others: [],
    embed_options: {
      lights: [],
      vacuums: [],
      fans: [],
      humidifiers: [],
      others: []
    },
    power: "",
    air_quality: "",
    lights: [],
    covers: [],
    locks: [],
    doors: [],
    windows: [],
    alerts: [],
    alarms: [],
    show_temperature: true,
    show_humidity: true,
    show_presence: true,
    show_lights: true,
    show_covers: true,
    show_climate: true,
    show_camera: true,
    show_media: true,
    show_security: true,
    show_power: true,
    show_quick_actions: true,
    tap_action: "more-info",
    tap_service: "",
    tap_service_data: "",
    tap_service_target: "",
    tap_url: "",
    navigation_path: "",
    tap_new_tab: false,
    hold_action: "none",
    hold_service: "",
    hold_service_data: "",
    hold_service_target: "",
    hold_url: "",
    hold_navigation_path: "",
    hold_new_tab: false,
    security: {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: []
    },
    haptics: { enabled: true, style: "medium", fallback_vibrate: false },
    animations: { enabled: true, content_duration: 420, button_bounce_duration: 320 },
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
        color: "var(--primary-text-color)"
      },
      control: {
        size: "36px",
        accent_color: "var(--primary-text-color)",
        accent_background: "color-mix(in srgb, var(--primary-text-color) 6%, transparent)"
      },
      chip_height: "24px",
      chip_font_size: "11px",
      chip_padding: "0 9px",
      chip_border_radius: "999px",
      title_size: "16px",
      metric_size: "14px",
      accent: "var(--primary-color)",
      embed_off_tint: "color-mix(in srgb, var(--primary-text-color) 5%, transparent)",
      hub: {
        metric_chip_font_size: "10px",
        metric_chip_height: "24px",
        metric_chip_padding: "0 8px",
        metric_chip_icon_size: "13px",
        context_action_size: "42px",
        context_action_icon_size: "20px",
        embed_title_size: "11px",
        embed_chip_font_size: "10px",
        embed_chip_height: "22px",
        embed_chip_padding: "0 7px",
        device_name_size: "12px",
        device_state_size: "10px"
      }
    }
  };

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

  // src/cards/room-summary/room-summary-helpers.ts
  function normalizeTextKey(v) {
    return String(v ?? "").trim().toLowerCase();
  }
  function entityDomain(id) {
    const d = String(id || "").indexOf(".");
    return d > 0 ? String(id).slice(0, d) : "";
  }
  function entityScalar(...values) {
    for (const value of values) {
      if (Array.isArray(value) && value[0]) return String(value[0]).trim();
      const s = String(value ?? "").trim();
      if (s) return s;
    }
    return "";
  }
  function entityList(...values) {
    for (const value of values) {
      const list = normalizeEntityField(value);
      if (list.length) return list;
    }
    return [];
  }
  function hubSecurityEntityIds(config) {
    const c = isObject(config) ? config : {};
    const fields = [c.doors, c.windows, c.locks, c.alerts];
    return fields.flatMap((field) => Array.isArray(field) ? field : []).map((id) => String(id || "").trim()).filter(Boolean);
  }
  function hubAlarmEntityIds(config) {
    const alarms = isObject(config) && Array.isArray(config.alarms) ? config.alarms : [];
    return alarms.map((id) => String(id || "").trim()).filter(Boolean);
  }
  function getEditorColorFallbackValue(field) {
    const normalizedField = String(field ?? "");
    if (normalizedField === "styles.accent" || normalizedField.endsWith(".accent")) {
      return "var(--primary-color)";
    }
    if (normalizedField.endsWith("embed_off_tint")) {
      return "color-mix(in srgb, var(--primary-text-color) 5%, transparent)";
    }
    if (normalizedField.endsWith("background")) {
      return "var(--ha-card-background)";
    }
    return "var(--info-color, #71c0ff)";
  }
  function stripEqualToDefaults(config, defaults = DEFAULT_CONFIG) {
    const result = cloneConfigValue(isObject(config) ? config : {});
    const walk = (cur, base) => {
      if (!isObject(cur) || !isObject(base)) return;
      Object.keys(cur).forEach((key) => {
        const child = cur[key];
        const fallback = base[key];
        if (isObject(child) && isObject(fallback)) {
          walk(child, fallback);
          if (!Object.keys(child).length) delete cur[key];
          return;
        }
        if (JSON.stringify(cur[key]) === JSON.stringify(base[key])) delete cur[key];
      });
    };
    walk(result, defaults);
    return result;
  }
  function fireEvent(node, type, detail, options) {
    node.dispatchEvent(new CustomEvent(type, {
      bubbles: options?.bubbles !== false,
      composed: options?.composed !== false,
      cancelable: options?.cancelable === true,
      detail
    }));
  }
  function moveListItem(list, fromIndex, toIndex) {
    if (!Array.isArray(list) || fromIndex === toIndex || !Number.isInteger(fromIndex) || !Number.isInteger(toIndex) || fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length) {
      return;
    }
    const items = list.splice(fromIndex, 1);
    list.splice(toIndex, 0, ...items);
  }

  // src/cards/room-summary/room-summary-config.ts
  var normalizedRoomConfigs = /* @__PURE__ */ new WeakMap();
  var STUB_CONFIG = {
    name: "Living room",
    icon: "mdi:sofa",
    layout: "hub",
    temperature: "sensor.living_room_temperature",
    humidity: "sensor.living_room_humidity",
    presence: "binary_sensor.living_room_presence",
    lights: ["light.living_room"],
    covers: ["cover.living_room_blind"],
    climate: "climate.living_room",
    vacuums: ["vacuum.living_room"],
    media_player: "media_player.living_room"
  };
  function hubMediaPlayerIds(config = {}) {
    return collectHubMediaPlayerIds(normalizeConfig(config || {}));
  }
  function normalizeConfig(rawConfig = {}) {
    if (isObject(rawConfig) && Reflect.get(rawConfig, NORMALIZED_ROOM_CONFIG) === true) {
      const cached = normalizedRoomConfigs.get(rawConfig);
      if (cached) return cached;
    }
    const normalized = buildRoomConfig(rawConfig);
    Object.defineProperty(normalized, NORMALIZED_ROOM_CONFIG, { configurable: false, enumerable: false, value: true });
    normalizedRoomConfigs.set(normalized, normalized);
    return normalized;
  }
  function buildRoomConfig(rawConfig = {}) {
    const raw = isObject(rawConfig) ? rawConfig : {};
    const config = mergeConfig(DEFAULT_CONFIG, raw);
    config.name = String(config.name ?? "").trim();
    config.icon = String(config.icon ?? DEFAULT_CONFIG.icon).trim() || DEFAULT_CONFIG.icon;
    config.image = String(config.image ?? "").trim();
    config.language = String(config.language ?? "auto").trim() || "auto";
    config.layout = "hub";
    delete config.density;
    config.temperature = entityScalar(config.temperature, config.temperature_entity);
    config.humidity = entityScalar(config.humidity, config.humidity_entity);
    config.presence = entityScalar(config.presence, config.occupancy_entity, config.occupancy);
    config.occupancy = entityScalar(config.occupancy, config.presence);
    config.climate = entityScalar(config.climate, config.climate_entity);
    const cameraConfig = isObject(config.camera_config) ? cloneConfigValue(config.camera_config) : {};
    const camera = entityScalar(
      config.camera,
      cameraConfig.entity,
      Array.isArray(cameraConfig.cameras) ? cameraConfig.cameras[0] : ""
    );
    config.camera = camera;
    if (camera) {
      cameraConfig.entity = camera;
      const cameras = Array.isArray(cameraConfig.cameras) ? cameraConfig.cameras.map((id) => String(id || "").trim()).filter(Boolean) : [];
      if (!cameras.includes(camera)) {
        cameraConfig.cameras = [camera, ...cameras];
      }
    }
    const mediaSource = isObject(config.media_config) ? cloneConfigValue(config.media_config) : {};
    const players = Array.isArray(mediaSource.players) ? mediaSource.players.filter((item) => isObject(item)).map((player) => cloneConfigValue(player)) : [];
    const mediaConfig = { ...mediaSource, players };
    const nativeMediaIds = players.map((player) => String(player.entity || "").trim()).filter(Boolean);
    const mediaPlayer = entityScalar(config.media_player, nativeMediaIds[0]);
    const mediaPlayers = entityList(config.media_players, config.media_player_entities).filter((id) => !mediaPlayer || id !== mediaPlayer);
    const lists = {
      vacuums: entityList(config.vacuums, config.vacuum, config.vacuum_entities),
      fans: entityList(config.fans, config.fan_entities),
      humidifiers: entityList(config.humidifiers, config.humidifier_entities),
      others: entityList(config.others, config.other_entities, config.entities),
      lights: entityList(config.lights, config.light_entities),
      covers: entityList(config.covers, config.cover_entities),
      locks: entityList(config.locks),
      doors: entityList(config.doors),
      windows: entityList(config.windows),
      alerts: entityList(config.alerts, config.motion_entities),
      alarms: entityList(config.alarms, config.alarm, config.alarm_entities)
    };
    Object.assign(config, lists);
    const rawEmbedOptions = isObject(config.embed_options) ? config.embed_options : {};
    const embedOptions = {};
    CUSTOMIZABLE_EMBED_LISTS.forEach((listKey) => {
      const options = Array.isArray(rawEmbedOptions[listKey]) ? rawEmbedOptions[listKey].filter((item) => isObject(item)) : [];
      embedOptions[listKey] = lists[listKey].map((entity, index) => {
        const byEntity = options.find((option) => String(option.entity || "").trim() === entity);
        const source = byEntity || options[index] || {};
        return {
          ...cloneConfigValue(source),
          entity,
          name: String(source.name || "").trim(),
          icon: String(source.icon || "").trim()
        };
      });
    });
    config.navigation_path = String(config.navigation_path ?? "").trim();
    config.show_temperature = config.show_temperature !== false;
    config.show_humidity = config.show_humidity !== false;
    config.show_presence = config.show_presence !== false && config.show_occupancy !== false;
    config.show_lights = config.show_lights !== false && config.show_lights_summary !== false;
    config.show_covers = config.show_covers !== false && config.show_covers_summary !== false;
    config.show_climate = config.show_climate !== false;
    config.show_camera = config.show_camera !== false;
    config.show_media = config.show_media !== false;
    config.show_security = config.show_security !== false;
    config.show_power = config.show_power !== false;
    config.show_quick_actions = config.show_quick_actions !== false;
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
      }, raw.tap_action ?? config.tap_action, "more-info");
      applyTap(config, {
        actionKey: "hold_action",
        serviceKey: "hold_service",
        serviceDataKey: "hold_service_data",
        serviceTargetKey: "hold_service_target",
        urlKey: "hold_url",
        navigationKey: "hold_navigation_path",
        newTabKey: "hold_new_tab"
      }, raw.hold_action ?? config.hold_action, "none");
    }
    const haptics = mergeConfig(DEFAULT_CONFIG.haptics, config.haptics || {});
    config.haptics = haptics;
    const animations = mergeConfig(DEFAULT_CONFIG.animations, config.animations || {});
    config.animations = animations;
    config.security = window.NodaliaUtils?.normalizeSecurityConfig?.(config.security, DEFAULT_CONFIG.security) ?? mergeConfig(DEFAULT_CONFIG.security, config.security || {});
    config.styles = window.NodaliaUtils?.sanitizeStyleTree?.(config.styles, DEFAULT_CONFIG.styles) ?? cloneConfigValue(DEFAULT_CONFIG.styles);
    const fields = {
      ...lists,
      haptics,
      animations,
      language: String(config.language || "auto"),
      icon: String(config.icon),
      image: String(config.image),
      navigation_path: String(config.navigation_path),
      show_temperature: config.show_temperature === true,
      show_humidity: config.show_humidity === true,
      show_presence: config.show_presence === true,
      show_lights: config.show_lights === true,
      show_covers: config.show_covers === true,
      show_climate: config.show_climate === true,
      show_camera: config.show_camera === true,
      show_media: config.show_media === true,
      show_security: config.show_security === true,
      show_power: config.show_power === true,
      show_quick_actions: config.show_quick_actions === true,
      styles: normalizeControlStyles(config.styles, DEFAULT_CONFIG.styles),
      name: String(config.name ?? "").trim(),
      temperature: entityScalar(config.temperature),
      humidity: entityScalar(config.humidity),
      presence: entityScalar(config.presence),
      occupancy: entityScalar(config.occupancy),
      climate: entityScalar(config.climate),
      camera: entityScalar(config.camera),
      power: entityScalar(config.power),
      air_quality: entityScalar(config.air_quality),
      camera_config: cameraConfig,
      media_player: mediaPlayer,
      media_players: mediaPlayers,
      media_config: mediaConfig,
      embed_options: embedOptions
    };
    const normalized = { ...config, ...fields };
    return normalized;
  }
  function hasRoomContent(config = {}) {
    const normalized = normalizeConfig(config || {});
    return Boolean(String(normalized.name || "").trim()) || hasNormalizedRoomContent(normalized);
  }
  function buildRoomSummary(hass, config = {}) {
    const c = normalizeConfig(config || {});
    return buildNormalizedRoomSummary(hass, c, COMFORT);
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-font-family: ui-rounded, "SF Pro Rounded", "Avenir Next", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.945;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:95ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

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

  // src/cards/room-summary/room-summary-metrics.css
  var room_summary_metrics_default = ".room-hub__metric-bubble:active{transform:scale(0.97)}.room-hub__metric-bubble--temperature{background:color-mix(in srgb,var(--warning-color, #f6b73c) 18%,var(--ha-card-background));color:color-mix(in srgb,var(--warning-color, #f6b73c) 88%,var(--primary-text-color))}.room-hub__metric-bubble--humidity{background:color-mix(in srgb,#5aa7ff 18%,var(--ha-card-background));color:color-mix(in srgb,#5aa7ff 88%,var(--primary-text-color))}.room-hub__metric-bubble--presence-occupied{background:color-mix(in srgb,var(--success-color, #4caf50) 18%,var(--ha-card-background));color:color-mix(in srgb,var(--success-color, #4caf50) 88%,var(--primary-text-color))}.room-hub__metric-bubble--presence-vacant{background:color-mix(in srgb,var(--primary-text-color) 8%,var(--ha-card-background));color:var(--secondary-text-color)}.room-hub__metric-bubble--power{background:color-mix(in srgb,var(--warning-color, #f6b73c) 16%,var(--ha-card-background));color:color-mix(in srgb,var(--warning-color, #f6b73c) 86%,var(--primary-text-color))}.room-hub__metric-bubble--air{background:color-mix(in srgb,#7c9cff 16%,var(--ha-card-background));color:color-mix(in srgb,#7c9cff 86%,var(--primary-text-color))}.room-hub__metric-bubble--camera{background:color-mix(in srgb,var(--primary-text-color) 8%,var(--ha-card-background));color:var(--primary-text-color)}.room-hub__metric-bubble--camera-offline,.room-hub__metric-bubble--security{background:color-mix(in srgb,var(--warning-color,#f59e0b) 16%,var(--ha-card-background));color:var(--warning-color,#f59e0b)}.room-hub__context-actions{background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);border-radius:22px;display:flex;flex-wrap:wrap;gap:8px;padding:8px;width:fit-content;max-width:100%}.room-hub__context-actions[hidden]{display:none}";

  // src/shared/card-elements.ts
  function isLovelaceEditorElement(element) {
    return element instanceof HTMLElement && "setConfig" in element && typeof element.setConfig === "function";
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

  // src/cards/room-summary/room-summary-card.ts
  var roomActionElement = (node) => node instanceof HTMLElement && Boolean(node.dataset.roomAction);
  var _lazyNodaliaRoomSummaryCard;
  function loadNodaliaRoomSummaryCard() {
    if (_lazyNodaliaRoomSummaryCard) {
      return _lazyNodaliaRoomSummaryCard;
    }
    class NodaliaRoomSummaryCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig() {
        return cloneConfigValue(STUB_CONFIG);
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._configSignature = JSON.stringify(this._config);
        this._hass = null;
        this._hassContextOwner = null;
        this._hassUserKey = "";
        this._hassContextAuth = void 0;
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._activePanel = "home";
        this._hubExpanded = false;
        this._hubEmbedCache = /* @__PURE__ */ new Map();
        this._hubEmbedConfigSignatures = /* @__PURE__ */ new WeakMap();
        this._hubEmbedStash = null;
        this._hubShellConfigSignature = "";
        this._suppressNextPrimaryClick = false;
        this._detachPrimaryHold = () => {
        };
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onEmbeddedOverlayChange = this._onEmbeddedOverlayChange.bind(this);
        this._onHubBodyAnimationEnd = this._onHubBodyAnimationEnd.bind(this);
      }
      connectedCallback() {
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("animationend", this._onHubBodyAnimationEnd);
        this.addEventListener("nodalia-overlay-change", this._onEmbeddedOverlayChange);
        this._bindPrimaryHold();
        this._animateContentOnNextRender = true;
        if (this._hass) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      _bindPrimaryHold() {
        this._detachPrimaryHold();
        this._detachPrimaryHold = () => {
        };
        if (!this.isConnected) return;
        this._detachPrimaryHold = typeof window.NodaliaUtils?.bindHostPointerHoldGesture === "function" ? window.NodaliaUtils.bindHostPointerHoldGesture(this, {
          resolveZone: (event) => {
            const actionTarget = event.composedPath().find(roomActionElement);
            return actionTarget?.dataset.roomAction === "primary" ? "primary" : null;
          },
          shouldBeginHold: () => String(this._config?.hold_action || "none") !== "none",
          onHold: () => this._performCardAction("hold"),
          markHoldConsumedClick: () => {
            this._suppressNextPrimaryClick = true;
            window.NodaliaUtils?.cancelCardZoneTap?.(this);
          },
          releaseHoldConsumedClick: () => {
            this._suppressNextPrimaryClick = false;
          }
        }) : () => {
        };
      }
      _clearHubEmbeds() {
        this._hubEmbedCache.forEach((card) => card.remove());
        this._hubEmbedCache.clear();
        this._hubEmbedConfigSignatures = /* @__PURE__ */ new WeakMap();
        this._hubEmbedStash = null;
        this.shadowRoot?.querySelector(".room-hub")?.classList.remove("room-hub--camera-expanded");
      }
      _captureHubFocus() {
        const active = this.shadowRoot?.activeElement;
        const action = active instanceof HTMLElement ? active.dataset.roomAction : "";
        return () => {
          if (!action || active?.isConnected) return;
          const candidates = Array.from(this.shadowRoot?.querySelectorAll("[data-room-action]") || []);
          const target = candidates.find((node) => node instanceof HTMLElement && node.dataset.roomAction === action) || candidates.find((node) => node instanceof HTMLElement && node.dataset.roomAction === (action.startsWith("nav:") ? "nav:home" : "primary")) || candidates.find((node) => node instanceof HTMLElement && node.dataset.roomAction === "primary");
          if (target instanceof HTMLElement) target.focus({ preventScroll: true });
        };
      }
      disconnectedCallback() {
        this.shadowRoot?.removeEventListener("click", this._onShadowClick);
        this.shadowRoot?.removeEventListener("animationend", this._onHubBodyAnimationEnd);
        this.removeEventListener("nodalia-overlay-change", this._onEmbeddedOverlayChange);
        this._detachPrimaryHold?.();
        this._detachPrimaryHold = () => {
        };
        this._suppressNextPrimaryClick = false;
        this._clearHubEmbeds();
        this._lastRenderSignature = "";
        this._hubShellConfigSignature = "";
        window.NodaliaUtils?.clearDeferTimers?.(this);
      }
      _onHubBodyAnimationEnd(event) {
        const body = event.target;
        if (!(body instanceof HTMLElement) || !body.classList.contains("room-hub__body--enter")) return;
        if (event instanceof AnimationEvent && event.animationName && event.animationName !== "room-hub-slide") return;
        body.classList.remove("room-hub__body--enter");
        body.style.removeProperty("transform");
      }
      _onEmbeddedOverlayChange(event) {
        const hub = this.shadowRoot?.querySelector(".room-hub");
        if (!(hub instanceof HTMLElement)) return;
        const detail = event instanceof CustomEvent ? event.detail : null;
        const open = isObject(detail) && detail.open === true;
        hub.classList.toggle("room-hub--camera-expanded", open);
      }
      setConfig(config) {
        this._detachPrimaryHold();
        this._suppressNextPrimaryClick = false;
        this._clearHubEmbeds();
        this._config = normalizeConfig(config || {});
        const navItems = this._getHubNavItems(this._config, buildRoomSummary(this._hass, this._config));
        if (this._activePanel !== "home" && !navItems.some((item) => item.id === this._activePanel)) this._activePanel = "home";
        this._bindPrimaryHold();
        this._configSignature = JSON.stringify(this._config);
        if (this._config.collapsible !== true) this._hubExpanded = false;
        this._lastRenderSignature = "";
        this._hubShellConfigSignature = "";
        this._animateContentOnNextRender = true;
        if (this.isConnected) this._render();
      }
      set hass(hass) {
        const prev = this._hass;
        const owner = hass?.connection || hass?.auth || null;
        const userKey = `${Boolean(hass)}:${hass?.user?.id || ""}:${hass?.user?.is_admin === true}`;
        const changedContext = owner !== this._hassContextOwner || hass?.auth !== this._hassContextAuth || userKey !== this._hassUserKey;
        if (changedContext) {
          this._detachPrimaryHold();
          this._suppressNextPrimaryClick = false;
          this._clearHubEmbeds();
          window.NodaliaUtils.cancelCardZoneTap?.(this);
          this._lastRenderSignature = "";
        }
        this._hassContextOwner = owner;
        this._hassContextAuth = hass?.auth;
        this._hassUserKey = userKey;
        this._hass = hass;
        if (changedContext) this._bindPrimaryHold();
        if (!this.isConnected) return;
        const sig = this._getRenderSignature(hass);
        if (prev && sig === this._lastRenderSignature && this.shadowRoot?.firstChild) {
          this._mountHubEmbeddedCards();
          return;
        }
        this._lastRenderSignature = sig;
        if (prev && this._patchHubState()) return;
        this._render();
      }
      getCardSize() {
        return this._config?.collapsible === true && this._hubExpanded !== true ? 2 : 4;
      }
      getGridOptions() {
        return { rows: "auto", columns: "full", min_rows: this.getCardSize() };
      }
      _t(key, fallback, values = {}) {
        const lang = window.NodaliaI18n?.resolveLanguage?.(this._hass, this._config?.language) ?? "en";
        const pack = window.NodaliaI18n?.strings?.(lang)?.roomSummaryCard || window.NodaliaI18n?.strings?.("en")?.roomSummaryCard || {};
        const raw = key.split(".").reduce((cur, part) => isObject(cur) && Object.prototype.hasOwnProperty.call(cur, part) ? cur[part] : void 0, pack);
        const text = raw ?? fallback;
        return String(text).replace(/\{(\w+)\}/g, (_, t) => String(values[t] ?? ""));
      }
      _trackedEntityIds(config) {
        return [...new Set([
          config.temperature,
          config.humidity,
          config.presence,
          config.climate,
          config.camera,
          config.power,
          config.air_quality,
          ...hubMediaPlayerIds(config),
          ...config.lights || [],
          ...config.covers || [],
          ...config.vacuums || [],
          ...config.fans || [],
          ...config.humidifiers || [],
          ...config.others || [],
          ...config.locks || [],
          ...config.doors || [],
          ...config.windows || [],
          ...config.alerts || [],
          ...config.alarms || []
        ].filter(Boolean))];
      }
      _getRenderSignature(hass = this._hass) {
        const config = this._config || normalizeConfig({});
        const ids = this._trackedEntityIds(config);
        const states = ids.map((id) => {
          const state = hass?.states?.[id];
          return state ? JSON.stringify([id, state.state, state.last_updated || state.last_changed, state.attributes]) : `${id}:missing`;
        }).join("|");
        return `${this._activePanel}|${this._hubExpanded ? 1 : 0}|${states}|${hass?.locale?.language || hass?.language || ""}|${this._configSignature}`;
      }
      _entityLabel(entityId) {
        const state = getState(this._hass, entityId);
        return String(state?.attributes?.friendly_name || entityId || "").trim() || entityId;
      }
      _entityIcon(entityId, fallback = "mdi:help-circle-outline") {
        const state = getState(this._hass, entityId);
        return String(state?.attributes?.icon || fallback).trim() || fallback;
      }
      _getHubNavItems(config, summary) {
        const items = [];
        if (config.show_lights !== false && config.lights?.length) {
          items.push({
            id: "lights",
            icon: "mdi:lightbulb",
            label: this._t("lights", "Lights"),
            active: summary?.lights_on === true
          });
        }
        if (config.show_covers !== false && config.covers?.length) {
          items.push({
            id: "covers",
            icon: "mdi:window-shutter",
            label: this._t("covers", "Covers"),
            active: summary?.cover_open === true
          });
        }
        if (config.show_climate !== false && config.climate) {
          const climateKey = normalizeTextKey(getState(this._hass, config.climate)?.state);
          items.push({
            id: "climate",
            icon: "mdi:home-thermometer-outline",
            label: this._t("climateLabel", "Climate"),
            active: Boolean(climateKey && !["off", "unavailable", "unknown"].includes(climateKey))
          });
        }
        if (config.vacuums?.length) {
          const anyVacuumActive = config.vacuums.some((id) => {
            const key = normalizeTextKey(getState(this._hass, id)?.state);
            return Boolean(key && !["off", "idle", "docked", "paused", "unavailable", "unknown", "error"].includes(key));
          });
          items.push({ id: "vacuum", icon: "mdi:robot-vacuum", label: this._t("vacuum", "Vacuum"), active: anyVacuumActive });
        }
        if (config.fans?.length) {
          const anyFanOn = config.fans.some((id) => {
            const state = getState(this._hass, id);
            return state && stateIsOn(state);
          });
          items.push({
            id: "fans",
            icon: "mdi:fan",
            label: this._t("fans", "Fans"),
            active: anyFanOn
          });
        }
        if (config.humidifiers?.length) {
          const anyHumidifierOn = config.humidifiers.some((id) => {
            const state = getState(this._hass, id);
            return state && stateIsOn(state);
          });
          items.push({
            id: "humidifiers",
            icon: "mdi:air-humidifier",
            label: this._t("humidifiers", "Humidifiers"),
            active: anyHumidifierOn
          });
        }
        if (config.show_camera !== false && config.camera) {
          items.push({
            id: "camera",
            icon: "mdi:cctv",
            label: this._t("camera", "Camera"),
            active: summary?.camera_available === true
          });
        }
        if (config.show_security !== false && (hubSecurityEntityIds(config).length || hubAlarmEntityIds(config).length)) {
          items.push({
            id: "security",
            icon: "mdi:shield-home",
            label: this._t("security", "Security"),
            active: summary?.security_issue === true
          });
        }
        if (config.others?.length) {
          items.push({
            id: "others",
            icon: "mdi:shape-outline",
            label: this._t("others", "Others"),
            active: config.others.some((id) => stateIsOn(getState(this._hass, id)))
          });
        }
        return items;
      }
      _getContextualActions(summary, config, collapsed = false) {
        if (config.show_quick_actions === false) return [];
        const actions = [];
        if (config.lights?.length) {
          const lightsBadge = summary.lightsTotal > 1 ? `${summary.lightsOn}/${summary.lightsTotal}` : summary.lights_on ? "On" : "Off";
          actions.push({
            id: summary.lights_on ? "lights_off" : "lights_on",
            icon: "mdi:lightbulb",
            label: summary.lights_on ? this._t("turnOffLights", "Turn off lights") : this._t("turnOnLights", "Turn on lights"),
            badge: lightsBadge,
            active: summary.lights_on === true
          });
        }
        if (config.covers?.length) {
          const positions = config.covers.map((id) => finiteNumber(getState(this._hass, id)?.attributes?.current_position)).filter((value) => value !== null);
          const avgPosition = positions.length ? Math.round(positions.reduce((acc, value) => acc + value, 0) / positions.length) : null;
          const coversBadge = avgPosition !== null ? `${avgPosition}%` : config.covers.length > 1 ? `${summary.coversOpen}/${config.covers.length}` : summary.cover_open ? "Open" : "Closed";
          actions.push({
            id: summary.cover_open ? "covers_close" : "covers_open",
            icon: "mdi:window-shutter",
            label: summary.cover_open ? this._t("closeCovers", "Close covers") : this._t("openCovers", "Open covers"),
            badge: coversBadge,
            active: summary.cover_open === true
          });
        }
        if (config.fans?.length) {
          const fansOn = config.fans.filter((id) => {
            const state = getState(this._hass, id);
            return state && stateIsOn(state);
          }).length;
          const anyFanOn = fansOn > 0;
          actions.push({
            id: anyFanOn ? "fans_off" : "fans_on",
            icon: "mdi:fan",
            label: anyFanOn ? this._t("turnOffFans", "Turn off fans") : this._t("turnOnFans", "Turn on fans"),
            badge: config.fans.length > 1 ? `${fansOn}/${config.fans.length}` : anyFanOn ? "On" : "Off",
            active: anyFanOn
          });
        }
        if (config.climate) {
          const climateState = getState(this._hass, config.climate);
          const targetTemp = finiteNumber(climateState?.attributes?.temperature);
          const unit = String(climateState?.attributes?.unit_of_measurement || "°").trim();
          const targetBadge = targetTemp !== null ? `${targetTemp}${unit.startsWith("°") ? "°" : unit}` : "";
          const climateKey = normalizeTextKey(climateState?.state);
          const climateActive = Boolean(climateKey && !["off", "unavailable", "unknown"].includes(climateKey));
          actions.push({
            id: "climate_down",
            icon: "mdi:minus",
            label: this._t("lowerTemperature", "Lower temperature"),
            badge: targetBadge,
            active: climateActive
          });
          actions.push({
            id: "climate_up",
            icon: "mdi:plus",
            label: this._t("raiseTemperature", "Raise temperature"),
            active: climateActive
          });
        }
        const showEmbeddedMedia = !collapsed && config.show_media !== false && hubMediaPlayerIds(config).length > 0;
        if (config.media_player && !showEmbeddedMedia) {
          const mediaState = getState(this._hass, config.media_player);
          const mediaKey = normalizeTextKey(mediaState?.state);
          if (mediaKey === "playing") {
            actions.push({
              id: "media_play_pause",
              icon: "mdi:play-pause",
              label: this._t("mediaPause", "Pause"),
              active: true
            });
          } else if (mediaKey === "paused") {
            actions.push({
              id: "media_play_pause",
              icon: "mdi:play-pause",
              label: this._t("mediaPlay", "Play")
            });
          }
          if (mediaState && stateIsOn(mediaState)) {
            actions.push({
              id: "media_off",
              icon: "mdi:power",
              label: this._t("turnOffMedia", "Turn off media"),
              active: true
            });
          } else if (mediaState && !isUnavailable(mediaState)) {
            actions.push({
              id: "media_on",
              icon: "mdi:power",
              label: this._t("turnOnMedia", "Turn on media")
            });
          }
        }
        if (summary.security_issue) {
          actions.push({ id: "security", icon: "mdi:shield-alert", label: this._t("securityIssue", "Security issue"), warn: true });
        }
        return actions;
      }
      _setHubPanel(panel) {
        const next = HUB_PANELS.has(panel) ? panel : "home";
        if (next === this._activePanel) return;
        this._activePanel = next;
        this._triggerHaptic();
        if (!this._activateHubPanel(next)) this._render();
      }
      _ensureHubEmbedStash() {
        if (!(this._hubEmbedStash instanceof DocumentFragment)) {
          this._hubEmbedStash = document.createDocumentFragment();
        }
        return this._hubEmbedStash;
      }
      _parkHubEmbeddedCards() {
        if (!this._hubEmbedCache?.size) return;
        const stash = this._ensureHubEmbedStash();
        for (const card of this._hubEmbedCache.values()) {
          if (card instanceof HTMLElement && card.parentNode !== stash) {
            if ("_closeExpanded" in card && typeof card._closeExpanded === "function") {
              try {
                card._closeExpanded();
              } catch (_error) {
              }
            }
            stash.appendChild(card);
          }
        }
      }
      _hubViewMarkup(panel, config, summary, styles, accentColor, collapsed) {
        return `<section class="room-hub__view" data-hub-panel="${escapeHtml(panel)}" aria-hidden="false">
      ${panel === "home" ? this._renderHubHome(config, summary, styles, accentColor, collapsed) : this._renderHubPanelContent(panel, config, summary, styles, accentColor)}
    </section>`;
      }
      _syncHubChrome(config, summary, styles, collapsed, activePanel) {
        const restoreFocus = this._captureHubFocus();
        if (!this.shadowRoot) return false;
        const header = this.shadowRoot.querySelector(".room-hub__header");
        if (!header) return false;
        header.outerHTML = this._renderHubHeader(config, summary, styles, collapsed);
        const contextActions = this.shadowRoot.querySelector("[data-hub-context-actions]");
        if (contextActions instanceof HTMLElement) {
          const contextual = this._getContextualActions(summary, config, collapsed);
          contextActions.innerHTML = this._renderHubContextActions(contextual);
          contextActions.hidden = contextual.length === 0;
        }
        const navItems = this._getHubNavItems(config, summary);
        const rail = this.shadowRoot.querySelector(".room-hub__rail");
        const hub = this.shadowRoot.querySelector(".room-hub");
        if (!collapsed && navItems.length) {
          const markup = this._renderHubRail(navItems, activePanel);
          if (rail) rail.outerHTML = markup;
          else hub?.insertAdjacentHTML("beforeend", markup);
        } else {
          rail?.remove();
        }
        restoreFocus();
        return true;
      }
      _activateHubPanel(panel) {
        const restoreFocus = this._captureHubFocus();
        const body = this.shadowRoot?.querySelector(".room-hub__body");
        if (!body) return false;
        const config = normalizeConfig(this._config || {});
        const summary = buildRoomSummary(this._hass, config);
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const accentColor = styles.accent || "var(--primary-color)";
        const collapsible = config.collapsible === true;
        const collapsed = collapsible && this._hubExpanded !== true;
        this._parkHubEmbeddedCards();
        body.classList.remove("room-hub__body--enter");
        body.innerHTML = this._hubViewMarkup(panel, config, summary, styles, accentColor, collapsed);
        this._syncHubChrome(config, summary, styles, collapsed, panel);
        this._mountHubEmbeddedCards();
        this._lastRenderSignature = this._getRenderSignature(this._hass);
        restoreFocus();
        return true;
      }
      _patchHubState() {
        const restoreFocus = this._captureHubFocus();
        if (!this.shadowRoot?.querySelector("ha-card.room-summary-card--hub")) return false;
        const config = normalizeConfig(this._config || {});
        const summary = buildRoomSummary(this._hass, config);
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const collapsible = config.collapsible === true;
        const collapsed = collapsible && this._hubExpanded !== true;
        const activePanel = collapsed ? "home" : HUB_PANELS.has(this._activePanel) ? this._activePanel : "home";
        if (!this._syncHubChrome(config, summary, styles, collapsed, activePanel)) return false;
        const patchPanel = (panel, markup) => {
          const view = this.shadowRoot?.querySelector(`[data-hub-panel="${panel}"]`);
          if (view) view.innerHTML = markup;
        };
        if (activePanel === "covers" && config.covers?.length) {
          patchPanel("covers", this._renderHubCoverPanel(config));
        }
        this._mountHubEmbeddedCards();
        restoreFocus();
        return true;
      }
      _toggleEntity(entityId) {
        const state = getState(this._hass, entityId);
        const domain = entityDomain(entityId);
        if (!state || !domain) return;
        this._triggerHaptic();
        if (domain === "light") {
          void this._invoke("light", stateIsOn(state) ? "turn_off" : "turn_on", { entity_id: entityId });
          return;
        }
        if (domain === "fan") {
          void this._invoke("fan", stateIsOn(state) ? "turn_off" : "turn_on", { entity_id: entityId });
          return;
        }
        if (domain === "cover") {
          void this._invoke("cover", stateIsOpen(state) ? "close_cover" : "open_cover", { entity_id: entityId });
          return;
        }
        if (domain === "switch") {
          void this._invoke("switch", stateIsOn(state) ? "turn_off" : "turn_on", { entity_id: entityId });
        }
      }
      _runClimateDelta(entityId, delta) {
        const state = getState(this._hass, entityId);
        if (!state) return;
        const current = finiteNumber(state.attributes?.temperature);
        if (current === null) return;
        this._triggerHaptic();
        void this._invoke("climate", "set_temperature", { entity_id: entityId, temperature: current + delta });
      }
      _runMediaControl(control) {
        const entityId = this._config?.media_player;
        if (!entityId) return;
        this._triggerHaptic();
        if (control === "play_pause") {
          const state = getState(this._hass, entityId);
          const playing = normalizeTextKey(state?.state) === "playing";
          void this._invoke("media_player", playing ? "media_pause" : "media_play", { entity_id: entityId });
          return;
        }
        if (control === "next") void this._invoke("media_player", "media_next_track", { entity_id: entityId });
        if (control === "prev") void this._invoke("media_player", "media_previous_track", { entity_id: entityId });
      }
      _triggerHaptic() {
        if (this._config?.haptics?.enabled !== true) return;
        fireEvent(this, "haptic", this._config.haptics.style || "medium", { bubbles: true, composed: true });
      }
      _invoke(domain, service, data = {}, target = null) {
        return invokeHassService(this, this._hass, domain, service, data, target);
      }
      _parseActionObject(value) {
        if (isObject(value)) return cloneConfigValue(value);
        const source = String(value || "").trim();
        if (!source) return {};
        try {
          const parsed = JSON.parse(source);
          return isObject(parsed) ? parsed : {};
        } catch (_error) {
          return {};
        }
      }
      _isConfiguredServiceAllowed(serviceValue) {
        const security = isObject(this._config.security) ? this._config.security : DEFAULT_CONFIG.security;
        if (security.strict_service_actions === false) return true;
        const normalizedService = String(serviceValue || "").trim().toLowerCase();
        const separator = normalizedService.indexOf(".");
        if (separator <= 0 || separator >= normalizedService.length - 1) return false;
        const domain = normalizedService.slice(0, separator);
        const allowedServices = Array.isArray(security.allowed_services) ? security.allowed_services.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        const allowedDomains = Array.isArray(security.allowed_service_domains) ? security.allowed_service_domains.map((item) => String(item || "").trim().toLowerCase()).filter(Boolean) : [];
        return allowedServices.includes(normalizedService) || allowedDomains.includes(domain);
      }
      _runConfiguredService(prefix) {
        const serviceValue = String(this._config?.[`${prefix}_service`] || "").trim();
        const separator = serviceValue.indexOf(".");
        if (separator <= 0 || separator >= serviceValue.length - 1) return;
        if (!this._isConfiguredServiceAllowed(serviceValue)) {
          window.NodaliaUtils?.warnStrictServiceDenied?.("Nodalia Room Summary Card", serviceValue);
          return;
        }
        const domain = serviceValue.slice(0, separator);
        const service = serviceValue.slice(separator + 1);
        const data = this._parseActionObject(this._config?.[`${prefix}_service_data`]);
        const target = this._parseActionObject(this._config?.[`${prefix}_service_target`]);
        void this._invoke(domain, service, data, Object.keys(target).length ? target : null);
      }
      _primaryActionEntity() {
        const cfg = this._config || {};
        return cfg.climate || cfg.temperature || cfg.camera || cfg.media_player || cfg.lights?.[0] || "";
      }
      _performCardAction(prefix) {
        const cfg = this._config || {};
        const action = String(cfg[`${prefix}_action`] || "none");
        if (action === "none") return;
        this._triggerHaptic();
        if (action === "more-info") {
          const entity = this._primaryActionEntity();
          if (entity) fireEvent(this, "hass-more-info", { entityId: entity });
          return;
        }
        if (action === "toggle") {
          this._toggleEntity(this._primaryActionEntity());
          return;
        }
        if (action === "service") {
          this._runConfiguredService(prefix);
          return;
        }
        if (action === "navigate") {
          const pathValue = prefix === "tap" ? cfg.navigation_path : cfg[`${prefix}_navigation_path`];
          const path = window.NodaliaUtils?.sanitizeActionUrl?.(pathValue, { allowRelative: true, allowHash: true }) || "";
          if (path && !path.includes("://") && !/^(?:https?:)?\/\//i.test(path)) {
            fireEvent(this, "hass-navigate", { path });
          }
          return;
        }
        if (action === "url") {
          const url = window.NodaliaUtils?.sanitizeActionUrl?.(cfg[`${prefix}_url`], { allowRelative: true });
          if (url) window.open(url, cfg[`${prefix}_new_tab`] ? "_blank" : "_self", "noopener,noreferrer");
        }
      }
      _runQuickAction(action) {
        const cfg = this._config || {};
        this._triggerHaptic();
        if (action === "lights_on" && cfg.lights?.length) {
          void this._invoke("light", "turn_on", { entity_id: cfg.lights });
          return;
        }
        if (action === "lights_off" && cfg.lights?.length) {
          void this._invoke("light", "turn_off", { entity_id: cfg.lights });
          return;
        }
        if (action === "covers_close" && cfg.covers?.length) {
          void this._invoke("cover", "close_cover", { entity_id: cfg.covers });
          return;
        }
        if (action === "covers_open" && cfg.covers?.length) {
          void this._invoke("cover", "open_cover", { entity_id: cfg.covers });
          return;
        }
        if (action === "camera" && cfg.camera) {
          fireEvent(this, "hass-more-info", { entityId: cfg.camera });
          return;
        }
        if (action === "climate" && cfg.climate) {
          fireEvent(this, "hass-more-info", { entityId: cfg.climate });
          return;
        }
        if (action === "media" && cfg.media_player) {
          fireEvent(this, "hass-more-info", { entityId: cfg.media_player });
          return;
        }
        if (action === "fans_on" && cfg.fans?.length) {
          void this._invoke("fan", "turn_on", { entity_id: cfg.fans });
          return;
        }
        if (action === "fans_off" && cfg.fans?.length) {
          void this._invoke("fan", "turn_off", { entity_id: cfg.fans });
          return;
        }
        if (action === "climate_up" && cfg.climate) {
          this._runClimateDelta(cfg.climate, 1);
          return;
        }
        if (action === "climate_down" && cfg.climate) {
          this._runClimateDelta(cfg.climate, -1);
          return;
        }
        if (action === "media_play_pause" && cfg.media_player) {
          this._runMediaControl("play_pause");
          return;
        }
        if (action === "media_on" && cfg.media_player) {
          void this._invoke("media_player", "turn_on", { entity_id: cfg.media_player });
          return;
        }
        if (action === "media_off" && cfg.media_player) {
          void this._invoke("media_player", "turn_off", { entity_id: cfg.media_player });
          return;
        }
        if (action === "security") {
          this._setHubPanel("security");
        }
      }
      _onShadowClick(event) {
        const el = event.composedPath().find(roomActionElement);
        if (!el) return;
        event.preventDefault();
        event.stopPropagation();
        const action = el.dataset.roomAction;
        if (action === "primary") {
          if (this._suppressNextPrimaryClick) {
            this._suppressNextPrimaryClick = false;
            return;
          }
          this._performCardAction("tap");
          return;
        }
        if (action?.startsWith("nav:")) {
          this._setHubPanel(action.slice(4));
          return;
        }
        if (action === "toggle-hub-expand") {
          this._hubExpanded = !this._hubExpanded;
          this._activePanel = "home";
          this._lastRenderSignature = "";
          this._triggerHaptic();
          this._render();
          return;
        }
        if (action?.startsWith("toggle:")) {
          this._toggleEntity(action.slice(7));
          return;
        }
        if (action?.startsWith("cover:")) {
          const [, service = "", entityId = ""] = action.split(":");
          if (!entityId) return;
          this._triggerHaptic();
          void this._invoke("cover", service, { entity_id: entityId });
          return;
        }
        if (action?.startsWith("more-info:")) {
          const entityId = action.slice(10);
          if (entityId) {
            this._triggerHaptic();
            fireEvent(this, "hass-more-info", { entityId });
          }
          return;
        }
        if (action?.startsWith("quick:")) this._runQuickAction(action.slice(6));
      }
      _renderHubBubble(icon, action, { active = false, large = false, label = "" } = {}) {
        const classes = [
          "room-hub__bubble",
          active ? "room-hub__bubble--active" : "",
          large ? "room-hub__bubble--large" : ""
        ].filter(Boolean).join(" ");
        return `<button type="button" class="${classes}" data-room-action="${escapeHtml(action)}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label || icon)}">
      <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
    </button>`;
      }
      _renderHubRail(navItems, activePanel) {
        const bubbles = [];
        if (activePanel !== "home") {
          bubbles.push(this._renderHubBubble("mdi:home", "nav:home", {
            active: false,
            label: this._t("hubHome", "Home")
          }));
        }
        navItems.filter((item) => activePanel === "home" || item.id !== activePanel).forEach((item) => {
          bubbles.push(this._renderHubBubble(item.icon, `nav:${item.id}`, {
            active: activePanel === item.id || item.active === true,
            label: item.label
          }));
        });
        return `<aside class="room-hub__rail" aria-label="${escapeHtml(this._t("hubNavigation", "Room navigation"))}">
      ${bubbles.join("")}
    </aside>`;
      }
      _renderHubHomeMedia(config) {
        if (config.show_media === false) return "";
        const ids = hubMediaPlayerIds(config);
        if (!ids.length) return "";
        return `<div class="room-hub__embed-host room-hub__embed-host--media" data-hub-embed="media" data-hub-slot="group" data-hub-media="group" data-entity="${escapeHtml(ids[0])}"></div>`;
      }
      _renderHubHomeCamera(config) {
        if (config.show_camera === false || !config.camera) return "";
        return `<div class="room-hub__embed-host room-hub__embed-host--camera" data-hub-embed="camera" data-hub-slot="live" data-entity="${escapeHtml(config.camera)}"></div>`;
      }
      _hubEmbedStylePack(config) {
        const base = normalizeConfig(config);
        return {
          language: base.language,
          animations: { ...cloneConfigValue(base.animations), content_duration: 0 },
          haptics: cloneConfigValue(base.haptics)
        };
      }
      _hubEmbeddedAccentPack(config) {
        const normalizedStyles = normalizeConfig(config).styles;
        const parent = { ...cloneConfigValue(normalizedStyles), card: { ...normalizedStyles.card }, hub: { ...normalizedStyles.hub }, control: { ...normalizedStyles.control } };
        const hub = parent.hub || {};
        const hubDefaults = DEFAULT_CONFIG.styles.hub;
        const accent = normalizedStyles.accent || "var(--primary-color)";
        return {
          ...parent,
          title_size: hub.embed_title_size || hubDefaults.embed_title_size,
          chip_font_size: hub.embed_chip_font_size || hubDefaults.embed_chip_font_size,
          chip_height: hub.embed_chip_height || hubDefaults.embed_chip_height,
          chip_padding: hub.embed_chip_padding || hubDefaults.embed_chip_padding,
          accent,
          control: {
            ...parent.control,
            accent_background: parent.control?.accent_background || `color-mix(in srgb, ${accent} 14%, transparent)`
          }
        };
      }
      _hubEmbedCustomization(config, host) {
        const listKeyByType = {
          light: "lights",
          vacuum: "vacuums",
          fan: "fans",
          humidifier: "humidifiers",
          entity: "others",
          lock: "others"
        };
        const listKey = listKeyByType[String(host?.dataset?.hubEmbed || "")];
        if (!listKey) return {};
        const entityId = String(host?.dataset?.entity || "").trim();
        if (host?.dataset?.hubEmbed === "lock" && !config.others?.includes(entityId)) return {};
        const index = Number(host?.dataset?.hubIndex);
        const options = config.embed_options?.[listKey] || [];
        const option = options.find((item) => String(item?.entity || "").trim() === entityId) || (Number.isInteger(index) ? options[index] : null) || {};
        return {
          ...option.name ? { name: option.name } : {},
          ...option.icon ? { icon: option.icon } : {}
        };
      }
      _hubMediaEmbedConfig(config, host) {
        const native = isObject(config.media_config) ? cloneConfigValue(config.media_config) : {};
        const entityId = String(host?.dataset?.entity || "").trim();
        const scope = String(host?.dataset?.hubMedia || "single");
        const ids = hubMediaPlayerIds(config);
        const nativePlayers = Array.isArray(native.players) ? native.players.filter((item) => isObject(item)).filter((player) => player.entity) : [];
        const matchingPlayer = nativePlayers.find((player) => String(player.entity || "").trim() === entityId);
        const groupedPlayers = nativePlayers.length ? nativePlayers : ids.map((entity) => ({ entity }));
        const selectedPlayers = scope === "group" ? groupedPlayers : [matchingPlayer || { entity: entityId }];
        const players = selectedPlayers.filter((player) => player.entity).map((player) => ({ ...player, show: player.show !== false }));
        const nativeAnimations = isObject(native.animations) ? native.animations : config.animations;
        const nativeLayout = isObject(native.layout) ? native.layout : {};
        const requestedMode = String(nativeLayout.mode || "auto").trim().toLowerCase();
        const explicitModes = /* @__PURE__ */ new Set(["standard", "square", "chip", "compact", "artwork"]);
        const layoutMode = explicitModes.has(requestedMode) ? requestedMode : "standard";
        const nativeGrid = isObject(native.grid_options) ? native.grid_options : {};
        const configuredColumns = Number(nativeGrid.columns);
        const nativeStyles = isObject(native.styles) ? cloneConfigValue(native.styles) : {};
        const nativeMediaStyles = isObject(nativeStyles.media_player) ? nativeStyles.media_player : {};
        return {
          ...native,
          show: true,
          show_state: native.show_state ?? false,
          show_device_chip: native.show_device_chip ?? true,
          album_cover_background: native.album_cover_background !== false,
          players,
          animations: { ...cloneConfigValue(nativeAnimations), content_duration: 0, panel_duration: 0 },
          layout: {
            ...nativeLayout,
            max_width: nativeLayout.max_width || "100%",
            mode: layoutMode,
            fixed: false,
            reserve_space: false
          },
          grid_options: {
            ...nativeGrid,
            columns: Number.isFinite(configuredColumns) && configuredColumns > 0 ? configuredColumns : 12
          },
          styles: {
            ...nativeStyles,
            media_player: {
              max_width: "none",
              ...nativeMediaStyles
            }
          }
        };
      }
      _hubCameraEmbedConfig(config, host) {
        const entityId = String(host?.dataset?.entity || "").trim();
        const native = isObject(config.camera_config) ? cloneConfigValue(config.camera_config) : {};
        const embeddedStyles = this._hubEmbeddedAccentPack(config);
        const cameras = Array.isArray(native.cameras) ? native.cameras.map((id) => String(id || "").trim()).filter(Boolean) : [];
        if (entityId && !cameras.includes(entityId)) {
          cameras.unshift(entityId);
        }
        const nativeStyles = isObject(native.styles) ? native.styles : {};
        const nativeCardStyles = isObject(nativeStyles.card) ? nativeStyles.card : {};
        return {
          ...native,
          entity: entityId || native.entity || cameras[0] || "",
          cameras: cameras.length ? cameras : entityId ? [entityId] : [],
          show_name: native.show_name === true,
          show_state: native.show_state === true,
          show_status_chips: native.show_status_chips === true,
          styles: {
            ...embeddedStyles,
            ...nativeStyles,
            card: {
              ...embeddedStyles.card || {},
              ...nativeCardStyles,
              padding: nativeCardStyles.padding || "8px"
            },
            preview: {
              aspect_ratio: "16 / 9",
              min_height: "140px",
              border_radius: "18px",
              ...isObject(nativeStyles.preview) ? nativeStyles.preview : {}
            }
          }
        };
      }
      _hubConfiguredEmbedKeys(config) {
        const keys = /* @__PURE__ */ new Set();
        const add = (type, id, slot) => {
          const entityId = String(id || "").trim();
          if (entityId) keys.add(`${type === "entity" && entityId.startsWith("lock.") ? "lock" : type}:${entityId}:${slot}`);
        };
        (config.lights || []).forEach((id) => add("light", id, "panel"));
        (config.vacuums || []).forEach((id) => add("vacuum", id, "panel"));
        (config.fans || []).forEach((id) => add("fan", id, "panel"));
        (config.humidifiers || []).forEach((id) => add("humidifier", id, "panel"));
        (config.others || []).forEach((id) => add("entity", id, "panel"));
        hubSecurityEntityIds(config).forEach((id) => add("entity", id, "panel"));
        hubAlarmEntityIds(config).forEach((id) => add("alarm", id, "panel"));
        if (config.climate) add("climate", config.climate, "panel");
        const mediaIds = hubMediaPlayerIds(config);
        if (mediaIds[0]) add("media", mediaIds[0], "group");
        if (config.camera) add("camera", config.camera, "live");
        return keys;
      }
      _mountHubEmbeddedCards() {
        if (!this.shadowRoot) return;
        const config = normalizeConfig(this._config || {});
        const pack = this._hubEmbedStylePack(config);
        const embeddedStyles = this._hubEmbeddedAccentPack(config);
        const cacheKeyForHost = (host) => {
          const entityId = String(host?.dataset?.entity || "").trim();
          const embedType = String(host?.dataset?.hubEmbed || "").trim();
          const slot = String(host?.dataset?.hubSlot || "panel").trim();
          return entityId && embedType ? `${embedType}:${entityId}:${slot}` : "";
        };
        const mount = (host, tagName, extra = {}) => {
          if (!(host instanceof HTMLElement)) return;
          const entityId = String(host.dataset.entity || "").trim();
          if (!entityId) return;
          if (!customElements.get(tagName)) return;
          const cacheKey = cacheKeyForHost(host);
          let card = this._hubEmbedCache?.get(cacheKey);
          if (!card) {
            const node = document.createElement(tagName);
            if (!isLovelaceEditorElement(node)) return;
            card = node;
            this._hubEmbedCache?.set(cacheKey, card);
          }
          if (card.parentElement !== host) {
            host.replaceChildren(card);
          }
          const cardConfig = { entity: entityId, ...pack, ...extra, ...this._hubEmbedCustomization(config, host) };
          const configSignature = JSON.stringify(cardConfig);
          const configChanged = this._hubEmbedConfigSignatures.get(card) !== configSignature;
          if (this._hass) Object.assign(card, { _hass: this._hass });
          if (configChanged) {
            try {
              card.setConfig(cardConfig);
              this._hubEmbedConfigSignatures.set(card, configSignature);
            } catch (error) {
              console.warn(`[nodalia-room-summary-card] ${tagName} setConfig failed`, error);
            }
          }
          if (this._hass) {
            card.hass = this._hass;
          }
        };
        this.shadowRoot.querySelectorAll('[data-hub-embed="light"]').forEach((host) => {
          mount(host, "nodalia-light-card", {
            auto_expand: true,
            compact_layout_mode: "never",
            show_brightness: true,
            show_slider_mode_buttons: true,
            show_color_controls: true,
            show_temperature_controls: true,
            show_quick_brightness: false,
            show_quick_color_presets: false,
            show_quick_temperature_presets: false,
            tap_action: "toggle",
            icon_tap_action: "toggle",
            styles: embeddedStyles
          });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="vacuum"]').forEach((host) => {
          mount(host, "nodalia-vacuum-card", {
            show_mode_controls: true,
            show_fan_presets: true,
            show_return_to_base: true,
            show_stop: true,
            show_locate: true,
            show_state_chip: true,
            show_battery_chip: true,
            styles: embeddedStyles
          });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="fan"]').forEach((host) => {
          mount(host, "nodalia-fan-card", {
            show_slider: true,
            show_preset_modes: true,
            show_oscillation: true,
            compact_layout_mode: "never",
            tap_action: "toggle",
            icon_tap_action: "toggle",
            styles: embeddedStyles
          });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="humidifier"]').forEach((host) => {
          mount(host, "nodalia-humidifier-card", {
            show_slider: true,
            show_mode_button: true,
            show_fan_mode_button: true,
            compact_layout_mode: "never",
            tap_action: "toggle",
            icon_tap_action: "toggle",
            styles: embeddedStyles
          });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="climate"]').forEach((host) => {
          mount(host, "nodalia-climate-card", {
            layout: "compact",
            show_schedule_button: false,
            styles: embeddedStyles
          });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="alarm"]').forEach((host) => {
          mount(host, "nodalia-alarm-panel-card", {
            compact_layout_mode: "never",
            styles: embeddedStyles
          });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="lock"]').forEach((host) => {
          mount(host, "nodalia-lock-card", { styles: embeddedStyles });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="entity"]').forEach((host) => {
          mount(host, "nodalia-entity-card", {
            compact_layout_mode: "never",
            styles: embeddedStyles
          });
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="media"]').forEach((host) => {
          if (host instanceof HTMLElement) mount(host, "nodalia-media-player", this._hubMediaEmbedConfig(config, host));
        });
        this.shadowRoot.querySelectorAll('[data-hub-embed="camera"]').forEach((host) => {
          if (host instanceof HTMLElement) mount(host, "nodalia-camera-card", this._hubCameraEmbedConfig(config, host));
        });
        const configuredKeys = this._hubConfiguredEmbedKeys(config);
        for (const [key, card] of this._hubEmbedCache || []) {
          if (!configuredKeys.has(key)) {
            card.remove();
            this._hubEmbedCache.delete(key);
          }
        }
      }
      _renderHubEmbedHosts(entityIds, embedType, slot = "panel") {
        return `<div class="room-hub__embed-list">${(entityIds || []).map((entityId, index) => `
      <div class="room-hub__embed-host" data-hub-embed="${escapeHtml(embedType === "entity" && entityId.startsWith("lock.") ? "lock" : embedType)}" data-hub-slot="${escapeHtml(slot)}" data-hub-index="${index}" data-entity="${escapeHtml(entityId)}"></div>
    `).join("")}</div>`;
      }
      _renderHubRoomIcon(icon, title, _styles) {
        return `<button type="button" class="room-hub__room-icon" data-room-action="primary" data-nodalia-focus="card" aria-label="${escapeHtml(title)}" title="${escapeHtml(title)}">
      <ha-icon icon="${escapeHtml(icon || "mdi:floor-plan")}"></ha-icon>
    </button>`;
      }
      _renderHubHeader(config, summary, styles, collapsed = false) {
        const title = config.name || this._t("defaultName", "Room");
        const statusChips = this._renderHubStatusChips(config, summary);
        const collapsible = config.collapsible === true;
        const climateKey = config.climate ? normalizeTextKey(getState(this._hass, config.climate)?.state) : "";
        const roomActive = summary.lights_on === true || Boolean(climateKey && !["off", "unavailable", "unknown"].includes(climateKey)) || summary.occupied === true;
        const headerClasses = [
          "room-hub__header",
          "room-hub__home-header",
          roomActive ? "room-hub__header--active" : "",
          collapsible ? "room-hub__header--with-toggle" : "",
          collapsed ? "room-hub__header--collapsed" : ""
        ].filter(Boolean).join(" ");
        const toggleLabel = collapsed ? this._t("expandDetails", "Expand room details") : this._t("collapseDetails", "Collapse room details");
        return `<header class="${headerClasses}">
      ${this._renderHubRoomIcon(config.icon, title, styles)}
      <div class="room-hub__room-copy">
        <div class="room-hub__room-title">${escapeHtml(title)}</div>
        ${statusChips ? `<div class="room-hub__status-chips">${statusChips}</div>` : ""}
      </div>
      ${collapsible ? `<button type="button" class="room-hub__expand-toggle" data-room-action="toggle-hub-expand" aria-expanded="${collapsed ? "false" : "true"}" aria-label="${escapeHtml(toggleLabel)}" title="${escapeHtml(toggleLabel)}">
        <ha-icon icon="${collapsed ? "mdi:chevron-down" : "mdi:chevron-up"}"></ha-icon>
      </button>` : ""}
    </header>`;
      }
      _renderHubStatusChips(config, summary) {
        const chips = [];
        const pushChip = (className, icon, label, entityId) => {
          if (!entityId) return;
          chips.push(`<button type="button" class="room-hub__metric-bubble ${className}" data-room-action="more-info:${escapeHtml(entityId)}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">
        <ha-icon icon="${escapeHtml(icon)}"></ha-icon><span>${escapeHtml(label)}</span>
      </button>`);
        };
        const pushIconChip = (className, icon, label, entityId) => {
          if (!entityId) return;
          chips.push(`<button type="button" class="room-hub__metric-bubble room-hub__metric-bubble--icon-only ${className}" data-room-action="more-info:${escapeHtml(entityId)}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">
        <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
      </button>`);
        };
        if (config.show_temperature && config.temperature && summary.temperature !== "—") {
          pushChip(
            "room-hub__metric-bubble--temperature",
            "mdi:thermometer",
            summary.temperature,
            config.temperature
          );
        }
        if (config.show_humidity && config.humidity && summary.humidity !== "—") {
          pushChip(
            "room-hub__metric-bubble--humidity",
            "mdi:water-percent",
            summary.humidity,
            config.humidity
          );
        }
        if (config.show_presence && (config.presence || config.occupancy)) {
          const presenceEntity = config.presence || config.occupancy;
          if (summary.occupied) {
            pushIconChip(
              "room-hub__metric-bubble--presence room-hub__metric-bubble--presence-occupied",
              "mdi:account-check",
              this._t("occupied", "Occupied"),
              presenceEntity
            );
          } else if (summary.empty) {
            pushIconChip(
              "room-hub__metric-bubble--presence room-hub__metric-bubble--presence-vacant",
              "mdi:account-off-outline",
              this._t("vacant", "Vacant"),
              presenceEntity
            );
          }
        }
        if (config.show_power && config.power) {
          const powerState = getState(this._hass, config.power);
          const powerLabel = formatMetric(powerState);
          if (powerLabel !== "—") {
            pushChip("room-hub__metric-bubble--power", "mdi:flash", powerLabel, config.power);
          }
        }
        if (config.air_quality) {
          const airState = getState(this._hass, config.air_quality);
          const airLabel = formatMetric(airState);
          if (airLabel !== "—") {
            pushChip("room-hub__metric-bubble--air", "mdi:air-filter", airLabel, config.air_quality);
          }
        }
        if (config.show_camera && config.camera) {
          pushIconChip(
            summary.camera_offline ? "room-hub__metric-bubble--camera room-hub__metric-bubble--camera-offline" : "room-hub__metric-bubble--camera",
            "mdi:cctv",
            summary.camera_offline ? this._t("cameraOffline", "Camera offline") : this._t("camera", "Camera"),
            config.camera
          );
        }
        if (config.show_security) {
          if (summary.doorsOpen > 0 && config.doors?.[0]) {
            pushChip(
              "room-hub__metric-bubble--security",
              "mdi:door-open",
              this._t("doorOpen", "Door open"),
              config.doors[0]
            );
          }
          if (summary.windowsOpen > 0 && config.windows?.[0]) {
            pushChip(
              "room-hub__metric-bubble--security",
              "mdi:window-open",
              this._t("windowOpen", "Window open"),
              config.windows[0]
            );
          }
          if (summary.locksUnlocked > 0 && config.locks?.[0]) {
            pushChip(
              "room-hub__metric-bubble--security",
              "mdi:lock-open-variant",
              this._t("lockUnlocked", "Unlocked"),
              config.locks[0]
            );
          }
          if (summary.alertsActive > 0 && config.alerts?.[0]) {
            pushChip(
              "room-hub__metric-bubble--security",
              "mdi:alert",
              this._t("alert", "Alert"),
              config.alerts[0]
            );
          }
          if (summary.alarmsTriggered > 0 && config.alarms?.[0]) {
            pushChip(
              "room-hub__metric-bubble--security",
              "mdi:shield-alert",
              this._t("alarm", "Alarm"),
              config.alarms[0]
            );
          }
        }
        return chips.join("");
      }
      _renderHubHome(config, summary, styles, accentColor, collapsed = false) {
        const image = collapsed ? "" : window.NodaliaUtils?.sanitizeActionUrl?.(config.image, { allowRelative: true }) || "";
        const contextual = this._getContextualActions(summary, config, collapsed);
        const homeClass = image ? "room-hub__home room-hub__home--image" : "room-hub__home";
        const homeStyle = image ? ` style="--room-hub-bg-image:url('${escapeHtml(encodeCssUrl(image))}')"` : "";
        return `<div class="${homeClass}"${homeStyle}>
      <div class="room-hub__context-actions" data-hub-context-actions${contextual.length ? "" : " hidden"}>
        ${this._renderHubContextActions(contextual)}
      </div>
      ${collapsed ? "" : this._renderHubHomeMedia(config)}
      ${collapsed ? "" : this._renderHubHomeCamera(config)}
    </div>`;
      }
      _renderHubContextActions(contextual) {
        const parts = [];
        for (let index = 0; index < contextual.length; index += 1) {
          const action = contextual[index];
          if (!action) continue;
          const next = contextual[index + 1];
          if (action.id === "climate_down" && next?.id === "climate_up") {
            const activeClass = action.active ? " room-hub__climate-stepper--active" : "";
            parts.push(`
          <div class="room-hub__climate-stepper${activeClass}">
            <button type="button" class="room-hub__context-action room-hub__climate-step-btn"
              data-room-action="quick:${escapeHtml(action.id)}"
              aria-label="${escapeHtml(action.label)}" title="${escapeHtml(action.label)}">
              <ha-icon icon="${escapeHtml(action.icon)}"></ha-icon>
            </button>
            <button type="button" class="room-hub__climate-readout"
              data-room-action="nav:climate"
              aria-label="${escapeHtml(this._t("climateLabel", "Climate"))}" title="${escapeHtml(this._t("climateLabel", "Climate"))}">
              <ha-icon icon="mdi:thermometer"></ha-icon>
              <span>${escapeHtml(action.badge || "—")}</span>
            </button>
            <button type="button" class="room-hub__context-action room-hub__climate-step-btn"
              data-room-action="quick:${escapeHtml(next.id)}"
              aria-label="${escapeHtml(next.label)}" title="${escapeHtml(next.label)}">
              <ha-icon icon="${escapeHtml(next.icon)}"></ha-icon>
            </button>
          </div>`);
            index += 1;
            continue;
          }
          const hasBadge = Boolean(action.badge);
          parts.push(`
        <button type="button" class="room-hub__context-action${hasBadge ? " room-hub__context-action--pill" : ""} ${action.active ? "room-hub__context-action--active" : ""} ${action.warn ? "room-hub__context-action--warn" : ""}"
          data-room-action="quick:${escapeHtml(action.id)}"
          aria-label="${escapeHtml(action.label)}" title="${escapeHtml(action.label)}">
          <ha-icon icon="${escapeHtml(action.icon)}"></ha-icon>
          ${hasBadge ? `<span class="room-hub__context-badge">${escapeHtml(action.badge || "")}</span>` : ""}
        </button>`);
        }
        return parts.join("");
      }
      _renderHubLightPanel(config) {
        return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.lights, "light")}</div>`;
      }
      _renderHubFanPanel(config) {
        return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.fans, "fan")}</div>`;
      }
      _renderHubHumidifierPanel(config) {
        return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.humidifiers, "humidifier")}</div>`;
      }
      _renderHubOthersPanel(config) {
        return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.others, "entity")}</div>`;
      }
      _renderHubCoverPanel(config) {
        return `<div class="room-hub__panel room-hub__panel--covers">
      <div class="room-hub__device-list">${(config.covers || []).map((entityId) => {
          const state = getState(this._hass, entityId);
          const position = finiteNumber(state?.attributes?.current_position);
          const open = state && stateIsOpen(state);
          const label = this._entityLabel(entityId);
          return `<article class="room-hub__device-row ${open ? "is-on" : ""}">
      <button type="button" class="room-hub__device-icon" data-room-action="toggle:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${open ? this._t("closeCovers", "Close covers") : this._t("openCovers", "Open covers")}: ${label}`)}">
        <ha-icon icon="${escapeHtml(this._entityIcon(entityId, "mdi:window-shutter"))}"></ha-icon>
      </button>
      <div class="room-hub__device-body">
        <div class="room-hub__device-name">${escapeHtml(label)}</div>
        <div class="room-hub__device-state">${escapeHtml(position !== null ? `${position}%` : String(state?.state || "—"))}</div>
        <div class="room-hub__device-controls">
          <button type="button" class="room-hub__mini-control" data-room-action="cover:open_cover:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${this._t("openCovers", "Open covers")}: ${label}`)}"><ha-icon icon="mdi:arrow-up"></ha-icon></button>
          <button type="button" class="room-hub__mini-control" data-room-action="cover:stop_cover:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${this._t("stopCovers", "Stop covers")}: ${label}`)}"><ha-icon icon="mdi:stop"></ha-icon></button>
          <button type="button" class="room-hub__mini-control" data-room-action="cover:close_cover:${escapeHtml(entityId)}" aria-label="${escapeHtml(`${this._t("closeCovers", "Close covers")}: ${label}`)}"><ha-icon icon="mdi:arrow-down"></ha-icon></button>
        </div>
      </div>
    </article>`;
        }).join("")}</div>
    </div>`;
      }
      _renderHubClimatePanel(config) {
        if (!config.climate) return "";
        return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts([config.climate], "climate")}</div>`;
      }
      _renderHubVacuumPanel(config) {
        return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts(config.vacuums, "vacuum")}</div>`;
      }
      _renderHubCameraPanel(config) {
        if (!config.camera) return "";
        return `<div class="room-hub__panel room-hub__panel--embed">${this._renderHubEmbedHosts([config.camera], "camera", "live")}</div>`;
      }
      _renderHubSecurityPanel(config) {
        const alarmIds = hubAlarmEntityIds(config);
        const sensorIds = hubSecurityEntityIds(config);
        return `<div class="room-hub__panel room-hub__panel--embed">
      ${alarmIds.length ? this._renderHubEmbedHosts(alarmIds, "alarm") : ""}
      ${sensorIds.length ? this._renderHubEmbedHosts(sensorIds, "entity") : ""}
    </div>`;
      }
      _renderHubPanelContent(panel, config, summary, styles, accentColor) {
        if (panel === "lights") return this._renderHubLightPanel(config);
        if (panel === "covers") return this._renderHubCoverPanel(config);
        if (panel === "climate") return this._renderHubClimatePanel(config);
        if (panel === "vacuum") return this._renderHubVacuumPanel(config);
        if (panel === "fans") return this._renderHubFanPanel(config);
        if (panel === "humidifiers") return this._renderHubHumidifierPanel(config);
        if (panel === "camera") return this._renderHubCameraPanel(config);
        if (panel === "security") return this._renderHubSecurityPanel(config);
        if (panel === "others") return this._renderHubOthersPanel(config);
        return this._renderHubHome(config, summary, styles, accentColor);
      }
      _renderHub() {
        const restoreFocus = this._captureHubFocus();
        if (!this.shadowRoot) return;
        const config = normalizeConfig(this._config || {});
        const summary = buildRoomSummary(this._hass, config);
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const hubStyles = styles.hub || DEFAULT_CONFIG.styles.hub;
        const accentColor = escapeHtml(styles.accent || "var(--primary-color)");
        const hubMetricFont = escapeHtml(hubStyles.metric_chip_font_size || DEFAULT_CONFIG.styles.hub.metric_chip_font_size);
        const hubMetricHeight = escapeHtml(hubStyles.metric_chip_height || DEFAULT_CONFIG.styles.hub.metric_chip_height);
        const hubMetricPadding = escapeHtml(hubStyles.metric_chip_padding || DEFAULT_CONFIG.styles.hub.metric_chip_padding);
        const hubMetricIcon = escapeHtml(hubStyles.metric_chip_icon_size || DEFAULT_CONFIG.styles.hub.metric_chip_icon_size);
        const hubActionSize = escapeHtml(hubStyles.context_action_size || DEFAULT_CONFIG.styles.hub.context_action_size);
        const hubActionIcon = escapeHtml(hubStyles.context_action_icon_size || DEFAULT_CONFIG.styles.hub.context_action_icon_size);
        const hubDeviceName = escapeHtml(hubStyles.device_name_size || DEFAULT_CONFIG.styles.hub.device_name_size);
        const hubDeviceState = escapeHtml(hubStyles.device_state_size || DEFAULT_CONFIG.styles.hub.device_state_size);
        const collapsible = config.collapsible === true;
        const collapsed = collapsible && this._hubExpanded !== true;
        const activePanel = collapsed ? "home" : HUB_PANELS.has(this._activePanel) ? this._activePanel : "home";
        const navItems = this._getHubNavItems(config, summary);
        const renderedPanels = [activePanel];
        const animate = config.animations?.enabled !== false && this._animateContentOnNextRender;
        const cardBackground = styles.card.background;
        const cardBorder = styles.card.border;
        const cardShadow = styles.card.box_shadow;
        const climateStateKey = config.climate ? normalizeTextKey(getState(this._hass, config.climate)?.state) : "";
        const isRoomActive = summary.lights_on === true || Boolean(climateStateKey && !["off", "unavailable", "unknown"].includes(climateStateKey)) || summary.occupied === true;
        const embedOffTint = escapeHtml(styles.embed_off_tint || DEFAULT_CONFIG.styles.embed_off_tint);
        const existingShell = this.shadowRoot.querySelector("ha-card.room-summary-card--hub");
        if (existingShell && this._hubShellConfigSignature === this._configSignature) {
          existingShell.classList.toggle("room-summary-card--active", isRoomActive);
          this._parkHubEmbeddedCards();
          const body = this.shadowRoot.querySelector(".room-hub__body");
          if (body) {
            body.classList.toggle("room-hub__body--enter", Boolean(animate));
            body.innerHTML = renderedPanels.map((panel) => this._hubViewMarkup(panel, config, summary, styles, styles.accent || "var(--primary-color)", collapsed)).join("");
          }
          this._syncHubChrome(config, summary, styles, collapsed, activePanel);
          this._animateContentOnNextRender = false;
          this._mountHubEmbeddedCards();
          restoreFocus();
          return;
        }
        this._parkHubEmbeddedCards();
        this._hubShellConfigSignature = this._configSignature;
        this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; --room-hub-duration:${config.animations?.enabled ? config.animations.content_duration : 0}ms; }
        * { box-sizing:border-box; }
        ha-card.room-summary-card--hub {
          isolation: auto;
          overflow: visible;
        }
        ha-card {
          background:${cardBackground};
          border:${cardBorder};
          border-radius:${styles.card.border_radius};
          box-shadow:${cardShadow};
          color:var(--primary-text-color);
          display:block;
          isolation:isolate;
          overflow:hidden;
          position:relative;
          transition:background 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
        }
        ha-card::before {
          background:linear-gradient(180deg, color-mix(in srgb, #ffffff 5.5%, transparent) 0px, transparent 2px);
          border-radius:inherit; content:""; inset:0; pointer-events:none; position:absolute; z-index:0;
        }
        ha-card::after {
          background:
            radial-gradient(circle at 12% 14%, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 14%, transparent) 34%, transparent 64%),
            linear-gradient(145deg, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, transparent 66%);
          border-radius:inherit; content:""; inset:0; opacity:0; pointer-events:none; position:absolute; transition:opacity 220ms ease; z-index:0;
        }
        ha-card.room-summary-card--active::after { opacity:1; }
        .room-hub { align-items:start; display:grid; gap:14px; grid-template-columns:minmax(0,1fr) auto; min-height:${collapsed ? "0" : "210px"}; overflow:visible; padding:${styles.card.padding}; position:relative; z-index:1; }
        .room-hub__stage { align-content:start; display:grid; gap:14px; grid-template-rows:auto auto; min-width:0; overflow:visible; }
        .room-hub__body { align-self:start; min-width:0; overflow:visible; }
        /* No animation-fill-mode / lingering transform: transform creates a
           containing block that traps position:fixed overlays (camera expand). */
        .room-hub__body--enter { animation:room-hub-slide calc(var(--room-hub-duration) * 0.9) cubic-bezier(.22,.84,.26,1); }
        .room-hub__view { align-content:start; display:grid; min-width:0; overflow:visible; }
        .room-hub__view[hidden] { display:none !important; }
        .room-hub__rail {
          align-items:center; background:color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
          border-radius:999px; display:flex; flex-direction:column; gap:6px; justify-content:flex-start; padding:6px;
        }
        .room-hub--camera-expanded .room-hub__header,
        .room-hub--camera-expanded .room-hub__rail,
        .room-hub--camera-expanded .room-hub__context-actions { visibility: hidden; pointer-events: none; }
        .room-hub__bubble {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border:0; border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 8px 18px rgba(0, 0, 0, 0.14);
          color:var(--primary-text-color); cursor:pointer; display:inline-flex; height:40px; justify-content:center; padding:0; width:40px;
          transition:transform 150ms ease, background 180ms ease, box-shadow 180ms ease;
        }
        .room-hub__bubble:hover { transform:translateY(-1px); }
        .room-hub__bubble--large { height:72px; width:72px; }
        .room-hub__bubble--active, .room-hub__device-row.is-on .room-hub__device-icon {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.12)),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor};
        }
        .room-hub__bubble ha-icon, .room-hub__device-icon ha-icon { --mdc-icon-size:20px; }
        .room-hub__bubble--large ha-icon { --mdc-icon-size:34px; }
        .room-hub__bubble:active, .room-hub__mini-control:active, .room-hub__room-icon:active, .room-hub__device-icon:active { transform:scale(0.96); }
        .room-hub__home { display:grid; gap:12px; }
        .room-hub__home--image {
          background:center/cover no-repeat var(--room-hub-bg-image); border-radius:22px; isolation:isolate; overflow:hidden;
          padding:12px; position:relative;
        }
        .room-hub__home--image::before {
          background:linear-gradient(135deg, color-mix(in srgb, var(--ha-card-background) 72%, transparent), color-mix(in srgb, var(--ha-card-background) 90%, transparent));
          border-radius:inherit; content:""; inset:0; pointer-events:none; position:absolute; z-index:0;
        }
        .room-hub__header, .room-hub__context-actions, .room-hub__device-list, .room-hub__embed-list { position:relative; z-index:1; }
        .room-hub__header { align-items:center; display:grid; gap:12px; grid-template-columns:auto minmax(0,1fr); }
        .room-hub__header--with-toggle { grid-template-columns:auto minmax(0,1fr) auto; }
        .room-hub__header--collapsed { grid-template-columns:auto minmax(0,1fr) auto; }
        .room-hub__room-icon {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:50px; justify-content:center; width:50px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 8px 18px rgba(0, 0, 0, 0.14);
          transition:background 180ms ease, color 180ms ease, transform 150ms ease;
        }
        .room-hub__header--active .room-hub__room-icon {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.12)),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor};
        }
        .room-hub__room-icon ha-icon { --mdc-icon-size:26px; }
        .room-hub__header--collapsed .room-hub__room-icon { height:42px; width:42px; }
        .room-hub__header--collapsed .room-hub__room-icon ha-icon { --mdc-icon-size:22px; }
        .room-hub__expand-toggle {
          align-items:center; appearance:none; background:color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:36px; justify-content:center; padding:0; width:36px;
          transition:transform 150ms ease, background 180ms ease;
        }
        .room-hub__expand-toggle ha-icon { --mdc-icon-size:20px; }
        .room-hub__expand-toggle:active { transform:scale(0.96); }
        .room-hub__room-copy { align-content:center; display:grid; gap:6px; min-width:0; width:100%; }
        .room-hub__room-title { font-size:${styles.title_size}; font-weight:700; letter-spacing:-0.015em; line-height:1.2; min-width:0; overflow-wrap:anywhere; width:100%; }
        .room-hub__status-chips { align-items:center; display:flex; flex-wrap:wrap; gap:6px; justify-content:flex-start; min-width:0; width:100%; }
        .room-hub__metric-bubble {
          align-items:center; appearance:none; border:0; border-radius:999px;
          box-shadow:inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent), 0 8px 18px rgba(0,0,0,0.08); cursor:pointer;
          display:inline-flex; font:inherit; font-size:${hubMetricFont}; font-variant-numeric:tabular-nums; font-weight:700; gap:4px; line-height:1; min-height:${hubMetricHeight}; padding:${hubMetricPadding};
          transition:transform 150ms ease, background 180ms ease;
        }
        .room-hub__metric-bubble ha-icon { --mdc-icon-size:${hubMetricIcon}; flex:0 0 auto; }
        .room-hub__metric-bubble--icon-only { justify-content:center; min-width:${hubMetricHeight}; padding:0; width:${hubMetricHeight}; }
        ${room_summary_metrics_default}
        .room-hub__context-action {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          box-shadow:inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent), inset 0 -1px 0 rgba(0, 0, 0, 0.08), 0 10px 24px rgba(0, 0, 0, 0.14);
          cursor:pointer; display:inline-flex; font:inherit; gap:6px; height:${hubActionSize}; justify-content:center; padding:0; width:${hubActionSize};
          transition:transform 150ms ease, background 180ms ease, box-shadow 180ms ease;
        }
        .room-hub__context-action:hover { transform:translateY(-1px); }
        .room-hub__context-action--pill { min-width:${hubActionSize}; padding:0 13px; width:auto; }
        .room-hub__context-badge { font-size:12px; font-variant-numeric:tabular-nums; font-weight:700; letter-spacing:-0.01em; line-height:1; white-space:nowrap; }
        .room-hub__climate-stepper {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 8px 18px rgba(0, 0, 0, 0.14);
          display:inline-flex; gap:2px; height:${hubActionSize}; padding:3px;
        }
        .room-hub__climate-stepper--active {
          background:
            radial-gradient(circle at 22% 18%, rgba(255, 255, 255, 0.22), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 28%, transparent) 0%, color-mix(in srgb, ${accentColor} 15%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.24),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 20%, rgba(0, 0, 0, 0.10)),
            0 8px 18px color-mix(in srgb, ${accentColor} 18%, rgba(0, 0, 0, 0.14));
        }
        .room-hub__climate-step-btn {
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 9%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            0 4px 10px rgba(0, 0, 0, 0.10);
          height:calc(${hubActionSize} - 6px); width:calc(${hubActionSize} - 6px);
        }
        .room-hub__climate-step-btn ha-icon { --mdc-icon-size:18px; }
        .room-hub__climate-readout {
          align-items:center; appearance:none; background:transparent; border:0; border-radius:999px;
          color:var(--primary-text-color); cursor:pointer; display:inline-flex; font:inherit;
          font-size:12px; font-variant-numeric:tabular-nums; font-weight:700; gap:3px; height:100%;
          justify-content:center; padding:0 7px; white-space:nowrap;
        }
        .room-hub__climate-stepper--active .room-hub__climate-readout { color:${accentColor}; }
        .room-hub__climate-readout ha-icon { --mdc-icon-size:14px; opacity:0.8; }
        .room-hub__context-action ha-icon { --mdc-icon-size:${hubActionIcon}; }
        .room-hub__context-action:active { transform:scale(0.96); }
        .room-hub__context-action--active {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            inset 0 -1px 0 color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.12)),
            0 8px 20px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor};
        }
        .room-hub__context-action--warn { background:color-mix(in srgb, var(--warning-color,#f59e0b) 18%, transparent); color:var(--warning-color,#f59e0b); }
        .room-hub__device-list { display:grid; gap:10px; }
        .room-hub__device-row {
          align-items:center; background:color-mix(in srgb, var(--primary-text-color) 4.5%, var(--ha-card-background)); border:0;
          border-radius:24px; box-shadow:0 6px 16px rgba(0,0,0,0.08); display:grid; gap:12px; grid-template-columns:auto minmax(0,1fr);
          min-height:72px; padding:12px 14px;
        }
        .room-hub__device-row.is-on {
          background:radial-gradient(circle at 14% 16%, color-mix(in srgb, ${accentColor} 18%, transparent) 0%, transparent 64%), var(--ha-card-background);
        }
        .room-hub__device-icon {
          align-items:center; appearance:none; background:color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border:0; border-radius:999px; color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:44px; justify-content:center; width:44px;
        }
        .room-hub__device-body { display:grid; gap:8px; min-width:0; }
        .room-hub__embed-list { align-content:start; display:grid; gap:10px; overflow:visible; }
        .room-hub__panel { align-content:start; display:grid; }
        .room-hub__panel--embed { overflow:visible; }
        .room-hub__embed-host { display:block; min-width:0; overflow:visible; width:100%; }
        .room-hub__embed-host--media { margin-top:2px; }
        .room-hub__embed-host--camera { margin-top:4px; }
        .room-hub__embed-host > nodalia-light-card,
        .room-hub__embed-host > nodalia-vacuum-card,
        .room-hub__embed-host > nodalia-fan-card,
        .room-hub__embed-host > nodalia-humidifier-card,
        .room-hub__embed-host > nodalia-entity-card,
        .room-hub__embed-host > nodalia-lock-card,
        .room-hub__embed-host > nodalia-climate-card,
        .room-hub__embed-host > nodalia-alarm-panel-card,
        .room-hub__embed-host > nodalia-camera-card,
        .room-hub__embed-host > nodalia-media-player { display:block; max-width:100%; overflow:visible; width:100%; }
        .room-hub__embed-host > nodalia-light-card .light-card.is-off,
        .room-hub__embed-host > nodalia-fan-card .fan-card.is-off,
        .room-hub__embed-host > nodalia-humidifier-card .humidifier-card.is-off,
        .room-hub__embed-host > nodalia-entity-card .entity-card.is-off {
          background: ${embedOffTint};
          border-color: color-mix(in srgb, ${embedOffTint} 55%, var(--divider-color));
          box-shadow: none;
        }
        .room-hub__device-name { font-size:${hubDeviceName}; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .room-hub__device-state { color:var(--secondary-text-color); font-size:${hubDeviceState}; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .room-hub__device-controls { align-items:center; display:flex; flex-wrap:wrap; gap:6px; }
        .room-hub__mini-control {
          -webkit-backdrop-filter:blur(18px);
          align-items:center; appearance:none; backdrop-filter:blur(18px);
          background:
            radial-gradient(circle at top left, color-mix(in srgb, var(--primary-text-color) 7%, transparent), transparent 60%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border:0; border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 11%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.08),
            0 6px 14px rgba(0, 0, 0, 0.12);
          color:var(--primary-text-color);
          cursor:pointer; display:inline-flex; height:34px; justify-content:center; width:34px;
        }
        .room-hub__mini-control--primary {
          background:
            radial-gradient(circle at 26% 20%, rgba(255, 255, 255, 0.24), transparent 58%),
            linear-gradient(180deg, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, color-mix(in srgb, ${accentColor} 18%, transparent) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.26),
            0 8px 18px color-mix(in srgb, ${accentColor} 22%, rgba(0, 0, 0, 0.14));
          color:${accentColor}; height:40px; width:40px;
        }
        @keyframes room-hub-slide { from { opacity:0; transform:translate3d(0, 5px, 0) scale(0.99); } to { opacity:1; transform:translate3d(0, 0, 0) scale(1); } }
        @media (max-width:420px) { .room-hub { grid-template-columns:minmax(0,1fr) auto; } .room-hub__bubble { height:38px; width:38px; } }
        @media (prefers-reduced-motion:reduce) { .room-hub__body--enter { animation:none; } }
      ${card_focus_default}
      </style>
      <ha-card class="room-summary-card room-summary-card--hub${isRoomActive ? " room-summary-card--active" : ""}">
        <div class="room-hub">
          <div class="room-hub__stage">
            ${this._renderHubHeader(config, summary, styles, collapsed)}
            <div class="room-hub__body ${animate ? "room-hub__body--enter" : ""}">
              ${renderedPanels.map((panel) => `
                <section class="room-hub__view" data-hub-panel="${escapeHtml(panel)}" aria-hidden="${panel !== activePanel}"${panel === activePanel ? "" : " hidden"}>
                  ${panel === "home" ? this._renderHubHome(config, summary, styles, accentColor, collapsed) : this._renderHubPanelContent(panel, config, summary, styles, accentColor)}
                </section>`).join("")}
            </div>
          </div>
          ${!collapsed && navItems.length ? this._renderHubRail(navItems, activePanel) : ""}
        </div>
      </ha-card>`;
        this._animateContentOnNextRender = false;
        this._mountHubEmbeddedCards();
        restoreFocus();
      }
      _renderEmpty() {
        return `<ha-card class="room-summary-card room-summary-card--empty">
      <div class="room-summary-card__empty-title">${escapeHtml(this._t("emptyTitle", "Nodalia Room Summary Card"))}</div>
      <div class="room-summary-card__empty-text">${escapeHtml(this._t("emptyBody", "Set a room name and connect room entities."))}</div>
    </ha-card>`;
      }
      _render() {
        if (!this.shadowRoot) return;
        const config = normalizeConfig(this._config || {});
        if (!hasRoomContent(config)) {
          this.shadowRoot.innerHTML = window.NodaliaUtils?.renderCardEmptyStateDocument?.(this._renderEmpty(), { card: config.styles?.card }) ?? this._renderEmpty();
          this._lastRenderSignature = this._getRenderSignature(this._hass);
          return;
        }
        this._renderHub();
        this._lastRenderSignature = this._getRenderSignature(this._hass);
        return;
      }
    }
    _lazyNodaliaRoomSummaryCard = NodaliaRoomSummaryCard;
    return NodaliaRoomSummaryCard;
  }

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 240ms cubic-bezier(0.22,1,0.36,1) both}@keyframes editor-section-reveal{from{opacity:0;transform:translate3d(0,-4px,0)}to{opacity:1;transform:translate3d(0,0,0)}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:radial-gradient(circle at top left,color-mix(in srgb,var(--primary-text-color) 8%,transparent),transparent 62%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:radial-gradient(circle at top left,color-mix(in srgb,var(--primary-text-color) 12%,transparent),transparent 62%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.20),transparent 58%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:radial-gradient(circle at top left,color-mix(in srgb,var(--primary-text-color) 7%,transparent),transparent 62%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),inset 0 -1px 0 rgba(0,0,0,0.08),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:radial-gradient(circle at top left,color-mix(in srgb,var(--primary-text-color) 10%,transparent),transparent 62%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.22),transparent 58%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:radial-gradient(circle at top left,color-mix(in srgb,var(--primary-text-color) 8%,transparent),transparent 60%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.22),transparent 58%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

  // src/shared/editor-toggle-styles.ts
  var EDITOR_TOGGLE_STYLES = `${editor_toggle_default}
${editor_surface_default}`;

  // src/cards/room-summary/room-summary-editor.ts
  var EDITOR_LIST_KEYS = ["lights", "covers", "vacuums", "fans", "humidifiers", "others", "doors", "windows", "locks", "alerts", "alarms"];
  function isEditorListKey(value) {
    return EDITOR_LIST_KEYS.some((key) => key === value);
  }
  function isCustomizableList(value) {
    return Array.from(CUSTOMIZABLE_EMBED_LISTS).some((key) => key === value);
  }
  var _lazyNodaliaRoomSummaryCardEditor;
  function loadNodaliaRoomSummaryCardEditor() {
    if (_lazyNodaliaRoomSummaryCardEditor) {
      return _lazyNodaliaRoomSummaryCardEditor;
    }
    class NodaliaRoomSummaryCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig({});
        this._hass = null;
        this._entityOptionsSignature = "";
        this._showStyleSection = false;
        this._pendingEditorControlTags = /* @__PURE__ */ new Set();
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowValueChanged = this._onShadowValueChanged.bind(this);
        this._onMediaConfigChanged = this._onMediaConfigChanged.bind(this);
        this._onCameraConfigChanged = this._onCameraConfigChanged.bind(this);
      }
      connectedCallback() {
        this._attachEditorShadowListeners();
        window.NodaliaUtils?.bindEditorDialogLayoutFix?.(this);
      }
      disconnectedCallback() {
        this._detachEditorShadowListeners();
        window.NodaliaUtils?.releaseEditorDialogLayoutFix?.(this);
      }
      _attachEditorShadowListeners() {
        window.NodaliaUtils.bindShadowListeners(this, [
          ["input", this._onShadowInput],
          ["change", this._onShadowInput],
          ["click", this._onShadowClick],
          ["value-changed", this._onShadowValueChanged]
        ], "editor");
      }
      _detachEditorShadowListeners() {
        window.NodaliaUtils.releaseShadowListeners(this, "editor");
      }
      setConfig(config) {
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {});
        this._render();
        this._restoreFocusState(focusState);
      }
      set hass(hass) {
        const nextSignature = this._getEntityOptionsSignature(hass);
        const shouldRender = !this._hass || nextSignature !== this._entityOptionsSignature || !this.shadowRoot?.firstChild;
        this._hass = hass;
        this._entityOptionsSignature = nextSignature;
        if (!shouldRender) {
          this.shadowRoot?.querySelectorAll('[data-mounted-control="entity"]').forEach((host) => this._mountEntityPicker(host));
          this.shadowRoot?.querySelectorAll("nodalia-media-player-editor").forEach((editor) => {
            if (isLovelaceEditorElement(editor)) editor.hass = hass;
          });
          this.shadowRoot?.querySelectorAll("nodalia-camera-card-editor").forEach((editor) => {
            if (isLovelaceEditorElement(editor)) editor.hass = hass;
          });
          return;
        }
        const focusState = this._captureFocusState();
        this._render();
        this._restoreFocusState(focusState);
      }
      _getEntityOptionsSignature(hass = this._hass) {
        return window.NodaliaUtils?.editorStatesSignature?.(hass, this._config?.language ?? "auto") || "";
      }
      _captureFocusState() {
        return window.NodaliaUtils.captureEditorFocusState(this);
      }
      _restoreFocusState(focusState) {
        window.NodaliaUtils.restoreEditorFocusState(this, focusState);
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
        this._watchEditorControlTag("nodalia-media-player-editor");
        this._watchEditorControlTag("nodalia-camera-card-editor");
      }
      _editorLabel(key) {
        return window.NodaliaI18n?.editorStr?.(this._hass, this._config?.language ?? "auto", key) || key;
      }
      _emitConfig(reRender = false) {
        const outgoing = stripEqualToDefaults(normalizeConfig(cloneConfigValue(this._config)), DEFAULT_CONFIG);
        fireEvent(this, "config-changed", { config: outgoing || {} });
        if (reRender) {
          this._render();
        }
      }
      _onShadowInput(e) {
        const input = e.composedPath().find((n) => n instanceof HTMLInputElement || n instanceof HTMLSelectElement || n instanceof HTMLTextAreaElement);
        if (!input?.dataset?.field) return;
        e.stopPropagation();
        let value = input instanceof HTMLInputElement && input.type === "checkbox" ? input.checked : input.value;
        if (input.dataset.valueType === "color" && input instanceof HTMLInputElement) {
          value = formatEditorColorFromHex(input.value, Number(input.dataset.alpha || 1));
        }
        setByPath(this._config, input.dataset.field, value);
        if (e.type === "change") this._emitConfig(false);
      }
      _onShadowValueChanged(e) {
        const nestedEditor = e.composedPath().find(
          (node) => node instanceof HTMLElement && (node.localName === "nodalia-media-player-editor" || node.localName === "nodalia-camera-card-editor")
        );
        if (nestedEditor) return;
        const host = e.composedPath().find((node) => node instanceof HTMLElement && Boolean(node.dataset.field));
        if (!host?.dataset?.field) {
          return;
        }
        e.stopPropagation();
        setByPath(this._config, host.dataset.field, String(this._eventDetail(e).value || "").trim());
        if (host.dataset.field === "camera") {
          const camera = String(this._config.camera || "").trim();
          if (!isObject(this._config.camera_config)) this._config.camera_config = {};
          this._config.camera_config.entity = camera;
          const cameras = Array.isArray(this._config.camera_config.cameras) ? this._config.camera_config.cameras.map((id) => String(id || "").trim()).filter(Boolean) : [];
          if (camera && !cameras.includes(camera)) {
            this._config.camera_config.cameras = [camera, ...cameras];
          }
          this._emitConfig(true);
          return;
        }
        this._emitConfig(false);
      }
      _onShadowClick(e) {
        const btn = e.composedPath().find((n) => n instanceof HTMLElement && Boolean(n.dataset.act));
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        const list = btn.dataset.list;
        const idx = Number(btn.dataset.index);
        const action = btn.dataset.act;
        if (isEditorListKey(list)) {
          const items = this._config[list];
          const options = isCustomizableList(list) ? this._config.embed_options[list] : void 0;
          if (action === "add") {
            items.push("");
            options?.push({ entity: "", name: "", icon: "" });
          } else if (Number.isInteger(idx) && idx >= 0 && idx < items.length) {
            if (action === "remove") {
              items.splice(idx, 1);
              options?.splice(idx, 1);
            } else if (action === "move-up" || action === "move-down") {
              const target = idx + (action === "move-up" ? -1 : 1);
              moveListItem(items, idx, target);
              if (options) moveListItem(options, idx, target);
            } else return;
          } else return;
          this._emitConfig(true);
          return;
        }
        if (btn.dataset.act === "toggle-styles") {
          this._showStyleSection = !this._showStyleSection;
          this._emitConfig(true);
        }
      }
      _editorList(listKey) {
        const list = this._config[listKey];
        return Array.isArray(list) ? list : [];
      }
      _eventDetail(event) {
        const detail = event instanceof CustomEvent ? event.detail : void 0;
        return isObject(detail) ? detail : {};
      }
      _mediaEditorConfig() {
        const native = cloneConfigValue(this._config.media_config);
        if (!Array.isArray(native.players) || !native.players.length) {
          native.players = hubMediaPlayerIds(this._config).map((entity) => ({ entity }));
        }
        return native;
      }
      _onMediaConfigChanged(event) {
        event.stopPropagation();
        const detail = this._eventDetail(event);
        const mediaConfig = isObject(detail.config) ? cloneConfigValue(detail.config) : {};
        const players = Array.isArray(mediaConfig.players) ? mediaConfig.players.filter((item) => isObject(item)) : [];
        const ids = players.map((player) => String(player.entity || "").trim()).filter(Boolean);
        mediaConfig.players = players;
        this._config.media_config = { ...mediaConfig, players };
        this._config.media_player = ids[0] || "";
        this._config.media_players = ids.slice(1);
        this._emitConfig(false);
      }
      _cameraEditorConfig() {
        const native = isObject(this._config?.camera_config) ? cloneConfigValue(this._config.camera_config) : {};
        const camera = String(this._config?.camera || native.entity || "").trim();
        if (camera) {
          native.entity = camera;
          const cameras = Array.isArray(native.cameras) ? native.cameras.map((id) => String(id || "").trim()).filter(Boolean) : [];
          if (!cameras.includes(camera)) {
            native.cameras = [camera, ...cameras];
          }
        }
        return native;
      }
      _onCameraConfigChanged(event) {
        event.stopPropagation();
        const detail = this._eventDetail(event);
        const cameraConfig = isObject(detail.config) ? cloneConfigValue(detail.config) : {};
        this._config.camera_config = cameraConfig;
        this._config.camera = String(
          cameraConfig.entity || (Array.isArray(cameraConfig.cameras) ? cameraConfig.cameras[0] : "") || ""
        ).trim();
        this._emitConfig(false);
      }
      _entityLabel(entityId) {
        const id = String(entityId || "").trim();
        if (!id) {
          return this._editorLabel("ed.room_summary.entity");
        }
        const friendly = String(this._hass?.states?.[id]?.attributes?.friendly_name || "").trim();
        return friendly && friendly !== id ? `${friendly} (${id})` : id;
      }
      _field(label, field, value, opts = {}) {
        return `<label class="editor-field ${opts.full ? "editor-field--full" : ""}"><span>${escapeHtml(this._editorLabel(label))}</span>
      <input data-field="${escapeHtml(field)}" value="${escapeHtml(value ?? "")}" placeholder="${escapeHtml(opts.ph ? this._editorLabel(opts.ph) : "")}" /></label>`;
      }
      _check(label, field, checked) {
        return `<label class="editor-toggle">
      <input type="checkbox" data-field="${escapeHtml(field)}" ${checked ? "checked" : ""} />
      <span class="editor-toggle__switch" aria-hidden="true"></span>
      <span>${escapeHtml(this._editorLabel(label))}</span>
    </label>`;
      }
      _select(label, field, value, options) {
        return `<label class="editor-field"><span>${escapeHtml(this._editorLabel(label))}</span><select data-field="${escapeHtml(field)}">
      ${options.map((o) => `<option value="${escapeHtml(o.v)}" ${String(value) === o.v ? "selected" : ""}>${escapeHtml(this._editorLabel(o.l))}</option>`).join("")}
    </select></label>`;
      }
      _entity(label, field, value, domains = []) {
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `<label class="editor-field editor-field--full"><span>${escapeHtml(this._editorLabel(label))}</span>
      <div
        class="editor-control-host"
        data-mounted-control="entity"
        data-field="${escapeHtml(field)}"
        data-value="${escapeHtml(inputValue)}"
        data-include-domains="${escapeHtml(domains.join(","))}"
      ></div></label>`;
      }
      _iconField(label, field, value) {
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `<div class="editor-field">
      <span>${escapeHtml(this._editorLabel(label))}</span>
      <div
        class="editor-control-host"
        data-mounted-control="icon-picker"
        data-field="${escapeHtml(field)}"
        data-value="${escapeHtml(inputValue)}"
      ></div>
    </div>`;
      }
      _renderColorField(label, field, value, options = {}) {
        const fallbackValue = options.fallbackValue || getEditorColorFallbackValue(field);
        const currentValue = value === void 0 || value === null || value === "" ? fallbackValue : String(value);
        const colorModel = getEditorColorModel(currentValue, fallbackValue);
        return `
      <div class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(this._editorLabel(label))}</span>
        <div class="editor-color-field">
          <label class="editor-color-picker" title="${escapeHtml(this._editorLabel("ed.entity.custom_color"))}">
            <input
              type="color"
              data-field="${escapeHtml(field)}"
              data-value-type="color"
              data-alpha="${escapeHtml(String(colorModel.alpha))}"
              value="${escapeHtml(colorModel.hex)}"
              aria-label="${escapeHtml(this._editorLabel(label))}"
            />
            <span class="editor-color-swatch" style="--editor-swatch: ${escapeHtml(currentValue)};"></span>
          </label>
        </div>
      </div>`;
      }
      _listSection(title, hint, listKey, domains, customizable = false) {
        const rows = this._editorList(listKey);
        const total = rows.length;
        const moveUp = this._editorLabel("ed.notifications.move_up");
        const moveDown = this._editorLabel("ed.notifications.move_down");
        return `<section class="editor-section editor-section--nested"><div class="editor-section__header">
      <div><div class="editor-section__title">${escapeHtml(this._editorLabel(title))}</div>
      <div class="editor-section__hint">${escapeHtml(this._editorLabel(hint))}</div></div>
      <button type="button" data-act="add" data-list="${escapeHtml(listKey)}">${escapeHtml(this._editorLabel("ed.room_summary.add_entity"))}</button></div>
      ${rows.length ? rows.map((id, i) => {
          const option = this._config.embed_options[listKey]?.[i] || {};
          return `<div class="item-card"><div class="item-card__header">
        <span class="item-card__title">${escapeHtml(this._entityLabel(id))}</span>
        <div class="item-card__actions">
          <button type="button" data-act="move-up" data-list="${escapeHtml(listKey)}" data-index="${i}" ${i === 0 ? "disabled" : ""} title="${escapeHtml(moveUp)}">↑</button>
          <button type="button" data-act="move-down" data-list="${escapeHtml(listKey)}" data-index="${i}" ${i >= total - 1 ? "disabled" : ""} title="${escapeHtml(moveDown)}">↓</button>
          <button type="button" class="danger" data-act="remove" data-list="${escapeHtml(listKey)}" data-index="${i}">${escapeHtml(this._editorLabel("ed.room_summary.remove_entity"))}</button>
        </div></div>
        ${this._entity("ed.room_summary.entity", `${listKey}.${i}`, id, domains)}
        ${customizable ? `<div class="editor-grid item-card__customization">
          ${this._field("ed.entity.name", `embed_options.${listKey}.${i}.name`, option.name, { full: true })}
          ${this._iconField("ed.entity.icon", `embed_options.${listKey}.${i}.icon`, option.icon)}
        </div>` : ""}</div>`;
        }).join("") : `<div class="empty">${escapeHtml(this._editorLabel("ed.room_summary.list_empty"))}</div>`}
    </section>`;
      }
      _mediaConfigSection() {
        return `<section class="editor-section editor-section--nested">
      <div class="editor-section__header"><div>
        <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.room_summary.media_players_section_title"))}</div>
        <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.room_summary.media_players_section_hint"))}</div>
      </div></div>
      <div class="native-editor-host" data-mounted-control="media-config-editor"></div>
    </section>`;
      }
      _cameraConfigSection() {
        return `<section class="editor-section editor-section--nested">
      <div class="editor-section__header"><div>
        <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.room_summary.camera_section_title"))}</div>
        <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.room_summary.camera_section_hint"))}</div>
      </div></div>
      <div class="native-editor-host" data-mounted-control="camera-config-editor"></div>
    </section>`;
      }
      _mountEntityPicker(host) {
        if (!(host instanceof HTMLElement)) return;
        window.NodaliaUtils?.mountEntityPickerHost?.(host, {
          hass: this._hass,
          field: host.dataset.field || "entity",
          value: host.dataset.value || getByPath(this._config, host.dataset.field || "") || "",
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowValueChanged,
          copyDatasetFromHost: true
        });
        const domains = String(host.dataset.includeDomains || "").split(",").map((item) => item.trim()).filter(Boolean);
        const picker = host.querySelector("ha-entity-picker");
        if (picker && domains.length) {
          Object.assign(picker, { includeDomains: domains });
        }
      }
      _mountIconPicker(host) {
        window.NodaliaUtils?.mountIconPickerHost?.(host, {
          hass: this._hass,
          value: host.dataset.value || getByPath(this._config, host.dataset.field || "") || "",
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowValueChanged,
          copyDatasetFromHost: true
        });
      }
      _mountMediaConfigEditor(host) {
        if (!(host instanceof HTMLElement)) return;
        if (!customElements.get("nodalia-media-player-editor")) {
          this._watchEditorControlTag("nodalia-media-player-editor");
          return;
        }
        try {
          const editor = document.createElement("nodalia-media-player-editor");
          if (!isLovelaceEditorElement(editor)) return;
          editor.addEventListener("config-changed", this._onMediaConfigChanged);
          editor.hass = this._hass;
          editor.setConfig(this._mediaEditorConfig());
          host.replaceChildren(editor);
        } catch (error) {
          console.warn("[nodalia-room-summary-card] media editor mount failed", error);
        }
      }
      _mountCameraConfigEditor(host) {
        if (!(host instanceof HTMLElement)) return;
        if (!customElements.get("nodalia-camera-card-editor")) {
          this._watchEditorControlTag("nodalia-camera-card-editor");
          return;
        }
        try {
          const editor = document.createElement("nodalia-camera-card-editor");
          if (!isLovelaceEditorElement(editor)) return;
          editor.addEventListener("config-changed", this._onCameraConfigChanged);
          editor.hass = this._hass;
          editor.setConfig(this._cameraEditorConfig());
          host.replaceChildren(editor);
        } catch (error) {
          console.warn("[nodalia-room-summary-card] camera editor mount failed", error);
        }
      }
      _render() {
        if (!this.shadowRoot) return;
        const c = this._config;
        this.shadowRoot.innerHTML = `<style>
        ${EDITOR_TOGGLE_STYLES}
        .editor-section:last-child {
          margin-bottom: 0;
        }
      </style><div class="editor">
      <section class="editor-section">
        <div class="editor-section__header">
          <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.room_summary.general_section_title"))}</div>
          <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.room_summary.general_section_hint"))}</div>
        </div>
        <div class="editor-grid">
        ${this._field("ed.room_summary.name", "name", c.name, { ph: "ed.room_summary.name_placeholder", full: true })}
        ${this._iconField("ed.room_summary.icon", "icon", c.icon)}
        ${this._field("ed.room_summary.image", "image", c.image, { full: true })}
      </div></section>
      <section class="editor-section">
        <div class="editor-section__header">
          <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.room_summary.entities_section_title"))}</div>
          <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.room_summary.entities_section_hint"))}</div>
        </div>
        <div class="editor-grid">
        ${this._entity("ed.room_summary.temperature_entity", "temperature", c.temperature, ["sensor"])}
        ${this._entity("ed.room_summary.humidity_entity", "humidity", c.humidity, ["sensor"])}
        ${this._entity("ed.room_summary.presence_entity", "presence", c.presence, ["binary_sensor", "device_tracker", "person"])}
        ${this._entity("ed.room_summary.climate_entity", "climate", c.climate, ["climate"])}
        ${this._entity("ed.room_summary.power_entity", "power", c.power, ["sensor"])}
        ${this._entity("ed.room_summary.air_quality_entity", "air_quality", c.air_quality, ["sensor"])}
      </div>
      ${this._cameraConfigSection()}
      ${this._mediaConfigSection()}
      ${this._listSection("ed.room_summary.lights_section_title", "ed.room_summary.lights_section_hint", "lights", ["light"], true)}
      ${this._listSection("ed.room_summary.covers_section_title", "ed.room_summary.covers_section_hint", "covers", ["cover"])}
      ${this._listSection("ed.room_summary.vacuums_section_title", "ed.room_summary.vacuums_section_hint", "vacuums", ["vacuum"], true)}
      ${this._listSection("ed.room_summary.fans_section_title", "ed.room_summary.fans_section_hint", "fans", ["fan"], true)}
      ${this._listSection("ed.room_summary.humidifiers_section_title", "ed.room_summary.humidifiers_section_hint", "humidifiers", ["humidifier"], true)}
      ${this._listSection("ed.room_summary.others_section_title", "ed.room_summary.others_section_hint", "others", [], true)}
      ${this._listSection("ed.room_summary.doors_section_title", "ed.room_summary.doors_section_hint", "doors", ["binary_sensor"])}
      ${this._listSection("ed.room_summary.windows_section_title", "ed.room_summary.windows_section_hint", "windows", ["binary_sensor"])}
      ${this._listSection("ed.room_summary.locks_section_title", "ed.room_summary.locks_section_hint", "locks", ["lock"])}
      ${this._listSection("ed.room_summary.alerts_section_title", "ed.room_summary.alerts_section_hint", "alerts", ["binary_sensor"])}
      ${this._listSection("ed.room_summary.alarms_section_title", "ed.room_summary.alarms_section_hint", "alarms", ["alarm_control_panel"])}
      </section>
      <section class="editor-section">
        <div class="editor-section__header">
          <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.room_summary.display_section_title"))}</div>
          <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.room_summary.display_section_hint"))}</div>
        </div>
        <div class="editor-grid">
        ${this._check("ed.room_summary.show_temperature", "show_temperature", c.show_temperature)}
        ${this._check("ed.room_summary.show_humidity", "show_humidity", c.show_humidity)}
        ${this._check("ed.room_summary.show_presence", "show_presence", c.show_presence)}
        ${this._check("ed.room_summary.show_climate", "show_climate", c.show_climate)}
        ${this._check("ed.room_summary.show_lights", "show_lights", c.show_lights)}
        ${this._check("ed.room_summary.show_covers", "show_covers", c.show_covers)}
        ${this._check("ed.room_summary.show_camera", "show_camera", c.show_camera)}
        ${this._check("ed.room_summary.show_media", "show_media", c.show_media)}
        ${this._check("ed.room_summary.show_security", "show_security", c.show_security)}
        ${this._check("ed.room_summary.show_power", "show_power", c.show_power)}
        ${this._check("ed.room_summary.show_quick_actions", "show_quick_actions", c.show_quick_actions)}
        ${this._check("ed.room_summary.collapsible", "collapsible", c.collapsible)}
      </div></section>
      <section class="editor-section">
        <div class="editor-section__header">
          <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.room_summary.actions_section_title"))}</div>
          <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.room_summary.actions_section_hint"))}</div>
        </div>
        <div class="editor-grid">
        ${this._select("ed.room_summary.tap_action", "tap_action", c.tap_action, [
          { v: "none", l: "ed.room_summary.tap_none" },
          { v: "more-info", l: "ed.room_summary.tap_more_info" },
          { v: "navigate", l: "ed.room_summary.tap_navigate" }
        ])}
        ${this._field("ed.room_summary.navigation_path", "navigation_path", c.navigation_path, { full: true, ph: "ed.room_summary.navigation_path" })}
      </div></section>
      <section class="editor-section">
        <div class="editor-section__header">
          <div>
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.weather.styles_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.entity.styles_section_hint"))}</div>
          </div>
          <button type="button" data-act="toggle-styles">
            ${escapeHtml(this._showStyleSection ? this._editorLabel("ed.weather.hide_style_settings") : this._editorLabel("ed.weather.show_style_settings"))}
          </button>
        </div>
        ${this._showStyleSection ? `<div class="editor-grid">
          ${this._renderColorField("ed.entity.style_accent_color", "styles.accent", c.styles?.accent)}
          ${this._renderColorField("ed.entity.style_card_bg", "styles.card.background", c.styles?.card?.background)}
          ${this._renderColorField("ed.room_summary.style_embed_off_tint", "styles.embed_off_tint", c.styles?.embed_off_tint)}
          ${this._field("ed.room_summary.style_title_size", "styles.title_size", c.styles?.title_size)}
          <div class="editor-section__hint editor-field--full">${escapeHtml(this._editorLabel("ed.room_summary.hub_styles_section_hint"))}</div>
          ${this._field("ed.room_summary.style_hub_metric_chip_font", "styles.hub.metric_chip_font_size", c.styles?.hub?.metric_chip_font_size)}
          ${this._field("ed.room_summary.style_hub_metric_chip_height", "styles.hub.metric_chip_height", c.styles?.hub?.metric_chip_height)}
          ${this._field("ed.room_summary.style_hub_metric_chip_padding", "styles.hub.metric_chip_padding", c.styles?.hub?.metric_chip_padding)}
          ${this._field("ed.room_summary.style_hub_metric_chip_icon", "styles.hub.metric_chip_icon_size", c.styles?.hub?.metric_chip_icon_size)}
          ${this._field("ed.room_summary.style_hub_context_action_size", "styles.hub.context_action_size", c.styles?.hub?.context_action_size)}
          ${this._field("ed.room_summary.style_hub_context_action_icon", "styles.hub.context_action_icon_size", c.styles?.hub?.context_action_icon_size)}
          ${this._field("ed.room_summary.style_hub_embed_title_size", "styles.hub.embed_title_size", c.styles?.hub?.embed_title_size)}
          ${this._field("ed.room_summary.style_hub_embed_chip_font", "styles.hub.embed_chip_font_size", c.styles?.hub?.embed_chip_font_size)}
          ${this._field("ed.room_summary.style_hub_embed_chip_height", "styles.hub.embed_chip_height", c.styles?.hub?.embed_chip_height)}
          ${this._field("ed.room_summary.style_hub_embed_chip_padding", "styles.hub.embed_chip_padding", c.styles?.hub?.embed_chip_padding)}
          ${this._field("ed.room_summary.style_hub_device_name_size", "styles.hub.device_name_size", c.styles?.hub?.device_name_size)}
          ${this._field("ed.room_summary.style_hub_device_state_size", "styles.hub.device_state_size", c.styles?.hub?.device_state_size)}
        </div>` : ""}
      </section>
    </div>`;
        this._detachEditorShadowListeners();
        this._attachEditorShadowListeners();
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity"]').forEach((host) => this._mountEntityPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="icon-picker"]').forEach((host) => this._mountIconPicker(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="media-config-editor"]').forEach((host) => this._mountMediaConfigEditor(host));
        this.shadowRoot.querySelectorAll('[data-mounted-control="camera-config-editor"]').forEach((host) => this._mountCameraConfigEditor(host));
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaRoomSummaryCardEditor = NodaliaRoomSummaryCardEditor;
    return NodaliaRoomSummaryCardEditor;
  }

  // src/cards/room-summary/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaRoomSummaryCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaRoomSummaryCardEditor);
  try {
    const lang = window.NodaliaI18n?.resolveLanguage?.(null, "auto") ?? "en";
    const pack = window.NodaliaI18n?.strings?.(lang)?.roomSummaryCard ?? window.NodaliaI18n?.strings?.("en")?.roomSummaryCard ?? {};
    window.NodaliaUtils?.registerCustomCard?.({
      type: CARD_TAG,
      name: "Nodalia Room Summary Card",
      description: String(pack.cardDescription || "Room overview for Nodalia dashboards."),
      preview: true
    });
  } catch {
  }
  var publicApi = {
    CARD_VERSION,
    normalizeConfig,
    normalizeEntityField,
    hubMediaPlayerIds,
    hubSecurityEntityIds,
    hubAlarmEntityIds,
    buildRoomSummary,
    hasRoomContent,
    formatMetric,
    getState
  };
  var globalScope = globalThis;
  globalScope.__NODALIA_ROOM_SUMMARY__ = publicApi;
  window.__NODALIA_ROOM_SUMMARY__ = publicApi;
})();
