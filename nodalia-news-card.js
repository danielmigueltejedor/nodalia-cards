/* Generated from src/cards/news. Do not edit. */
"use strict";
(() => {
  // src/version.ts
  var CARD_VERSION = "3.1.0-alpha.6";

  // src/cards/news/news-constants.ts
  var CARD_TAG = "nodalia-news-card";
  var EDITOR_TAG = "nodalia-news-card-editor";
  var MAGAZINE_SWIPE_THRESHOLD_PX = 48;
  var MAGAZINE_SWIPE_LOCK_PX = 10;
  var NEWS_HISTORY_STORAGE_PREFIX = "nodalia-news-card:history:";
  var NEWS_HISTORY_HELPER_MAX_CHARS = 250;
  var NEWS_HISTORY_HELPER_WRITE_MS = 450;
  var MAGAZINE_SLIDE_TRANSITION_MS = 520;
  var ITEM_LIST_ATTRS = ["items", "articles", "entries", "news", "headlines"];
  var LAYOUT_MODES = /* @__PURE__ */ new Set(["compact", "magazine", "list"]);
  var DENSITY_MODES = /* @__PURE__ */ new Set(["compact", "normal", "relaxed"]);
  var APPEARANCE_PRESETS = /* @__PURE__ */ new Set(["default", "glass"]);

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

  // src/cards/news/news-runtime.ts
  var utils = window.NodaliaUtils;
  var isObject = utils.isObject.bind(utils);
  var mergeConfig = utils.mergeDeep.bind(utils);
  var isUnsafeConfigPathKey = utils.isUnsafeConfigPathKey.bind(utils);

  // src/cards/news/news-config.ts
  var DEFAULT_CONFIG = {
    title: "",
    entity: "",
    language: "auto",
    max_items: 5,
    remember_items: true,
    storage_key: "",
    history_helper: "",
    mirror_history_local: true,
    sources: [],
    layout: {
      mode: "magazine",
      density: "normal",
      show_images: true,
      show_summary: true,
      show_source: true,
      show_time: true,
      show_category: true
    },
    filters: {
      hide_older_than: "",
      max_per_source: 0,
      include_keywords: [],
      exclude_keywords: []
    },
    appearance: {
      preset: "glass"
    },
    styles: {
      card: {
        background: "var(--ha-card-background)",
        border: "none",
        border_radius: "var(--nodalia-card-border-radius, 28px)",
        box_shadow: "var(--ha-card-box-shadow)",
        padding: "16px",
        gap: "14px"
      },
      headline_size: "clamp(1.35rem, 2.4vw, 1.85rem)",
      body_size: "0.92rem",
      meta_size: "0.78rem",
      chip_border_radius: "999px"
    }
  };
  var STUB_CONFIG = {
    title: "News",
    layout: { mode: "magazine" },
    sources: []
  };
  function normalizeConfig(rawConfig = {}) {
    const defaults = DEFAULT_CONFIG;
    const merged = mergeConfig(defaults, isObject(rawConfig) ? rawConfig : {});
    const layout = isObject(merged.layout) ? merged.layout : {};
    const normalizedLayout = {
      ...DEFAULT_CONFIG.layout,
      ...layout,
      mode: LAYOUT_MODES.has(String(layout.mode || "").trim()) ? String(layout.mode).trim() : DEFAULT_CONFIG.layout.mode,
      density: DENSITY_MODES.has(String(layout.density || "").trim()) ? String(layout.density).trim() : DEFAULT_CONFIG.layout.density,
      show_images: layout.show_images !== false,
      show_summary: layout.show_summary !== false,
      show_source: layout.show_source !== false,
      show_time: layout.show_time !== false,
      show_category: layout.show_category !== false
    };
    const filters = isObject(merged.filters) ? merged.filters : {};
    const normalizedFilters = {
      hide_older_than: String(filters.hide_older_than ?? "").trim(),
      max_per_source: Math.max(0, Number(filters.max_per_source) || 0),
      include_keywords: Array.isArray(filters.include_keywords) ? filters.include_keywords.map(String) : [],
      exclude_keywords: Array.isArray(filters.exclude_keywords) ? filters.exclude_keywords.map(String) : []
    };
    const appearance = isObject(merged.appearance) ? merged.appearance : {};
    const normalizedAppearance = {
      preset: APPEARANCE_PRESETS.has(String(appearance.preset || "").trim()) ? String(appearance.preset).trim() : DEFAULT_CONFIG.appearance.preset
    };
    const sources = Array.isArray(merged.sources) ? merged.sources : [];
    return {
      ...merged,
      layout: normalizedLayout,
      filters: normalizedFilters,
      appearance: normalizedAppearance,
      max_items: Math.max(1, Math.min(50, Number(merged.max_items) || DEFAULT_CONFIG.max_items)),
      remember_items: merged.remember_items !== false,
      storage_key: String(merged.storage_key ?? "").trim(),
      history_helper: String(merged.history_helper ?? merged.history_entity ?? "").trim(),
      mirror_history_local: merged.mirror_history_local !== false,
      title: String(merged.title ?? "").trim(),
      entity: String(merged.entity ?? "").trim(),
      language: String(merged.language ?? "auto").trim() || "auto",
      sources: sources.map((entry) => {
        const row = isObject(entry) ? entry : {};
        return {
          entity: String(row.entity ?? row.entity_id ?? "").trim(),
          name: String(row.name ?? "").trim(),
          icon: String(row.icon ?? "").trim(),
          category: String(row.category ?? "").trim()
        };
      }).filter((entry) => entry.entity),
      styles: normalizeControlStyles(merged.styles, DEFAULT_CONFIG.styles)
    };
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

  // src/shared/numeric-values.ts
  function parseFiniteNumericValue(value) {
    if (typeof value !== "number" && typeof value !== "string" || typeof value === "string" && !value.trim()) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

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

  // src/cards/news/news-helpers.ts
  var newsTextFields = ["id", "title", "summary", "source", "category", "url", "image", "publishedISO", "sourceEntityId", "sourceName", "sourceIcon", "sourceCategory"];
  function dateTimestamp(ms) {
    return Number.isFinite(ms) && Number.isFinite(new Date(ms).getTime()) ? ms : null;
  }
  function isNewsItem(value) {
    return isObject(value) && newsTextFields.every((key) => typeof value[key] === "string") && typeof value.hasUrl === "boolean" && (value.publishedMs === null || typeof value.publishedMs === "number" && dateTimestamp(value.publishedMs) !== null) && (!value.url || isSafeHttpUrl(value.url)) && (!value.image || isSafeHttpUrl(value.image));
  }
  function escapeHtml(text) {
    return String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function isSafeHttpUrl(url) {
    const raw = String(url ?? "").trim();
    if (!raw || raw.startsWith("//") || raw.startsWith("/\\") || Array.from(raw).some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)) {
      return false;
    }
    try {
      const base = typeof window !== "undefined" && window.location?.origin ? window.location.origin : void 0;
      const parsed = base ? new URL(raw, base) : new URL(raw);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (_err) {
      return false;
    }
  }
  function sanitizeImageUrl(url) {
    const raw = String(url ?? "").trim();
    if (!isSafeHttpUrl(raw)) {
      return "";
    }
    if (/^\/(?![/\\])/.test(raw)) {
      return raw;
    }
    try {
      const base = typeof window !== "undefined" && window.location?.origin ? window.location.origin : void 0;
      return (base ? new URL(raw, base) : new URL(raw)).toString();
    } catch (_err) {
      return "";
    }
  }
  function pickFirstString(source, keys) {
    if (!isObject(source)) {
      return "";
    }
    for (const key of keys) {
      const value = source[key];
      if (value === void 0 || value === null) {
        continue;
      }
      const text = String(value).trim();
      if (text) {
        return text;
      }
    }
    return "";
  }
  function parsePublishedMs(value) {
    if (value === void 0 || value === null || value === "") {
      return null;
    }
    if (typeof value === "number" && Number.isFinite(value)) {
      return dateTimestamp(value > 1e12 ? value : value * 1e3);
    }
    const text = String(value).trim();
    if (!text) {
      return null;
    }
    if (/^\d+$/.test(text)) {
      const numeric = Number(text);
      if (!Number.isFinite(numeric)) {
        return null;
      }
      return dateTimestamp(numeric > 1e12 ? numeric : numeric * 1e3);
    }
    const parsed = Date.parse(text);
    return Number.isFinite(parsed) ? parsed : null;
  }
  function parseHideOlderThanMs(value) {
    const text = String(value ?? "").trim().toLowerCase();
    if (!text) {
      return null;
    }
    const match = text.match(/^(\d+(?:\.\d+)?)(h|d)$/);
    if (!match) {
      return null;
    }
    const amount = Number(match[1]);
    if (!Number.isFinite(amount) || amount <= 0) {
      return null;
    }
    const unit = match[2];
    const duration = unit === "h" ? amount * 60 * 60 * 1e3 : unit === "d" ? amount * 24 * 60 * 60 * 1e3 : null;
    if (duration !== null && Number.isFinite(duration)) return duration;
    return null;
  }
  function normalizeKeywordList(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.map((item) => String(item ?? "").trim().toLowerCase()).filter(Boolean);
  }
  function normalizeNewsItem(raw, meta = {}) {
    const sourceMeta = isObject(meta) ? meta : {};
    if (!isObject(raw)) {
      return null;
    }
    const title = pickFirstString(raw, ["title", "headline", "name"]);
    if (!title) {
      return null;
    }
    const summary = pickFirstString(raw, ["summary", "description", "content", "excerpt"]);
    const source = pickFirstString(raw, ["source", "publisher", "feed", "author"]) || String(sourceMeta.name || "").trim();
    const category = pickFirstString(raw, ["category", "section", "tag"]) || String(sourceMeta.category || "").trim();
    const url = pickFirstString(raw, ["url", "link"]);
    const image = sanitizeImageUrl(pickFirstString(raw, ["image", "image_url", "thumbnail", "picture"]));
    const publishedRaw = pickFirstString(raw, ["published", "published_at", "date", "datetime", "timestamp"]) || raw.published || raw.published_at || raw.date || raw.datetime || raw.timestamp;
    const publishedMs = parsePublishedMs(publishedRaw);
    const safeUrl = isSafeHttpUrl(url) ? url.trim() : "";
    return {
      id: `${sourceMeta.entity || "news"}::${safeUrl || title}::${publishedMs ?? ""}`,
      title,
      summary,
      source,
      category,
      url: safeUrl,
      image,
      publishedMs,
      publishedISO: publishedMs !== null ? new Date(publishedMs).toISOString() : "",
      sourceEntityId: String(sourceMeta.entity || "").trim(),
      sourceName: String(sourceMeta.name || "").trim(),
      sourceIcon: String(sourceMeta.icon || "").trim(),
      sourceCategory: String(sourceMeta.category || "").trim(),
      hasUrl: Boolean(safeUrl)
    };
  }
  function coerceNewsAttributeList(value) {
    if (Array.isArray(value)) {
      return value;
    }
    if (isObject(value)) {
      if (pickFirstString(value, ["title", "headline", "name"])) {
        return [value];
      }
      const numericEntries = Object.keys(value).filter((key) => /^\d+$/.test(key)).sort((left, right) => Number(left) - Number(right)).map((key) => value[key]).filter((entry) => entry && typeof entry === "object");
      if (numericEntries.length) {
        return numericEntries;
      }
      return [];
    }
    if (typeof value !== "string") {
      return [];
    }
    const trimmed = value.trim();
    if (!trimmed) {
      return [];
    }
    try {
      const parsed = JSON.parse(trimmed);
      return coerceNewsAttributeList(parsed);
    } catch (_err) {
      return [];
    }
  }
  function extractRawItemsFromState(state) {
    if (!state?.attributes) {
      return [];
    }
    const attrs = state.attributes;
    for (const key of ITEM_LIST_ATTRS) {
      if (!Object.prototype.hasOwnProperty.call(attrs, key)) {
        continue;
      }
      const items = coerceNewsAttributeList(attrs[key]);
      if (items.length > 0) {
        return items;
      }
    }
    return [];
  }
  function resolveSourceEntries(value) {
    const config = isObject(value) ? value : {};
    const entries = [];
    const pushEntry = (raw) => {
      if (!isObject(raw)) {
        return;
      }
      const entity = String(raw.entity ?? raw.entity_id ?? "").trim();
      if (!entity) {
        return;
      }
      entries.push({
        entity,
        name: String(raw.name ?? "").trim(),
        icon: String(raw.icon ?? "").trim(),
        category: String(raw.category ?? "").trim()
      });
    };
    if (Array.isArray(config?.sources)) {
      config.sources.forEach(pushEntry);
    }
    const legacyEntity = String(config?.entity ?? "").trim();
    if (legacyEntity && !entries.some((entry) => entry.entity === legacyEntity)) {
      entries.unshift({
        entity: legacyEntity,
        name: "",
        icon: "",
        category: ""
      });
    }
    return entries;
  }
  function isLovelaceHassStatesHydrated(hass) {
    return window.NodaliaUtils?.isLovelaceHassStatesHydrated?.(hass) === true;
  }
  function isNewsSourceStateUnavailable(state) {
    if (!state) {
      return true;
    }
    if (extractRawItemsFromState(state).length > 0) {
      return false;
    }
    const stateKey = String(state.state || "").toLowerCase();
    return stateKey === "unavailable" || stateKey === "unknown";
  }
  function getNewsSourceHealth(hass, config) {
    const sources = resolveSourceEntries(config);
    if (!sources.length) {
      return { hasSources: false, unavailable: false, loading: false };
    }
    if (!hass) {
      return { hasSources: true, unavailable: false, loading: true };
    }
    if (collectNormalizedItems(hass, config).length > 0) {
      return { hasSources: true, unavailable: false, loading: false };
    }
    const sourceStates = sources.map((source) => hass.states?.[source.entity] || null);
    const hasAnySourceState = sourceStates.some(Boolean);
    if (!hasAnySourceState) {
      const states = hass.states;
      let statesPopulated = false;
      if (states && typeof states === "object") {
        for (const key in states) {
          if (Object.prototype.hasOwnProperty.call(states, key)) {
            statesPopulated = true;
            break;
          }
        }
      }
      if (!statesPopulated && !isLovelaceHassStatesHydrated(hass)) {
        return { hasSources: true, unavailable: false, loading: true };
      }
      return { hasSources: true, unavailable: true, loading: false };
    }
    const unavailable = sourceStates.some((state) => isNewsSourceStateUnavailable(state));
    return { hasSources: true, unavailable, loading: false };
  }
  function collectNormalizedItems(hass, config) {
    const sources = resolveSourceEntries(config);
    const collected = [];
    sources.forEach((source) => {
      const state = hass?.states?.[source.entity] || null;
      const rawItems = extractRawItemsFromState(state);
      rawItems.forEach((raw) => {
        const normalized = normalizeNewsItem(raw, source);
        if (normalized) {
          collected.push(normalized);
        }
      });
    });
    return collected;
  }
  function keywordMatches(text, keywords) {
    if (!keywords.length) {
      return true;
    }
    const haystack = String(text || "").toLowerCase();
    return keywords.some((keyword) => haystack.includes(keyword));
  }
  function applyNewsFilters(items, value, nowMs = Date.now()) {
    const config = isObject(value) ? value : {};
    const filters = isObject(config.filters) ? config.filters : {};
    const hideOlderMs = parseHideOlderThanMs(filters.hide_older_than);
    const includeKeywords = normalizeKeywordList(filters.include_keywords);
    const excludeKeywords = normalizeKeywordList(filters.exclude_keywords);
    const maxPerSource = Math.max(0, parseFiniteNumericValue(filters.max_per_source) || 0);
    let filtered = items.filter((item) => {
      const blob = `${item.title} ${item.summary}`;
      if (includeKeywords.length && !keywordMatches(blob, includeKeywords)) {
        return false;
      }
      if (excludeKeywords.length && keywordMatches(blob, excludeKeywords)) {
        return false;
      }
      if (hideOlderMs !== null && item.publishedMs !== null) {
        if (nowMs - item.publishedMs > hideOlderMs) {
          return false;
        }
      }
      return true;
    });
    filtered.sort((left, right) => {
      const leftMs = left.publishedMs ?? 0;
      const rightMs = right.publishedMs ?? 0;
      if (rightMs !== leftMs) {
        return rightMs - leftMs;
      }
      return left.title.localeCompare(right.title);
    });
    if (maxPerSource > 0) {
      const perSource = /* @__PURE__ */ new Map();
      filtered = filtered.filter((item) => {
        const key = item.sourceEntityId || item.source || "unknown";
        const count = perSource.get(key) || 0;
        if (count >= maxPerSource) {
          return false;
        }
        perSource.set(key, count + 1);
        return true;
      });
    }
    const maxItems = Math.max(1, Math.min(50, parseFiniteNumericValue(config.max_items) || DEFAULT_CONFIG.max_items));
    return filtered.slice(0, maxItems);
  }
  function getNewsItemsForConfig(hass, config, nowMs = Date.now()) {
    const normalized = normalizeConfig(config);
    const collected = collectNormalizedItems(hass, normalized);
    return applyNewsFilters(collected, normalized, nowMs);
  }
  function buildNewsRenderStamp(items) {
    return JSON.stringify(items.slice(0, 50).map((item) => [item.id, item.title, item.summary, item.publishedMs, item.source, item.category, item.url, item.image, item.sourceEntityId, item.sourceName, item.sourceIcon, item.sourceCategory, item.hasUrl]));
  }
  function getNewsHistoryStorageKey(value) {
    const config = isObject(value) ? value : {};
    const explicit = String(config?.storage_key ?? "").trim();
    if (explicit) {
      return `${NEWS_HISTORY_STORAGE_PREFIX}${explicit}`;
    }
    const sources = resolveSourceEntries(config).map((entry) => entry.entity).sort((left, right) => left.localeCompare(right, "en")).join(",");
    return `${NEWS_HISTORY_STORAGE_PREFIX}${sources || "default"}`;
  }
  function compactNewsHistoryItem(item) {
    if (!isObject(item)) {
      return null;
    }
    const title = String(item.title || "").trim();
    if (!title) {
      return null;
    }
    return {
      title,
      summary: String(item.summary || "").trim(),
      source: String(item.source || "").trim(),
      category: String(item.category || "").trim(),
      url: String(item.url || "").trim(),
      image: String(item.image || "").trim(),
      publishedMs: typeof item.publishedMs === "number" ? dateTimestamp(item.publishedMs) : null,
      sourceEntityId: String(item.sourceEntityId || "").trim(),
      sourceName: String(item.sourceName || "").trim(),
      sourceIcon: String(item.sourceIcon || "").trim(),
      sourceCategory: String(item.sourceCategory || "").trim()
    };
  }
  function restoreNewsHistoryItem(stored) {
    if (!isObject(stored)) {
      return null;
    }
    const title = String(stored.title || "").trim();
    if (!title) {
      return null;
    }
    const numeric = parseFiniteNumericValue(stored.publishedMs);
    const publishedMs = numeric === null ? null : dateTimestamp(numeric);
    const url = isSafeHttpUrl(stored.url) ? String(stored.url).trim() : "";
    const image = sanitizeImageUrl(stored.image);
    const sourceEntityId = String(stored.sourceEntityId || "").trim();
    return {
      id: `${sourceEntityId || "news"}::${url || title}::${publishedMs ?? ""}`,
      title,
      summary: String(stored.summary || "").trim(),
      source: String(stored.source || "").trim(),
      category: String(stored.category || "").trim(),
      url,
      image,
      publishedMs,
      publishedISO: publishedMs !== null ? new Date(publishedMs).toISOString() : "",
      sourceEntityId,
      sourceName: String(stored.sourceName || "").trim(),
      sourceIcon: String(stored.sourceIcon || "").trim(),
      sourceCategory: String(stored.sourceCategory || "").trim(),
      hasUrl: Boolean(url)
    };
  }
  function mergeNewsItemHistory(stored, incoming, maxItems) {
    const limit = Math.max(1, Math.min(50, parseFiniteNumericValue(maxItems) || DEFAULT_CONFIG.max_items));
    const byId = /* @__PURE__ */ new Map();
    [...Array.isArray(stored) ? stored : [], ...Array.isArray(incoming) ? incoming : []].forEach((item) => {
      const normalized = isNewsItem(item) ? item : restoreNewsHistoryItem(item);
      if (normalized?.id) {
        byId.set(normalized.id, normalized);
      }
    });
    return [...byId.values()].sort((left, right) => {
      const leftMs = left.publishedMs ?? 0;
      const rightMs = right.publishedMs ?? 0;
      if (rightMs !== leftMs) {
        return rightMs - leftMs;
      }
      return left.title.localeCompare(right.title);
    }).slice(0, limit);
  }
  function loadNewsHistoryFromStorage(storageKey) {
    if (typeof localStorage === "undefined" || !storageKey) {
      return [];
    }
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(raw)) {
        return [];
      }
      return raw.map(restoreNewsHistoryItem).filter((item) => item !== null);
    } catch (_err) {
      return [];
    }
  }
  function saveNewsHistoryToStorage(storageKey, items) {
    if (typeof localStorage === "undefined" || !storageKey) {
      return;
    }
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify((Array.isArray(items) ? items : []).map(compactNewsHistoryItem).filter(Boolean))
      );
    } catch (_err) {
    }
  }
  function encodeCompactNewsHistoryEntry(item) {
    const compact = compactNewsHistoryItem(item);
    if (!compact) {
      return null;
    }
    const entry = {
      t: compact.title.slice(0, 48),
      p: compact.publishedMs ?? void 0,
      e: compact.sourceEntityId || void 0,
      u: compact.url ? compact.url.slice(0, 56) : void 0,
      s: compact.source ? compact.source.slice(0, 24) : void 0,
      c: compact.category ? compact.category.slice(0, 20) : void 0,
      m: compact.summary ? compact.summary.slice(0, 48) : void 0,
      g: compact.image ? compact.image.slice(0, 56) : void 0
    };
    Object.keys(entry).forEach((key) => {
      if (entry[key] === void 0 || entry[key] === "") {
        delete entry[key];
      }
    });
    return entry;
  }
  function decodeCompactNewsHistoryEntry(entry) {
    if (!isObject(entry)) {
      return null;
    }
    if (entry.title || entry.headline) {
      return restoreNewsHistoryItem(entry);
    }
    if (!entry.t) {
      return null;
    }
    return restoreNewsHistoryItem({
      title: entry.t,
      summary: entry.m || "",
      source: entry.s || "",
      category: entry.c || "",
      url: entry.u || "",
      image: entry.g || "",
      publishedMs: entry.p ?? null,
      sourceEntityId: entry.e || "",
      sourceName: entry.s || ""
    });
  }
  function parseNewsHistoryFromHelperState(rawState) {
    const raw = String(rawState ?? "").trim();
    if (!raw || raw === "unknown" || raw === "unavailable") {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.map(decodeCompactNewsHistoryEntry).filter((item) => item !== null);
    } catch (_err) {
      return [];
    }
  }
  function fitNewsHistoryPayloadToLimit(entries, maxChars = NEWS_HISTORY_HELPER_MAX_CHARS) {
    const payload = [];
    for (const entry of Array.isArray(entries) ? entries : []) {
      if (!entry) {
        continue;
      }
      try {
        if (JSON.stringify([entry]).length <= maxChars) {
          payload.push(entry);
        }
      } catch (_error) {
      }
    }
    while (payload.length > 0) {
      let json;
      try {
        json = JSON.stringify(payload);
      } catch (_error) {
        return "[]";
      }
      if (json.length <= maxChars) {
        return json;
      }
      payload.pop();
    }
    return "[]";
  }
  function loadNewsHistoryFromHelper(hass, entityId) {
    const id = String(entityId ?? "").trim();
    if (!id || !hass?.states?.[id]) {
      return [];
    }
    return parseNewsHistoryFromHelperState(hass.states[id].state);
  }
  function getNewsHistoryHelperSignature(hass, entityId) {
    const id = String(entityId ?? "").trim();
    if (!id || !hass?.states?.[id]) {
      return "";
    }
    const state = hass.states[id];
    return `${state.state ?? ""}::${state.last_changed ?? state.last_updated ?? ""}`;
  }
  function writeNewsHistoryToHelper(hass, entityId, items) {
    const id = String(entityId ?? "").trim();
    if (!id || typeof hass?.callService !== "function") {
      return false;
    }
    const domain = id.split(".")[0];
    if (domain !== "input_text" && domain !== "text") {
      return false;
    }
    const payload = fitNewsHistoryPayloadToLimit(
      (Array.isArray(items) ? items : []).map(encodeCompactNewsHistoryEntry).filter(Boolean)
    );
    const current = String(hass.states?.[id]?.state ?? "").trim();
    if (payload === "[]" && parseNewsHistoryFromHelperState(current).length > 0) {
      return true;
    }
    if (current === payload) {
      return true;
    }
    try {
      const result = hass.callService(domain, "set_value", { entity_id: id, value: payload });
      void Promise.resolve(result).catch(() => void 0);
      return true;
    } catch (_err) {
      return false;
    }
  }
  function getLocaleTag(hass, language) {
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, language ?? "auto");
    return (lang === void 0 ? void 0 : window.NodaliaI18n?.localeTag?.(lang)) || hass?.locale?.language || "en";
  }
  var PUBLISHED_DATE_FORMAT = {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  };
  function formatRelativePublished(ms, ui, locale) {
    if (ms === null || ms === void 0 || dateTimestamp(ms) === null) {
      return "";
    }
    const now = Date.now();
    const delta = Math.max(0, now - ms);
    const minutes = Math.floor(delta / 6e4);
    if (minutes < 1) {
      return ui("publishedNow", "Just now");
    }
    if (minutes < 60) {
      return ui("publishedMinutesAgo", "{count} min ago", { count: minutes });
    }
    const hours = Math.floor(minutes / 60);
    if (hours < 48) {
      return ui("publishedHoursAgo", "{count} h ago", { count: hours });
    }
    const days = Math.floor(hours / 24);
    if (days < 14) {
      return ui("publishedDaysAgo", "{count} d ago", { count: days });
    }
    try {
      return getDateTimeFormatter(locale, PUBLISHED_DATE_FORMAT).format(new Date(ms));
    } catch (_err) {
      return "";
    }
  }
  function fireEvent(node, type, detail, options) {
    const event = new CustomEvent(type, {
      bubbles: options?.bubbles !== false,
      composed: options?.composed !== false,
      cancelable: Boolean(options?.cancelable),
      detail
    });
    node.dispatchEvent(event);
    return event;
  }

  // src/shared/card-focus.css
  var card_focus_default = ':host{--nodalia-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);--nodalia-ease-settle: cubic-bezier(0.16, 1, 0.3, 1);--nodalia-ease-bounce: cubic-bezier(0.32, 1.38, 0.56, 1);--nodalia-ease-press: cubic-bezier(0.2, 0.85, 0.3, 1);font-family:var(--nodalia-font-family, ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}button,input,select,textarea{font-family:inherit}ha-card{--ha-card-border-width: 0px;--ha-card-border-color: transparent;transition:background 320ms var(--nodalia-ease-spring),box-shadow 320ms var(--nodalia-ease-spring),transform 260ms var(--nodalia-ease-spring),scale 240ms var(--nodalia-ease-spring)}:is(button,[role=button],a[href]){touch-action:manipulation}:is(button,[role=button]):not(:disabled){transition-timing-function:var(--nodalia-ease-spring)}:is(button,[role=button]):not(:disabled):not(ha-card){transition-property:transform,scale,background,background-color,box-shadow,color,opacity;transition-duration:240ms}:is(button,[role=button]):not(:disabled):not(ha-card):active{scale:0.94;transition-duration:75ms;transition-timing-function:var(--nodalia-ease-press)}ha-card[role=button]:not([aria-disabled=true]):active{scale:0.985;transition-duration:85ms;transition-timing-function:var(--nodalia-ease-press)}@media(prefers-reduced-motion:reduce){ha-card,:is(button,[role=button]):not(:disabled):active{scale:none!important;transform:none!important;transition:none!important}}[data-nodalia-card-focus-frame]{display:none;position:absolute;box-sizing:border-box;border:2px solid var(--primary-color, #71c0ff);border-radius:inherit;pointer-events:none;z-index:100}:host(:focus-within) [data-nodalia-card-focus-frame],:is(ha-card,.insignia-card,.media-player-card):focus-within>[data-nodalia-card-focus-frame]{display:block}:is(ha-card,.insignia-card,.media-player-card,[data-nodalia-focus=card]){outline:none!important}:is(button,a[href],summary,[role=button],[role=slider],[tabindex]):not(input,select,textarea){outline:none}:host([data-nodalia-keyboard-focus]) :is(button,a[href],summary,[role=button],[role=slider],[tabindex]):focus-visible:not(input,select,textarea,[data-nodalia-pointer-focus],[data-nodalia-focus=card],ha-card,.insignia-card,.media-player-card){outline:2px solid var(--primary-color, #71c0ff);outline-offset:-3px}';

  // src/cards/news/news-card.ts
  var _lazyNodaliaNewsCard;
  function loadNodaliaNewsCard() {
    if (_lazyNodaliaNewsCard) {
      return _lazyNodaliaNewsCard;
    }
    class NodaliaNewsCard extends HTMLElement {
      static async getConfigElement() {
        return document.createElement(EDITOR_TAG);
      }
      static getStubConfig(hass, entities = [], entitiesFallback = []) {
        const sources = [];
        const config = { ...cloneConfigValue(STUB_CONFIG), sources };
        const entityId = window.NodaliaUtils.findStubEntityIds(
          hass,
          entities,
          entitiesFallback,
          ["sensor"],
          Object.keys(hass?.states || {}).length
        ).find((id) => {
          const items = hass?.states[id]?.attributes.items;
          return Array.isArray(items) && items.length > 0;
        });
        if (entityId) {
          config.sources = [{ entity: entityId, name: "News" }];
        }
        return config;
      }
      static getEntitySuggestion(hass, entityId) {
        return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
          domains: ["sensor"],
          isSupported: (_hass, selectedEntityId) => Array.isArray(hass?.states?.[selectedEntityId]?.attributes?.items),
          buildConfig: (_hass, selectedEntityId) => ({
            sources: [{ entity: selectedEntityId, name: "News" }]
          })
        });
      }
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._lastRenderSignature = "";
        this._animateContentOnNextRender = true;
        this._entranceAnimationResetTimer = 0;
        this._magazineIndex = 0;
        this._magazineItemsStamp = "";
        this._magazineSwipeState = null;
        this._magazineSwipeWindowAttached = false;
        this._suppressArticleTap = false;
        this._articleTapResetTimer = 0;
        this._newsHistory = [];
        this._historyStorageKey = "";
        this._historyHelperEntityId = "";
        this._historyHelperSignature = "";
        this._historyHelperWriteTimer = 0;
        this._contextConnection = void 0;
        this._contextAuth = void 0;
        this._contextUser = "";
        this._contextAdmin = false;
        this._magazineSlideResetTimer = 0;
        this._onShadowClick = this._onShadowClick.bind(this);
        this._onShadowKeyDown = this._onShadowKeyDown.bind(this);
        this._onShadowPointerDown = this._onShadowPointerDown.bind(this);
        this._onWindowMagazinePointerMove = this._onWindowMagazinePointerMove.bind(this);
        this._onWindowMagazinePointerUp = this._onWindowMagazinePointerUp.bind(this);
        this.shadowRoot?.addEventListener("click", this._onShadowClick);
        this.shadowRoot?.addEventListener("keydown", this._onShadowKeyDown);
        this.shadowRoot?.addEventListener("pointerdown", this._onShadowPointerDown, true);
      }
      connectedCallback() {
        this._animateContentOnNextRender = true;
        if (this._hass && this._config) {
          this._lastRenderSignature = "";
          this._render();
        }
      }
      disconnectedCallback() {
        window.clearTimeout(this._articleTapResetTimer);
        this._articleTapResetTimer = 0;
        this._suppressArticleTap = false;
        if (this._entranceAnimationResetTimer) {
          window.clearTimeout(this._entranceAnimationResetTimer);
          this._entranceAnimationResetTimer = 0;
        }
        if (this._historyHelperWriteTimer) {
          window.clearTimeout(this._historyHelperWriteTimer);
          this._historyHelperWriteTimer = 0;
        }
        if (this._magazineSlideResetTimer) {
          window.clearTimeout(this._magazineSlideResetTimer);
          this._magazineSlideResetTimer = 0;
        }
        this._cancelMagazineSwipe();
        window.NodaliaUtils?.clearDeferTimers?.(this);
        this._animateContentOnNextRender = true;
        this._lastRenderSignature = "";
      }
      setConfig(config) {
        window.clearTimeout(this._historyHelperWriteTimer);
        this._historyHelperWriteTimer = 0;
        this._cancelMagazineSwipe();
        this._config = normalizeConfig(config || {});
        this._lastRenderSignature = "";
        this._magazineItemsStamp = "";
        this._magazineIndex = 0;
        this._historyStorageKey = "";
        this._historyHelperEntityId = "";
        this._historyHelperSignature = "";
        this._newsHistory = [];
        this._animateContentOnNextRender = true;
        this._render();
      }
      set hass(hass) {
        const contextChanged = this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== (hass?.user?.id || "") || this._contextAdmin !== Boolean(hass?.user?.is_admin);
        if (contextChanged) {
          window.clearTimeout(this._historyHelperWriteTimer);
          this._historyHelperWriteTimer = 0;
          this._historyStorageKey = this._historyHelperEntityId = this._historyHelperSignature = "";
          this._newsHistory = [];
          this._lastRenderSignature = "";
        }
        this._contextConnection = hass?.connection;
        this._contextAuth = hass?.auth;
        this._contextUser = hass?.user?.id || "";
        this._contextAdmin = Boolean(hass?.user?.is_admin);
        this._hass = hass;
        const nextSignature = this._getRenderSignature(hass);
        if (this.shadowRoot?.firstChild && nextSignature === this._lastRenderSignature) {
          return;
        }
        this._lastRenderSignature = nextSignature;
        this._render();
      }
      getCardSize() {
        const mode = this._config?.layout?.mode || "magazine";
        if (mode === "compact") {
          return 3;
        }
        if (mode === "list") {
          return 4;
        }
        return 5;
      }
      getGridOptions() {
        return {
          rows: "auto",
          columns: "full",
          min_rows: 3,
          min_columns: 6
        };
      }
      _ui(key, fallback = "", values = {}) {
        if (window.NodaliaI18n?.translateNewsUi) {
          return window.NodaliaI18n.translateNewsUi(
            this._hass,
            this._config?.language ?? "auto",
            key,
            fallback,
            values
          );
        }
        let text = fallback;
        Object.entries(values).forEach(([name, value]) => {
          text = text.replace(`{${name}}`, String(value));
        });
        return text;
      }
      _getSourceHealth(hass = this._hass) {
        return getNewsSourceHealth(hass, this._config);
      }
      _ensureNewsHistory(incoming) {
        const config = this._config;
        const helperEntityId = String(config.history_helper || "").trim();
        const storageKey = getNewsHistoryStorageKey(config);
        const helperSignature = helperEntityId ? getNewsHistoryHelperSignature(this._hass, helperEntityId) : "";
        if (helperEntityId && this._hass) {
          if (helperEntityId !== this._historyHelperEntityId || helperSignature !== this._historyHelperSignature) {
            this._historyHelperEntityId = helperEntityId;
            this._historyHelperSignature = helperSignature;
            this._newsHistory = loadNewsHistoryFromHelper(this._hass, helperEntityId);
          }
        } else if (storageKey !== this._historyStorageKey) {
          this._historyStorageKey = storageKey;
          this._historyHelperEntityId = "";
          this._historyHelperSignature = "";
          this._newsHistory = loadNewsHistoryFromStorage(storageKey);
        }
        const merged = mergeNewsItemHistory(this._newsHistory, incoming, config.max_items);
        const previousStamp = buildNewsRenderStamp(this._newsHistory);
        const nextStamp = buildNewsRenderStamp(merged);
        if (previousStamp !== nextStamp) {
          this._newsHistory = merged;
          if (helperEntityId && this._hass) {
            this._scheduleNewsHistoryHelperWrite(merged, helperEntityId);
          }
          if (!helperEntityId || config.mirror_history_local !== false) {
            if (!this._historyStorageKey) {
              this._historyStorageKey = storageKey;
            }
            saveNewsHistoryToStorage(this._historyStorageKey, merged);
          }
        }
        return merged;
      }
      _scheduleNewsHistoryHelperWrite(items, helperEntityId) {
        if (this._historyHelperWriteTimer) {
          window.clearTimeout(this._historyHelperWriteTimer);
        }
        const entityId = String(helperEntityId || this._config?.history_helper || "").trim();
        if (!entityId) {
          return;
        }
        this._historyHelperWriteTimer = window.setTimeout(() => {
          this._historyHelperWriteTimer = 0;
          if (!this.isConnected || !this._hass) {
            return;
          }
          if (String(this._config?.history_helper || "").trim() !== entityId) {
            return;
          }
          const maxItems = this._config?.max_items;
          const restored = mergeNewsItemHistory(
            loadNewsHistoryFromHelper(this._hass, entityId),
            items,
            maxItems
          );
          const merged = mergeNewsItemHistory(restored, this._newsHistory, maxItems);
          if (buildNewsRenderStamp(merged) !== buildNewsRenderStamp(this._newsHistory)) {
            this._newsHistory = merged;
            this._lastRenderSignature = "";
          }
          if (writeNewsHistoryToHelper(this._hass, entityId, merged)) {
            this._historyHelperSignature = getNewsHistoryHelperSignature(this._hass, entityId);
          }
          if (this.isConnected && !this._lastRenderSignature) {
            this._render();
          }
        }, NEWS_HISTORY_HELPER_WRITE_MS);
      }
      _getDisplayItems(hass = this._hass) {
        if (!hass) {
          return [];
        }
        const config = this._config;
        const collected = collectNormalizedItems(hass, config);
        const pool = config.remember_items !== false ? this._ensureNewsHistory(collected) : collected;
        return applyNewsFilters(pool, config);
      }
      _getRenderSignature(hass = this._hass) {
        const config = this._config;
        const layout = config.layout || DEFAULT_CONFIG.layout;
        const items = this._getDisplayItems(hass);
        const health = getNewsSourceHealth(hass, config);
        const joinParts = window.NodaliaRenderSignature?.joinParts;
        const values = [
          String(config.title || ""),
          config.max_items,
          config.remember_items === false ? 0 : 1,
          String(config.storage_key || ""),
          String(config.history_helper || ""),
          config.mirror_history_local === false ? 0 : 1,
          getNewsHistoryHelperSignature(hass, config.history_helper),
          layout.mode,
          layout.density,
          layout.show_images ? 1 : 0,
          layout.show_summary ? 1 : 0,
          layout.show_source ? 1 : 0,
          layout.show_time ? 1 : 0,
          layout.show_category ? 1 : 0,
          config.appearance?.preset || "glass",
          config.filters?.hide_older_than || "",
          config.filters?.max_per_source || 0,
          (config.filters?.include_keywords || []).join(","),
          (config.filters?.exclude_keywords || []).join(","),
          resolveSourceEntries(config).map((entry) => entry.entity).join(","),
          health.loading ? 1 : 0,
          health.unavailable ? 1 : 0,
          buildNewsRenderStamp(items),
          window.NodaliaI18n?.resolveLanguage?.(hass, config.language) || ""
        ];
        if (typeof joinParts === "function") {
          return joinParts([{ prefix: "news:", values }]);
        }
        return values.join("::");
      }
      _getCardTitle() {
        return this._config?.title || this._ui("title", "News");
      }
      _getCardBackground(styles, preset) {
        if (preset === "glass") {
          return `linear-gradient(180deg, color-mix(in srgb, var(--primary-color) 5%, transparent) 0%, ${styles.card.background} 100%)`;
        }
        return styles.card.background;
      }
      _openArticleUrl(url) {
        if (!isSafeHttpUrl(url)) {
          return;
        }
        window.open(url, "_blank", "noopener,noreferrer");
      }
      _onShadowClick(event) {
        const path = event.composedPath();
        const actionTarget = path.find((node) => node instanceof HTMLElement && node.dataset?.newsAction);
        if (!(actionTarget instanceof HTMLElement)) {
          return;
        }
        const action = actionTarget.dataset.newsAction || "";
        if (action === "prev") {
          event.preventDefault();
          event.stopPropagation();
          this._navigateMagazine(-1);
          return;
        }
        if (action === "next") {
          event.preventDefault();
          event.stopPropagation();
          this._navigateMagazine(1);
          return;
        }
        if (action === "goto") {
          event.preventDefault();
          event.stopPropagation();
          const index = Number.parseInt(actionTarget.dataset.newsIndex || "", 10);
          if (Number.isFinite(index)) {
            this._goToMagazineIndex(index);
          }
          return;
        }
        if (action !== "open") {
          return;
        }
        if (this._suppressArticleTap) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        const url = actionTarget.dataset.newsUrl || "";
        if (!url) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        this._openArticleUrl(url);
      }
      _onShadowKeyDown(event) {
        if (!(event instanceof KeyboardEvent)) return;
        const carousel = event.composedPath().find((node) => node instanceof HTMLElement && node.dataset?.newsCarousel !== void 0);
        if (carousel instanceof HTMLElement) {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            this._navigateMagazine(-1);
            return;
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            this._navigateMagazine(1);
            return;
          }
        }
        if (event.key !== "Enter" && event.key !== " ") {
          return;
        }
        const target = event.target;
        if (!(target instanceof HTMLElement) || target.dataset?.newsAction !== "open") {
          return;
        }
        if (!target.dataset.newsUrl) {
          return;
        }
        event.preventDefault();
        this._openArticleUrl(target.dataset.newsUrl);
      }
      _syncMagazineIndex(items) {
        const stamp = buildNewsRenderStamp(items);
        if (stamp !== this._magazineItemsStamp) {
          this._magazineItemsStamp = stamp;
          this._magazineIndex = 0;
          return;
        }
        const maxIndex = Math.max(0, items.length - 1);
        if (this._magazineIndex > maxIndex) {
          this._magazineIndex = maxIndex;
        }
      }
      _goToMagazineIndex(index) {
        const items = this._getDisplayItems();
        if (!items.length) {
          return;
        }
        this._syncMagazineIndex(items);
        const maxIndex = items.length - 1;
        const nextIndex = Math.max(0, Math.min(index, maxIndex));
        if (nextIndex === this._magazineIndex) {
          return;
        }
        if (this._canPatchMagazineCarousel(items)) {
          this._commitMagazineSlide(nextIndex);
          return;
        }
        this._magazineIndex = nextIndex;
        this._render();
      }
      _navigateMagazine(delta) {
        const items = this._getDisplayItems();
        if (items.length <= 1) {
          return;
        }
        this._syncMagazineIndex(items);
        const nextIndex = this._magazineIndex + delta;
        if (nextIndex < 0 || nextIndex >= items.length) {
          return;
        }
        if (this._canPatchMagazineCarousel(items)) {
          this._commitMagazineSlide(nextIndex);
          return;
        }
        this._magazineIndex = nextIndex;
        this._render();
      }
      _canPatchMagazineCarousel(items) {
        if (!this.shadowRoot?.querySelector("[data-news-track]")) {
          return false;
        }
        const stamp = buildNewsRenderStamp(items);
        return stamp === this._magazineItemsStamp && (this._config?.layout?.mode || "magazine") === "magazine";
      }
      _commitMagazineSlide(nextIndex) {
        const items = this._getDisplayItems();
        const track = this.shadowRoot?.querySelector("[data-news-track]");
        if (!(track instanceof HTMLElement) || !items.length) {
          this._magazineIndex = nextIndex;
          this._render();
          return;
        }
        const maxIndex = Math.max(0, items.length - 1);
        const safeIndex = Math.max(0, Math.min(nextIndex, maxIndex));
        this._magazineIndex = safeIndex;
        this._cancelMagazineSwipe();
        track.classList.remove("news-card__carousel-track--dragging");
        track.style.setProperty("--news-drag-offset", "0px");
        track.style.setProperty("--news-slide-index", String(safeIndex));
        track.classList.add("news-card__carousel-track--animating");
        track.querySelectorAll(".news-card__carousel-slide").forEach((slide, slideIndex) => {
          slide.classList.toggle("is-active", slideIndex === safeIndex);
        });
        this._updateMagazineChrome(safeIndex, items.length);
        if (this._magazineSlideResetTimer) {
          window.clearTimeout(this._magazineSlideResetTimer);
        }
        this._magazineSlideResetTimer = window.setTimeout(() => {
          this._magazineSlideResetTimer = 0;
          track.classList.remove("news-card__carousel-track--animating");
        }, MAGAZINE_SLIDE_TRANSITION_MS + 40);
      }
      _updateMagazineChrome(index, total) {
        const carousel = this.shadowRoot?.querySelector("[data-news-carousel]");
        if (!(carousel instanceof HTMLElement)) {
          return;
        }
        const positionLabel = this._ui("articlePosition", "Article {current} of {total}", {
          current: index + 1,
          total
        });
        carousel.setAttribute("aria-label", positionLabel);
        carousel.querySelectorAll('[data-news-action="goto"]').forEach((button) => {
          if (!(button instanceof HTMLElement)) {
            return;
          }
          const dotIndex = Number.parseInt(button.dataset.newsIndex || "", 10);
          const isActive = dotIndex === index;
          button.classList.toggle("is-active", isActive);
          button.setAttribute("aria-current", isActive ? "true" : "false");
        });
        const prevButton = carousel.querySelector('[data-news-action="prev"]');
        const nextButton = carousel.querySelector('[data-news-action="next"]');
        if (prevButton instanceof HTMLButtonElement) {
          prevButton.disabled = index <= 0;
          prevButton.classList.toggle("is-disabled", index <= 0);
        }
        if (nextButton instanceof HTMLButtonElement) {
          nextButton.disabled = index >= total - 1;
          nextButton.classList.toggle("is-disabled", index >= total - 1);
        }
      }
      _attachMagazineSwipeWindowListeners() {
        if (this._magazineSwipeWindowAttached || typeof window === "undefined") {
          return;
        }
        this._magazineSwipeWindowAttached = true;
        window.addEventListener("pointermove", this._onWindowMagazinePointerMove, { passive: false });
        window.addEventListener("pointerup", this._onWindowMagazinePointerUp);
        window.addEventListener("pointercancel", this._onWindowMagazinePointerUp);
      }
      _detachMagazineSwipeWindowListeners() {
        if (!this._magazineSwipeWindowAttached || typeof window === "undefined") {
          return;
        }
        this._magazineSwipeWindowAttached = false;
        window.removeEventListener("pointermove", this._onWindowMagazinePointerMove);
        window.removeEventListener("pointerup", this._onWindowMagazinePointerUp);
        window.removeEventListener("pointercancel", this._onWindowMagazinePointerUp);
      }
      _cancelMagazineSwipe() {
        this._magazineSwipeState = null;
        this._detachMagazineSwipeWindowListeners();
        const track = this.shadowRoot?.querySelector("[data-news-track]");
        if (track instanceof HTMLElement) {
          track.classList.remove("news-card__carousel-track--dragging");
          track.style.removeProperty("--news-drag-offset");
        }
      }
      _getMagazineCarouselViewport(event) {
        return event.composedPath().find((node) => node instanceof HTMLElement && node.classList?.contains("news-card__carousel-viewport")) || null;
      }
      _updateMagazineTrackTransform(track, index, dragOffsetPx = 0, animate = true) {
        if (!(track instanceof HTMLElement)) {
          return;
        }
        track.style.setProperty("--news-slide-index", String(index));
        track.style.setProperty("--news-drag-offset", `${dragOffsetPx}px`);
        track.classList.toggle("news-card__carousel-track--dragging", !animate);
      }
      _onShadowPointerDown(event) {
        if (!(event instanceof PointerEvent)) return;
        if (event.button !== 0) {
          return;
        }
        const viewport = this._getMagazineCarouselViewport(event);
        if (!(viewport instanceof HTMLElement)) {
          return;
        }
        const carousel = viewport.closest("[data-news-carousel]");
        const count = Number.parseInt(carousel?.dataset?.newsCount || "0", 10);
        if (!carousel || count <= 1) {
          return;
        }
        const navTarget = event.composedPath().find((node) => node instanceof HTMLElement && node !== viewport && node.dataset?.newsAction && node.dataset.newsAction !== "open");
        if (navTarget instanceof HTMLElement) {
          return;
        }
        this._cancelMagazineSwipe();
        this._magazineSwipeState = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          locked: false,
          dragging: false,
          viewport,
          track: viewport.querySelector("[data-news-track]"),
          width: viewport.getBoundingClientRect().width || 1,
          startIndex: this._magazineIndex
        };
        this._attachMagazineSwipeWindowListeners();
      }
      _onWindowMagazinePointerMove(event) {
        if (!(event instanceof PointerEvent)) return;
        const swipe = this._magazineSwipeState;
        if (!swipe || event.pointerId !== swipe.pointerId) {
          return;
        }
        const deltaX = event.clientX - swipe.startX;
        const deltaY = event.clientY - swipe.startY;
        if (!swipe.locked) {
          if (Math.hypot(deltaX, deltaY) < MAGAZINE_SWIPE_LOCK_PX) {
            return;
          }
          swipe.locked = true;
          swipe.dragging = Math.abs(deltaX) >= Math.abs(deltaY);
          if (!swipe.dragging) {
            this._cancelMagazineSwipe();
            return;
          }
        }
        if (!swipe.dragging) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        const atStart = swipe.startIndex <= 0 && deltaX > 0;
        const items = this._getDisplayItems();
        const atEnd = swipe.startIndex >= items.length - 1 && deltaX < 0;
        let offset = deltaX;
        if (atStart || atEnd) {
          offset = deltaX * 0.35;
        }
        this._updateMagazineTrackTransform(swipe.track, swipe.startIndex, offset, false);
      }
      _onWindowMagazinePointerUp(event) {
        if (!(event instanceof PointerEvent)) return;
        if (event.type === "pointercancel") {
          this._cancelMagazineSwipe();
          return;
        }
        const swipe = this._magazineSwipeState;
        if (!swipe || event.pointerId !== swipe.pointerId) {
          return;
        }
        const deltaX = event.clientX - swipe.startX;
        const items = this._getDisplayItems();
        let navigated = false;
        if (swipe.dragging && Math.abs(deltaX) >= MAGAZINE_SWIPE_THRESHOLD_PX) {
          if (deltaX < 0 && swipe.startIndex < items.length - 1) {
            this._magazineIndex = swipe.startIndex + 1;
            navigated = true;
          } else if (deltaX > 0 && swipe.startIndex > 0) {
            this._magazineIndex = swipe.startIndex - 1;
            navigated = true;
          }
          this._suppressArticleTap = true;
          window.clearTimeout(this._articleTapResetTimer);
          this._articleTapResetTimer = window.setTimeout(() => {
            this._articleTapResetTimer = 0;
            this._suppressArticleTap = false;
          }, 320);
        }
        this._cancelMagazineSwipe();
        if (navigated) {
          if (this._canPatchMagazineCarousel(items)) {
            this._commitMagazineSlide(this._magazineIndex);
          } else {
            this._render();
          }
          return;
        }
        this._updateMagazineTrackTransform(
          this.shadowRoot?.querySelector("[data-news-track]"),
          this._magazineIndex,
          0,
          true
        );
      }
      _renderMetaLine(item, layout, locale) {
        const parts = [];
        if (layout.show_source !== false) {
          parts.push(escapeHtml(item.source || this._ui("sourceUnknown", "Unknown source")));
        }
        if (layout.show_time !== false) {
          const timeLabel = formatRelativePublished(item.publishedMs, (key, fb, vals) => this._ui(key, fb, vals), locale);
          if (timeLabel) {
            parts.push(escapeHtml(timeLabel));
          }
        }
        if (layout.show_category !== false && item.category) {
          parts.push(`<span class="news-card__category">${escapeHtml(item.category)}</span>`);
        }
        if (!parts.length) {
          return "";
        }
        return `<div class="news-card__meta">${parts.join('<span class="news-card__meta-sep" aria-hidden="true">·</span>')}</div>`;
      }
      _renderImage(item, className, layout) {
        if (layout.show_images === false || !item.image) {
          return "";
        }
        return `
      <div class="${className}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" draggable="false" loading="lazy" decoding="async" />
      </div>
    `;
      }
      _renderArticleItem(item, options = {}) {
        const layout = this._config?.layout || DEFAULT_CONFIG.layout;
        const locale = getLocaleTag(this._hass, this._config?.language);
        const variant = options.variant || "list";
        const interactive = item.hasUrl;
        const tag = interactive ? "button" : "article";
        const typeAttr = interactive ? ' type="button"' : "";
        const tabindexAttr = interactive ? "" : ' tabindex="-1"';
        const actionAttrs = interactive ? ` data-news-action="open" data-news-url="${escapeHtml(item.url)}"` : "";
        const ariaLabel = interactive ? ` aria-label="${escapeHtml(`${item.title}. ${this._ui("readMore", "Read more")}`)}"` : "";
        const disabledClass = interactive ? "" : " news-card__article--static";
        const summary = layout.show_summary !== false && item.summary ? `<p class="news-card__summary">${escapeHtml(item.summary)}</p>` : "";
        const readMore = interactive ? `<span class="news-card__read-more">${escapeHtml(this._ui("readMore", "Read more"))}</span>` : "";
        const headlineClass = variant === "hero" ? "news-card__headline news-card__headline--hero" : "news-card__headline";
        const copyMarkup = `
        <div class="news-card__copy">
          <h3 class="${headlineClass}">${escapeHtml(item.title)}</h3>
          ${this._renderMetaLine(item, layout, locale)}
          ${summary}
          ${readMore}
        </div>
    `;
        const imageMarkup = this._renderImage(item, `news-card__media news-card__media--${variant}`, layout);
        return `
      <${tag}
        class="news-card__article news-card__article--${variant}${disabledClass}"
        ${typeAttr}${tabindexAttr}${actionAttrs}${ariaLabel}
      >
        ${imageMarkup}${copyMarkup}
      </${tag}>
    `;
      }
      _renderMagazineCarousel(items) {
        this._syncMagazineIndex(items);
        const index = this._magazineIndex;
        const count = items.length;
        const positionLabel = this._ui("articlePosition", "Article {current} of {total}", {
          current: index + 1,
          total: count
        });
        const dots = count > 1 ? items.map((_, dotIndex) => {
          const activeClass = dotIndex === index ? " is-active" : "";
          const dotLabel = this._ui("goToArticle", "Go to article {index}", { index: dotIndex + 1 });
          return `
          <button
            type="button"
            class="news-card__dot${activeClass}"
            data-news-action="goto"
            data-news-index="${dotIndex}"
            aria-label="${escapeHtml(dotLabel)}"
            aria-current="${dotIndex === index ? "true" : "false"}"
          ></button>
        `;
        }).join("") : "";
        const prevDisabled = index <= 0 ? " is-disabled" : "";
        const nextDisabled = index >= count - 1 ? " is-disabled" : "";
        return `
      <div
        class="news-card__magazine"
        data-nodalia-focus="card"
        data-news-carousel
        data-news-count="${count}"
        tabindex="0"
        aria-roledescription="carousel"
        aria-label="${escapeHtml(positionLabel)}"
      >
        <div class="news-card__carousel-viewport">
          <div
            class="news-card__carousel-track"
            data-news-track
            style="--news-slide-index: ${index}; --news-drag-offset: 0px;"
          >
            ${items.map((item, slideIndex) => `
              <div class="news-card__carousel-slide${slideIndex === index ? " is-active" : ""}">
                ${this._renderArticleItem(item, { variant: "hero" })}
              </div>
            `).join("")}
          </div>
        </div>
        ${count > 1 ? `
          <div class="news-card__carousel-nav">
            <button
              type="button"
              class="news-card__carousel-btn${prevDisabled}"
              data-news-action="prev"
              aria-label="${escapeHtml(this._ui("previousArticle", "Previous article"))}"
              ${index <= 0 ? "disabled" : ""}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <div class="news-card__dots" role="tablist" aria-label="${escapeHtml(positionLabel)}">
              ${dots}
            </div>
            <button
              type="button"
              class="news-card__carousel-btn${nextDisabled}"
              data-news-action="next"
              aria-label="${escapeHtml(this._ui("nextArticle", "Next article"))}"
              ${index >= count - 1 ? "disabled" : ""}
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        ` : ""}
      </div>
    `;
      }
      _renderArticles(items) {
        const mode = this._config?.layout?.mode || "magazine";
        if (!items.length) {
          return "";
        }
        if (mode === "magazine") {
          return this._renderMagazineCarousel(items);
        }
        if (mode === "compact") {
          return `<div class="news-card__stack news-card__stack--compact">${items.map((item) => this._renderArticleItem(item, { variant: "compact" })).join("")}</div>`;
        }
        return `<div class="news-card__stack news-card__stack--list">${items.map((item) => this._renderArticleItem(item, { variant: "list" })).join("")}</div>`;
      }
      _renderEmptyState(kind = "empty") {
        const styles = this._config?.styles || DEFAULT_CONFIG.styles;
        const isError = kind === "error";
        const isLoading = kind === "loading";
        const title = isError ? this._ui("errorTitle", "News source unavailable") : isLoading ? this._ui("loading", "Loading news…") : this._ui("emptyTitle", "No news available");
        const body = isError ? this._ui("errorBody", "Check your configured entity or source attributes.") : isLoading ? "" : this._ui("emptyBody", "Add a news entity or check your feed source.");
        return window.NodaliaUtils?.renderCardEmptyStateDocument?.(
          `
        <ha-card class="news-card news-card--${kind}">
          <div class="news-card__empty-title">${escapeHtml(title)}</div>
          ${body ? `<div class="news-card__empty-text">${escapeHtml(body)}</div>` : ""}
        </ha-card>
      `,
          { card: styles.card }
        ) || "";
      }
      _render() {
        this._cancelMagazineSwipe();
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config;
        const styles = config.styles || DEFAULT_CONFIG.styles;
        const layout = config.layout || DEFAULT_CONFIG.layout;
        const preset = config.appearance?.preset || "glass";
        const density = layout.density || "normal";
        const health = this._getSourceHealth();
        const items = this._getDisplayItems();
        const cardTitle = this._getCardTitle();
        const cardBackground = this._getCardBackground(styles, preset);
        const animateClass = this._animateContentOnNextRender ? " news-card--enter" : "";
        let bodyMarkup;
        if (items.length > 0) {
          bodyMarkup = `
        <ha-card class="news-card news-card--ready news-card--${layout.mode} news-card--density-${density}${animateClass}">
          <header class="news-card__header">
            <div class="news-card__kicker">${escapeHtml(this._ui("title", "News"))}</div>
            <h2 class="news-card__title">${escapeHtml(cardTitle)}</h2>
          </header>
          ${this._renderArticles(items)}
        </ha-card>
      `;
        } else if (!health.hasSources) {
          bodyMarkup = this._renderEmptyState("empty");
        } else if (health.loading) {
          bodyMarkup = this._renderEmptyState("loading");
        } else if (health.unavailable) {
          bodyMarkup = this._renderEmptyState("error");
        } else {
          bodyMarkup = this._renderEmptyState("empty");
        }
        try {
          this._renderShell(bodyMarkup, styles, cardBackground, density, layout);
        } catch (error) {
          console.error("Nodalia News Card render failed:", error);
          this._renderShell(this._renderEmptyState("error"), styles, cardBackground, density, layout);
        }
        if (this._animateContentOnNextRender) {
          this._animateContentOnNextRender = false;
          if (this._entranceAnimationResetTimer) {
            window.clearTimeout(this._entranceAnimationResetTimer);
          }
          this._entranceAnimationResetTimer = window.NodaliaUtils?.scheduleDeferTimer?.(
            this,
            () => {
              this._entranceAnimationResetTimer = 0;
            },
            480
          ) || 0;
        }
      }
      _renderShell(bodyMarkup, styles, cardBackground, density = "normal", layout = DEFAULT_CONFIG.layout) {
        if (!this.shadowRoot) {
          return;
        }
        this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          --nodalia-news-headline-font: var(--nodalia-font-family, var(--primary-font-family, ui-rounded, "SF Pro Rounded", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif));
          --nodalia-news-body-font: var(--nodalia-font-family, var(--primary-font-family, ui-rounded, "SF Pro Rounded", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif));
        }

        * {
          box-sizing: border-box;
        }

        .news-card,
        .news-card--empty,
        .news-card--loading,
        .news-card--error {
          background: ${cardBackground};
          border: ${styles.card.border};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${styles.card.box_shadow};
          color: var(--primary-text-color);
          display: grid;
          gap: ${styles.card.gap};
          padding: ${styles.card.padding};
        }

        .news-card--enter {
          animation: news-card-enter 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .news-card--enter {
            animation: none;
          }
        }

        @keyframes news-card-enter {
          from {
            opacity: 0;
            transform: translate3d(0, 7px, 0) scale(0.988);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        .news-card__header {
          display: grid;
          gap: 4px;
        }

        .news-card__kicker {
          color: var(--secondary-text-color);
          font-family: var(--nodalia-news-body-font);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .news-card__title {
          font-family: var(--nodalia-news-headline-font);
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          font-weight: 700;
          line-height: 1.15;
          margin: 0;
        }

        .news-card__magazine,
        .news-card__stack {
          display: grid;
          gap: ${density === "compact" ? "10px" : density === "relaxed" ? "18px" : "14px"};
        }

        .news-card__magazine {
          gap: 12px;
          outline: none;
        }


        .news-card__carousel-viewport {
          overflow: hidden;
          touch-action: pan-y;
          width: 100%;
        }

        .news-card__carousel-track {
          display: flex;
          transform: translateX(calc((var(--news-slide-index, 0) * -100%) + var(--news-drag-offset, 0px)));
          transition: transform ${MAGAZINE_SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1);
          width: 100%;
        }

        .news-card__carousel-track--dragging {
          transition: none;
        }

        .news-card__carousel-track--animating {
          transition: transform ${MAGAZINE_SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        @media (prefers-reduced-motion: reduce) {
          .news-card__carousel-track,
          .news-card__carousel-track--animating,
          .news-card__carousel-slide {
            transition: none !important;
          }
        }

        .news-card__carousel-slide {
          flex: 0 0 100%;
          filter: saturate(0.94);
          min-width: 0;
          opacity: 0.78;
          transform: scale(0.992);
          transition:
            filter ${MAGAZINE_SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity ${MAGAZINE_SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1),
            transform ${MAGAZINE_SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1);
          width: 100%;
        }

        .news-card__carousel-slide.is-active {
          filter: none;
          opacity: 1;
          transform: scale(1);
        }

        .news-card__carousel-slide .news-card__media--hero {
          max-height: 200px;
        }

        .news-card__carousel-nav {
          align-items: center;
          display: grid;
          gap: 10px;
          grid-template-columns: auto 1fr auto;
        }

        .news-card__carousel-btn {
          -webkit-backdrop-filter: blur(18px);
          align-items: center;
          backdrop-filter: blur(18px);
          background:
            linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent) 0%, transparent 52%),
            color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 9%, transparent),
            0 6px 14px rgba(0, 0, 0, 0.13);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          font: inherit;
          height: 34px;
          justify-content: center;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), scale 220ms cubic-bezier(0.22, 1, 0.36, 1), background 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms cubic-bezier(0.22, 1, 0.36, 1);
          width: 34px;
        }

        .news-card__carousel-btn:hover:not(:disabled) {
          transform: translateY(-1px);
        }

        .news-card__carousel-btn:hover:not(:disabled),
        .news-card__carousel-btn:focus-visible:not(:disabled) {
          border-color: color-mix(in srgb, var(--primary-color) 28%, transparent);
          outline: none;
        }

        .news-card__carousel-btn:disabled,
        .news-card__carousel-btn.is-disabled {
          cursor: default;
          opacity: 0.35;
        }

        .news-card__dots {
          align-items: center;
          display: flex;
          gap: 8px;
          justify-content: center;
          min-width: 0;
        }

        .news-card__dot {
          background: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
          border: 0;
          border-radius: 999px;
          cursor: pointer;
          height: 8px;
          padding: 0;
          width: 8px;
        }

        .news-card__dot.is-active {
          background: var(--primary-color);
          width: 18px;
        }


        .news-card__article {
          background: color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
          border: 0;
          border-radius: calc(${styles.card.border_radius} - 6px);
          color: inherit;
          display: grid;
          gap: 12px;
          padding: ${density === "compact" ? "10px 12px" : "14px"};
          text-align: left;
          width: 100%;
        }

        button.news-card__article {
          cursor: pointer;
          font: inherit;
        }

        button.news-card__article:hover {
          border-color: color-mix(in srgb, var(--primary-color) 28%, transparent);
          outline: none;
          box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary-color) 18%, transparent);
        }

        .news-card__article--hero {
          gap: 14px;
          padding: ${density === "compact" ? "12px" : "16px"};
        }

        .news-card__article--compact,
        .news-card__article--list {
          grid-template-columns: ${layout.show_images !== false ? "72px minmax(0, 1fr)" : "minmax(0, 1fr)"};
          align-items: start;
        }

        .news-card__article--hero {
          grid-template-columns: minmax(0, 1fr);
          align-items: start;
        }

        .news-card__article--static {
          cursor: default;
        }

        .news-card__copy {
          display: grid;
          gap: 8px;
          min-width: 0;
        }

        .news-card__headline {
          font-family: var(--nodalia-news-headline-font);
          font-size: ${styles.headline_size};
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.12;
          margin: 0;
        }

        .news-card__headline--hero {
          font-size: clamp(1.08rem, 1.65vw, 1.32rem);
          line-height: 1.24;
        }

        .news-card__article--compact .news-card__headline,
        .news-card__article--list .news-card__headline {
          font-size: clamp(0.98rem, 1.5vw, 1.12rem);
        }

        .news-card__summary {
          color: var(--secondary-text-color);
          font-family: var(--nodalia-news-body-font);
          font-size: ${styles.body_size};
          line-height: 1.48;
          margin: 0;
        }

        .news-card__meta {
          align-items: center;
          color: var(--secondary-text-color);
          display: flex;
          flex-wrap: wrap;
          font-family: var(--nodalia-news-body-font);
          font-size: ${styles.meta_size};
          gap: 6px;
          letter-spacing: 0.01em;
        }

        .news-card__meta-sep {
          opacity: 0.55;
        }

        .news-card__category {
          background: color-mix(in srgb, var(--primary-color) 14%, transparent);
          border-radius: ${styles.chip_border_radius};
          color: color-mix(in srgb, var(--primary-color) 84%, var(--primary-text-color));
          font-weight: 700;
          padding: 3px 9px;
        }

        .news-card__read-more {
          -webkit-backdrop-filter: blur(16px);
          align-items: center;
          backdrop-filter: blur(16px);
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
            linear-gradient(180deg, color-mix(in srgb, var(--primary-color) 28%, transparent) 0%, color-mix(in srgb, var(--primary-color) 15%, transparent) 100%);
          border-radius: 999px;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.22),
            0 6px 14px color-mix(in srgb, var(--primary-color) 16%, rgba(0, 0, 0, 0.12));
          color: color-mix(in srgb, var(--primary-color) 88%, var(--primary-text-color));
          display: inline-flex;
          font-family: var(--nodalia-news-body-font);
          font-size: 0.78rem;
          font-weight: 700;
          justify-self: start;
          margin-top: 2px;
          padding: 6px 13px;
        }

        .news-card__media {
          overflow: hidden;
          border-radius: calc(${styles.card.border_radius} - 10px);
          background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
        }

        .news-card__media img {
          display: block;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
          -webkit-user-drag: none;
          width: 100%;
        }

        .news-card__media--hero {
          min-height: 140px;
          max-height: 220px;
        }

        .news-card__media--compact,
        .news-card__media--list {
          aspect-ratio: 4 / 3;
          min-height: 54px;
        }

        .news-card__empty-title {
          font-family: var(--nodalia-news-headline-font);
          font-size: 1.15rem;
          font-weight: 700;
          margin: 0;
        }

        .news-card__empty-text {
          color: var(--secondary-text-color);
          font-family: var(--nodalia-news-body-font);
          font-size: 0.92rem;
          line-height: 1.5;
          margin: 0;
        }

      ${card_focus_default}
      </style>
      ${bodyMarkup}
    `;
      }
    }
    _lazyNodaliaNewsCard = NodaliaNewsCard;
    return NodaliaNewsCard;
  }

  // src/shared/editor-toggle.css
  var editor_toggle_default = ':is(.editor-toggle,.editor-checkbox){align-items:center;column-gap:10px;cursor:pointer;grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr);justify-content:stretch;min-height:40px;padding-top:0;position:relative}:is(.editor-toggle,.editor-checkbox) input{block-size:1px;inline-size:1px;margin:0;opacity:0;pointer-events:none;position:absolute}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 8%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 12%,transparent);border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:inline-flex;font-size:0;height:22px;line-height:0;position:relative;transition:background 160ms ease,border-color 160ms ease,box-shadow 160ms ease;width:40px}.editor-toggle__switch::before{background:rgba(255,255,255,0.92);border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,0.24);content:"";height:18px;left:1px;position:absolute;top:1px;transition:transform 160ms ease;width:18px}.editor-toggle__label{min-width:0}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color);border-color:var(--primary-color)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}:is(.editor-toggle,.editor-checkbox) input:focus-visible+.editor-toggle__switch{box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-text-color) 14%,transparent),inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent)}';

  // src/shared/editor-surface.css
  var editor_surface_default = ":host{display:block}*{box-sizing:border-box}.editor{color:var(--primary-text-color);display:grid;gap:14px;overflow-anchor:none;padding:2px 0 8px}.editor-list{display:grid;gap:12px}.editor-grid--stacked,.editor-field--full,.editor-field:has(>.editor-control-host[data-mounted-control]),.editor-field:has(>ha-icon-picker){grid-column:1 / -1}.editor-field ha-icon-picker,.editor-field ha-entity-picker,.editor-field ha-selector,.editor-control-host,.editor-control-host>*,.native-editor-host,.native-editor-host>*{display:block;min-width:0;width:100%}.editor-field__hint,.editor-empty,.empty-note,.editor-empty-note,.empty{color:var(--secondary-text-color);font-size:12px;font-weight:500;line-height:1.45}.editor-section{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 7%,transparent) 0%,transparent 46%),color-mix(in srgb,var(--primary-text-color) 3.6%,var(--ha-card-background, transparent));border:0;border-radius:22px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent),0 8px 22px rgba(0,0,0,0.08);display:grid;gap:14px;padding:18px;position:relative;transition:background 180ms ease,box-shadow 180ms ease}.editor-section__header{display:grid;gap:4px}.editor-section__header:has(>button),.editor-section[data-editor-accordion]>.editor-section__header{align-items:center;display:flex;gap:12px;justify-content:space-between}.editor-section[data-editor-accordion]>.editor-section__header{cursor:pointer;user-select:none}.editor-section__heading{display:grid;flex:1 1 auto;gap:3px;min-width:0}.editor-section__header-controls{align-items:center;display:inline-flex;flex:0 0 auto;gap:8px}.editor-section[data-editor-accordion].is-collapsed{gap:0;padding:14px 18px}.editor-section[data-editor-accordion].is-collapsed:hover{background:radial-gradient(circle at 8% 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 11%,transparent) 0%,transparent 48%),color-mix(in srgb,var(--primary-text-color) 5.2%,var(--ha-card-background, transparent))}.editor-section[data-editor-accordion].is-collapsed .editor-section__hint{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;overflow:hidden}.editor-section[data-editor-accordion=auto].is-collapsed>:not(.editor-section__header){display:none!important}.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:editor-section-reveal 200ms cubic-bezier(0.22,1,0.36,1)}@keyframes editor-section-reveal{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.editor-section[data-editor-accordion=auto]:not(.is-collapsed)>:not(.editor-section__header){animation:none}}.editor-section__chevron{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 4px 10px rgba(0,0,0,0.10);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;flex:0 0 auto;height:32px;justify-content:center;padding:0;transition:transform 200ms cubic-bezier(0.22,1,0.36,1),background 150ms ease,color 150ms ease;width:32px}.editor-section__chevron:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--primary-text-color)}.editor-section__chevron svg{display:block;fill:currentColor;height:18px;transition:transform 220ms cubic-bezier(0.22,1,0.36,1);width:18px}.editor-section__chevron[aria-expanded=true]{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 20%,transparent);color:var(--primary-text-color)}.editor-section__chevron[aria-expanded=true] svg{transform:rotate(180deg)}.editor-section__title{color:var(--primary-text-color);font-size:14.5px;font-weight:800;letter-spacing:-0.02em;line-height:1.2}.editor-section__hint{color:var(--secondary-text-color);font-size:12px;line-height:1.45;margin-top:2px;opacity:0.9}.editor-grid{align-items:start;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.editor-grid--stacked{grid-template-columns:1fr}.editor-field{display:grid;gap:6px;min-width:0}.editor-field>span{color:var(--secondary-text-color);font-size:11.5px;font-weight:700;letter-spacing:0.01em;line-height:1.25}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]),.editor-field select,.editor-field textarea{appearance:none;-webkit-appearance:none;background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:1px solid color-mix(in srgb,var(--primary-text-color) 7.5%,transparent);border-radius:14px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.06);color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;min-height:40px;outline:none;padding:9px 13px;transition:border-color 150ms ease,background 150ms ease,box-shadow 150ms ease;width:100%}.editor-field select{background-image:linear-gradient(45deg,transparent 50%,var(--secondary-text-color, currentColor) 50%),linear-gradient(135deg,var(--secondary-text-color, currentColor) 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-repeat:no-repeat;background-size:5px 5px,5px 5px;cursor:pointer;height:40px;padding-right:36px}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):hover,.editor-field select:hover,.editor-field textarea:hover{background-color:color-mix(in srgb,var(--primary-text-color) 6.5%,transparent);border-color:color-mix(in srgb,var(--primary-text-color) 13%,transparent)}.editor-field input:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=range]):focus,.editor-field select:focus,.editor-field textarea:focus{background-color:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border-color:color-mix(in srgb,var(--primary-color, #4da3ff) 65%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent)}.editor-field textarea{min-height:78px;resize:vertical}.editor-field textarea[aria-invalid=true]{border-color:color-mix(in srgb,var(--error-color, #ef4444) 75%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--error-color, #ef4444) 16%,transparent)}.editor-field__error{color:var(--error-color, #ef4444);font-size:11.5px;font-weight:600;line-height:1.4}:is(.editor-toggle,.editor-checkbox){align-items:center;background:color-mix(in srgb,var(--primary-text-color) 3.2%,transparent);border-radius:14px;column-gap:12px;cursor:pointer;display:grid;grid-template-columns:40px minmax(0,1fr);min-height:42px;padding:8px 12px;position:relative;transition:background 150ms ease}:is(.editor-toggle,.editor-checkbox):hover{background:color-mix(in srgb,var(--primary-text-color) 5.5%,transparent)}:is(.editor-toggle,.editor-checkbox)>span:not(.editor-toggle__switch){color:var(--primary-text-color);font-size:13px;font-weight:600;line-height:1.3}.editor-toggle__switch{background:color-mix(in srgb,var(--primary-text-color) 12%,transparent);border:0;box-shadow:inset 0 1px 2px rgba(0,0,0,0.16);flex:0 0 auto;height:22px;width:40px}.editor-toggle__switch::before{background:linear-gradient(180deg,#ffffff 0%,#f1f4f8 100%);box-shadow:0 2px 6px rgba(0,0,0,0.24);height:18px;left:2px;top:2px;width:18px}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch{background:var(--primary-color, #4da3ff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 32%,transparent)}:is(.editor-toggle,.editor-checkbox) input:checked+.editor-toggle__switch::before{transform:translateX(18px)}.editor-section__toggle-button,.editor-section__header button:not(.editor-section__chevron),.editor-section__actions button,.editor-actions button,.editor-card__header button,.editor-action__buttons button,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button,.editor-button{-webkit-backdrop-filter:blur(14px);align-items:center;appearance:none;backdrop-filter:blur(14px);background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent),0 5px 14px rgba(0,0,0,0.10);color:var(--primary-text-color);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;font-weight:700;gap:6px;justify-content:center;min-height:34px;padding:0 13px;transition:transform 150ms ease,background 150ms ease,box-shadow 150ms ease,color 150ms ease}.editor-section__toggle-button ha-icon,.editor-section__actions button ha-icon,.editor-actions button ha-icon{--mdc-icon-size: 15px}.editor-section__toggle-button:hover:not(:disabled),.editor-section__header button:not(.editor-section__chevron):hover:not(:disabled),.editor-section__actions button:hover:not(:disabled),.editor-actions button:hover:not(:disabled),.editor-card__header button:hover:not(:disabled),.editor-action__buttons button:hover:not(:disabled),:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions) button:hover:not(:disabled),.editor-button:hover:not(:disabled){background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 6.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 8.5%,transparent);transform:translateY(-1px)}:is(.editor-section__actions,.editor-actions,.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button:disabled{cursor:default;opacity:0.45;transform:none}.editor-section__toggle-button[aria-expanded=true],.editor-button--primary{background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),linear-gradient(180deg,color-mix(in srgb,var(--primary-color, #4da3ff) 28%,transparent) 0%,color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 6px 14px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,rgba(0,0,0,0.10));color:var(--primary-text-color)}.editor-section__header button.danger,.editor-card__header button.danger,:is(.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions,.editor-action__buttons) button.danger,.editor-button--danger{background:radial-gradient(circle at 26% 20%,rgba(255,255,255,0.16),transparent 58%),color-mix(in srgb,var(--error-color, #ef4444) 15%,transparent);color:var(--error-color, #ef4444)}.editor-section__actions,.editor-actions,.editor-action__buttons{display:flex;flex-wrap:wrap;gap:8px}:is(.series-editor-list,.player-editor-list,.scene-editor-list,.power-flow-individual-list){display:grid;gap:12px}.editor-card,.editor-camera-group,.editor-subcard,.editor-action,.series-editor-card,.player-editor-card,.scene-editor-card,.power-flow-individual-card,.item-card{background:color-mix(in srgb,var(--primary-text-color) 3.8%,transparent);border:0;border-radius:18px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 6%,transparent);display:grid;gap:12px;padding:14px}.series-editor-subgroup,.player-editor-subgroup,.editor-styles-subgroup{background:color-mix(in srgb,var(--primary-text-color) 2.5%,transparent);border:0;border-radius:14px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 5%,transparent);display:grid;gap:10px;padding:12px}.series-editor-subgroup__title,.player-editor-subgroup__title,.editor-styles-subgroup__title{font-size:12px;font-weight:700}.editor-styles-subgroup__hint{color:var(--secondary-text-color);font-size:11px;line-height:1.45;margin-top:-4px}.editor-camera-group+.editor-camera-group{border-top:0;padding-top:14px}.editor-card__header,.editor-action__header,.series-editor-card__header,.player-editor-card__header,.scene-editor-card__header,.power-flow-individual-card__header,.item-card__header{align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between}.editor-card__header strong,.editor-action__title,.series-editor-card__title,.player-editor-card__title,.scene-editor-card__title,.power-flow-individual-card__title,.item-card__title{font-size:13px;font-weight:800;letter-spacing:-0.01em}.editor-action__subtitle{color:var(--secondary-text-color);font-size:11px;line-height:1.35;margin-top:2px;overflow-wrap:anywhere}.series-editor-card__actions,.player-editor-card__actions,.scene-editor-card__actions,.power-flow-individual-card__actions,.item-card__actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.editor-entity-list{display:grid;gap:8px}.editor-entity-list__row{align-items:center;display:grid;gap:8px;grid-template-columns:minmax(0,1fr) auto;min-width:0}.editor-entity-list__remove{align-items:center;appearance:none;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 9%,transparent);color:var(--secondary-text-color);cursor:pointer;display:inline-flex;height:34px;justify-content:center;min-width:34px;padding:0;width:34px}.editor-entity-list__remove ha-icon{--mdc-icon-size: 16px}.editor-entity-list__spacer{display:block;width:34px}.editor-chip-radius__options{display:flex;flex-wrap:wrap;gap:8px}.editor-chip-radius__option input[type=radio]{accent-color:var(--primary-color);margin:0;min-height:auto;padding:0;width:auto}.editor-color-field{align-items:center;display:flex;flex-wrap:wrap;gap:10px;min-height:40px}.editor-color-picker{align-items:center;background:linear-gradient(180deg,color-mix(in srgb,var(--primary-text-color) 4.5%,transparent) 0%,transparent 52%),color-mix(in srgb,var(--primary-text-color) 5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 11%,transparent),0 5px 12px rgba(0,0,0,0.10);cursor:pointer;display:inline-flex;flex:0 0 auto;height:40px;justify-content:center;position:relative;width:40px}.editor-color-picker input{cursor:pointer;inset:0;opacity:0;position:absolute}.editor-color-swatch{--editor-swatch: #71c0ff;background:linear-gradient(var(--editor-swatch),var(--editor-swatch)),conic-gradient(from 90deg,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 25%,rgba(0,0,0,0.12) 0 50%,color-mix(in srgb,var(--primary-text-color) 6%,transparent) 0 75%,rgba(0,0,0,0.12) 0);background-position:center;background-size:cover,10px 10px;border:1px solid color-mix(in srgb,var(--primary-text-color) 14%,transparent);border-radius:999px;display:block;height:22px;width:22px}@media(max-width:640px){.editor-grid{grid-template-columns:1fr}}.editor-chip-radius__option{background:color-mix(in srgb,var(--primary-text-color) 4.5%,transparent);border:0;border-radius:999px;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--primary-text-color) 8%,transparent);font-size:12px;font-weight:700;padding:8px 13px;transition:background 150ms ease,box-shadow 150ms ease}.editor-chip-radius__option:has(input:checked){background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 48%),color-mix(in srgb,var(--primary-color, #4da3ff) 22%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 4px 12px color-mix(in srgb,var(--primary-color, #4da3ff) 18%,transparent)}.editor-badge-pill{align-items:center;background:color-mix(in srgb,var(--primary-color, #4da3ff) 16%,transparent);border-radius:999px;color:color-mix(in srgb,var(--primary-color, #4da3ff) 82%,var(--primary-text-color));display:inline-flex;font-size:11px;font-weight:800;gap:5px;line-height:1;padding:5px 10px}";

  // src/shared/editor-toggle-styles.ts
  var EDITOR_TOGGLE_STYLES = `${editor_toggle_default}
