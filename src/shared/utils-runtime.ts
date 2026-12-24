import { normalizeCardLayoutWrapper } from "./card-layout-notifier";
import { sanitizeCssText } from "./css-sanitize";
import emptyStateStyles from "./utils-empty-state.css";
import cardFocusStyles from "./card-focus.css";
import {compactConfig as compactConfigValue} from "./config-values";
import reducedMotionStyles from "./utils-reduced-motion.css";
import engineBannerStyles from "./utils-engine-banner.css";
type ShadowListener={type:string;listener:EventListener;options:boolean|AddEventListenerOptions|undefined};
interface UtilsHost extends HTMLElement {
  _nodaliaZoneTap?:{zone:string;at:number;timer?:number}|null;
  _nodaliaDeferTimers?:Set<number>;
  _nodaliaShadowListenerGroups?:Map<string,{root:ShadowRoot;listeners:ShadowListener[]}>;
  _nodaliaEditorDialogClampFrame?:number;
  _nodaliaEditorDialogLayoutFrame?:number;
  _nodaliaEditorDialogLayoutPane?:HTMLElement|null;
  _nodaliaEditorDialogLayoutRelease?:(()=>void)|null;
}
type PickerCallbacks={onShadowInput:EventListener|undefined;onShadowValueChanged:EventListener|undefined};
type ModalFocusState={dialog:HTMLElement;onKeyDown:EventListener;previousFocus:HTMLElement|null;restoreFocus:(()=>void)|null;focusTimer:number};
import type {HomeAssistant} from "../core/types/home-assistant";
import type {NodaliaUtilsApi,CssStyleDefaults,SanitizedCssStyles,EditorFocusState,EditorRadiusOptions,CardActionFieldKeys} from "../core/types/nodalia-utils";
/**
 * Shared helpers for Nodalia cards (deep equality, config stripping, editor mounts).
 * Loaded early in nodalia-cards.js bundle; exposed as window.NodaliaUtils.
 */