${editor_surface_default}`;

  // src/cards/news/news-editor.ts
  var _lazyNodaliaNewsCardEditor;
  function loadNodaliaNewsCardEditor() {
    if (_lazyNodaliaNewsCardEditor) {
      return _lazyNodaliaNewsCardEditor;
    }
    class NodaliaNewsCardEditor extends HTMLElement {
      constructor() {
        super();
        this._nodaliaConstruct();
      }
      _nodaliaConstruct() {
        this.attachShadow({ mode: "open" });
        this._config = normalizeConfig(STUB_CONFIG);
        this._hass = null;
        this._entityOptionsSignature = "";
        this._pendingEditorControlTags = /* @__PURE__ */ new Set();
        this._onShadowInput = this._onShadowInput.bind(this);
        this._onShadowValueChanged = this._onShadowValueChanged.bind(this);
      }
      _attachEditorShadowListeners() {
        window.NodaliaUtils.bindShadowListeners(this, [
          ["input", this._onShadowInput],
          ["change", this._onShadowInput],
          ["value-changed", this._onShadowValueChanged]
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
      setConfig(config) {
        const focusState = this._captureFocusState();
        this._config = normalizeConfig(config || {});
        this._render();
        this._restoreFocusState(focusState);
      }
      set hass(hass) {
        const nextSignature = window.NodaliaUtils?.editorFilteredStatesSignature?.(
          hass,
          this._config?.language,
          (id) => id.startsWith("sensor.")
        ) || "";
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
          config: compactConfig(window.NodaliaUtils?.stripEqualToDefaults?.(nextConfig, DEFAULT_CONFIG) ?? nextConfig)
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
        return input.value;
      }
      _onShadowInput(event) {
        const input = event.composedPath().find((node) => node instanceof HTMLInputElement || node instanceof HTMLSelectElement || node instanceof HTMLTextAreaElement);
        if (!input?.dataset?.field) {
          return;
        }
        event.stopPropagation();
        this._setFieldValue(input.dataset.field, this._readFieldValue(input));
        this._config = normalizeConfig(this._config);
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
        const detail = event instanceof CustomEvent ? event.detail : void 0;
        const nextValue = window.NodaliaUtils.isObject(detail) && Object.prototype.hasOwnProperty.call(detail, "value") ? detail.value : "value" in control ? control.value : void 0;
        if (typeof control.dataset?.value === "string") {
          control.dataset.value = String(nextValue || "");
        }
        this._setFieldValue(control.dataset.field, nextValue);
        this._config = normalizeConfig(this._config);
        this._emitConfig();
      }
      _editorLabel(key) {
        if (typeof key !== "string" || !window.NodaliaI18n?.editorStr) {
          return key;
        }
        return window.NodaliaI18n.editorStr(this._hass, this._config?.language ?? "auto", key);
      }
      _renderTextField(label, field, value, options = {}) {
        const tLabel = this._editorLabel(label);
        const inputType = options.type || "text";
        const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
        const valueType = options.valueType || "string";
        return `
      <label class="editor-field ${options.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <input
          type="${escapeHtml(inputType)}"
          data-field="${escapeHtml(field)}"
          data-value-type="${escapeHtml(valueType)}"
          value="${escapeHtml(String(value ?? ""))}"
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
        const strValue = String(value ?? "");
        return `
      <label class="editor-field ${renderOptions.fullWidth ? "editor-field--full" : ""}">
        <span>${escapeHtml(tLabel)}</span>
        <select data-field="${escapeHtml(field)}">
          ${options.map((option) => `
            <option value="${escapeHtml(option.value)}" ${String(option.value) === strValue ? "selected" : ""}>
              ${escapeHtml(this._editorLabel(option.label))}
            </option>
          `).join("")}
        </select>
      </label>
    `;
      }
      _renderEntityPickerField(label, field, value) {
        const tLabel = this._editorLabel(label);
        const inputValue = value === void 0 || value === null ? "" : String(value);
        return `
      <div class="editor-field editor-field--full">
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
      _mountEntityPicker(host) {
        window.NodaliaUtils?.mountEntityPickerHost?.(host, {
          hass: this._hass,
          field: host.dataset.field || "entity",
          value: host.dataset.value || "",
          onShadowInput: this._onShadowInput,
          onShadowValueChanged: this._onShadowValueChanged,
          copyDatasetFromHost: true
        });
      }
      _render() {
        if (!this.shadowRoot) {
          return;
        }
        const config = this._config || DEFAULT_CONFIG;
        const layout = config.layout || DEFAULT_CONFIG.layout;
        const appearance = config.appearance || DEFAULT_CONFIG.appearance;
        this.shadowRoot.innerHTML = `
      <style>
        ${EDITOR_TOGGLE_STYLES}
      </style>
      <div class="editor">
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.news.general_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.news.general_section_hint"))}</div>
          </div>
          <div class="editor-grid editor-grid--stacked">
            ${this._renderEntityPickerField("ed.news.entity", "entity", config.entity)}
            ${this._renderTextField("ed.news.title", "title", config.title, { fullWidth: true })}
            ${this._renderTextField("ed.news.max_items", "max_items", config.max_items, { type: "number", valueType: "number" })}
            ${this._renderCheckboxField("ed.news.remember_items", "remember_items", config.remember_items !== false)}
            ${this._renderTextField("ed.news.history_helper", "history_helper", config.history_helper || "", {
          fullWidth: true,
          placeholder: "input_text.nodalia_news_history"
        })}
            ${this._renderCheckboxField("ed.news.mirror_history_local", "mirror_history_local", config.mirror_history_local !== false)}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.news.layout_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.news.layout_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField("ed.news.layout_mode", "layout.mode", layout.mode, [
          { value: "magazine", label: "ed.news.layout_mode_magazine" },
          { value: "compact", label: "ed.news.layout_mode_compact" },
          { value: "list", label: "ed.news.layout_mode_list" }
        ])}
            ${this._renderSelectField("ed.news.density", "layout.density", layout.density || "normal", [
          { value: "compact", label: "ed.news.density_compact" },
          { value: "normal", label: "ed.news.density_normal" },
          { value: "relaxed", label: "ed.news.density_relaxed" }
        ])}
            ${this._renderCheckboxField("ed.news.show_images", "layout.show_images", layout.show_images !== false)}
            ${this._renderCheckboxField("ed.news.show_summary", "layout.show_summary", layout.show_summary !== false)}
            ${this._renderCheckboxField("ed.news.show_source", "layout.show_source", layout.show_source !== false)}
            ${this._renderCheckboxField("ed.news.show_time", "layout.show_time", layout.show_time !== false)}
            ${this._renderCheckboxField("ed.news.show_category", "layout.show_category", layout.show_category !== false)}
          </div>
        </section>
        <section class="editor-section">
          <div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(this._editorLabel("ed.news.appearance_section_title"))}</div>
            <div class="editor-section__hint">${escapeHtml(this._editorLabel("ed.news.appearance_section_hint"))}</div>
          </div>
          <div class="editor-grid">
            ${this._renderSelectField("ed.news.appearance_preset", "appearance.preset", appearance.preset || "glass", [
          { value: "glass", label: "ed.news.appearance_glass" },
          { value: "default", label: "ed.news.appearance_default" }
        ], { fullWidth: true })}
          </div>
        </section>
      </div>
    `;
        this.shadowRoot.querySelectorAll('[data-mounted-control="entity"]').forEach((host) => {
          this._mountEntityPicker(host);
        });
        this._ensureEditorControlsReady();
        window.NodaliaUtils?.clampEditorDialogScroll?.(this);
      }
    }
    _lazyNodaliaNewsCardEditor = NodaliaNewsCardEditor;
    return NodaliaNewsCardEditor;
  }

  // src/cards/news/index.ts
  window.NodaliaUtils.defineLazyCustomElement(CARD_TAG, loadNodaliaNewsCard, { editorTag: EDITOR_TAG });
  window.NodaliaUtils.defineLazyCustomElement(EDITOR_TAG, loadNodaliaNewsCardEditor);
  window.NodaliaUtils?.registerCustomCard?.({
    type: CARD_TAG,
    name: "Nodalia News Card",
    description: "Editorial newspaper-style news card for Home Assistant dashboards.",
    preview: true,
    documentationURL: "https://github.com/danielmigueltejedor/nodalia-cards/blob/main/docs/cards/news-card.md"
  });
  var publicApi = {
    CARD_TAG,
    EDITOR_TAG,
    CARD_VERSION,
    DEFAULT_CONFIG,
    normalizeConfig,
    normalizeNewsItem,
    resolveSourceEntries,
    collectNormalizedItems,
    applyNewsFilters,
    getNewsItemsForConfig,
    isSafeHttpUrl,
    parsePublishedMs,
    parseHideOlderThanMs,
    buildNewsRenderStamp,
    coerceNewsAttributeList,
    extractRawItemsFromState,
    getNewsSourceHealth,
    mergeNewsItemHistory,
    restoreNewsHistoryItem,
    getNewsHistoryStorageKey,
    encodeCompactNewsHistoryEntry,
    decodeCompactNewsHistoryEntry,
    parseNewsHistoryFromHelperState,
    fitNewsHistoryPayloadToLimit,
    loadNewsHistoryFromHelper,
    writeNewsHistoryToHelper
  };
  window.__NODALIA_NEWS__ = publicApi;
})();