(function initNodaliaUtils() {
  const REQUIRED_API_KEYS = [
    "isObject",
    "deepClone",
    "deepEqual",
    "mergeDeep",
    "compactConfig",
    "shouldUseCompactCardLayout",
    "resolveCompactLayoutParentWidth",
    "shouldShowCompactCardTitle",
    "getByPath",
    "clamp",
    "escapeHtml",
    "escapeSelectorValue",
    "fireEvent",
    "normalizeTextKey",
    "stripEqualToDefaults",
    "editorStatesSignature",
    "editorFilteredStatesSignature",
    "editorSortLocale",
    "sanitizeActionUrl",
    "sanitizeCssValue",
    "sanitizeStyleTree",
    "mountEntityPickerHost",
    "mountIconPickerHost",
    "postHomeAssistantWebhook",
    "warnStrictServiceDenied",
    "registerCustomCard",
    "defineLazyCustomElement",
    "findStubEntityIds",
    "createEntitySuggestion",
    "renderEditorChipBorderRadiusHtml",
    "renderEditorCardBorderRadiusHtml",
    "bindHostPointerHoldGesture",
    "installPointerFocusRingGuard",
    "isKeyboardActivationEvent",
    "bindModalFocus",
    "releaseModalFocus",
    "cancelCardZoneTap",
    "scheduleCardZoneTap",
    "isNodaliaSliderChromeHit",
    "renderLovelaceEntityGuardCardHtml",
    "renderLovelaceEntityGuardForEntities",
    "renderEditorCollapsibleToggleHtml",
    "renderEditorCollapsibleSectionHeaderHtml",
    "getEntityFriendlyName",
    "applyDefaultConfigNameFromEntity",
    "coerceCardTapAction",
    "applyCardTapActionField",
    "invokeHomeAssistantService",
    "renderCardEmptyStateDocument",
    "bindEditorDialogLayoutFix",
    "releaseEditorDialogLayoutFix",
    "clampEditorDialogScroll",
    "enhanceEditorSections",
    "renderReducedMotionStyles",
    "captureEditorFocusState",
    "restoreEditorFocusState",
    "bindShadowListeners",
    "releaseShadowListeners",
  ];
  const existing = typeof window !== "undefined" ? window.NodaliaUtils : null;
  if (
    existing && isObject(existing) &&
    REQUIRED_API_KEYS.every(key => typeof existing[key] === "function")
  ) {
    return;
  }

  function isObject(value:unknown):value is Record<string,unknown> {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function sanitizeCssValue(value:unknown, fallback = "") {
    return sanitizeCssText(value, fallback);
  }

  function sanitizeStyleTree<T extends CssStyleDefaults>(candidate:unknown,fallback:T):SanitizedCssStyles<T>;
  function sanitizeStyleTree(candidate:unknown,fallback:unknown):unknown;
  function sanitizeStyleTree(candidate:unknown, fallback:unknown):unknown {
    if (isObject(fallback)) {
      const source = isObject(candidate) ? candidate : {};
      const result:Record<string,unknown> = {};
      Object.keys(fallback).forEach(key => {
        defineOwnValue(result,key,sanitizeStyleTree(source[key],fallback[key]));
      });
      return result;
    }
    if (Array.isArray(fallback)) {
      return deepClone(Array.isArray(candidate) ? candidate : fallback);
    }
    if (typeof fallback === "string") {
      return sanitizeCssValue(candidate, fallback);
    }
    if (typeof fallback === "number") {
      const numeric = Number(candidate);
      return Number.isFinite(numeric) ? numeric : fallback;
    }
    if (typeof fallback === "boolean") {
      return typeof candidate === "boolean" ? candidate : fallback;
    }
    return deepClone(fallback);
  }

  function isUnsafeConfigPathKey(key:PropertyKey) {
    return key === "__proto__" || key === "constructor" || key === "prototype";
  }

  function defineOwnValue(target:object, key:string, value:unknown) {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: true,
      value,
      writable: true,
    });
  }

  function pathValue(target:unknown,key:string):unknown {
    if(isObject(target)) return target[key];
    if(Array.isArray(target)) return Reflect.get(target,key);
    return undefined;
  }

  function setByPath(target:unknown, path:string, value:unknown) {
    const parts=String(path||"").split(".");
    if(parts.some((part) => isUnsafeConfigPathKey(part))||(!isObject(target)&&!Array.isArray(target))) return;
    let cursor:object=target;
    for(let index=0;index<parts.length-1;index++) {
      const key=parts[index],nextKey=parts[index+1];
      if(key===undefined || nextKey===undefined) return;
      const current=Object.prototype.hasOwnProperty.call(cursor,key)?pathValue(cursor,key):undefined;
      if(!isObject(current)&&!Array.isArray(current)) defineOwnValue(cursor,key,/^\d+$/.test(nextKey)?[]:{});
      const child=pathValue(cursor,key);
      if(!isObject(child)&&!Array.isArray(child)) return;
      cursor=child;
    }
    const key=parts[parts.length-1];
    if(key!==undefined) defineOwnValue(cursor,key,value);
  }

  function deleteByPath(target:unknown,path:string) {
    const parts=String(path||"").split(".");
    if(parts.some((part) => isUnsafeConfigPathKey(part))||(!isObject(target)&&!Array.isArray(target))) return;
    let cursor:object=target;
    for(let index=0;index<parts.length-1;index++) {
      const key=parts[index];if(key===undefined) return;
      const current=Object.prototype.hasOwnProperty.call(cursor,key)?pathValue(cursor,key):undefined;
      if(!isObject(current)&&!Array.isArray(current)) return;
      cursor=current;
    }
    const key=parts[parts.length-1];
    if(key!==undefined && Object.prototype.hasOwnProperty.call(cursor,key)) Reflect.deleteProperty(cursor,key);
  }

  function deepClone(value:unknown):unknown {
    if (value === undefined) {
      return undefined;
    }
    return JSON.parse(JSON.stringify(value));
  }

  function deepEqual(a:unknown, b:unknown):boolean {
    if (Object.is(a, b)) {
      return true;
    }
    if (a == null || b == null) {
      return a === b;
    }
    if (typeof a !== typeof b) {
      return false;
    }
    if (typeof a !== "object") {
      return false;
    }
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || a.length !== b.length) {
        return false;
      }
      return a.every((value, index) => deepEqual(value, b[index]));
    }
    if (Array.isArray(b)) {
      return false;
    }
    if(!isObject(a) || !isObject(b)) return false;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) {
      return false;
    }
    return keysA.every(key => Object.prototype.hasOwnProperty.call(b, key) && deepEqual(a[key], b[key]));
  }

  /**
   * Recursively merges plain objects while replacing arrays and cloning every
   * inherited value. This is the canonical configuration merge used by cards.
   */
  function mergeDeep(base:Record<string,unknown>,override?:unknown):Record<string,unknown>;
  function mergeDeep(base:unknown,override?:unknown):unknown;
  function mergeDeep(base:unknown, override:unknown):unknown {
    if (Array.isArray(base)) {
      return Array.isArray(override) ? deepClone(override) : deepClone(base);
    }
    if (!isObject(base)) {
      return override === undefined ? deepClone(base) : deepClone(override);
    }

    const source = isObject(override) ? override : {};
    const result:Record<string,unknown> = {};
    const keys = new Set([...Object.keys(base), ...Object.keys(source)]);
    keys.forEach(key => {
      if (isUnsafeConfigPathKey(key)) {
        return;
      }
      const baseValue = base[key];
      const overrideValue = source[key];
      if (overrideValue === undefined) {
        result[key] = deepClone(baseValue);
      } else if (isObject(baseValue) && isObject(overrideValue)) {
        result[key] = mergeDeep(baseValue, overrideValue);
      } else {
        result[key] = deepClone(overrideValue);
      }
    });
    return result;
  }

  /** Removes empty editor values without mutating the input configuration. */
  function compactConfig(value:Record<string,unknown>):Record<string,unknown>;
  function compactConfig(value:readonly unknown[]):unknown[];
  function compactConfig(value:unknown):unknown;
  function compactConfig(value:unknown):unknown {
    return compactConfigValue(value);
  }

  function getByPath(target:unknown, path:string):unknown {
    const parts = String(path || "").split(".");
    if (parts.some((part) => isUnsafeConfigPathKey(part))) {
      return undefined;
    }
    let cursor = target;
    for (const key of parts) {
      if (!key || (!isObject(cursor) && !Array.isArray(cursor))) {
        return undefined;
      }
      cursor = pathValue(cursor,key);
    }
    return cursor;
  }

  function clamp(value:number, min:number, max:number) {
    return Math.min(Math.max(value, min), max);
  }

  /**
   * 4/6-col tiles and phone-width cards stay compact.
   * Desktop half-columns often measure 500–700px for the same YAML columns,
   * so width alone is not enough — also treat "share of parent row" as a tile.
   */
  const COMPACT_CARD_MAX_WIDTH = 640;
  const COMPACT_CARD_MAX_COLUMNS = 6;
  const COMPACT_CARD_TILE_PARENT_RATIO = 0.62;

  /** `parentWidth` may be a function: measuring the parent forces layout, so it is read only when the decision needs it. */
  function shouldUseCompactCardLayout({ mode, width, gridColumns, parentWidth }:{mode?:unknown;width?:unknown;gridColumns?:unknown;parentWidth?:unknown} = {}) {
    const compactMode = String(mode || "auto").trim().toLowerCase();
    if (compactMode === "always" || compactMode === "true") {
      return true;
    }
    if (compactMode === "never" || compactMode === "false") {
      return false;
    }

    const columns = Number(gridColumns);
    if (Number.isFinite(columns) && columns > 0 && columns <= COMPACT_CARD_MAX_COLUMNS) {
      return true;
    }

    const measured = Number(width);
    // Prefer configured half-width spans before raw width — a transient 0px
    // measure must not flip half-column tiles out of compact density.
    if (Number.isFinite(measured) && measured > 0 && measured < COMPACT_CARD_MAX_WIDTH) {
      return true;
    }

    if (Number.isFinite(measured) && measured > 0 && measured < 900) {
      const parent = Number(typeof parentWidth === "function" ? parentWidth() : parentWidth);
      if (Number.isFinite(parent) && parent > measured && measured / parent <= COMPACT_CARD_TILE_PARENT_RATIO) {
        return true;
      }
    }

    return false;
  }

  /** Best-effort parent row width for section/grid tiles (desktop half-columns). */
  function resolveCompactLayoutParentWidth(host:UtilsHost) {
    if (!host || typeof host !== "object") {
      return 0;
    }
    const candidates = [
      host.parentElement,
      typeof host.closest === "function"
        ? host.closest("hui-card, hui-grid-section, hui-section, .card, .column")
        : null,
      host.offsetParent && typeof host.offsetParent === "object" ? host.offsetParent : null,
    ];
    for (const node of candidates) {
      const width = Math.round(Number(node?.clientWidth) || 0);
      if (width > 0) {
        return width;
      }
    }
    return 0;
  }

  /** Compact tiles always keep the entity name; only secondary chrome is trimmed. */
  function shouldShowCompactCardTitle(_options:Record<string,unknown> = {}) {
    return true;
  }

  function escapeHtml(value:unknown) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function escapeSelectorValue(value:unknown) {
    return String(value ?? "").replaceAll("\\", "\\\\").replaceAll('"', '\\"');
  }

  function fireEvent(node:EventTarget, type:string, detail?:unknown, options:CustomEventInit = {}) {
    const event = new CustomEvent(type, {
      bubbles: options.bubbles ?? true,
      cancelable: Boolean(options.cancelable),
      composed: options.composed ?? true,
      detail,
    });
    node.dispatchEvent(event);
    return event;
  }

  function trimEdgeUnderscores(value: string) {
    let start = 0;
    let end = value.length;
    while (start < end && value.charCodeAt(start) === 95) start += 1;
    while (end > start && value.charCodeAt(end - 1) === 95) end -= 1;
    return value.slice(start, end);
  }

  function computeTextKey(text:string) {
    return trimEdgeUnderscores(text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_"));
  }

  /** Entity ids, state values and keys repeat on every HA update; remember their keys. */
  const TEXT_KEY_CACHE_LIMIT = 4096;
  const TEXT_KEY_MAX_LENGTH = 160;
  const textKeyCache = new Map<string, string>();

  function normalizeTextKey(value:unknown) {
    const text = typeof value === "string" ? value : String(value ?? "");
    if (text.length > TEXT_KEY_MAX_LENGTH) return computeTextKey(text);
    const cached = textKeyCache.get(text);
    if (cached !== undefined) return cached;
    const key = computeTextKey(text);
    if (textKeyCache.size >= TEXT_KEY_CACHE_LIMIT) textKeyCache.clear();
    textKeyCache.set(text, key);
    return key;
  }

  function stripEqualToDefaults(config:unknown, defaults:unknown):unknown {
    if (defaults === undefined || defaults === null) {
      return deepClone(config);
    }
    if (config === undefined || config === null) {
      return undefined;
    }
    if (Array.isArray(config)) {
      return deepEqual(config, defaults) ? undefined : deepClone(config);
    }
    if (isObject(config) && isObject(defaults)) {
      const out:Record<string,unknown> = {};
      for (const key of Object.keys(config)) {
        if(isUnsafeConfigPathKey(key)) continue;
        const cv = config[key];
        const dv = defaults[key];
        if (!(key in defaults)) {
          out[key] = deepClone(cv);
          continue;
        }
        if (deepEqual(cv, dv)) {
          continue;
        }
        if (isObject(cv) && !Array.isArray(cv) && isObject(dv) && !Array.isArray(dv)) {
          const stripped = stripEqualToDefaults(cv, dv);
          if (stripped !== undefined) {
            out[key] = stripped;
          }
        } else {
          out[key] = deepClone(cv);
        }
      }
      return Object.keys(out).length ? out : undefined;
    }
    return deepEqual(config, defaults) ? undefined : config;
  }

  /**
   * Signature for entities matching predicate(entityId): id + friendly_name + icon per row,
   * so picker labels update when attributes change. Same locale prefix as editorStatesSignature.
   */
  function editorFilteredStatesSignature(hass:HomeAssistant|null|undefined, language:string|undefined, predicate:(id:string)=>boolean) {
    const states = hass?.states || {};
    const ids = [];
    for (const id of Object.keys(states)) {
      if (!predicate(id)) {
        continue;
      }
      ids.push(id);
    }
    ids.sort((left, right) => left.localeCompare(right, "en"));

    const rows = new Array(ids.length);
    for (let index = 0; index < ids.length; index += 1) {
      const id = ids[index];
      if(id===undefined) continue;
      const state = states[id];
      rows[index] = `${id}:${String(state?.attributes?.friendly_name ?? "")}:${String(state?.attributes?.icon ?? "")}`;
    }

    const tag =
      typeof window !== "undefined" && window.NodaliaI18n?.localeTag && window.NodaliaI18n?.resolveLanguage && typeof hass !== "undefined"
        ? window.NodaliaI18n.localeTag(window.NodaliaI18n.resolveLanguage(hass, language))
        : "";
    return `${tag}|${rows.join("|")}`;
  }

  /**
   * Full hass.states signature: every entity as id + friendly_name + icon (sorted by id),
   * plus locale tag — same shape as editorFilteredStatesSignature. Editors that list entities
   * re-render when labels or icons change, not only when the entity count changes.
   */
  function editorStatesSignature(hass:HomeAssistant|null|undefined, language:string|undefined) {
    return editorFilteredStatesSignature(hass, language, () => true);
  }

  /**
   * BCP-47 locale for `String.prototype.localeCompare` in editors and entity-id tie-break sorts,
   * aligned with `resolveLanguage` / card `language` the same way as `editorFilteredStatesSignature`.
   */
  function editorSortLocale(hass:HomeAssistant|null|undefined, language:string|undefined) {
    if (typeof window !== "undefined" && window.NodaliaI18n?.resolveLanguage && window.NodaliaI18n?.localeTag) {
      return window.NodaliaI18n.localeTag(window.NodaliaI18n.resolveLanguage(hass, language ?? "auto"));
    }
    const raw = hass?.locale?.language || hass?.selectedLanguage || hass?.language;
    const s = String(raw || "").trim();
    return s || "en";
  }

  /**
   * Accepts either the webhook id (`my_hook`) or a pasted `/api/webhook/...` path / full URL.
   */
  function normalizeHomeAssistantWebhookId(webhookId:unknown) {
    const raw = String(webhookId ?? "").trim();
    if (!raw) {
      return "";
    }
    if (/^https?:\/\//i.test(raw)) {
      try {
        const u = new URL(raw);
        const m = /\/api\/webhook\/([^/]+)/.exec(u.pathname);
        return m ? decodeURIComponent(m[1]??"") : "";
      } catch (_err) {
        return "";
      }
    }
    const pathSeg = raw.match(/(?:^|\/)api\/webhook\/([^/?#]+)/i);
    if (pathSeg) {
      try {
        return decodeURIComponent(pathSeg[1]??"");
      } catch (_err) {
        return "";
      }
    }
    return raw;
  }

  /**
   * POST JSON to the Home Assistant webhook endpoint `/api/webhook/<webhook_id>`.
   * Does not rely on the signed-in user's permission to call `input_text.set_value`;
   * an automation triggered by the webhook runs with normal HA privileges.
   *
   * From Lovelace, prefer the authenticated WebSocket command `webhook/handle` when
   * `hass.callWS` is available — it reliably triggers automations even when HTTP POST
   * would return 200 without firing (e.g. `local_only` webhooks via remote/Nabu Casa).
   * Falls back to same-origin POST, then `hass.auth.fetchWithAuth`.
   */
  function postHomeAssistantWebhookViaWebSocket(hass:HomeAssistant|null|undefined, webhookId:unknown, payloadJson:string) {
    if (typeof hass?.callWS !== "function") {
      return Promise.resolve(false);
    }

    return Promise.resolve(
      hass.callWS({
        type: "webhook/handle",
        webhook_id: webhookId,
        method: "POST",
        body: payloadJson,
        headers: { "Content-Type": "application/json" },
      }),
    ).then(
      result => {
        const status = Number(isObject(result)?result.status:undefined);
        if (Number.isFinite(status)) {
          return status >= 200 && status < 300;
        }
        return result != null;
      },
      () => false,
    );
  }

  function postHomeAssistantWebhook(webhookId:unknown, body:unknown, hass:HomeAssistant|null|undefined) {
    const id = normalizeHomeAssistantWebhookId(webhookId);
    if (!id) {
      return Promise.resolve(false);
    }
    const payload = body && typeof body === "object" ? body : {};
    const path = `/api/webhook/${encodeURIComponent(id)}`;
    const payloadJson = JSON.stringify(payload);

    const postSameOrigin = () => {
      if (typeof fetch !== "function") {
        return Promise.resolve(false);
      }
      const origin = typeof window !== "undefined" && window.location ? window.location.origin : "";
      if (!origin) {
        return Promise.resolve(false);
      }
      return fetch(`${origin}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payloadJson,
        credentials: "same-origin",
      }).then(
        res => res.ok,
        () => false,
      );
    };

    const postViaAuthFetch = () => {
      const authFetch = hass?.auth?.fetchWithAuth;
      if (typeof authFetch !== "function") {
        return postSameOrigin();
      }
      return authFetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payloadJson,
      }).then(
        res => (res.ok ? true : postSameOrigin()),
        () => postSameOrigin(),
      );
    };

    const postViaHttp = () => postSameOrigin().then(ok => (ok ? true : postViaAuthFetch()));

    if (hass && typeof hass.callWS === "function") {
      return postHomeAssistantWebhookViaWebSocket(hass, id, payloadJson).then(
        ok => (ok ? true : postViaHttp()),
      );
    }

    return postViaHttp();
  }

  /**
   * Log once per blocked `domain.service` when `security.strict_service_actions` denylists user actions.
   */
  function warnStrictServiceDenied(cardLabel:string, serviceValue:unknown) {
    const service = String(serviceValue || "").trim();
    if (!service) {
      return;
    }
    if (typeof console === "undefined" || typeof console.warn !== "function") {
      return;
    }
    console.warn(
      `${String(cardLabel || "Nodalia card")}: service blocked by strict_service_actions — not listed under security.allowed_services or security.allowed_service_domains: ${service}`,
    );
  }

  function getEntityFriendlyName(hass:HomeAssistant|null|undefined, entityId:unknown) {
    const id = String(entityId || "").trim();
    if (!id || !hass?.states?.[id]) {
      return "";
    }
    return String(hass.states[id].attributes?.friendly_name || "").trim();
  }

  /**
   * When `name` is empty (or still matches the previous entity id/label), copy the entity friendly name.
   */
  function applyDefaultConfigNameFromEntity(config:Record<string,unknown>, hass:HomeAssistant|null|undefined, options:{previousEntity?:string} = {}) {
    if (!config || !isObject(config)) {
      return config;
    }
    const entityId = String(config.entity || "").trim();
    if (!entityId || !hass?.states?.[entityId]) {
      return config;
    }
    const fallback = getEntityFriendlyName(hass, entityId) || entityId;
    const currentName = String(config.name ?? "").trim();
    const previousEntity = String(options.previousEntity ?? "").trim();
    const previousFriendly = previousEntity
      ? (getEntityFriendlyName(hass, previousEntity) || previousEntity)
      : "";
    const shouldApply =
      !currentName
      || (previousEntity && (currentName === previousEntity || currentName === previousFriendly));
    if (shouldApply) {
      config.name = fallback;
    }
    return config;
  }

  function dedupeCustomCardsArray(cards:unknown) {
    if (!Array.isArray(cards)) {
      return [];
    }
    const seen = new Set<string>();
    for (let index = cards.length - 1; index >= 0; index -= 1) {
      const type = String(cards[index]?.type || "").trim();
      if (!type) {
        continue;
      }
      if (seen.has(type)) {
        cards.splice(index, 1);
        continue;
      }
      seen.add(type);
    }
    return cards;
  }

  function ensureCustomCardsDeduped() {
    if (typeof window === "undefined") {
      return null;
    }
    window.customCards = dedupeCustomCardsArray(window.customCards || []);
    return window.customCards;
  }

  function normalizeEntityDomains(domains:unknown) {
    return (Array.isArray(domains) ? domains : [domains])
      .map(domain => String(domain || "").trim().toLowerCase())
      .filter(Boolean);
  }

  function entityMatchesDomains(entityId:unknown, domains:unknown = []) {
    const normalizedId = String(entityId || "").trim();
    const normalizedDomains = normalizeEntityDomains(domains);
    if (!normalizedId || !normalizedId.includes(".")) {
      return false;
    }
    return !normalizedDomains.length
      || normalizedDomains.includes(normalizedId.slice(0, normalizedId.indexOf(".")).toLowerCase());
  }

  /**
   * Finds entities for Lovelace stub creation, preferring the entities explicitly selected by
   * the user, then Home Assistant's fallback selection, and finally the available state list.
   */
  function findStubEntityIds(
    hass:HomeAssistant|null|undefined,
    entities:unknown = [],
    entitiesFallback:unknown = [],
    domains:unknown = [],
    limit:number = 1,
  ) {
    const states = hass?.states || {};
    const maxItems = Math.max(0, Number(limit) || 0);
    if (!maxItems) {
      return [];
    }
    const selected = Array.isArray(entities) ? entities : [];
    const fallback = Array.isArray(entitiesFallback) ? entitiesFallback : [];
    const candidates = [...selected, ...fallback, ...Object.keys(states)];
    const result = [];
    const seen = new Set<string>();
    for (const candidate of candidates) {
      const entityId = String(candidate || "").trim();
      if (
        seen.has(entityId)
        || !Object.prototype.hasOwnProperty.call(states, entityId)
        || !entityMatchesDomains(entityId, domains)
      ) {
        continue;
      }
      seen.add(entityId);
      result.push(entityId);
      if (result.length >= maxItems) {
        break;
      }
    }
    return result;
  }

  /**
   * Builds the shape expected by Home Assistant's entity-first card selector (2026.8+).
   * Returning `null` tells Home Assistant that the card is not applicable to that entity.
   */
  function createEntitySuggestion(cardType:string, hass:HomeAssistant, entityId:string, options:Parameters<NodaliaUtilsApi["createEntitySuggestion"]>[3] = {}) {
    const type = String(cardType || "").trim();
    const normalizedId = String(entityId || "").trim();
    if (
      !type
      || !Object.prototype.hasOwnProperty.call(hass?.states || {}, normalizedId)
      || !entityMatchesDomains(normalizedId, options.domains)
      || (typeof options.isSupported === "function" && !options.isSupported(hass, normalizedId))
    ) {
      return null;
    }
    const suggestedConfig = typeof options.buildConfig === "function"
      ? options.buildConfig(hass, normalizedId)
      : { entity: normalizedId };
    if (!suggestedConfig || typeof suggestedConfig !== "object" || Array.isArray(suggestedConfig)) {
      return null;
    }
    const suggestion:{config:Record<string,unknown>;label?:string} = {
      config: {
        ...suggestedConfig,
        type: `custom:${type}`,
      },
    };
    const label = String(options.label || "").trim();
    if (label) {
      suggestion.label = label;
    }
    return suggestion;
  }

  /**
   * Registers one Lovelace custom card entry, replacing any prior entry with the same `type`.
   * Uses normal array `push` (no monkey-patch on `window.customCards`) so we stay compatible with
   * other front-end code that may also touch the shared array.
   */
  function registerCustomCard(metadata:unknown) {
    if (typeof window === "undefined" || !isObject(metadata)) {
      return;
    }
    const cards = ensureCustomCardsDeduped();
    if (!cards) {
      return;
    }
    const type = String(metadata.type || "").trim();
    if (type) {
      for (let index = cards.length - 1; index >= 0; index -= 1) {
        if (String(cards[index]?.type || "").trim() === type) {
          cards.splice(index, 1);
        }
      }
    }
    const entry:Record<string,unknown> = { ...metadata, type };
    if (
      typeof entry.getEntitySuggestion !== "function"
      && type
      && typeof window.customElements?.get === "function"
    ) {
      const cardClass = window.customElements.get(type);
      if (cardClass && "getEntitySuggestion" in cardClass && typeof cardClass.getEntitySuggestion === "function") {
        const suggestion=cardClass.getEntitySuggestion;
        entry.getEntitySuggestion = (hass:HomeAssistant, entityId:string) => {const result:unknown=Reflect.apply(suggestion,cardClass,[hass,entityId]);return result;};
      }
    }
    cards.push(entry);
  }

  /**
   * Register a tiny host now and compile the real HTMLElement class on first use.
   * Unused card types stay nested functions so old phones skip their parse/compile cost.
   */
  function defineLazyCustomElement(tag:string, loadClass:()=>CustomElementConstructor, options:{editorTag?:string} = {}) {
    if (typeof customElements === "undefined" || !tag || typeof loadClass !== "function") {
      return;
    }
    if (customElements.get(tag)) {
      return;
    }

    const wrapperReleases = new WeakMap<HTMLElement, () => void>();
    let realClass:CustomElementConstructor|null = null;
    const getReal = () => {
      if (!realClass) {
        realClass = loadClass();
        if (options.editorTag && realClass.prototype) {
          const proto = realClass.prototype as Record<string, unknown>;
          if (!proto.__nodaliaFontHooked && typeof proto.setConfig === "function") {
            const origSetConfig = proto.setConfig as (this: HTMLElement, config: unknown) => unknown;
            proto.__nodaliaFontHooked = true;
            proto.setConfig = function nodaliaSetConfigWithFont(this: HTMLElement, config: unknown) {
              applyCardFontFamily(this, config);
              return origSetConfig.call(this, config);
            };
          }
        }
      }
      return realClass;
    };

    /**
     * Custom element definitions capture lifecycle callbacks from the registered
     * class at `define()` time. After `Object.setPrototypeOf(this, Real.prototype)`,
     * Safari (and the HTML CE algorithm) still invoke those captured Host stubs —
     * so they must forward into the real class methods or click/hold listeners never
     * attach and overlays / more-info never open.
     */
    function forwardLifecycle(name:string) {
      Object.defineProperty(NodaliaLazyHost.prototype, name, {
        configurable: true,
        enumerable: false,
        writable: true,
        value: function nodaliaLazyLifecycleForward(this:HTMLElement,...args:unknown[]) {
          if (options.editorTag && name === "connectedCallback") {
            wrapperReleases.get(this)?.();
            wrapperReleases.set(this, normalizeCardLayoutWrapper(this));
          } else if (name === "disconnectedCallback") {
            wrapperReleases.get(this)?.();
            wrapperReleases.delete(this);
          }
          const Real = getReal();
          const prototype:unknown=Real.prototype;
          const fn = isObject(prototype)?prototype[name]:undefined;
          if (typeof fn === "function") {
            const result:unknown=Reflect.apply(fn,this,args);return result;
          }
          return undefined;
        },
      });
    }

    class NodaliaLazyHost extends HTMLElement {
      declare _nodaliaConstruct?:()=>void;
      constructor() {
        super();
        const Real = getReal();
        Object.setPrototypeOf(this, Real.prototype);
        if (typeof this._nodaliaConstruct === "function") {
          this._nodaliaConstruct();
        }
      }
    }

    for (const name of [
      "connectedCallback",
      "disconnectedCallback",
      "adoptedCallback",
      "attributeChangedCallback",
    ]) {
      forwardLifecycle(name);
    }

    Object.defineProperty(NodaliaLazyHost, "observedAttributes", {
      configurable: true,
      get() {
        const Real = getReal();
        return "observedAttributes" in Real && Array.isArray(Real.observedAttributes) ? Real.observedAttributes : [];
      },
    });

    const editorTag = String(options.editorTag || "").trim();
    Object.defineProperty(NodaliaLazyHost, "getConfigElement", {
      configurable: true,
      value: async function getConfigElement() {
        if (editorTag) {
          return document.createElement(editorTag);
        }
        const Real = getReal();
        if ("getConfigElement" in Real && typeof Real.getConfigElement === "function") {
          const result:unknown=Reflect.apply(Real.getConfigElement,Real,[]);return result;
        }
        return undefined;
      },
    });
    for (const name of ["getStubConfig", "getEntitySuggestion"]) {
      Object.defineProperty(NodaliaLazyHost, name, {
        configurable: true,
        value: function lazyStaticForward(...args:unknown[]) {
          const Real = getReal();
          const fn:unknown = name in Real ? Reflect.get(Real,name) : undefined;
          const result:unknown=typeof fn === "function" ? Reflect.apply(fn,Real,args) : undefined;return result;
        },
      });
    }

    customElements.define(tag, NodaliaLazyHost);
  }

  /**
   * Normalize and validate user-provided action URLs.
   * Allows http/https and same-origin relative paths by default.
   */
  function sanitizeActionUrl(value:unknown, options:{allowRelative?:boolean;allowHash?:boolean} = {}) {
    const raw = String(value ?? "").trim();
    if (
      !raw
      || raw.startsWith("//")
      || raw.startsWith("/\\")
      || raw.startsWith("\\")
      || Array.from(raw).some(char => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)
    ) {
      return "";
    }
    const allowRelative = options.allowRelative !== false;
    const allowHash = options.allowHash === true;
    if (allowHash && raw.startsWith("#")) {
      return raw;
    }
    if (allowRelative && (/^\/(?![/\\])/.test(raw) || raw.startsWith("./") || raw.startsWith("../"))) {
      return raw;
    }
    try {
      const base =
        typeof window !== "undefined" && window.location
          ? window.location.origin
          : "https://example.invalid";
      const parsed = new URL(raw, base);
      const protocol = String(parsed.protocol || "").toLowerCase();
      if (protocol !== "http:" && protocol !== "https:") {
        return "";
      }
      if (allowRelative && typeof window !== "undefined" && window.location && parsed.origin === window.location.origin) {
        return `${parsed.pathname}${parsed.search}${parsed.hash}`;
      }
      return parsed.toString();
    } catch (_error) {
      return "";
    }
  }

  function copyDatasetExcept(control:HTMLElement, host:UtilsHost, skipKeys:string[]) {
    const skip = new Set(skipKeys || []);
    Object.entries(host.dataset || {}).forEach(([key, value]) => {
      if (skip.has(key)) {
        return;
      }
      control.dataset[key] = value;
    });
  }

  /** Latest callbacks for reused picker controls (listeners call into this). */
  const pickerCallbackState = new WeakMap<EventTarget,PickerCallbacks>();
  const pickerControlsWithListeners = new WeakSet();

  function dispatchPickerChange(ev:Event) {
    const control = ev.currentTarget;
    if(!control) return;
    const s = pickerCallbackState.get(control);
    if (s && typeof s.onShadowInput === "function") {
      s.onShadowInput(ev);
    }
  }

  function dispatchPickerValueChanged(ev:Event) {
    const control = ev.currentTarget;
    if(!control) return;
    const s = pickerCallbackState.get(control);
    if (!s) {
      return;
    }
    const fn = s.onShadowValueChanged || s.onShadowInput;
    if (typeof fn === "function") {
      fn(ev);
    }
  }

  /**
   * Mount or update ha-entity-picker / ha-selector / text input without recreating each render.
   */
  function mountEntityPickerHost(host:UtilsHost, options:NonNullable<Parameters<NonNullable<NodaliaUtilsApi["mountEntityPickerHost"]>>[1]>) {
    if (!(host instanceof HTMLElement)) {
      return;
    }

    const hass = options.hass;
    const field = options.field || host.dataset.field || "entity";
    const nextValue = options.value !== undefined ? String(options.value) : String(host.dataset.value || "");
    const placeholder =
      options.placeholder !== undefined ? String(options.placeholder) : String(host.dataset.placeholder || "");
    const onShadowInput = options.onShadowInput;
    const onShadowValueChanged = options.onShadowValueChanged;
    const copyDatasetFromHost = options.copyDatasetFromHost !== false;

    const usePicker = typeof customElements !== "undefined" && customElements.get("ha-entity-picker");
    const useSelector = typeof customElements !== "undefined" && customElements.get("ha-selector");

    let desired = "input";
    if (usePicker) {
      desired = "picker";
    } else if (useSelector) {
      desired = "selector";
    }

    let control:HTMLElement|null = host.firstElementChild instanceof HTMLElement?host.firstElementChild:null;
    const tag = control?.tagName || "";
    const matches =
      control &&
      ((desired === "picker" && tag === "HA-ENTITY-PICKER")
        || (desired === "selector" && tag === "HA-SELECTOR")
        || (desired === "input" && tag === "INPUT"));

    if (!matches) {
      host.replaceChildren();
      if (usePicker) {
        control = document.createElement("ha-entity-picker");
        Object.assign(control,{allowCustomEntity:true});
      } else if (useSelector) {
        control = document.createElement("ha-selector");
        Object.assign(control,{selector:{entity:{}}});
      } else {
        control = document.createElement("input");
        Object.assign(control,{type:"text"});
      }

      control.dataset.field = field;
      if (copyDatasetFromHost) {
        copyDatasetExcept(control, host, ["mountedControl", "value", "placeholder", "field"]);
      }

      if ("hass" in control) {
        control.hass = hass;
      }
      if ("value" in control) {
        control.value = nextValue;
      }
      if (placeholder && "placeholder" in control) {
        control.placeholder = placeholder;
      }

      pickerCallbackState.set(control, { onShadowInput, onShadowValueChanged });
      if (!pickerControlsWithListeners.has(control)) {
        pickerControlsWithListeners.add(control);
        if (control.tagName === "INPUT") {
          control.addEventListener("change", dispatchPickerChange);
        } else {
          control.addEventListener("value-changed", dispatchPickerValueChanged);
        }
      }

      host.appendChild(control);
      return;
    }

    if(!control) return;
    control.dataset.field = field;
    control.dataset.value = nextValue;
    if(!control) return;
    pickerCallbackState.set(control, { onShadowInput, onShadowValueChanged });
    if ("hass" in control) {
      control.hass = hass;
    }
    if (placeholder && "placeholder" in control) {
      control.placeholder = placeholder;
    }
    if ("value" in control && control.value !== nextValue) {
      control.value = nextValue;
    }
  }

  /**
   * Visual editor: preset radios for `styles.chip_border_radius` (capsule / soft / rounded / square).
   * Callers pass translated labels and their `escapeHtml` (card-local).
   */
  function renderEditorChipBorderRadiusHtml(options:EditorRadiusOptions) {
    const esc = options?.escapeHtml;
    if (typeof esc !== "function") {
      return "";
    }
    const fieldRaw = String(options?.field ?? "styles.chip_border_radius").trim();
    const field = fieldRaw || "styles.chip_border_radius";
    const current = String(options?.value ?? "").trim() || "999px";
    const tHeading = esc(String(options?.tHeading ?? "Chip corner radius"));
    const labels = options?.labels ?? {};
    const tPill = esc(String(labels.pill ?? "Capsule"));
    const tSoft = esc(String(labels.soft ?? "Soft"));
    const tRound = esc(String(labels.round ?? "Rounded"));
    const tSquare = esc(String(labels.square ?? "Square"));
    const STANDARD = [
      { v: "999px", l: tPill },
      { v: "12px", l: tSoft },
      { v: "8px", l: tRound },
      { v: "4px", l: tSquare },
    ];
    const inStandard = STANDARD.some(p => p.v === current);
    const presets = inStandard ? STANDARD : [{ v: current, l: esc(current) }, ...STANDARD];
    const group = `nodalia-cbr-${Math.random().toString(36).slice(2, 11)}`;
    const optionsHtml = presets
      .map(p => {
        const checked = current === p.v ? " checked" : "";
        return `
      <label class="editor-chip-radius__option">
        <input type="radio" name="${esc(group)}" data-field="${esc(field)}" data-value-type="string" value="${esc(p.v)}"${checked} />
        <span>${p.l}</span>
      </label>`;
      })
      .join("");
    return `
    <div class="editor-field editor-field--full editor-chip-radius">
      <span>${tHeading}</span>
      <div class="editor-chip-radius__options" role="radiogroup" aria-label="${tHeading}">
        ${optionsHtml}
      </div>
    </div>`;
  }

  /**
   * Visual editor: preset radios for `styles.card.border_radius` (rounded card corners).
   * Uses the same Capsule / Soft / Rounded / Square labels as chip presets; values are tuned for ha-card scale.
   */
  function renderEditorCardBorderRadiusHtml(options:EditorRadiusOptions) {
    const esc = options?.escapeHtml;
    if (typeof esc !== "function") {
      return "";
    }
    const fieldRaw = String(options?.field ?? "styles.card.border_radius").trim();
    const field = fieldRaw || "styles.card.border_radius";
    const FAMILY_RADIUS = "var(--nodalia-card-border-radius, 28px)";
    let current = String(options?.value ?? "").trim() || "28px";
    if (current === FAMILY_RADIUS) {
      current = "28px";
    }
    const tHeading = esc(String(options?.tHeading ?? "Card corner radius"));
    const labels = options?.labels ?? {};
    const tPill = esc(String(labels.pill ?? "Capsule"));
    const tSoft = esc(String(labels.soft ?? "Soft"));
    const tRound = esc(String(labels.round ?? "Rounded"));
    const tSquare = esc(String(labels.square ?? "Square"));
    const STANDARD = [
      { v: "28px", l: tPill },
      { v: "20px", l: tSoft },
      { v: "14px", l: tRound },
      { v: "8px", l: tSquare },
    ];
    const inStandard = STANDARD.some(p => p.v === current);
    const presets = inStandard ? STANDARD : [{ v: current, l: esc(current) }, ...STANDARD];
    const group = `nodalia-cbr-card-${Math.random().toString(36).slice(2, 11)}`;
    const optionsHtml = presets
      .map(p => {
        const checked = current === p.v ? " checked" : "";
        return `
      <label class="editor-chip-radius__option">
        <input type="radio" name="${esc(group)}" data-field="${esc(field)}" data-value-type="string" value="${esc(p.v)}"${checked} />
        <span>${p.l}</span>
      </label>`;
      })
      .join("");
    return `
    <div class="editor-field editor-field--full editor-chip-radius">
      <span>${tHeading}</span>
      <div class="editor-chip-radius__options" role="radiogroup" aria-label="${tHeading}">
        ${optionsHtml}
      </div>
    </div>`;
  }

  const CARD_ZONE_DOUBLE_TAP_MS = 320;
  const CARD_TAP_ACTIONS = new Set(["auto", "toggle", "more-info", "service", "navigate", "url", "none"]);

  function normalizeTapActionToken(raw:unknown) {
    return String(raw ?? "")
      .trim()
      .toLowerCase()
      .replace(/_/g, "-");
  }

  /**
   * Lovelace may store tap/hold actions as plain strings or HA action objects
   * (`{ action: "toggle" }`, `{ action: "perform-action", perform_action: "..." }`).
   */
  function coerceCardTapAction(value:unknown, fallback = "auto") {
    if (value === undefined || value === null || value === "") {
      return fallback;
    }
    if (typeof value === "string") {
      const key = normalizeTapActionToken(value);
      return CARD_TAP_ACTIONS.has(key) ? key : fallback;
    }
    if (!isObject(value)) {
      const key = normalizeTapActionToken(value);
      if (!key || key === "[object object]") {
        return fallback;
      }
      return CARD_TAP_ACTIONS.has(key) ? key : fallback;
    }

    let action = normalizeTapActionToken(value.action || value.perform_action || "");
    if (action === "more-info-dialog") {
      action = "more-info";
    }
    if (action === "open-url") {
      action = "url";
    }
    if (action === "perform-action" || action === "call-service") {
      const service = String(value.perform_action || value.service || "").trim().toLowerCase();
      if (service === "homeassistant.toggle" || service.endsWith(".toggle")) {
        return "toggle";
      }
      if (service) {
        return "service";
      }
    }
    if (action.includes(".")) {
      if (action === "homeassistant.toggle" || action.endsWith(".toggle")) {
        return "toggle";
      }
      return "service";
    }
    return CARD_TAP_ACTIONS.has(action) ? action : fallback;
  }

  function applyCardTapActionField(config:unknown, keys:CardActionFieldKeys, rawValue:unknown, fallback:string) {
    if (!isObject(config)) {
      return;
    }
    const actionKey = keys.actionKey || "tap_action";
    const serviceKey = keys.serviceKey || "tap_service";
    const serviceDataKey = keys.serviceDataKey || "tap_service_data";
    const serviceTargetKey = keys.serviceTargetKey || "tap_service_target";
    const urlKey = keys.urlKey || "tap_url";
    const navigationKey = keys.navigationKey || "navigation_path";
    const newTabKey = keys.newTabKey || "tap_new_tab";

    config[actionKey] = coerceCardTapAction(rawValue, fallback);
    if (!isObject(rawValue)) {
      return;
    }

    const navigationPath = String(rawValue.navigation_path || rawValue.path || "").trim();
    const urlPath = String(rawValue.url_path || rawValue.url || "").trim();
    const service = String(rawValue.perform_action || rawValue.service || "").trim();
    if (navigationPath && !String(config[navigationKey] || "").trim()) {
      config[navigationKey] = navigationPath;
      if (config[actionKey] === "auto") {
        config[actionKey] = "navigate";
      }
    }
    if (urlPath && !String(config[urlKey] || "").trim()) {
      config[urlKey] = urlPath;
      if (config[actionKey] === "auto") {
        config[actionKey] = "url";
      }
    }
    if (service && !String(config[serviceKey] || "").trim() && config[actionKey] !== "toggle") {
      config[serviceKey] = service;
      if (config[actionKey] === "auto") {
        config[actionKey] = "service";
      }
    }
    const dataPayload = rawValue.data ?? rawValue.service_data;
    if (dataPayload !== undefined && dataPayload !== null && !String(config[serviceDataKey] || "").trim()) {
      config[serviceDataKey] = typeof dataPayload === "string"
        ? dataPayload
        : JSON.stringify(dataPayload);
    }
    if (rawValue.target !== undefined && rawValue.target !== null && !String(config[serviceTargetKey] || "").trim()) {
      config[serviceTargetKey] = typeof rawValue.target === "string"
        ? rawValue.target
        : JSON.stringify(rawValue.target);
    }
    if (rawValue.new_tab !== undefined) {
      config[newTabKey] = rawValue.new_tab === true;
    }
  }

  function invokeHomeAssistantService(host:UtilsHost, hass:HomeAssistant|null|undefined, domain:string, service:string, serviceData:Record<string,unknown> = {}, target:Record<string,unknown>|null = null) {
    if (!hass || !domain || !service) {
      return Promise.resolve(false);
    }
    const payload = isObject(serviceData) ? serviceData : {};
    if (typeof hass.callService === "function") {
      try {
        const result = target != null
          ? hass.callService(domain, service, payload, target)
          : hass.callService(domain, service, payload);
        return Promise.resolve(result);
      } catch (err) {
        if (typeof console !== "undefined" && typeof console.warn === "function") {
          console.warn("NodaliaUtils: callService failed", `${domain}.${service}`, err);
        }
        return Promise.resolve(false);
      }
    }
    if (host instanceof HTMLElement && typeof host.dispatchEvent === "function") {
      host.dispatchEvent(new CustomEvent("hass-action", {
        bubbles: true,
        composed: true,
        detail: {
          action: "call-service",
          service: `${domain}.${service}`,
          serviceData: payload,
          data: payload,
          target: target || undefined,
        },
      }));
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }

  function escapeLovelaceWarningText(text:unknown) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isLovelaceHassStatesHydrated(hass:HomeAssistant|null|undefined) {
    if (!hass) {
      return false;
    }
    if (hass.connected === false) {
      return false;
    }
    const states = hass.states;
    if (!states || typeof states !== "object") {
      return false;
    }
    for (const key in states) {
      if (Object.prototype.hasOwnProperty.call(states, key)) {
        return true;
      }
    }
    return false;
  }

  function isLovelaceEntityKnown(hass:HomeAssistant|null|undefined, entityId:unknown) {
    const id = String(entityId ?? "").trim();
    if (!id || !hass) {
      return false;
    }
    if (hass.states?.[id]) {
      return true;
    }
    const registry = hass.entities ?? hass.entityRegistry ?? hass.entity_registry;
    return Boolean(isObject(registry) && registry[id]);
  }

  function getLovelaceEntityWarningMessage(hass:HomeAssistant|null|undefined, entityId:unknown) {
    const id = String(entityId ?? "").trim();
    if (!id) {
      return (
        hass?.localize?.("ui.panel.lovelace.cards.show_entity_picker")
        ?? "No entity specified"
      );
    }
    if (!isLovelaceHassStatesHydrated(hass)) {
      return "";
    }
    if (isLovelaceEntityKnown(hass, id)) {
      return "";
    }
    return (
      hass?.localize?.("ui.components.entity.entity_not_found", { entity: id })
      ?? hass?.localize?.("ui.card.common.entity_not_found")
      ?? `Entity not found: ${id}`
    );
  }

  function renderLovelaceEntityWarningMarkup(hass:HomeAssistant|null|undefined, entityId:unknown) {
    const message = getLovelaceEntityWarningMessage(hass, entityId);
    if (!message) {
      return "";
    }
    const safe = escapeLovelaceWarningText(message);
    if (typeof customElements !== "undefined" && customElements.get("hui-warning")) {
      return `<hui-warning>${safe}</hui-warning>`;
    }
    if (typeof customElements !== "undefined" && customElements.get("ha-alert")) {
      return `<ha-alert alert-type="warning">${safe}</ha-alert>`;
    }
    return `<div style="display:block;padding:16px;color:var(--error-color);">${safe}</div>`;
  }

  function renderCardEmptyStateDocument(innerHtml:string, options:Record<string,unknown> = {}) {
    const markup = String(innerHtml ?? "").trim();
    if (!markup) {
      return "";
    }
    if (markup.includes("<style")) {
      return markup;
    }
    const card = isObject(options.card) ? options.card : {};
    const background = sanitizeCssValue(card.background, "var(--ha-card-background)");
    const border = sanitizeCssValue(
      card.border,
      "1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent)",
    );
    const borderRadius = sanitizeCssValue(card.border_radius, "var(--ha-card-border-radius, 12px)");
    const boxShadow = sanitizeCssValue(card.box_shadow, "var(--ha-card-box-shadow, none)");
    const padding = sanitizeCssValue(card.padding, "16px");
    return `<style>${emptyStateStyles}[class$="--empty"]{background:${background};border:${border};border-radius:${borderRadius};box-shadow:${boxShadow};padding:${padding};}</style>${markup}`;
  }

  function renderLovelaceEntityGuardCardHtml(hass:HomeAssistant|null|undefined, entityId:unknown, options:Record<string,unknown> = {}) {
    const markup = renderLovelaceEntityWarningMarkup(hass, entityId);
    if (!markup) {
      return null;
    }
    const cardClass = String(options.cardClass ?? "").trim();
    const classAttr = cardClass ? ` class="${escapeHtml(cardClass)}"` : "";
    return `<ha-card${classAttr}>${markup}</ha-card>`;
  }

  /** First configured id with a warning (missing or empty list → no entity). */
  function renderLovelaceEntityGuardForEntities(hass:HomeAssistant|null|undefined, entityIds:unknown, options:Record<string,unknown> = {}) {
    const ids = (Array.isArray(entityIds) ? entityIds : [entityIds])
      .map((id) => String(id ?? "").trim());
    if (!ids.length || ids.every((id) => !id)) {
      return renderLovelaceEntityGuardCardHtml(hass, "", options);
    }
    for (const id of ids) {
      const guard = renderLovelaceEntityGuardCardHtml(hass, id, options);
      if (guard) {
        return guard;
      }
    }
    return null;
  }

  function renderEditorCollapsibleToggleHtml(options:Partial<Parameters<NodaliaUtilsApi["renderEditorCollapsibleToggleHtml"]>[0]> = {}) {
    const escapeHtml = options.escapeHtml;
    const toggleId = String(options.toggleId ?? "").trim();
    if (typeof escapeHtml !== "function" || !toggleId) {
      return "";
    }
    const expanded = options.expanded === true;
    const showLabel = escapeHtml(String(options.showLabel ?? "Show"));
    const hideLabel = escapeHtml(String(options.hideLabel ?? "Hide"));
    const label = expanded ? hideLabel : showLabel;
    return `<button type="button" class="editor-section__toggle-button" data-editor-toggle="${escapeHtml(toggleId)}" aria-expanded="${expanded ? "true" : "false"}"><ha-icon icon="${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon><span>${label}</span></button>`;
  }

  /**
   * Collapsible editor section header (title + hint + chevron toggle). Pair with
   * `this._showTapActionsSection ? \`...\` : ""` around the section body.
   */
  function renderEditorCollapsibleSectionHeaderHtml(options:Partial<Parameters<NodaliaUtilsApi["renderEditorCollapsibleSectionHeaderHtml"]>[0]> = {}) {
    const escapeHtml = options.escapeHtml;
    const editorLabel = options.editorLabel;
    if (typeof escapeHtml !== "function" || typeof editorLabel !== "function") {
      return "";
    }
    const titleKey = String(options.titleKey ?? "ed.light.tap_actions_section_title");
    const hintKey = String(options.hintKey ?? "ed.light.tap_actions_section_hint");
    const toggleId = String(options.toggleId ?? "tap_actions").replace(/"/g, "");
    const expanded = options.expanded === true;
    const showLabelKey = String(options.showLabelKey ?? "ed.shared.show_tap_action_settings");
    const hideLabelKey = String(options.hideLabelKey ?? "ed.shared.hide_tap_action_settings");
    const toggle = renderEditorCollapsibleToggleHtml({
      toggleId,
      expanded,
      showLabel: editorLabel(showLabelKey),
      hideLabel: editorLabel(hideLabelKey),
      escapeHtml,
    });
    return `<div class="editor-section__header">
            <div class="editor-section__title">${escapeHtml(editorLabel(titleKey))}</div>
            <div class="editor-section__hint">${escapeHtml(editorLabel(hintKey))}</div>
            <div class="editor-section__actions">${toggle}</div>
          </div>`;
  }

  function cancelCardZoneTap(host:UtilsHost) {
    if (!(host instanceof HTMLElement) || !host._nodaliaZoneTap) {
      return;
    }
    const pending = host._nodaliaZoneTap;
    if (pending?.timer) {
      window.clearTimeout(pending.timer);
    }
    host._nodaliaZoneTap = null;
  }

  const NODALIA_SLIDER_CHROME_CLASS_MARKERS = [
    "__slider-wrap",
    "__slider-shell",
    "__slider-track",
    "__slider-thumb",
    "__active-chip-shell",
    "__controls-shell",
    "__controls-inner",
    "__circular-dial",
    "__circular-hit",
    "__circular-step",
  ];

  /** Slider / controls chrome must not trigger card-body tap (toggle). */
  function isNodaliaSliderChromeHit(event:Event) {
    const path = typeof event?.composedPath === "function" ? event.composedPath() : [];
    for (const node of path) {
      if (!(node instanceof Element)) {
        continue;
      }
      if (node instanceof HTMLElement && node.dataset?.nodaliaTapShield === "true") {
        return true;
      }
      const className = typeof node.className === "string"
        ? node.className
        : String(node.getAttribute?.("class") || "");
      if (
        className &&
        NODALIA_SLIDER_CHROME_CLASS_MARKERS.some(marker => className.includes(marker))
      ) {
        return true;
      }
    }
    return false;
  }

  function isElementHost(node:unknown) {
    return node instanceof HTMLElement
      || (Boolean(node)
        && typeof node === "object"
        && isObject(node) && node.nodeType === 1
        && typeof node.addEventListener === "function");
  }

  function scheduleCardZoneTap(host:UtilsHost, options:Parameters<NonNullable<NodaliaUtilsApi["scheduleCardZoneTap"]>>[1]) {
    if (!isElementHost(host)) {
      return;
    }
    const zone = String(options?.zone ?? "body");
    const delayMs = Number.isFinite(Number(options?.doubleTapMs)) && Number(options.doubleTapMs) > 0
      ? Math.round(Number(options.doubleTapMs))
      : CARD_ZONE_DOUBLE_TAP_MS;
    const onSingle = typeof options?.onSingle === "function" ? options.onSingle : () => {};
    const onDouble = typeof options?.onDouble === "function" ? options.onDouble : null;
    const now = Date.now();
    const pending = host._nodaliaZoneTap;

    if (onDouble && pending && pending.zone === zone && now - pending.at <= delayMs) {
      if (pending.timer) {
        window.clearTimeout(pending.timer);
      }
      host._nodaliaZoneTap = null;
      onDouble();
      return;
    }

    cancelCardZoneTap(host);
    const token:{zone:string;at:number;timer?:number} = { zone, at: now };
    host._nodaliaZoneTap = token;
    token.timer = window.setTimeout(() => {
      if (host._nodaliaZoneTap !== token) {
        return;
      }
      host._nodaliaZoneTap = null;
      if(host.isConnected===false) return;
      onSingle();
    }, delayMs);
  }

  /**
   * Long-press on the card host (capture): `resolveZone` returns a zone string or null to ignore.
   * After `holdMs`, `onHold(zone)` runs once; `markHoldConsumedClick` should set a flag so the
   * card's click handler can ignore the following click (synthetic after pointerup). That click is
   * never delivered when the release lands off the card, so `releaseHoldConsumedClick` runs on the
   * next primary press and must clear the flag, otherwise it would swallow the following real tap.
   */
  function bindHostPointerHoldGesture<Zone>(host:UtilsHost, options:{resolveZone:(event:PointerEvent)=>Zone|null;shouldBeginHold?:(zone:Zone,event:PointerEvent)=>boolean;onHold:(zone:Zone)=>void;markHoldConsumedClick?:()=>void;releaseHoldConsumedClick?:()=>void;holdMs?:unknown;moveTolerancePx?:unknown}) {
    if (!isElementHost(host)) {
      return () => {};
    }
    if (typeof options?.resolveZone !== "function" || typeof options?.onHold !== "function") {
      return () => {};
    }
    const holdMs = Number.isFinite(Number(options.holdMs)) && Number(options.holdMs) > 0
      ? Math.round(Number(options.holdMs))
      : 500;
    const moveTol = Number.isFinite(Number(options.moveTolerancePx)) && Number(options.moveTolerancePx) > 0
      ? Number(options.moveTolerancePx)
      : 12;
    const shouldBeginHold = typeof options.shouldBeginHold === "function" ? options.shouldBeginHold : () => true;
    const markHoldConsumedClick = typeof options.markHoldConsumedClick === "function"
      ? options.markHoldConsumedClick
      : () => {};
    const releaseHoldConsumedClick = typeof options.releaseHoldConsumedClick === "function"
      ? options.releaseHoldConsumedClick
      : () => {};

    let holdClickPending = false;
    let timer:number|null = null;
    let active:{pointerId:number;x:number;y:number;zone:Zone}|null = null;

    /** Match capture + passive flags used on add (required for removeEventListener). */
    function clearWindowListeners() {
      window.removeEventListener("pointerup", onWindowPointerUp, true);
      window.removeEventListener("pointercancel", onWindowPointerUp, true);
      window.removeEventListener("pointermove", onWindowPointerMove, { capture: true });
      window.removeEventListener("blur",resetTracking);
      if(typeof document!=="undefined") document.removeEventListener("visibilitychange",onVisibilityChange);
    }

    function resetTracking() {
      if (timer) {
        window.clearTimeout(timer);
        timer = null;
      }
      clearWindowListeners();
      active = null;
    }

    function onVisibilityChange() {if(document.hidden) resetTracking();}

    function onWindowPointerMove(ev:Event) {
      if(!(ev instanceof PointerEvent)) return;
      if (!active || ev.pointerId !== active.pointerId) {
        return;
      }
      const dx = ev.clientX - active.x;
      const dy = ev.clientY - active.y;
      if (Math.hypot(dx, dy) > moveTol) {
        resetTracking();
      }
    }

    function onWindowPointerUp(ev:Event) {
      if(!(ev instanceof PointerEvent)) return;
      if (!active || ev.pointerId !== active.pointerId) {
        return;
      }
      resetTracking();
    }

    function onPointerDownCapture(ev:Event) {
      if (!(ev instanceof PointerEvent)) {
        return;
      }
      if (holdClickPending && ev.isPrimary !== false) {
        holdClickPending = false;
        releaseHoldConsumedClick();
      }
      if (typeof ev.button === "number" && ev.button !== 0) {
        return;
      }
      /** Drop stale tracking before zone checks so a lost `pointerup` (e.g. HA dialog stopping propagation on bubble) cannot brick the next hold. */
      resetTracking();
      const zone = options.resolveZone(ev);
      if (!zone) {
        return;
      }
      if (shouldBeginHold(zone, ev) !== true) {
        return;
      }
      active = {
        pointerId: ev.pointerId,
        x: ev.clientX,
        y: ev.clientY,
        zone,
      };
      timer = window.setTimeout(() => {
        timer = null;
        if (!active || active.pointerId !== ev.pointerId) {
          return;
        }
        const z = active.zone;
        resetTracking();
        options.onHold(z);
        holdClickPending = true;
        markHoldConsumedClick();
      }, holdMs);
      /** Capture on `window` so `pointerup` / `pointercancel` still run if a modal stops bubbling before the default target phase reaches `window`. */
      window.addEventListener("pointerup", onWindowPointerUp, true);
      window.addEventListener("pointercancel", onWindowPointerUp, true);
      window.addEventListener("pointermove", onWindowPointerMove, { passive: true, capture: true });
      window.addEventListener("blur",resetTracking);
      if(typeof document!=="undefined") document.addEventListener("visibilitychange",onVisibilityChange);
    }

    let attached = false;
    const reconnect = () => {
      if (attached) {
        return;
      }
      host.addEventListener("pointerdown", onPointerDownCapture, true);
      attached = true;
    };
    const disconnect = () => {
      if (attached) {
        host.removeEventListener("pointerdown", onPointerDownCapture, true);
        attached = false;
      }
      holdClickPending = false;
      resetTracking();
    };
    disconnect.reconnect = reconnect;
    reconnect();
    return disconnect;
  }

  const POINTER_FOCUSABLE_SELECTOR = [
    "button",
    "a[href]",
    "summary",
    "[role='button']",
    "[tabindex]:not([tabindex='-1']):not(input,select,textarea,[contenteditable='true'])",
  ].join(",");

  /**
   * Safari/WebKit can keep :focus-visible on role=button surfaces after a
   * touch. Suppress only that pointer-created outline; the first keyboard
   * event restores the element's original inline style before it is handled.
   */
  function installPointerFocusRingGuard() {
    if (
      typeof window === "undefined"
      || typeof document === "undefined"
      || typeof document.addEventListener !== "function"
    ) {
      return false;
    }
    if (window.__nodaliaPointerFocusRingGuardInstalled === true) {
      return true;
    }

    const inlineOutlineState = new WeakMap<HTMLElement | SVGElement,{priority:string;value:string}>();
    let pointerFocusedElement: WeakRef<HTMLElement | SVGElement> | null = null;
    // Programmatic focus and modifier keys alone do not imply keyboard navigation.
    let pointerModality: boolean | null = null;
    let keyboardFocusCard: WeakRef<HTMLElement> | null = null;
    let keyboardFrame: WeakRef<HTMLElement> | null = null;
    const isFocusElement = (element: unknown): element is HTMLElement | SVGElement =>
      (typeof HTMLElement !== "undefined" && element instanceof HTMLElement)
      || (typeof SVGElement !== "undefined" && element instanceof SVGElement);
    const clearKeyboardCard = () => {
      keyboardFocusCard?.deref()?.removeAttribute("data-nodalia-keyboard-focus");
      keyboardFrame?.deref()?.remove();
      keyboardFocusCard = null;
      keyboardFrame = null;
    };
    const focusCardFromPath = (path: EventTarget[]) => {
      const isCard = (node: EventTarget): node is HTMLElement => node instanceof HTMLElement
        && node.tagName.startsWith("NODALIA-") && !node.tagName.endsWith("-EDITOR");
      const surface = path.find(node => node instanceof HTMLElement && node.matches("ha-card,.insignia-card,.media-player-card"));
      const root = surface instanceof HTMLElement ? surface.getRootNode() : null;
      // Nested Nodalia players are controls; the surface's shadow host owns the frame.
      if (root instanceof ShadowRoot && isCard(root.host)) return root.host;
      return path.find(isCard);
    };
    const updateKeyboardCard = (path: EventTarget[]) => {
      clearKeyboardCard();
      if (pointerModality === true) return;
      // Before an input event, respect the browser's focus-visible decision
      // (including assistive/programmatic focus) without inventing pointer metadata.
      if (pointerModality === null && !path.some(node => isFocusElement(node) && node.matches(":focus-visible"))) return;
      const card = focusCardFromPath(path);
      card?.removeAttribute("data-nodalia-pointer-input");
      const surface = path.find((node): node is HTMLElement => node instanceof HTMLElement && node.matches("ha-card,.insignia-card,.media-player-card"));
      if (card) {
        keyboardFocusCard = new WeakRef(card);
        card.setAttribute("data-nodalia-keyboard-focus", "");
        // A modal has its own controls and focus boundary, so it does not frame
        // the dashboard card behind it.
        if (!surface || path.some(node => node instanceof HTMLElement && node.matches('[role="dialog"],[aria-modal="true"]'))) return;
        const style = getComputedStyle(surface);
        if (style.position === "static") surface.style.position = "relative";
        const frame = document.createElement("span");
        frame.setAttribute("data-nodalia-card-focus-frame", "");
        frame.setAttribute("aria-hidden", "true");
        // Keep both pixels inside overflow:hidden's padding-edge clip.
        frame.style.inset = "0";
        if (surface.shadowRoot) {
          // HA renders card content through a slot. Put the layer in its own
          // shadow root so it inherits the real radius and survives light-DOM
          // reconciliation. The same shared stylesheet owns both variants.
          const sheet = document.createElement("style");
          sheet.textContent = cardFocusStyles;
          frame.append(sheet);
          surface.shadowRoot.append(frame);
        } else {
          surface.append(frame);
        }
        keyboardFrame = new WeakRef(frame);
      }
    };

    const restoreOutline = (element:unknown) => {
      if (!isFocusElement(element)) {
        return;
      }
      const previous = inlineOutlineState.get(element);
      if (previous) {
        if (previous.value) {
          element.style.setProperty("outline", previous.value, previous.priority);
        } else {
          element.style.removeProperty("outline");
        }
        inlineOutlineState.delete(element);
      }
      element.removeAttribute("data-nodalia-pointer-focus");
      if (pointerFocusedElement?.deref() === element) {
        pointerFocusedElement = null;
      }
    };

    const suppressOutline = (element:unknown) => {
      if (!isFocusElement(element)) {
        return;
      }
      const previousTarget = pointerFocusedElement?.deref();
      if (previousTarget && previousTarget !== element) {
        restoreOutline(previousTarget);
      }
      const root = element.getRootNode();
      if (root instanceof ShadowRoot && root.host instanceof HTMLElement
        && root.host.tagName.startsWith("NODALIA-") && !root.host.tagName.endsWith("-EDITOR")
        && [...root.querySelectorAll("style")].some(sheet => sheet.textContent?.includes("[data-nodalia-card-focus-frame]"))) {
        // Owned card controls already have modality-aware CSS. Keep their action
        // attributes clean so native focus restoration selectors continue to match.
        return;
      }
      if (!inlineOutlineState.has(element)) {
        inlineOutlineState.set(element, {
          priority: element.style.getPropertyPriority("outline"),
          value: element.style.getPropertyValue("outline"),
        });
      }
      element.setAttribute("data-nodalia-pointer-focus", "");
      element.style.setProperty("outline", "none", "important");
      pointerFocusedElement = new WeakRef(element);
    };

    document.addEventListener("pointerdown", event => {
      if (typeof event.button === "number" && event.button !== 0) {
        return;
      }
      pointerModality = true;
      clearKeyboardCard();
      const path = typeof event.composedPath === "function" ? event.composedPath() : [event.target];
      focusCardFromPath(path.filter((node): node is EventTarget => node !== null))?.setAttribute("data-nodalia-pointer-input", "");
      const belongsToNodalia = path.some(node => (
        typeof HTMLElement !== "undefined"
        && node instanceof HTMLElement
        && String(node.tagName || "").startsWith("NODALIA-")
      ));
      if (!belongsToNodalia) {
        return;
      }
      const target = path.find(node => (
        isFocusElement(node)
        && typeof node.matches === "function"
        && node.matches(POINTER_FOCUSABLE_SELECTOR)
      ));
      if (target) {
        suppressOutline(target);
      }
    }, true);

    document.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || ["Shift", "Control", "Alt", "Meta", "CapsLock"].includes(event.key)) return;
      pointerModality = false;
      restoreOutline(pointerFocusedElement?.deref());
      updateKeyboardCard(event.composedPath());
    }, true);

    // Optimistic updates may replace the focused control. Keep the new element in
    // the same modality so a touch does not turn into a keyboard frame on rerender.
    document.addEventListener("focusin", event => {
      const path = event.composedPath();
      updateKeyboardCard(path);
      if (pointerModality !== true) return;
      focusCardFromPath(path)?.setAttribute("data-nodalia-pointer-input", "");
      if (!path.some(node => node instanceof HTMLElement && node.tagName.startsWith("NODALIA-"))) return;
      const target = path.find(node => isFocusElement(node) && node.matches(POINTER_FOCUSABLE_SELECTOR));
      if (target) suppressOutline(target);
    }, true);

    document.addEventListener("focusout", event => {
      const path = typeof event.composedPath === "function" ? event.composedPath() : [event.target];
      const card = keyboardFocusCard?.deref();
      if (card && path.includes(card)) clearKeyboardCard();
      const pointerTarget = pointerFocusedElement?.deref();
      if (pointerTarget && path.includes(pointerTarget)) {
        restoreOutline(pointerTarget);
      }
    }, true);
    window.addEventListener?.("blur", clearKeyboardCard);

    window.__nodaliaPointerFocusRingGuardInstalled = true;
    return true;
  }

  function isKeyboardActivationEvent(event:Event) {
    if(!(event instanceof KeyboardEvent)) return false;
    if (!event || event.repeat || event.altKey || event.ctrlKey || event.metaKey) {
      return false;
    }
    if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") {
      return false;
    }
    const origin = typeof event.composedPath === "function" ? event.composedPath()[0] : event.target;
    if (!(origin instanceof HTMLElement)) {
      return true;
    }
    if (origin.isContentEditable) {
      return false;
    }
    return !["A", "BUTTON", "INPUT", "SELECT", "TEXTAREA"].includes(origin.tagName);
  }

  const modalFocusState = new WeakMap<HTMLElement,ModalFocusState>();
  const MODAL_FOCUSABLE_SELECTOR = [
    "button:not([disabled])",
    "[href]",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
  ].join(",");

  function modalFocusableElements(dialog:unknown) {
    if (!(dialog instanceof HTMLElement)) {
      return [];
    }
    return Array.from(dialog.querySelectorAll(MODAL_FOCUSABLE_SELECTOR)).filter((element):element is HTMLElement => (
      element instanceof HTMLElement
      && element.hidden !== true
      && element.getAttribute("aria-hidden") !== "true"
    ));
  }

  function modalActiveElement() {
    let active = document.activeElement;
    while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
    return active;
  }

  function bindModalFocus(host:UtilsHost, dialog:unknown, options:NonNullable<Parameters<NonNullable<NodaliaUtilsApi["bindModalFocus"]>>[2]> = {}) {
    if (!(host instanceof HTMLElement) || !(dialog instanceof HTMLElement)) {
      return () => {};
    }

    const previousState = modalFocusState.get(host);
    const activeElement=modalActiveElement();
    const previousFocus = previousState?.previousFocus
      || (activeElement instanceof HTMLElement ? activeElement : null);
    if (previousState) {
      previousState.dialog.removeEventListener("keydown", previousState.onKeyDown);
      if (previousState.focusTimer) {
        window.clearTimeout(previousState.focusTimer);
      }
    }

    const onKeyDown:EventListener = event => {
      if(!(event instanceof KeyboardEvent)) return;
      if (event.key !== "Tab") {
        return;
      }
      const focusable = modalFocusableElements(dialog);
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }
      const root = dialog.getRootNode();
      const active = root instanceof ShadowRoot ? root.activeElement : document.activeElement;
      const index = active instanceof HTMLElement?focusable.indexOf(active):-1;
      const next = index < 0
        ? (event.shiftKey ? focusable.length - 1 : 0)
        : (index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
      event.preventDefault();
      focusable[next]?.focus({ preventScroll: true });
    };

    if (!dialog.hasAttribute("tabindex")) {
      dialog.setAttribute("tabindex", "-1");
    }
    dialog.addEventListener("keydown", onKeyDown);
    const state = {
      dialog,
      onKeyDown,
      previousFocus,
      restoreFocus: typeof options.restoreFocus === "function" ? options.restoreFocus : null,
      focusTimer: 0,
    };
    modalFocusState.set(host, state);
    state.focusTimer = window.setTimeout(() => {
      state.focusTimer = 0;
      if (modalFocusState.get(host) !== state || !dialog.isConnected) {
        return;
      }
      const requested = options.initialFocusSelector
        ? dialog.querySelector(options.initialFocusSelector)
        : null;
      const target = requested instanceof HTMLElement
        ? requested
        : modalFocusableElements(dialog)[0] || dialog;
      target.focus({ preventScroll: true });
    }, 0);
    return () => {if(modalFocusState.get(host)===state) releaseModalFocus(host);};
  }

  function releaseModalFocus(host:UtilsHost) {
    const state = modalFocusState.get(host);
    if (!state) {
      return;
    }
    modalFocusState.delete(host);
    state.dialog.removeEventListener("keydown", state.onKeyDown);
    if (state.focusTimer) {
      window.clearTimeout(state.focusTimer);
    }
    if (state.restoreFocus) {
      state.restoreFocus();
    } else if (state.previousFocus?.isConnected && typeof state.previousFocus.focus === "function") {
      state.previousFocus.focus({ preventScroll: true });
    }
  }

  function mountIconPickerHost(host:UtilsHost, options:NonNullable<Parameters<NonNullable<NodaliaUtilsApi["mountIconPickerHost"]>>[1]>) {
    if (!(host instanceof HTMLElement)) {
      return;
    }

    const hass = options.hass;
    const nextValue = options.value !== undefined ? String(options.value) : String(host.dataset.value || "");
    const placeholder = options.placeholder !== undefined ? options.placeholder : host.dataset.placeholder || "";
    const onShadowInput = options.onShadowInput;
    const onShadowValueChanged = options.onShadowValueChanged;
    const copyDatasetFromHost = options.copyDatasetFromHost !== false;

    const useIconPicker = typeof customElements !== "undefined" && customElements.get("ha-icon-picker");

    const desired = useIconPicker ? "icon" : "input";
    let control:HTMLElement|null = host.firstElementChild instanceof HTMLElement?host.firstElementChild:null;
    const tag = control?.tagName || "";
    const matches =
      control && ((desired === "icon" && tag === "HA-ICON-PICKER") || (desired === "input" && tag === "INPUT"));

    if (!matches) {
      host.replaceChildren();
      if (useIconPicker) {
        control = document.createElement("ha-icon-picker");
      } else {
        control = document.createElement("input");
        Object.assign(control,{type:"text"});
      }

      if (copyDatasetFromHost) {
        copyDatasetExcept(control, host, ["mountedControl", "value", "placeholder", "field"]);
      }

      if ("hass" in control) {
        control.hass = hass;
      }
      if (placeholder && "placeholder" in control) {
        control.placeholder = placeholder;
      }
      if ("value" in control) {
        control.value = nextValue;
      }

      pickerCallbackState.set(control, { onShadowInput, onShadowValueChanged });
      if (!pickerControlsWithListeners.has(control)) {
        pickerControlsWithListeners.add(control);
        if (control.tagName === "INPUT") {
          control.addEventListener("change", dispatchPickerChange);
        } else {
          control.addEventListener("value-changed", dispatchPickerValueChanged);
        }
      }

      host.appendChild(control);
      return;
    }

    if(!control) return;
    pickerCallbackState.set(control, { onShadowInput, onShadowValueChanged });
    if ("hass" in control) {
      control.hass = hass;
    }
    if (placeholder && "placeholder" in control) {
      control.placeholder = placeholder;
    }
    if ("value" in control && control.value !== nextValue) {
      control.value = nextValue;
    }
  }

  const deferTimers=new WeakMap<object,Set<number>>();
  function ownedDeferTimers(host:object) {
    let timers=deferTimers.get(host);
    if(!timers) {
      timers=new Set<number>();deferTimers.set(host,timers);
      Object.defineProperty(host,"_nodaliaDeferTimers",{value:timers,writable:true,configurable:true,enumerable:true});
    }
    return timers;
  }
  function clearDeferTimers(host:object) {
    const timers=deferTimers.get(host);
    if(!timers) return;
    timers.forEach(timer=>window.clearTimeout(timer));timers.clear();
  }

  function normalizeSecurityConfig(security:unknown = {}, defaults:unknown = {}) {
    const base:Record<string,unknown> = {
      strict_service_actions: true,
      allowed_services: [],
      allowed_service_domains: [],
      ...(isObject(defaults) ? defaults : {}),
    };
    const src = isObject(security) ? security : {};
    const normalized = { ...base };
    normalized.strict_service_actions = src.strict_service_actions === undefined
      ? base.strict_service_actions === true
      : src.strict_service_actions === true;
    if (src.allow_webhooks_for_non_admin !== undefined || base.allow_webhooks_for_non_admin !== undefined) {
      normalized.allow_webhooks_for_non_admin = src.allow_webhooks_for_non_admin === undefined
        ? base.allow_webhooks_for_non_admin === true
        : src.allow_webhooks_for_non_admin === true;
    }
    if (Array.isArray(src.allowed_services)) {
      normalized.allowed_services = src.allowed_services
        .map(item => String(item || "").trim().toLowerCase())
        .filter(Boolean);
    }
    if (Array.isArray(src.allowed_service_domains)) {
      normalized.allowed_service_domains = src.allowed_service_domains
        .map(item => String(item || "").trim().toLowerCase())
        .filter(Boolean);
    }
    return normalized;
  }

  /**
   * Lovelace card dialog (.element-editor) stretches to match preview height on wide layouts.
   * Short visual editors then scroll past their fields into empty space — align the pane to content.
   */
  const EDITOR_DIALOG_EMPTY_GAP_CLAMP_PX = 96;

  function findLovelaceElementEditorPane(editorHost:UtilsHost) {
    if (!(editorHost instanceof HTMLElement)) {
      return null;
    }
    let node = editorHost.parentElement;
    while (node) {
      if (node.classList?.contains("element-editor")) {
        return node;
      }
      node = getComposedParentElement(node);
    }
    return null;
  }

  function getComposedParentElement(node:unknown) {
    if (!(node instanceof HTMLElement)) {
      return null;
    }
    if (node.parentElement) {
      return node.parentElement;
    }
    const root = typeof node.getRootNode === "function" ? node.getRootNode() : null;
    const host = root instanceof ShadowRoot ? root.host : null;
    return host instanceof HTMLElement ? host : null;
  }

  function findParentNodaliaEditorHost(editorHost:UtilsHost) {
    let node = getComposedParentElement(editorHost);
    while (node && !node.classList?.contains("element-editor")) {
      const tagName = String(node.localName || "").toLowerCase();
      if (tagName.startsWith("nodalia-") && tagName.endsWith("-editor")) {
        return node;
      }
      node = getComposedParentElement(node);
    }
    return null;
  }

  function getEditorDialogScrollAncestors(editorHost:UtilsHost) {
    const nodes:HTMLElement[] = [];
    let node:HTMLElement|null = findLovelaceElementEditorPane(editorHost) || editorHost;
    while (node && node !== document.documentElement) {
      nodes.push(node);
      node = getComposedParentElement(node);
    }
    return nodes;
  }

  function isLikelyLovelacePreviewPane(node:unknown) {
    if (!(node instanceof HTMLElement)) {
      return false;
    }
    const marker = [
      node.localName,
      node.id,
      typeof node.className === "string" ? node.className : "",
      node.getAttribute?.("part") || "",
    ].join(" ").toLowerCase();
    return marker.includes("preview") || marker.includes("card-preview");
  }

  function getEditorDialogPreviewPanes(editorHost:UtilsHost) {
    const pane = findLovelaceElementEditorPane(editorHost);
    const nodes:HTMLElement[] = [];
    const seen = new Set<HTMLElement>();
    const add = (node:Element) => {
      if (!(node instanceof HTMLElement) || seen.has(node) || node === pane || node.contains(editorHost)) {
        return;
      }
      seen.add(node);
      nodes.push(node);
    };
    let node = pane;
    while (node) {
      const parent = getComposedParentElement(node);
      if (!parent) {
        break;
      }
      Array.from(parent.children || []).forEach(child => {
        if (!(child instanceof HTMLElement) || child === node || child.contains(editorHost)) {
          return;
        }
        if (isLikelyLovelacePreviewPane(child) || child.scrollHeight > child.clientHeight + 1) {
          add(child);
        }
        child.querySelectorAll?.('[class*="preview" i], [id*="preview" i], [part*="preview" i]').forEach(add);
      });
      node = parent;
    }
    return nodes;
  }

  const NODALIA_FONT_PRESETS: Record<string, string> = {
    rounded: 'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Nunito", "Quicksand", "Varela Round", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    system: 'var(--primary-font-family, var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Roboto", "Segoe UI", sans-serif))',
    geometric: '"Avenir Next", "Futura", "Century Gothic", "Trebuchet MS", "Plus Jakarta Sans", "Inter", sans-serif',
    humanist: '"Optima", "Gill Sans", "Candara", "Segoe UI", sans-serif',
    serif: 'ui-serif, "New York", "Iowan Old Style", Georgia, "Times New Roman", serif',
    mono: 'ui-monospace, "SF Mono", "Menlo", "Consolas", "Roboto Mono", monospace',
  };

  function resolveNodaliaFontFamily(raw: unknown): string {
    const text = String(raw ?? "").trim();
    if (!text) return "";
    if (Object.prototype.hasOwnProperty.call(NODALIA_FONT_PRESETS, text)) {
      return NODALIA_FONT_PRESETS[text] || "";
    }
    if (text.length > 120 || /[{};<>()\\@\r\n\0]/.test(text)) {
      return "";
    }
    return text;
  }

  function applyCardFontFamily(host: HTMLElement, config: unknown) {
    if (!host || !host.style || typeof host.style.setProperty !== "function") return;
    const raw = isObject(config) ? config.font_family : "";
    const resolved = resolveNodaliaFontFamily(raw);
    const current = host.style.getPropertyValue("--nodalia-font-family");
    if (resolved) {
      if (current !== resolved) host.style.setProperty("--nodalia-font-family", resolved);
    } else if (current) {
      host.style.removeProperty("--nodalia-font-family");
    }
  }

  function syncEditorFontFamilyControl(editorHost: UtilsHost, sections: HTMLElement[]) {
    const stylesSection = sections.find(sec => Boolean(sec.querySelector('[data-editor-toggle="styles"], [data-field^="styles."]')))
      || sections[0];
    if (!stylesSection) return;
    const grid = stylesSection.querySelector<HTMLElement>(":scope > .editor-grid")
      || stylesSection.querySelector<HTMLElement>(".editor-grid");
    if (!grid) return;

    const hostRecord = editorHost as unknown as Record<string, unknown>;
    const rawConfig = isObject(hostRecord._config)
      ? hostRecord._config
      : isObject(hostRecord.config)
        ? hostRecord.config
        : null;
    if (!rawConfig) return;

    const lang = window.NodaliaI18n?.resolveLanguage?.(hostRecord._hass ?? hostRecord.hass, "") || "en";
    const isEs = lang === "es";
    const currentRaw = typeof rawConfig.font_family === "string" ? rawConfig.font_family.trim() : "";
    const isPreset = currentRaw === "" || Object.prototype.hasOwnProperty.call(NODALIA_FONT_PRESETS, currentRaw);
    const selectVal = currentRaw === "rounded" ? "" : isPreset ? currentRaw : "__custom__";

    let wrap = grid.querySelector<HTMLElement>("[data-nodalia-font-control]");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "editor-field editor-field--full";
      wrap.setAttribute("data-nodalia-font-control", "1");
      wrap.innerHTML = `
        <span>${isEs ? "Tipografía de la tarjeta" : "Card font family"}</span>
        <select data-nodalia-font-select>
          <option value="">${isEs ? "Redondeada elegante (Nodalia 3.1)" : "Rounded cozy (Nodalia 3.1)"}</option>
          <option value="system">${isEs ? "Sistema / Home Assistant" : "System / Home Assistant"}</option>
          <option value="geometric">${isEs ? "Geométrica (Avenir / Futura)" : "Geometric (Avenir / Futura)"}</option>
          <option value="humanist">${isEs ? "Humanista (Optima / Gill Sans)" : "Humanist (Optima / Gill Sans)"}</option>
          <option value="serif">${isEs ? "Editorial (Serif)" : "Editorial (Serif)"}</option>
          <option value="mono">${isEs ? "Monospace (Técnica)" : "Monospace"}</option>
          <option value="__custom__">${isEs ? "Personalizada…" : "Custom…"}</option>
        </select>
        <input type="text" data-nodalia-font-input placeholder="${isEs ? "Ej: Avenir Next, Georgia, Futura" : "e.g. Avenir Next, Georgia, Futura"}" hidden />
      `;
      const emitFont = (nextVal: string) => {
        const latest = isObject(hostRecord._config)
          ? hostRecord._config
          : isObject(hostRecord.config)
            ? hostRecord.config
            : rawConfig;
        const next = { ...latest } as Record<string, unknown>;
        const cleaned = nextVal.trim();
        if (cleaned) next.font_family = cleaned;
        else delete next.font_family;
        if (isObject(hostRecord._config)) hostRecord._config = next;
        if (isObject(hostRecord.config)) hostRecord.config = next;
        editorHost.dispatchEvent(new CustomEvent("config-changed", {
          bubbles: true,
          composed: true,
          detail: { config: next },
        }));
      };
      let customInputTimer: ReturnType<typeof setTimeout> | null = null;
      const sel = wrap.querySelector<HTMLSelectElement>("[data-nodalia-font-select]");
      const inp = wrap.querySelector<HTMLInputElement>("[data-nodalia-font-input]");
      sel?.addEventListener("change", event => {
        event.stopPropagation();
        const v = sel.value;
        if (v === "__custom__") {
          if (inp) {
            inp.hidden = false;
            inp.focus();
          }
          return;
        }
        if (customInputTimer) { clearTimeout(customInputTimer); customInputTimer = null; }
        if (inp) inp.hidden = true;
        emitFont(v);
      });
      inp?.addEventListener("change", event => {
        event.stopPropagation();
        if (customInputTimer) { clearTimeout(customInputTimer); customInputTimer = null; }
        emitFont(inp.value);
      });
      inp?.addEventListener("input", event => {
        event.stopPropagation();
        if (customInputTimer) clearTimeout(customInputTimer);
        customInputTimer = setTimeout(() => {
          customInputTimer = null;
          emitFont(inp.value);
        }, 280);
      });
      grid.append(wrap);
    }
    const sel = wrap.querySelector<HTMLSelectElement>("[data-nodalia-font-select]");
    const inp = wrap.querySelector<HTMLInputElement>("[data-nodalia-font-input]");
    if (sel && sel !== editorHost.shadowRoot?.activeElement) {
      sel.value = selectVal;
    }
    if (inp) {
      const showCustom = selectVal === "__custom__" || (sel?.value === "__custom__");
      inp.hidden = !showCustom;
      if (!isPreset && inp !== editorHost.shadowRoot?.activeElement) {
        inp.value = currentRaw;
      }
    }
  }

  const editorSectionStates = new WeakMap<HTMLElement, Map<string, boolean>>();

  function normalizeEditorSectionHeaderLayout(header: HTMLElement, extraControl?: HTMLElement) {
    let heading = header.querySelector<HTMLElement>(":scope > .editor-section__heading");
    if (!heading) {
      const existingWrap = [...header.children].find(
        child => child instanceof HTMLElement
          && child.tagName === "DIV"
          && !child.classList.contains("editor-section__actions")
          && !child.classList.contains("editor-section__header-controls")
          && Boolean(child.querySelector(".editor-section__title"))
      );
      if (existingWrap instanceof HTMLElement) {
        existingWrap.classList.add("editor-section__heading");
        heading = existingWrap;
      } else {
        const titleEl = header.querySelector<HTMLElement>(":scope > .editor-section__title");
        const hintEl = header.querySelector<HTMLElement>(":scope > .editor-section__hint");
        if (titleEl || hintEl) {
          heading = document.createElement("div");
          heading.className = "editor-section__heading";
          header.insertBefore(heading, header.firstChild);
          if (titleEl) heading.append(titleEl);
          if (hintEl) heading.append(hintEl);
        }
      }
    }
    let controls = header.querySelector<HTMLElement>(":scope > .editor-section__header-controls");
    const movableControls = [...header.children].filter(
      child => child instanceof HTMLElement
        && child !== heading
        && child !== controls
        && (child.tagName === "BUTTON" || child.classList.contains("editor-section__actions"))
    );
    if ((movableControls.length > 0 || extraControl) && !controls) {
      controls = document.createElement("div");
      controls.className = "editor-section__header-controls";
      header.append(controls);
    }
    if (controls) {
      movableControls.forEach(node => controls?.append(node));
      if (extraControl && extraControl.parentElement !== controls) {
        controls.append(extraControl);
      }
    }
  }

  function enhanceEditorSections(editorHost:UtilsHost) {
    if (!(editorHost instanceof HTMLElement) || !editorHost.shadowRoot) {
      return;
    }
    const editorRoot = editorHost.shadowRoot.querySelector<HTMLElement>(".editor");
    if (!editorRoot) {
      return;
    }
    const sections = [...editorRoot.querySelectorAll<HTMLElement>(":scope > .editor-section")];
    if (sections.length <= 1) {
      return;
    }
    let stateMap = editorSectionStates.get(editorHost);
    if (!stateMap) {
      stateMap = new Map<string, boolean>();
      editorSectionStates.set(editorHost, stateMap);
    }
    const activeEl = editorHost.shadowRoot.activeElement;
    sections.forEach((section, index) => {
      const header = section.querySelector<HTMLElement>(":scope > .editor-section__header");
      if (!header) {
        return;
      }
      const nativeToggle = section.querySelector<HTMLButtonElement>("[data-editor-toggle]");
      if (nativeToggle) {
        section.dataset.editorAccordion = "native";
        const isExpanded = nativeToggle.getAttribute("aria-expanded") === "true";
        section.classList.toggle("is-collapsed", !isExpanded);
        normalizeEditorSectionHeaderLayout(header);
        if (header.dataset.nodaliaAccordionBound !== "1") {
          header.dataset.nodaliaAccordionBound = "1";
          header.addEventListener("click", event => {
            const target = event.target instanceof Element ? event.target : null;
            if (target?.closest("button, input, select, textarea, a, label")) {
              return;
            }
            nativeToggle.click();
          });
        }
        return;
      }

      const titleText = header.querySelector(".editor-section__title")?.textContent?.trim() || "";
      const key = section.dataset.editorSectionKey
        || (index === 0 ? "__first__" : `sec-${index}-${titleText.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 36)}`);
      let isOpen = stateMap.has(key) ? stateMap.get(key) === true : index === 0;
      if (!isOpen && activeEl instanceof Node && section.contains(activeEl) && !header.contains(activeEl)) {
        isOpen = true;
        stateMap.set(key, true);
      }

      section.dataset.editorAccordion = "auto";
      section.dataset.editorSectionKey = key;

      let chevron = header.querySelector<HTMLButtonElement>("[data-editor-section-toggle]");
      if (!chevron) {
        chevron = document.createElement("button");
        chevron.type = "button";
        chevron.className = "editor-section__chevron";
        chevron.setAttribute("data-editor-section-toggle", key);
        chevron.setAttribute("aria-label", titleText || "Toggle section");
        chevron.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>';
      }
      normalizeEditorSectionHeaderLayout(header, chevron);

      const applyState = (open: boolean) => {
        stateMap?.set(key, open);
        section.classList.toggle("is-collapsed", !open);
        chevron?.setAttribute("aria-expanded", open ? "true" : "false");
      };
      applyState(isOpen);

      if (header.dataset.nodaliaAccordionBound !== "1") {
        header.dataset.nodaliaAccordionBound = "1";
        header.addEventListener("click", event => {
          const target = event.target instanceof Element ? event.target : null;
          const clickedChevron = target?.closest("[data-editor-section-toggle]");
          const clickedOtherButton = !clickedChevron && target?.closest("button, input, select, textarea, a, label");
          if (clickedOtherButton) {
            if (section.classList.contains("is-collapsed")) {
              applyState(true);
            }
            return;
          }
          event.preventDefault();
          applyState(section.classList.contains("is-collapsed"));
          clampEditorDialogScroll(editorHost);
        });
      }
    });
    syncEditorFontFamilyControl(editorHost, sections);
  }

  function bindEditorDialogLayoutFix(editorHost:UtilsHost) {
    if (!(editorHost instanceof HTMLElement)) {
      return;
    }
    enhanceEditorSections(editorHost);
    if (findParentNodaliaEditorHost(editorHost)) {
      releaseEditorDialogLayoutFix(editorHost);
      return;
    }
    const pane = findLovelaceElementEditorPane(editorHost);
    if (!pane) {
      return;
    }
    releaseEditorDialogLayoutFix(editorHost);
    const previous = {
      alignSelf: pane.style.alignSelf,
      height: pane.style.height,
      minHeight: pane.style.minHeight,
      maxHeight: pane.style.maxHeight,
      overflowY: pane.style.overflowY,
      overflowAnchor: pane.style.overflowAnchor,
    };
    const scrollAncestors = getEditorDialogScrollAncestors(editorHost);
    const previewPanes = getEditorDialogPreviewPanes(editorHost);
    const previousAncestors = scrollAncestors.map(node => ({
      node,
      overscrollBehaviorY: node.style.overscrollBehaviorY,
      overflowAnchor: node.style.overflowAnchor,
    }));
    const previousPreviewPanes = previewPanes.map(node => ({
      node,
      overscrollBehaviorY: node.style.overscrollBehaviorY,
      overflowAnchor: node.style.overflowAnchor,
      overflowY: node.style.overflowY,
      scrollTop: node.scrollTop,
    }));
    pane.style.alignSelf = "flex-start";
    pane.style.height = "auto";
    pane.style.minHeight = "0";
    const viewportHeightUnit = typeof CSS !== "undefined" && CSS.supports?.("height", "100dvh")
      ? "100dvh"
      : "100vh";
    pane.style.maxHeight = `var(--code-mirror-max-height, calc(${viewportHeightUnit} - 209px))`;
    pane.style.overflowY = "auto";
    pane.style.overflowAnchor = "none";
    previousAncestors.forEach(({ node }) => {
      node.style.overscrollBehaviorY = "contain";
      node.style.overflowAnchor = "none";
    });
    previousPreviewPanes.forEach(({ node }) => {
      node.style.overscrollBehaviorY = "contain";
      node.style.overflowAnchor = "none";
      node.style.overflowY = "auto";
    });
    const onScroll = () => {
      if (editorHost._nodaliaEditorDialogClampFrame) {
        return;
      }
      editorHost._nodaliaEditorDialogClampFrame = window.requestAnimationFrame(() => {
        editorHost._nodaliaEditorDialogClampFrame = 0;
        runEditorDialogScrollClamp(editorHost);
      });
    };
    const onPreviewWheel:EventListener = event => {
      if(!(event instanceof WheelEvent)) return;
      const node = event.currentTarget;
      const deltaY = Number(event.deltaY) || 0;
      if (canPreviewPaneScroll(node, deltaY)) {
        event.stopPropagation();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      onScroll();
    };
    window.addEventListener("scroll", onScroll, true);
    scrollAncestors.forEach(node => node.addEventListener("scroll", onScroll, { passive: true }));
    previewPanes.forEach(node => node.addEventListener("wheel", onPreviewWheel, { passive: false }));
    editorHost._nodaliaEditorDialogLayoutPane = pane;
    editorHost._nodaliaEditorDialogLayoutRelease = () => {
      window.removeEventListener("scroll", onScroll, true);
      scrollAncestors.forEach(node => node.removeEventListener("scroll", onScroll));
      previewPanes.forEach(node => node.removeEventListener("wheel", onPreviewWheel));
      if (editorHost._nodaliaEditorDialogClampFrame) {
        window.cancelAnimationFrame(editorHost._nodaliaEditorDialogClampFrame);
        editorHost._nodaliaEditorDialogClampFrame = 0;
      }
      previousAncestors.forEach(({ node, overscrollBehaviorY, overflowAnchor }) => {
        node.style.overscrollBehaviorY = overscrollBehaviorY;
        node.style.overflowAnchor = overflowAnchor;
      });
      previousPreviewPanes.forEach(({ node, overscrollBehaviorY, overflowAnchor, overflowY, scrollTop }) => {
        node.style.overscrollBehaviorY = overscrollBehaviorY;
        node.style.overflowAnchor = overflowAnchor;
        node.style.overflowY = overflowY;
        node.scrollTop = scrollTop;
      });
      pane.style.alignSelf = previous.alignSelf;
      pane.style.height = previous.height;
      pane.style.minHeight = previous.minHeight;
      pane.style.maxHeight = previous.maxHeight;
      pane.style.overflowY = previous.overflowY;
      pane.style.overflowAnchor = previous.overflowAnchor;
      editorHost._nodaliaEditorDialogLayoutPane = null;
    };
  }

  function releaseEditorDialogLayoutFix(editorHost:UtilsHost) {
    if(editorHost?._nodaliaEditorDialogLayoutFrame) {
      window.cancelAnimationFrame(editorHost._nodaliaEditorDialogLayoutFrame);
      editorHost._nodaliaEditorDialogLayoutFrame=0;
    }
    if (editorHost?._nodaliaEditorDialogLayoutRelease) {
      editorHost._nodaliaEditorDialogLayoutRelease();
      editorHost._nodaliaEditorDialogLayoutRelease = null;
    }
  }

  function runEditorDialogScrollClamp(editorHost:UtilsHost) {
    if (
      !(editorHost instanceof HTMLElement)
      || !editorHost.isConnected
      || findParentNodaliaEditorHost(editorHost)
    ) {
      return;
    }
    const editorContent = editorHost.shadowRoot?.querySelector(".editor") || editorHost;
    const contentRect = editorContent instanceof HTMLElement
      ? editorContent.getBoundingClientRect()
      : null;
    const nodes = getEditorDialogScrollAncestors(editorHost);
    for (const node of nodes) {
      const style = getComputedStyle(node);
      const scrollable =
        /(auto|scroll|overlay)/.test(style.overflowY) &&
        node.scrollHeight > node.clientHeight + 1;
      if (scrollable) {
        const maxScroll = Math.max(0, node.scrollHeight - node.clientHeight);
        if (node.scrollTop > maxScroll) {
          node.scrollTop = maxScroll;
        }
        if (contentRect) {
          const scrollportRect = node.getBoundingClientRect();
          const emptyBottomGap = scrollportRect.bottom - contentRect.bottom;
          if (emptyBottomGap > EDITOR_DIALOG_EMPTY_GAP_CLAMP_PX && node.scrollTop > 0) {
            node.scrollTop = Math.max(
              0,
              node.scrollTop - Math.ceil(emptyBottomGap - EDITOR_DIALOG_EMPTY_GAP_CLAMP_PX)
            );
          }
        }
      }
    }
    getEditorDialogPreviewPanes(editorHost).forEach(node => {
      const maxScroll = Math.max(0, node.scrollHeight - node.clientHeight);
      if (node.scrollTop > maxScroll) {
        node.scrollTop = maxScroll;
      }
    });
  }

  function canPreviewPaneScroll(node:unknown, deltaY:number) {
    if (!(node instanceof HTMLElement) || !Number.isFinite(deltaY) || deltaY === 0) {
      return false;
    }
    const maxScroll = Math.max(0, node.scrollHeight - node.clientHeight);
    if (maxScroll <= 1) {
      return false;
    }
    return deltaY > 0
      ? node.scrollTop < maxScroll - 1
      : node.scrollTop > 1;
  }

  function clampEditorDialogScroll(editorHost:UtilsHost) {
    if (!(editorHost instanceof HTMLElement) || typeof window === "undefined") {
      return;
    }
    enhanceEditorSections(editorHost);
    if(editorHost._nodaliaEditorDialogLayoutFrame) return;
    const frame=window.requestAnimationFrame(() => {
      if(editorHost._nodaliaEditorDialogLayoutFrame!==frame) return;
      editorHost._nodaliaEditorDialogLayoutFrame=0;
      if (!editorHost.isConnected) {
        return;
      }
      bindEditorDialogLayoutFix(editorHost);
      runEditorDialogScrollClamp(editorHost);
    });
    editorHost._nodaliaEditorDialogLayoutFrame=frame;
  }

  function scheduleDeferTimer(host:object,callback:()=>void,delayMs:number) {
    const timers=ownedDeferTimers(host);
    const timer=window.setTimeout(()=>{if(!timers.delete(timer)) return;callback();},delayMs);
    timers.add(timer);return timer;
  }

  function isEditorTextControl(value:unknown):value is HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement {
    return (
      (typeof HTMLInputElement !== "undefined" && value instanceof HTMLInputElement)
      || (typeof HTMLTextAreaElement !== "undefined" && value instanceof HTMLTextAreaElement)
      || (typeof HTMLSelectElement !== "undefined" && value instanceof HTMLSelectElement)
    );
  }

  /** Captures the editor control and caret without retaining a detached DOM node. */
  function captureEditorFocusState(editorHost:UtilsHost) {
    const activeElement = editorHost?.shadowRoot?.activeElement;
    if (!isEditorTextControl(activeElement)) {
      return null;
    }
    const field = String(activeElement.dataset?.field || "");
    if (!field) {
      return null;
    }
    const supportsSelection =
      !(activeElement instanceof HTMLSelectElement)
      && typeof activeElement.selectionStart === "number"
      && typeof activeElement.selectionEnd === "number";
    return {
      selector: `[data-field="${escapeSelectorValue(field)}"]`,
      selectionEnd: supportsSelection && !(activeElement instanceof HTMLSelectElement) ? activeElement.selectionEnd : null,
      selectionStart: supportsSelection && !(activeElement instanceof HTMLSelectElement) ? activeElement.selectionStart : null,
      type: activeElement.type,
    };
  }

  /** Restores focus after an editor render while keeping Lovelace scroll stable. */
  function restoreEditorFocusState(editorHost:UtilsHost, focusState:EditorFocusState|null) {
    if (!focusState?.selector || !editorHost?.shadowRoot) {
      return;
    }
    const target = editorHost.shadowRoot.querySelector(focusState.selector);
    if (!isEditorTextControl(target)) {
      return;
    }
    try {
      target.focus({ preventScroll: true });
    } catch (_error) {
      target.focus();
    }
    const canRestoreSelection =
      !(target instanceof HTMLSelectElement)
      && focusState.type !== "checkbox"
      && typeof focusState.selectionStart === "number"
      && typeof focusState.selectionEnd === "number"
      && typeof target.setSelectionRange === "function";
    if (!canRestoreSelection || target instanceof HTMLSelectElement) {
      return;
    }
    try {
      target.setSelectionRange(focusState.selectionStart, focusState.selectionEnd);
    } catch (_error) {
      // Some input types expose selection properties but reject setSelectionRange.
    }
  }

  /**
   * Idempotently binds a declarative event map to a component shadow root.
   * The same map key can later be released during disconnectedCallback.
   */
  type ListenerInput=readonly [string,EventListener,(boolean|AddEventListenerOptions)?]|{type:string;listener:EventListener;options?:boolean|AddEventListenerOptions};
  const isListenerTuple=(item:ListenerInput):item is readonly [string,EventListener,(boolean|AddEventListenerOptions)?]=>Array.isArray(item);
  function bindShadowListeners(host:UtilsHost,listeners:readonly ListenerInput[],key="editor") {
    const root=host?.shadowRoot;
    if(!root || !Array.isArray(listeners)) return false;
    const groups=host._nodaliaShadowListenerGroups??new Map<string,{root:ShadowRoot;listeners:ShadowListener[]}>();
    host._nodaliaShadowListenerGroups=groups;
    if(groups.has(key)) return false;
    const active:ShadowListener[]=listeners.map(item=>{
      if(!item || typeof item!=="object") return null;
      const row=isListenerTuple(item)?{type:item[0],listener:item[1],options:item[2]}:{type:item.type,listener:item.listener,options:item.options};
      return typeof row.type==="string" && typeof row.listener==="function"?row:null;
    }).filter((item):item is ShadowListener=>item!==null);
    active.forEach(item=>root.addEventListener(item.type,item.listener,item.options));
    groups.set(key,{root,listeners:active});return true;
  }
  function releaseShadowListeners(host:UtilsHost,key="editor") {
    const groups=host?._nodaliaShadowListenerGroups;
    const group=groups?.get(key);if(!group) return false;
    group.listeners.forEach(item=>group.root.removeEventListener(item.type,item.listener,item.options));
    groups?.delete(key);return true;
  }

  /** Replaces `{token}` placeholders in an already translated editor or runtime label. */
  function applyLabelValues(text:unknown, values:Record<string,unknown> = {}) {
    return String(text ?? "").replace(/\{([a-zA-Z0-9_]+)\}/g, (match, token) => (
      Object.prototype.hasOwnProperty.call(values, token) ? String(values[token] ?? "") : match
    ));
  }

  /** Compact fingerprint of an Engine status snapshot, so editors only re-render on real changes. */
  function engineStatusSignature(engineValue:unknown) {
    if(!engineValue) return "";
    const engine=isObject(engineValue)?engineValue:{};
    const caps = isObject(engine.caps)?engine.caps:{};
    const health = isObject(engine.health)?engine.health:{};
    return [
      engine.available === true ? "1" : "0",
      String(engine.version || ""),
      caps.notificationsBackground === true ? "1" : "0",
      caps.notificationsInbox === true ? "1" : "0",
      caps.climateSchedules === true ? "1" : "0",
      caps.climateOverrides === true ? "1" : "0",
      Number(health.profile_count) || 0,
      Number(health.schedule_count) || 0,
      Number(health.inbox_count) || 0,
      Number(health.override_count) || 0,
    ].join("|");
  }

  function renderEditorEngineBannerStyles() { return engineBannerStyles; }

  /**
   * Shared "Engine active" banner for card editors.
   * `label` resolves editor catalog keys (`ed.engine.*`) for the calling editor.
   */
  function renderEditorEngineBannerHtml(options:Record<string,unknown> = {}) {
    const engine = isObject(options.engine)?options.engine:{};
    const label = (key:string)=>{const value=options.label;return typeof value === "function" ? String(value(key)) : key;};
    if (!engine || engine.available !== true) {
      return "";
    }
    const health = isObject(engine.health)?engine.health:{};
    const version = applyLabelValues(label("ed.engine.active_version"), { version: engine.version || "—" });
    const summary = applyLabelValues(label("ed.engine.health_summary"), {
      profiles: Number(health.profile_count) || 0,
      schedules: Number(health.schedule_count) || 0,
      inbox: Number(health.inbox_count) || 0,
    });
    const extraRows = (Array.isArray(options.extraRows) ? options.extraRows : [])
      .filter(row => typeof row === "string" && row.trim() !== "")
      .map(row => `<div class="editor-engine-banner__meta">${escapeHtml(row)}</div>`)
      .join("");

    return `
      <div class="editor-engine-banner ${options.fullWidthClass || "editor-field--full"}">
        <ha-icon icon="mdi:shield-check-outline"></ha-icon>
        <div class="editor-engine-banner__copy">
          <div class="editor-engine-banner__title">${escapeHtml(label("ed.engine.active_title"))}</div>
          <div class="editor-engine-banner__meta">${escapeHtml(version)}</div>
          <div class="editor-engine-banner__meta">${escapeHtml(summary)}</div>
          ${extraRows}
        </div>
      </div>
    `;
  }

  function renderReducedMotionStyles() { return reducedMotionStyles; }

  /**
   * Compose ha-card surface paints as a single background stack.
   * Keeps glaze on the same layer as the base fill so Gecko does not open
   * sub-pixel seams between absolute ::before/::after fills and
   * overflow:hidden + border-radius clipping.
   *
   * Ambient radial/diagonal washes must be baked into `base` by the caller.
   * Stacking extra transparent gradient layers on top of a nested
   * color-mix/var tinted base can make WebKit drop or punch through the
   * whole background, leaving a flat untinted card.
   */
  function composeCardSurfaceBackground(options:NonNullable<Parameters<NonNullable<NodaliaUtilsApi["composeCardSurfaceBackground"]>>[0]> = {}) {
    const base = String(options.base || "var(--ha-card-background)").trim() || "var(--ha-card-background)";
    const accentColor =
      String(options.accentColor || "var(--primary-color)").trim() || "var(--primary-color)";
    const glazeStrengthRaw = Number(options.glazeStrength);
    const glazeStrength = Number.isFinite(glazeStrengthRaw) ? Math.max(0, glazeStrengthRaw) : 22;
    const glazeNeutralStrengthRaw = Number(options.glazeNeutralStrength);
    const glazeNeutralStrength = Number.isFinite(glazeNeutralStrengthRaw)
      ? Math.max(0, glazeNeutralStrengthRaw)
      : 5;
    const glazeMode = options.glazeMode === "neutral" || options.glazeMode === "none"
      ? options.glazeMode
      : "accent";
    const extraLayers = Array.isArray(options.extraLayers)
      ? options.extraLayers.filter(layer => typeof layer === "string" && layer.trim() !== "")
      : [];
    const layers = [...extraLayers];

    if (glazeMode === "accent" && glazeStrength > 0) {
      const textWash = Number.isFinite(Number(options.glazeTextWash))
        ? Math.max(0, Number(options.glazeTextWash))
        : 6;
      layers.push(
        `linear-gradient(180deg, color-mix(in srgb, ${accentColor} ${glazeStrength}%, color-mix(in srgb, var(--primary-text-color) ${textWash}%, transparent)), rgba(255, 255, 255, 0))`,
      );
    } else if (glazeMode === "neutral" && glazeNeutralStrength > 0) {
      layers.push(
        `linear-gradient(180deg, color-mix(in srgb, var(--primary-text-color) ${glazeNeutralStrength}%, transparent), rgba(255, 255, 255, 0))`,
      );
    }

    layers.push(base);
    return layers.join(", ");
  }

  const api = {
    isObject,
    isUnsafeConfigPathKey,
    setByPath,
    deleteByPath,
    deepClone,
    deepEqual,
    mergeDeep,
    compactConfig,
    shouldUseCompactCardLayout,
    resolveCompactLayoutParentWidth,
    shouldShowCompactCardTitle,
    getByPath,
    clamp,
    escapeHtml,
    escapeSelectorValue,
    fireEvent,
    normalizeTextKey,
    stripEqualToDefaults,
    editorStatesSignature,
    editorFilteredStatesSignature,
    editorSortLocale,
    sanitizeActionUrl,
    sanitizeCssValue,
    sanitizeStyleTree,
    mountEntityPickerHost,
    mountIconPickerHost,
    postHomeAssistantWebhook,
    warnStrictServiceDenied,
    registerCustomCard,
    findStubEntityIds,
    createEntitySuggestion,
    renderEditorChipBorderRadiusHtml,
    renderEditorCardBorderRadiusHtml,
    bindHostPointerHoldGesture,
    installPointerFocusRingGuard,
    isKeyboardActivationEvent,
    bindModalFocus,
    releaseModalFocus,
    cancelCardZoneTap,
    scheduleCardZoneTap,
    isNodaliaSliderChromeHit,
    renderLovelaceEntityGuardCardHtml,
    renderLovelaceEntityGuardForEntities,
    applyLabelValues,
    engineStatusSignature,
    renderEditorEngineBannerStyles,
    renderEditorEngineBannerHtml,
    renderEditorCollapsibleToggleHtml,
    renderEditorCollapsibleSectionHeaderHtml,
    getEntityFriendlyName,
    applyDefaultConfigNameFromEntity,
    coerceCardTapAction,
    applyCardTapActionField,
    invokeHomeAssistantService,
    renderCardEmptyStateDocument,
    bindEditorDialogLayoutFix,
    releaseEditorDialogLayoutFix,
    clampEditorDialogScroll,
    enhanceEditorSections,
    renderReducedMotionStyles,
    composeCardSurfaceBackground,
    captureEditorFocusState,
    restoreEditorFocusState,
    bindShadowListeners,
    releaseShadowListeners,
    scheduleDeferTimer,
    clearDeferTimers,
    normalizeSecurityConfig,
    defineLazyCustomElement,
  };

  if (typeof window !== "undefined") {
    ensureCustomCardsDeduped();
    window.NodaliaUtils = api;
    installPointerFocusRingGuard();
  }
})();
