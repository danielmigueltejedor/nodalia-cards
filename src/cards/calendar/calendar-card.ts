import cardFocusStyles from "../../shared/card-focus.css";
import { invokeSafely } from "../../shared/invoke-safely";
import {
  CALENDAR_DELETE_RECURRENCE_THIS,
  CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE,
  CARD_TAG,
  EDITOR_TAG,
  HAPTIC_PATTERNS,
} from "./calendar-constants";
import calendarComposerStyles from "./calendar-composer.css";
import type { HomeAssistant, HassEntity } from "../../core/types/home-assistant";
import { escapeHtml, isObject } from "./calendar-runtime";
import { DEFAULT_CONFIG, normalizeConfig } from "./calendar-config";
import {
  appendNodaliaEventMetadata,
  calendarEventKey,
  calendarEventRecurrenceId,
  calendarEventUid,
  dateInputIsBeforeToday,
  daysFromTimeRange,
  deepClone,
  eventDate,
  eventIsAllDay,
  extractNodaliaEventColor,
  forecastDayKey,
  formatDateLabel,
  formatTimeLabel,
  getDateTimeFormatter,
  normalizeCalendarFetchResult,
  parseCalendarDateOnlyLocal,
  pickFirstFiniteNumber,
  sanitizeCalendarTint,
  shouldDarkenCalendarBubbleIconGlyph,
  stripNodaliaEventMetadata,
  supportedWeatherForecastTypes,
  weatherConditionIcon,
  withForecastDateFromKey
} from "./calendar-helpers";

type CalendarConfig = ReturnType<typeof normalizeConfig>;
type CalendarEvent = Record<string, unknown> & { _entity: string };
type CalendarGroup = { label: string; dayKey: string; dayDate: Date; events: CalendarEvent[] };
type ForecastRow = Record<string, unknown>;
type WeatherDay = { condition: string; tempMax: number | null; tempMin: number | null };
type WeatherMap = Map<string, WeatherDay>;
type MonthCell = { kind: "pad" } | { kind: "day"; day: number; date: Date };
function createCalendarSignature(prefix: string) {
  let hash = 2166136261;
  return {
    mix(value: unknown) {
      const text = value === null || value === undefined ? "" : String(value);
      for (let i = 0; i < text.length; i += 1) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619) >>> 0;
      }
      hash = Math.imul(hash ^ 0x9e3779b9, 16777619) >>> 0;
    },
    key: () => `${prefix}:${hash.toString(36)}`,
  };
}
let _lazyNodaliaCalendarCard: CustomElementConstructor | undefined;
export function loadNodaliaCalendarCard() {
  if (_lazyNodaliaCalendarCard) {
    return _lazyNodaliaCalendarCard;
  }
class NodaliaCalendarCard extends HTMLElement {
  declare private _contextConnection: HomeAssistant["connection"];
  declare private _contextAuth: HomeAssistant["auth"];
  declare private _contextUser: string;
  declare _contextGeneration: number;
  declare _composerGeneration: number;
  declare _composerSavingGeneration: number | null;
  declare _weatherSubscriptionGeneration: number;
  declare _weatherForecastRevision: number;
  declare _weatherForecastConnection: HomeAssistant["connection"];
  declare _config: CalendarConfig;
  declare _hass: HomeAssistant | null;
  declare _events: CalendarEvent[];
  declare _error: string;
  declare _lastRenderSignature: string;
  declare _nativeComposerError: string;
  declare _nativeComposerCalendarValue: string;
  declare _expandedMonthDayKey: string;
  declare _expandedEventDetailKey: string;
  declare _deleteRecurringChoiceKey: string;
  declare _deleteRecurrenceError: string;
  declare _weatherForecastSubscriptionKey: string;
  declare _viewVisibilityObserver: IntersectionObserver | null;
  declare _weatherForecastByDay: WeatherMap;
  declare _weatherForecastEvents: Record<string, ForecastRow[]>;
  declare _weatherForecastSubscription: Promise<(() => void) | void> | null;
  declare _loading: boolean;
  declare _hadHass: boolean;
  declare _calendarEntrancePlayed: boolean;
  declare _expandedOverlayEntrancePlayed: boolean;
  declare _expandedOpen: boolean;
  declare _nativeEventComposerOpen: boolean;
  declare _expandedOpenedForDeleteRecurrenceOnly: boolean;
  declare _wasInViewport: boolean;
  declare _refreshInFlight: boolean;
  declare _refreshQueued: boolean;
  declare _refreshTimer: number;
  declare _calendarEntrancePlayFrame: number;
  declare _expandedOverlayEntrancePlayFrame: number;
  declare _refreshRunId: number;

  static getStubConfig(hass: HomeAssistant, entities: string[] = [], entitiesFallback: string[] = []) {
    const entityId = window.NodaliaUtils.findStubEntityIds(
      hass,
      entities,
      entitiesFallback,
      ["calendar"],
      1,
    )[0];
    return { ...deepClone(DEFAULT_CONFIG), calendars: entityId ? [{ entity: entityId }] : [] };
  }

  static getConfigElement() {
    return document.createElement(EDITOR_TAG);
  }

  static getEntitySuggestion(hass: HomeAssistant, entityId: string) {
    return window.NodaliaUtils.createEntitySuggestion(CARD_TAG, hass, entityId, {
      domains: ["calendar"],
      buildConfig: (_hass, selectedEntityId) => ({ calendars: [{ entity: selectedEntityId }] }),
    });
  }

  getCardSize() {
    const visible = Math.max(1, Math.min(Number(this._config?.max_visible_events) || 2, 6));
    return Math.min(8, visible + 2);
  }

  getGridOptions() {
    return { columns: "full", min_columns: 6, min_rows: 2, rows: "auto" };
  }

  constructor() {
    super();
    this._nodaliaConstruct();
  }

  _nodaliaConstruct() {this.attachShadow({ mode: "open" });
    this._contextGeneration = 0;
    this._composerGeneration = 0;
    this._composerSavingGeneration = null;
    this._weatherSubscriptionGeneration = 0;
    this._weatherForecastRevision = 0;
    this._weatherForecastConnection = undefined;
    this._config = normalizeConfig(DEFAULT_CONFIG);
    this._hass = null;
    this._contextConnection = undefined;
    this._contextAuth = undefined;
    this._contextUser = "";
    this._events = [];
    this._loading = false;
    this._error = "";
    this._refreshTimer = 0;
    this._hadHass = false;
    this._lastRenderSignature = "";
    this._calendarEntrancePlayed = false;
    /** Evita repetir la animacion del panel expandido en cada re-render. */
    this._expandedOverlayEntrancePlayed = false;
    this._calendarEntrancePlayFrame = 0;
    this._expandedOverlayEntrancePlayFrame = 0;
    this._expandedOpen = false;
    this._composerGeneration += 1;
    this._nativeEventComposerOpen = false;
    this._nativeComposerError = "";
    this._nativeComposerCalendarValue = "";
    /** Month popup: `Y-M-D` (M 0–11) when a single-day view is open; empty string = full month grid */
    this._expandedMonthDayKey = "";
    this._expandedEventDetailKey = "";
    /** Event `calendarEventKey` while choosing how to delete a recurring instance. */
    this._deleteRecurringChoiceKey = "";
    /** Shown inside the recurrence-delete dialog after `calendar/event/delete` fails. */
    this._deleteRecurrenceError = "";
    /** True when expanded was auto-opened from compact list for the recurrence-delete dialog only. */
    this._expandedOpenedForDeleteRecurrenceOnly = false;
    this._onShadowClick = this._onShadowClick.bind(this);
    this._onShadowKeydown = this._onShadowKeydown.bind(this);
    this._onDocVisibility = this._onDocVisibility.bind(this);
    this._onExternalOpenRequest = this._onExternalOpenRequest.bind(this);
    this._viewVisibilityObserver = null;
    this._wasInViewport = false;
    this._weatherForecastByDay = new Map();
    this._weatherForecastEvents = {};
    this._weatherForecastSubscription = null;
    this._weatherForecastSubscriptionKey = "";
    this._refreshInFlight = false;
    this._refreshQueued = false;
    this._refreshRunId = 0;
    }

  _uiText(path: string, fallback: string, values: Record<string, unknown> = {}) {
    if (window.NodaliaI18n?.translateCalendarUi) {
      return window.NodaliaI18n.translateCalendarUi(
        this._hass,
        this._config?.language ?? "auto",
        path,
        fallback,
        values,
      );
    }
    return fallback;
  }

  _timeRangeChipLabel(timeRange: unknown) {
    switch (timeRange || DEFAULT_CONFIG.time_range) {
      case "3d":
        return this._uiText("timeRange.threeDays", "3 days");
      case "1w":
        return this._uiText("timeRange.oneWeek", "1 week");
      case "2w":
        return this._uiText("timeRange.twoWeeks", "2 weeks");
      case "1m":
        return this._uiText("timeRange.oneMonth", "1 month");
      default:
        return this._uiText("timeRange.oneWeek", "1 week");
    }
  }

  _onDocVisibility() {
    if (typeof document === "undefined" || document.visibilityState !== "visible") {
      return;
    }
    if (!this._hass || !(this._config.calendars || []).some(c => c && c.entity)) {
      return;
    }
    void this._refreshEvents();
  }

  _triggerHaptic(styleOverride: string | null = null) {
    const haptics = this._config?.haptics || DEFAULT_CONFIG.haptics;
    if (haptics.enabled !== true) {
      return;
    }
    const style = styleOverride || haptics.style || DEFAULT_CONFIG.haptics.style;
    this.dispatchEvent(new CustomEvent("haptic", {
      bubbles: true,
      cancelable: false,
      composed: true,
      detail: style,
    }));
    if (haptics.fallback_vibrate === true && typeof navigator?.vibrate === "function") {
      const patterns: Record<string, number | number[]> = HAPTIC_PATTERNS;
      navigator.vibrate(patterns[style] || HAPTIC_PATTERNS.selection);
    }
  }

  _calendarMatchesExternalRequest(detail: Record<string, unknown> = {}) {
    const requested = String(detail.entity_id || detail.entity || "").trim();
    if (!requested) {
      return true;
    }
    return (this._config?.calendars || []).some(calendar => String(calendar?.entity || "").trim() === requested);
  }

  _openExpandedCalendar({ date = "", eventKey = "" }: { date?: unknown; eventKey?: unknown } = {}) {
    this._expandedMonthDayKey = "";
    const focusDate = eventDate(date);
    if ((this._config?.time_range || DEFAULT_CONFIG.time_range) === "1m" && focusDate) {
      this._expandedMonthDayKey = `${focusDate.getFullYear()}-${focusDate.getMonth()}-${focusDate.getDate()}`;
    }
    this._expandedEventDetailKey = String(eventKey || "");
    this._nativeComposerError = "";
    this._composerGeneration += 1;
    this._nativeEventComposerOpen = false;
    this._deleteRecurringChoiceKey = "";
    this._deleteRecurrenceError = "";
    this._expandedOpenedForDeleteRecurrenceOnly = false;
    this._expandedOpen = true;
    this._expandedOverlayEntrancePlayed = false;
    this._triggerHaptic("selection");
    this._renderIfChanged(true);
  }

  _onExternalOpenRequest(event: Event) {
    const detail: Record<string, unknown> = event instanceof CustomEvent && isObject(event.detail) ? event.detail : {};
    if (!this._calendarMatchesExternalRequest(detail)) {
      return;
    }
    event?.preventDefault?.();
    this._openExpandedCalendar({
      date: detail.date || detail.start || "",
      eventKey: detail.event_key || detail.eventKey || "",
    });
  }

  async _fetchCalendarEventsViaRest(entityId: string, start: Date, end: Date, hass = this._hass) {
    if (!hass?.auth?.fetchWithAuth || typeof hass.auth.fetchWithAuth !== "function") {
      return [];
    }
    const qs = `start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
    try {
      const response = await hass.auth.fetchWithAuth(
        `/api/calendars/${encodeURIComponent(entityId)}?${qs}`,
      );
      if (!response.ok) {
        return [];
      }
      const data = await response.json();
      return normalizeCalendarFetchResult(data);
    } catch (_error) {
      return [];
    }
  }

  connectedCallback() {
    this.shadowRoot?.addEventListener("click", this._onShadowClick);
    this.shadowRoot?.addEventListener("keydown", this._onShadowKeydown);
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", this._onDocVisibility);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("nodalia-calendar-card-open", this._onExternalOpenRequest);
    }
    this._attachViewVisibilityObserver();
    // Replay entrance animation whenever the card is re-attached to the dashboard view.
    this._cancelCalendarEntrancePlayFrames();
    this._calendarEntrancePlayed = false;
    if (this._hadHass) {
      this._renderIfChanged(true);
    }
    this._ensureWeatherForecastSubscription();
    void this._refreshEvents();
  }

  disconnectedCallback() {
    window.NodaliaUtils?.releaseModalFocus?.(this);
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this._onDocVisibility);
    }
    if (typeof window !== "undefined") {
      window.removeEventListener("nodalia-calendar-card-open", this._onExternalOpenRequest);
    }
    this._detachViewVisibilityObserver();
    this.shadowRoot?.removeEventListener("click", this._onShadowClick);
    this.shadowRoot?.removeEventListener("keydown", this._onShadowKeydown);
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
      this._refreshTimer = 0;
    }
    this._cancelCalendarEntrancePlayFrames();
    this._contextGeneration += 1;
    this._composerGeneration += 1;
    this._invalidateRefresh();
    this._calendarEntrancePlayed = false;
    this._wasInViewport = false;
    this._unsubscribeWeatherForecast();
  }

  _cancelCalendarEntrancePlayFrames() {
    if (this._calendarEntrancePlayFrame) {
      window.cancelAnimationFrame(this._calendarEntrancePlayFrame);
      this._calendarEntrancePlayFrame = 0;
    }
    if (this._expandedOverlayEntrancePlayFrame) {
      window.cancelAnimationFrame(this._expandedOverlayEntrancePlayFrame);
      this._expandedOverlayEntrancePlayFrame = 0;
    }
  }

  _attachViewVisibilityObserver() {
    if (this._viewVisibilityObserver || typeof IntersectionObserver !== "function") {
      return;
    }
    this._viewVisibilityObserver = new IntersectionObserver(
      entries => {
        if (!this.isConnected) {
          return;
        }
        const visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0);
        if (visible === this._wasInViewport) {
          return;
        }
        this._wasInViewport = visible;
        if (!visible) {
          return;
        }
        // When HA keeps the card mounted but hidden between view switches, replay entrance on return.
        this._cancelCalendarEntrancePlayFrames();
        this._calendarEntrancePlayed = false;
        this._renderIfChanged(true);
      },
      { threshold: [0, 0.01] },
    );
    this._viewVisibilityObserver.observe(this);
  }

  _detachViewVisibilityObserver() {
    if (!this._viewVisibilityObserver) {
      return;
    }
    this._viewVisibilityObserver.disconnect();
    this._viewVisibilityObserver = null;
  }

  _invalidateRefresh() {
    this._refreshRunId += 1;
    this._refreshInFlight = false;
    this._refreshQueued = false;
    this._loading = false;
    if (this._refreshTimer) window.clearTimeout(this._refreshTimer);
    this._refreshTimer = 0;
  }

  _contextKey(config = this._config) {
    return JSON.stringify([config.calendars.map(entry => entry.entity), config.days_to_show,
      config.weather_entity, config.native_event_webhook, config.security.allow_webhooks_for_non_admin]);
  }

  setConfig(config: unknown) {
    const previous = this._config;
    const next = normalizeConfig(config);
    const changed = this._contextKey(previous) !== this._contextKey(next);
    this._config = next;
    if (changed) {
      this._contextGeneration += 1;
      this._composerGeneration += 1;
      this._nativeEventComposerOpen = false;
      this._nativeComposerError = "";
      this._nativeComposerCalendarValue = "";
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._expandedEventDetailKey = "";
      this._events = [];
      this._invalidateRefresh();
    }
    if (previous.weather_entity !== next.weather_entity) {
      this._unsubscribeWeatherForecast();
      this._weatherForecastByDay.clear();
      this._weatherForecastEvents = {};
    }
    this._ensureWeatherForecastSubscription();
    void this._refreshEvents();
  }

  set hass(hass: HomeAssistant | null) {
    const user = `${Boolean(hass)}:${hass?.user?.id || ""}:${hass?.user?.is_admin === true}`;
    const changed = this._contextConnection !== hass?.connection || this._contextAuth !== hass?.auth || this._contextUser !== user;
    this._contextConnection = hass?.connection;
    this._contextAuth = hass?.auth;
    this._contextUser = user;
    this._hass = hass;
    if (changed) {
      this._contextGeneration += 1;
      this._composerGeneration += 1;
      this._invalidateRefresh();
      this._unsubscribeWeatherForecast();
      this._weatherForecastByDay.clear();
      this._weatherForecastEvents = {};
    }
    if (!hass) {
      this._hadHass = false;
      this._events = [];
      this._renderIfChanged(true);
      return;
    }
    this._ensureWeatherForecastSubscription();
    if (!this._hadHass || changed) {
      this._hadHass = true;
      void this._refreshEvents();
      return;
    }
    this._renderIfChanged(false);
  }

  _getLocale() {
    const resolved = window.NodaliaI18n?.resolveHass?.(null);
    const hass = this._hass ?? resolved;
    const lang = window.NodaliaI18n?.resolveLanguage?.(hass, this._config?.language ?? "auto");
    const locale = isObject(resolved) && isObject(resolved.locale) ? resolved.locale : {};
    return (lang ? window.NodaliaI18n?.localeTag?.(lang) : "") || this._hass?.locale?.language || String(locale.language || "en");
  }

  _getCalendarEntityLabel(entityId: unknown) {
    const id = String(entityId ?? "").trim();
    if (!id) {
      return "";
    }
    const friendly = String(this._hass?.states?.[id]?.attributes?.friendly_name ?? "").trim();
    if (friendly) {
      return friendly;
    }
    const short = id.includes(".") ? id.slice(id.indexOf(".") + 1) : id;
    const humanized = short.replace(/_/g, " ").trim();
    return humanized || id;
  }

  _getAvailableNativeCalendarIds() {
    const configured = (this._config?.calendars || [])
      .map(c => String(c?.entity || "").trim())
      .filter(Boolean);
    if (configured.length) {
      return configured;
    }
    return Object.keys(this._hass?.states || {})
      .filter(id => id.startsWith("calendar."))
      .sort((left, right) => left.localeCompare(right, "en"));
  }

  _getCalendarEntry(entityId: unknown) {
    const id = String(entityId ?? "").trim();
    const list = Array.isArray(this._config?.calendars) ? this._config.calendars : [];
    return list.find(c => c.entity === id) || { entity: id, label: "", tint: "" };
  }

  _getEventSubtitleForDisplay(entityId: unknown) {
    const entry = this._getCalendarEntry(entityId);
    if (entry.label) {
      return entry.label;
    }
    return this._getCalendarEntityLabel(entityId);
  }

  _getCalendarTintDotCss(entityId: unknown) {
    const tint = sanitizeCalendarTint(this._getCalendarEntry(entityId).tint);
    return tint || "var(--primary-color)";
  }

  _getEventTint(event: CalendarEvent) {
    const colorOverride = extractNodaliaEventColor(event?.description);
    if (colorOverride) {
      return colorOverride;
    }
    return sanitizeCalendarTint(this._getCalendarEntry(event?._entity).tint);
  }

  _capitalizeFirst(text: string) {
    const s = String(text ?? "").trim();
    if (!s) {
      return "";
    }
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  _renderWeatherBadge(dayDate: Date, weatherByDay: WeatherMap, className = "calendar-day__weather") {
    const w = this._getWeatherForDay(dayDate, weatherByDay);
    if (!w) {
      return "";
    }
    const icon = weatherConditionIcon(w?.condition);
    const minRaw = w.tempMin !== null && Number.isFinite(w.tempMin) ? Math.round(w.tempMin) : null;
    const maxRaw = w.tempMax !== null && Number.isFinite(w.tempMax) ? Math.round(w.tempMax) : null;
    const hasCondition = Boolean(String(w?.condition || "").trim());
    if (minRaw === null && maxRaw === null && !hasCondition) {
      return "";
    }
    const minText = minRaw === null ? "—" : `${minRaw}°`;
    const maxText = maxRaw === null ? "—" : `${maxRaw}°`;
    return `<div class="${escapeHtml(className)}"><ha-icon icon="${escapeHtml(icon)}"></ha-icon><span>${escapeHtml(minText)} / ${escapeHtml(maxText)}</span></div>`;
  }

  _renderDetailBackButton(action: string, label: string) {
    return `<button type="button" class="calendar-expanded__day-back" data-action="${escapeHtml(action)}">
              <ha-icon icon="mdi:chevron-left"></ha-icon>
              <span>${escapeHtml(label)}</span>
            </button>`;
  }

  _renderExpandedMonthDayDetail(events: CalendarEvent[], focusDate: Date, config: CalendarConfig, locale: string, weatherByDay: WeatherMap) {
    const sorted = [...events].sort((left, right) => {
      const a = eventDate(left?.start)?.getTime() || 0;
      const b = eventDate(right?.start)?.getTime() || 0;
      return a - b;
    });
    const longTitle = this._capitalizeFirst(
      getDateTimeFormatter(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(focusDate),
    );

    const eventsHtml = sorted.map(ev => this._renderSingleEventHtml(ev, config, locale, { detailAction: true })).join("");

    return `
      <div class="calendar-expanded__day-detail">
        <div class="calendar-expanded__day-detail-toolbar">
          ${this._renderDetailBackButton("month-day-back", this._uiText("buttons.month", "Month"))}
        </div>
        <div class="calendar-expanded__day-detail-heading">
          <div class="calendar-expanded__day-detail-title">${escapeHtml(longTitle)}</div>
          ${this._renderWeatherBadge(focusDate, weatherByDay, "calendar-expanded__weather")}
        </div>
        ${sorted.length ? `<div class="calendar-expanded__day-detail-scroll">${eventsHtml}</div>` : `<div class="calendar-expanded__day-empty">${escapeHtml(this._uiText("empty.day", "No events this day."))}</div>`}
      </div>
    `;
  }

  _renderExpandedEventDetail(event: CalendarEvent, config: CalendarConfig, locale: string) {
    const start = eventDate(event?.start);
    const end = eventDate(event?.end);
    const eventKey = calendarEventKey(event);
    const summary = String(event?.summary || event?.message || this._uiText("event.untitled", "Untitled event")).trim();
    const subtitle = this._getEventSubtitleForDisplay(event?._entity);
    const timeLabel = eventIsAllDay(event)
      ? this._uiText("allDay", "All day")
      : start && end
        ? `${formatTimeLabel(start, locale)} - ${formatTimeLabel(end, locale)}`
        : start
          ? formatTimeLabel(start, locale)
          : "";
    const dayLabel = start
      ? this._capitalizeFirst(
        getDateTimeFormatter(locale, {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(start),
      )
      : "";
    const description = stripNodaliaEventMetadata(event?.description);
    const location = String(event?.location || "").trim();
    const rrule = String(event?.rrule || "").trim();
    const repeatLabel = this._formatRruleDisplayLabel(rrule);
    const tint = this._getEventTint(event) || "var(--primary-color)";
    return `
      <div class="calendar-expanded__event-detail" style="--cal-detail-tint:${escapeHtml(tint)}">
        <div class="calendar-expanded__day-detail-toolbar">
          ${this._renderDetailBackButton("event-detail-back", this._uiText("buttons.back", "Back"))}
          ${
            this._canDeleteCalendarEvent(event, config)
              ? `<button type="button" class="calendar-expanded__event-delete" data-action="delete-event" data-key="${escapeHtml(eventKey)}" aria-label="${escapeHtml(this._uiText("aria.deleteEvent", "Delete event"))}">
                  <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                  <span>${escapeHtml(this._uiText("buttons.delete", "Delete"))}</span>
                </button>`
              : ""
          }
        </div>
        <div class="calendar-expanded__event-hero">
          <div class="calendar-expanded__event-title">${escapeHtml(summary)}</div>
          <div class="calendar-expanded__event-meta">
            ${dayLabel ? `<span><ha-icon icon="mdi:calendar"></ha-icon>${escapeHtml(dayLabel)}</span>` : ""}
            ${timeLabel ? `<span><ha-icon icon="mdi:clock-outline"></ha-icon>${escapeHtml(timeLabel)}</span>` : ""}
            ${subtitle ? `<span><ha-icon icon="mdi:calendar-blank"></ha-icon>${escapeHtml(subtitle)}</span>` : ""}
          </div>
        </div>
        <div class="calendar-expanded__event-sections">
          ${
            description
              ? `<section class="calendar-expanded__event-section">
                  <div class="calendar-expanded__event-section-title">${escapeHtml(this._uiText("fields.description", "Description"))}</div>
                  <div class="calendar-expanded__event-section-body">${escapeHtml(description).replace(/\n/g, "<br>")}</div>
                </section>`
              : ""
          }
          ${
            location
              ? `<section class="calendar-expanded__event-section">
                  <div class="calendar-expanded__event-section-title">${escapeHtml(this._uiText("fields.location", "Location"))}</div>
                  <div class="calendar-expanded__event-section-body">${escapeHtml(location)}</div>
                </section>`
              : ""
          }
          ${
            repeatLabel
              ? `<section class="calendar-expanded__event-section">
                  <div class="calendar-expanded__event-section-title">${escapeHtml(this._uiText("fields.repeat", "Repeat"))}</div>
                  <div class="calendar-expanded__event-section-body">${escapeHtml(repeatLabel)}</div>
                </section>`
              : ""
          }
          ${
            !description && !location && !repeatLabel
              ? `<div class="calendar-expanded__day-empty">${escapeHtml(this._uiText("empty.eventDetails", "This event has no description or location."))}</div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  _formatRruleDisplayLabel(rruleRaw: unknown) {
    const raw = String(rruleRaw || "").trim();
    if (!raw) {
      return "";
    }
    const upper = raw.toUpperCase();
    const parts = upper.split(";");
    const freqPart = parts.find(part => part.startsWith("FREQ=")) || "";
    const intervalPart = parts.find(part => part.startsWith("INTERVAL=")) || "";
    const freq = freqPart.replace("FREQ=", "").trim();
    const interval = Number.parseInt(intervalPart.replace("INTERVAL=", "").trim(), 10);
    if (Number.isFinite(interval) && interval > 1) {
      return this._uiText("repeat.custom", "Custom");
    }
    const labels: Record<string, string> = {
      DAILY: this._uiText("repeat.daily", "Daily"),
      WEEKLY: this._uiText("repeat.weekly", "Weekly"),
      MONTHLY: this._uiText("repeat.monthly", "Monthly"),
      YEARLY: this._uiText("repeat.yearly", "Yearly"),
    };
    return labels[freq] || this._uiText("repeat.custom", "Custom");
  }

  _expandedLayoutKind(timeRange: unknown) {
    const tr = timeRange || DEFAULT_CONFIG.time_range;
    if (tr === "3d") {
      return "column";
    }
    if (tr === "1m") {
      return "month";
    }
    return "horizontal";
  }

  _groupsByDayKey(groups: CalendarGroup[]) {
    const map = new Map<string, CalendarGroup>();
    groups.forEach(group => {
      const d = group.dayDate instanceof Date && !Number.isNaN(group.dayDate.getTime())
        ? group.dayDate
        : eventDate(group.events?.[0]?.start);
      if (d) {
        map.set(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`, group);
      }
    });
    return map;
  }

  _expandedRangeGroups(groups: CalendarGroup[], config: CalendarConfig, locale: string) {
    const map = this._groupsByDayKey(groups);
    const days = Math.max(1, Number(config.days_to_show) || daysFromTimeRange(config.time_range || DEFAULT_CONFIG.time_range));
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Array.from({ length: days }, (_, index) => {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
      const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      const existing = map.get(key);
      if (existing) {
        return {
          ...existing,
          dayDate: existing.dayDate instanceof Date && !Number.isNaN(existing.dayDate.getTime())
            ? existing.dayDate
            : date,
        };
      }
      return {
        label: formatDateLabel(date, locale),
        dayKey: key,
        dayDate: date,
        events: [],
      };
    });
  }

  _weekdayHeadersMondayFirst(locale: string) {
    const refMonday = new Date(2024, 0, 1);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(refMonday.getTime() + i * 86400000);
      return getDateTimeFormatter(locale, { weekday: "short" }).format(d);
    });
  }

  _renderSingleEventHtml(event: CalendarEvent, config: CalendarConfig, locale: string, options: { compact?: boolean; detailAction?: boolean } = {}) {
    const compact = options.compact === true;
    const detailAction = options.detailAction === true;
    const eventKey = calendarEventKey(event);
    const start = eventDate(event.start);
    const timeLabel = eventIsAllDay(event)
      ? this._uiText("allDay", "All day")
      : start
        ? formatTimeLabel(start, locale)
        : "--:--";
    const summary = String(event.summary || event.message || this._uiText("event.untitled", "Untitled event"));
    const subtitle = this._getEventSubtitleForDisplay(event._entity);
    const tintRaw = this._getEventTint(event);
    const tintClass = tintRaw ? " calendar-event--tinted" : "";
    const tintStyle = tintRaw ? ` style="--cal-tint:${escapeHtml(tintRaw)}"` : "";
    const compactClass = compact ? " calendar-event--compact" : "";
    const detailClass = detailAction ? " calendar-event--detail-link" : "";
    const detailAttrs = detailAction
      ? ` data-action="open-event-detail" data-key="${escapeHtml(eventKey)}" role="button" tabindex="0"`
      : "";
    const canDelete = this._canDeleteCalendarEvent(event, config);
    const deleteButton = canDelete
      ? `<button type="button" class="calendar-event__delete" data-action="delete-event" data-key="${escapeHtml(eventKey)}" aria-label="${escapeHtml(this._uiText("aria.deleteEvent", "Delete event"))}">
          <ha-icon icon="mdi:trash-can-outline"></ha-icon>
        </button>`
      : "";
    const actionsHtml = deleteButton
      ? `<div class="calendar-event__actions">${deleteButton}</div>`
      : "";
    return `
      <div class="calendar-event${tintClass}${compactClass}${detailClass}"${detailAttrs}${tintStyle}>
        <div class="calendar-event__time">${escapeHtml(timeLabel)}</div>
        <div class="calendar-event__summary">
          ${escapeHtml(summary)}
          ${subtitle ? `<small>${escapeHtml(subtitle)}</small>` : ""}
        </div>
        ${actionsHtml}
      </div>
    `;
  }

  _renderExpandedBody(groups: CalendarGroup[], config: CalendarConfig, locale: string, weatherByDay: WeatherMap) {
    const tr = config.time_range || DEFAULT_CONFIG.time_range;
    const mode = this._expandedLayoutKind(tr);
    if (this._expandedEventDetailKey) {
      const detailEvent = groups
        .flatMap(group => Array.isArray(group?.events) ? group.events : [])
        .find(event => calendarEventKey(event) === this._expandedEventDetailKey);
      if (detailEvent) {
        return this._renderExpandedEventDetail(detailEvent, config, locale);
      }
      this._expandedEventDetailKey = "";
    }
    if (mode === "month") {
      const now = new Date();
      const y = now.getFullYear();
      const m = now.getMonth();
      const first = new Date(y, m, 1);
      const last = new Date(y, m + 1, 0);
      const daysInMonth = last.getDate();
      const leading = (first.getDay() + 6) % 7;
      const map = this._groupsByDayKey(groups);
      const title = getDateTimeFormatter(locale, { month: "long", year: "numeric" }).format(first);
      const headers = this._weekdayHeadersMondayFirst(locale);
      const cells: MonthCell[] = [];
      for (let i = 0; i < leading; i += 1) {
        cells.push({ kind: "pad" });
      }
      for (let d = 1; d <= daysInMonth; d += 1) {
        cells.push({ kind: "day", day: d, date: new Date(y, m, d) });
      }
      while (cells.length % 7 !== 0) {
        cells.push({ kind: "pad" });
      }

      if (this._expandedMonthDayKey) {
        const group = map.get(this._expandedMonthDayKey);
        const rawParts = String(this._expandedMonthDayKey).split("-");
        const py = Number(rawParts[0]);
        const pm = Number(rawParts[1]);
        const pd = Number(rawParts[2]);
        if (
          Number.isFinite(py) &&
          Number.isFinite(pm) &&
          Number.isFinite(pd) &&
          py === y &&
          pm === m &&
          rawParts.length === 3
        ) {
          const focusDate = new Date(py, pm, pd);
          const dayEvents = Array.isArray(group?.events) ? group.events : [];
          return this._renderExpandedMonthDayDetail(dayEvents, focusDate, config, locale, weatherByDay);
        }
        this._expandedMonthDayKey = "";
      }

      return `
        <div class="calendar-expanded__month">
          <div class="calendar-expanded__month-banner">${escapeHtml(title)}</div>
          <div class="calendar-expanded__month-matrix-wrap">
            <div class="calendar-expanded__month-matrix">
              <div class="calendar-expanded__month-weekdays">
                ${headers.map(h => `<div class="calendar-expanded__month-weekday">${escapeHtml(h)}</div>`).join("")}
              </div>
              <div class="calendar-expanded__month-grid">
                ${cells
                  .map(cell => {
                    if (cell.kind === "pad") {
                      return `<div class="calendar-expanded__month-cell calendar-expanded__month-cell--pad"></div>`;
                    }
                    const key = `${cell.date.getFullYear()}-${cell.date.getMonth()}-${cell.date.getDate()}`;
                    const group = map.get(key);
                    let monthPeekInner = "";
                    if (group?.events?.length) {
                      const sortedDay = [...group.events].sort((a, b) => {
                        const ta = eventDate(a?.start)?.getTime() || 0;
                        const tb = eventDate(b?.start)?.getTime() || 0;
                        return ta - tb;
                      });
                      const headEv = sortedDay[0];
                      const tail = sortedDay.slice(1);
                      monthPeekInner += headEv ? this._renderSingleEventHtml(headEv, config, locale, { compact: true }) : "";
                      if (tail.length) {
                        monthPeekInner += `<div class="calendar-expanded__month-cell-dots">${tail
                          .map(ev => {
                            const tint = this._getEventTint(ev) || this._getCalendarTintDotCss(ev._entity);
                            const summary = String(ev.summary || ev.message || "").trim();
                            const hint = summary || this._getEventSubtitleForDisplay(ev._entity);
                            return `<span class="calendar-expanded__month-cell-dot" style="--cal-dot:${escapeHtml(tint)}" title="${escapeHtml(hint)}"></span>`;
                          })
                          .join("")}</div>`;
                      }
                    }
                    return `
                      <div
                        class="calendar-expanded__month-cell calendar-expanded__month-cell--day"
                        data-action="open-month-day"
                        data-day-key="${escapeHtml(key)}"
                        role="button"
                        tabindex="0"
                      >
                        <div class="calendar-expanded__month-cell-head">
                          <div class="calendar-expanded__month-daynum">${cell.day}</div>
                          ${this._renderWeatherBadge(cell.date, weatherByDay, "calendar-expanded__month-weather")}
                        </div>
                        <div class="calendar-expanded__month-events calendar-expanded__month-events--month-grid">
                          ${monthPeekInner}
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;
    }
    const displayGroups = this._expandedRangeGroups(groups, config, locale);
    const rowClass = mode === "column" ? "calendar-expanded__column" : "calendar-expanded__horizontal";
    return `
      <div class="${rowClass}">
        ${displayGroups
          .map(
            (group, groupIndex) => `
          <div class="calendar-expanded__col${groupIndex === 0 ? " calendar-expanded__col--today" : ""}">
            <div class="calendar-expanded__col-head">
              <div class="calendar-expanded__col-label">${escapeHtml(group.label)}</div>
              ${this._renderWeatherBadge(group.dayDate, weatherByDay, "calendar-expanded__weather")}
            </div>
            <div class="calendar-expanded__col-events">
              ${group.events.length
                ? group.events.map(ev => this._renderSingleEventHtml(ev, config, locale, { detailAction: true })).join("")
                : `<div class="calendar-expanded__day-empty"><span class="calendar-expanded__day-empty-icon" aria-hidden="true"><ha-icon icon="mdi:calendar-check-outline"></ha-icon></span><span>${escapeHtml(this._uiText("empty.day", "No events this day."))}</span></div>`}
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  _scheduleRefresh() {
    if (this._refreshTimer) {
      window.clearTimeout(this._refreshTimer);
      this._refreshTimer = 0;
    }
    this._refreshTimer = window.setTimeout(() => {
      this._refreshTimer = 0;
      void this._refreshEvents();
    }, this._config.refresh_interval * 1000);
  }

  _getRenderSignature() {
    const config = this._config;
    const styles = config.styles || DEFAULT_CONFIG.styles;
    const visibleEvents = this._events;
    const { mix, key } = createCalendarSignature("r");
    (config.calendars || []).forEach(c => {
      mix(c?.entity || "");
      mix(c?.label || "");
      mix(c?.tint || "");
      const state = this._hass?.states[c.entity];
      mix(state?.attributes.friendly_name);
      mix(state?.attributes.supported_features);
    });
    mix(config.title);
    mix(config.icon);
    mix(config.time_range || DEFAULT_CONFIG.time_range);
    mix(config.days_to_show);
    mix(config.max_visible_events);
    mix(config.allow_delete ? 1 : 0);
    mix(config.weather_entity || "");
    mix(config.native_event_webhook || "");
    mix(config.security?.allow_webhooks_for_non_admin ? 1 : 0);
    mix(config.tint_auto ? 1 : 0);
    mix(config.haptics?.enabled ? 1 : 0);
    mix(config.haptics?.style || "");
    mix(config.haptics?.fallback_vibrate ? 1 : 0);
    mix(config.animations?.enabled ? 1 : 0);
    mix(config.animations?.content_duration);
    mix(styles.card?.background);
    mix(styles.card?.border);
    mix(styles.card?.border_radius);
    mix(styles.card?.box_shadow);
    mix(styles.card?.padding);
    mix(styles.card?.gap);
    mix(styles.title_size);
    mix(styles.event_size);
    mix(styles.chip_height);
    mix(styles.chip_font_size);
    mix(styles.chip_padding);
    mix(styles.chip_size);
    mix(styles.icon?.background);
    mix(styles.icon?.on_color);
    mix(styles.icon?.off_color);
    mix(styles.icon?.size);
    mix(styles.tint?.color);
    mix(this._getLocale());
    mix(this._loading ? 1 : 0);
    mix(this._error);
    mix(this._getWeatherForecastSignature());
    visibleEvents.forEach(event => {
      mix(calendarEventKey(event));
      mix(eventDate(event?.start)?.getTime() || 0);
      mix(calendarEventUid(event));
      mix(calendarEventRecurrenceId(event));
      mix(event.summary || event.message || "");
      mix(event.end);
      mix(event?.description || "");
      mix(event?.location || "");
      mix(event?.rrule || "");
    });
    mix(this._expandedOpen ? 1 : 0);
    mix(this._expandedMonthDayKey || "");
    mix(this._expandedEventDetailKey || "");
    mix(this._deleteRecurringChoiceKey || "");
    mix(this._deleteRecurrenceError || "");
    mix(this._expandedOpenedForDeleteRecurrenceOnly ? 1 : 0);
    mix(this._nativeEventComposerOpen ? 1 : 0);
    mix(this._nativeComposerError || "");
    return key();
  }

  _renderIfChanged(force = false) {
    if (!this.isConnected) {
      return;
    }
    const next = this._getRenderSignature();
    if (!force && next === this._lastRenderSignature) {
      return;
    }
    this._lastRenderSignature = next;
    this._render();
  }

  async _refreshEvents() {
    if (!this.isConnected) return;
    if (this._refreshInFlight) {
      this._refreshQueued = true;
      return;
    }
    this._refreshInFlight = true;
    this._refreshQueued = false;
    const refreshRunId = ++this._refreshRunId;
    const calendarIds = (this._config.calendars || []).map(c => c.entity).filter(Boolean);
    try {
      if (!this._hass) {
        this._events = [];
        this._weatherForecastByDay = new Map();
        this._loading = false;
        this._error = "";
        this._renderIfChanged(true);
        return;
      }
      if (!calendarIds.length) {
        this._events = [];
        await this._refreshWeatherForecastByDay(refreshRunId);
        if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
        this._loading = false;
        this._error = "";
        this._renderIfChanged(true);
        return;
      }
      this._loading = true;
      this._error = "";
      this._renderIfChanged(true);
      const hass = this._hass;
      try {
        const start = new Date();
        const end = new Date(start.getTime() + this._config.days_to_show * 24 * 60 * 60 * 1000);
        const all: CalendarEvent[] = [];
        for (const entityId of calendarIds) {
          if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
          const path = `calendars/${encodeURIComponent(entityId)}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
          let rows: ForecastRow[] = [];
          try {
            const raw = await hass.callApi?.("GET", path);
            rows = normalizeCalendarFetchResult(raw);
            // Solo REST fallback si sigue vacío *y* la respuesta no era ya un array JSON (p. ej. `{ events: [...] }`
            // normaliza bien pero no es array → el viejo `!Array.isArray(raw)` disparaba fetch duplicado).
            if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
            if (!rows.length && (raw === undefined || raw === null)) {
              const fallback = await this._fetchCalendarEventsViaRest(entityId, start, end, hass);
              if (fallback.length) {
                rows = fallback;
              }
            }
          } catch (_apiError) {
            if (refreshRunId !== this._refreshRunId || !this.isConnected) return;
            rows = await this._fetchCalendarEventsViaRest(entityId, start, end, hass);
          }
          rows.forEach(item => all.push({ ...item, _entity: entityId }));
        }
        all.sort((left, right) => {
          const a = eventDate(left?.start)?.getTime() || 0;
          const b = eventDate(right?.start)?.getTime() || 0;
          return a - b;
        });
        if (refreshRunId !== this._refreshRunId) {
          return;
        }
        this._events = all;
        await this._refreshWeatherForecastByDay(refreshRunId);
      } catch (_error) {
        if (refreshRunId !== this._refreshRunId) {
          return;
        }
        this._events = [];
        this._error = this._uiText("errors.loadEvents", "Could not load calendar events.");
      } finally {
          if (refreshRunId === this._refreshRunId && this.isConnected) {
              this._loading = false;
              this._renderIfChanged(true);
              if (this.isConnected) {
                  this._scheduleRefresh();
              }
          }
      }
    } finally {
        if (refreshRunId === this._refreshRunId) {
            this._refreshInFlight = false;
            if (this._refreshQueued && this.isConnected) {
                this._refreshQueued = false;
                void this._refreshEvents();
            }
        }
    }
  }

  _findEventByKey(key: string) {
    const targetKey = String(key || "");
    if (!targetKey) {
      return null;
    }
    return this._events.find(event => calendarEventKey(event) === targetKey) || null;
  }

  _canDeleteCalendarEvent(event: CalendarEvent | null, config = this._config) {
    const entityId = String(event?._entity || "").trim();
    const uid = calendarEventUid(event);
    if (!config?.allow_delete || !entityId.startsWith("calendar.") || !uid) {
      return false;
    }
    if (!this._hass || typeof this._hass.callWS !== "function") {
      return false;
    }
    const features = Number(this._hass?.states?.[entityId]?.attributes?.supported_features);
    if (Number.isFinite(features) && features > 0 && (features & 2) !== 2) {
      return false;
    }
    return true;
  }

  _deleteRecurrenceDialogMarkup() {
    const key = String(this._deleteRecurringChoiceKey || "").trim();
    if (!key) {
      return "";
    }
    const event = this._findEventByKey(key);
    if (!event || !this._canDeleteCalendarEvent(event)) {
      return "";
    }
    const title = this._uiText("deleteRecurrence.title", "Delete recurring event");
    const message = this._uiText(
      "deleteRecurrence.message",
      "This event is part of a series. What would you like to delete?",
    );
    const thisOnly = this._uiText("deleteRecurrence.thisOnly", "This occurrence only");
    const thisAndFuture = this._uiText(
      "deleteRecurrence.thisAndFuture",
      "This and all following occurrences",
    );
    const cancel = this._uiText("buttons.cancel", "Cancel");
    const ariaDialog = this._uiText("aria.deleteRecurringDialog", "Choose how to delete the recurring event");
    const err = String(this._deleteRecurrenceError || "").trim();
    const errBlock = err
      ? `<p class="calendar-delete-recurrence__error" role="alert">${escapeHtml(err)}</p>`
      : "";
    return `
      <div class="calendar-composer calendar-delete-recurrence is-open">
        <div class="calendar-composer__backdrop" data-action="delete-recurrence-dismiss"></div>
        <div class="calendar-composer__panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(ariaDialog)}">
          <div class="calendar-composer__title">${escapeHtml(title)}</div>
          ${errBlock}
          <p class="calendar-delete-recurrence__text">${escapeHtml(message)}</p>
          <div class="calendar-delete-recurrence__choices">
            <button type="button" class="calendar-composer__btn calendar-composer__btn--primary" data-action="delete-recurrence-this" data-key="${escapeHtml(key)}">
              ${escapeHtml(thisOnly)}
            </button>
            <button type="button" class="calendar-composer__btn" data-action="delete-recurrence-future" data-key="${escapeHtml(key)}">
              ${escapeHtml(thisAndFuture)}
            </button>
          </div>
          <div class="calendar-composer__actions">
            <button type="button" class="calendar-composer__btn" data-action="delete-recurrence-dismiss">${escapeHtml(cancel)}</button>
          </div>
        </div>
      </div>
    `;
  }

  _requestDeleteCalendarEvent(key: string) {
    const event = this._findEventByKey(key);
    if (!event || !this._canDeleteCalendarEvent(event)) {
      return;
    }
    if (calendarEventRecurrenceId(event)) {
      const keyTrim = String(key || "").trim();
      if (!this._expandedOpen) {
        this._expandedOpen = true;
        this._nativeComposerError = "";
        this._deleteRecurrenceError = "";
        this._composerGeneration += 1;
    this._nativeEventComposerOpen = false;
        this._expandedEventDetailKey = keyTrim;
        const focusDate = eventDate(event.start);
        const tr = this._config?.time_range || DEFAULT_CONFIG.time_range;
        if (tr === "1m" && focusDate) {
          this._expandedMonthDayKey = `${focusDate.getFullYear()}-${focusDate.getMonth()}-${focusDate.getDate()}`;
        } else {
          this._expandedMonthDayKey = "";
        }
        this._expandedOverlayEntrancePlayed = true;
        this._expandedOpenedForDeleteRecurrenceOnly = true;
      }
      this._deleteRecurringChoiceKey = keyTrim;
      this._deleteRecurrenceError = "";
      this._triggerHaptic("selection");
      this._renderIfChanged(true);
      return;
    }
    void this._deleteCalendarEvent(key);
  }

  async _deleteCalendarEvent(key: string, recurrenceRange: string | undefined = undefined) {
    const keyTrim = String(key || "").trim();
    const event = this._findEventByKey(keyTrim);
    if (!event || !this._canDeleteCalendarEvent(event)) {
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._renderIfChanged(true);
      return;
    }
    const generation = this._contextGeneration;
    const current = () => this.isConnected && generation === this._contextGeneration;
    this._deleteRecurrenceError = "";
    const entityId = String(event._entity || "").trim();
    const uid = calendarEventUid(event);
    const recurrenceId = calendarEventRecurrenceId(event);
    const payload: Record<string, unknown> = {
      type: "calendar/event/delete",
      entity_id: entityId,
      uid,
    };
    if (recurrenceId) {
      payload.recurrence_id = recurrenceId;
      payload.recurrence_range =
        Object.is(recurrenceRange, CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE)
          ? CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE
          : CALENDAR_DELETE_RECURRENCE_THIS;
    }
    try {
      const hass = this._hass;
      if (!hass?.callWS) throw new Error("calendar/event/delete unavailable");
      await hass.callWS(payload);
      if (!current()) {
        return;
      }
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._events = this._events.filter(item => calendarEventKey(item) !== keyTrim);
      if (this._expandedEventDetailKey === keyTrim) {
        this._expandedEventDetailKey = "";
      }
      this._collapseExpandedIfOpenedOnlyForRecurrenceDelete();
      this._renderIfChanged(true);
      void this._refreshEvents();
    } catch (err) {
      if (!current()) return;
      const fromWs = String(err instanceof Error ? err.message : isObject(err) ? err.message ?? "" : "").trim();
      this._deleteRecurrenceError = fromWs
        ? this._uiText("deleteRecurrence.deleteFailedWithMessage", "Could not delete the event: {message}").replace(
          "{message}",
          fromWs,
        )
        : this._uiText(
          "deleteRecurrence.deleteFailed",
          "Could not delete the event. Please try again.",
        );
      if (typeof console !== "undefined" && typeof console.warn === "function") {
        console.warn("Nodalia Calendar Card: calendar/event/delete failed", err);
      }
      this._renderIfChanged(true);
    }
  }

  _collapseExpandedIfOpenedOnlyForRecurrenceDelete() {
    if (!this._expandedOpenedForDeleteRecurrenceOnly) {
      return;
    }
    this._expandedOpenedForDeleteRecurrenceOnly = false;
    this._expandedOpen = false;
    this._expandedOverlayEntrancePlayed = false;
    this._expandedMonthDayKey = "";
    this._expandedEventDetailKey = "";
    this._composerGeneration += 1;
    this._nativeEventComposerOpen = false;
    this._nativeComposerError = "";
  }

  _dismissDeleteRecurrenceDialog() {
    if (!this._deleteRecurringChoiceKey) {
      return;
    }
    this._deleteRecurringChoiceKey = "";
    this._deleteRecurrenceError = "";
    this._collapseExpandedIfOpenedOnlyForRecurrenceDelete();
    this._triggerHaptic("light");
    this._renderIfChanged(true);
  }

  _groupEvents(events: CalendarEvent[]) {
    const locale = this._getLocale();
    const groups = new Map<string, CalendarGroup>();
    events.forEach(event => {
      const date = eventDate(event.start);
      if (!date) {
        return;
      }
      const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      if (!groups.has(key)) {
        groups.set(key, {
          label: formatDateLabel(date, locale),
          dayKey: key,
          dayDate: new Date(date.getFullYear(), date.getMonth(), date.getDate()),
          events: [],
        });
      }
      groups.get(key)?.events.push(event);
    });
    return [...groups.values()];
  }

  _getWeatherEntityId() {
    const id = String(this._config?.weather_entity || "").trim();
    return id.startsWith("weather.") ? id : "";
  }

  _buildForecastDayMap(forecastRows: ForecastRow[]) {
    const map: WeatherMap = new Map();
    (Array.isArray(forecastRows) ? forecastRows : []).forEach(item => {
      if (!item || typeof item !== "object") {
        return;
      }
      const dayKey = forecastDayKey(item.datetime ?? item.date ?? item.day ?? item.time ?? item.timestamp ?? item.dt ?? "");
      if (!dayKey) {
        return;
      }
      const maxCandidate = pickFirstFiniteNumber(
        item.temperature,
        item.temperature_max,
        item.temp_max,
        item.temperatureHigh,
        item.temperature_high,
        item.tempHigh,
        item.temp_high,
        item.high,
        item.high_temp,
        item.maxtemp,
        item.max_temperature,
        item.max,
        item.max_temp,
        item.day_temp,
        item.native_temperature,
        item.native_temp,
        item.native_temperature_max,
        item.native_temp_max,
        item.temperature_2m_max,
        item.apparent_temperature_max,
      );
      const minCandidate = pickFirstFiniteNumber(
        item.templow,
        item.temperature_low,
        item.temp_low,
        item.temperatureLow,
        item.temperatureMin,
        item.temperature_min,
        item.tempMin,
        item.temp_min,
        item.low,
        item.low_temp,
        item.mintemp,
        item.min_temperature,
        item.min,
        item.min_temp,
        item.night_temp,
        item.native_templow,
        item.native_temp_low,
        item.native_temperature_low,
        item.native_temperature_min,
        item.native_temp_min,
        item.temperature_2m_min,
        item.apparent_temperature_min,
      );
      const condition = String(
        item.condition ??
          item.weather ??
          item.main ??
          item.state ??
          item.symbol ??
          "",
      ).trim();
      const existing = map.get(dayKey) || { condition: "", tempMax: null, tempMin: null };
      const temperatureCandidate = pickFirstFiniteNumber(item.temperature, item.native_temperature, item.native_temp);
      const canUsePointTemperatureAsLow =
        item._nodaliaForecastType === "hourly" || item._nodaliaForecastType === "twice_daily";
      const numericForHigh = Number.isFinite(maxCandidate) ? maxCandidate : temperatureCandidate;
      const numericForLow = Number.isFinite(minCandidate)
        ? minCandidate
        : (canUsePointTemperatureAsLow ? temperatureCandidate : null);
      const nextMax = Number.isFinite(numericForHigh)
        ? (existing.tempMax !== null && numericForHigh !== null ? Math.max(existing.tempMax, numericForHigh) : numericForHigh)
        : existing.tempMax;
      const nextMin = Number.isFinite(numericForLow)
        ? (existing.tempMin !== null && numericForLow !== null ? Math.min(existing.tempMin, numericForLow) : numericForLow)
        : existing.tempMin;
      map.set(dayKey, {
        condition: existing.condition || condition,
        tempMax: nextMax,
        tempMin: nextMin,
      });
    });
    return map;
  }

  _tagForecastRows(rows: unknown, forecastType = "") {
    const normalized = this._normalizeForecastRows(rows);
    const type = String(forecastType || "").trim();
    if (!type) {
      return normalized;
    }
    return normalized.map(item => ({ ...item, _nodaliaForecastType: type }));
  }

  _scoreForecastMap(forecastMap: WeatherMap) {
    if (!(forecastMap instanceof Map) || !forecastMap.size) {
      return 0;
    }
    const now = new Date();
    const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    let currentOrFutureDays = 0;
    let minDays = 0;
    let maxDays = 0;
    let conditionDays = 0;
    forecastMap.forEach((item, key) => {
      const parsed = parseCalendarDateOnlyLocal(key);
      if (parsed && parsed.getTime() >= todayMs) {
        currentOrFutureDays += 1;
      }
      if (Number.isFinite(item?.tempMin)) {
        minDays += 1;
      }
      if (Number.isFinite(item?.tempMax)) {
        maxDays += 1;
      }
      if (String(item?.condition || "").trim()) {
        conditionDays += 1;
      }
    });
    return (currentOrFutureDays * 10000) + (forecastMap.size * 1000) + (minDays * 100) + (maxDays * 20) + conditionDays;
  }

  _isRicherForecastMap(candidateMap: WeatherMap, currentMap: WeatherMap) {
    const candidateScore = this._scoreForecastMap(candidateMap);
    const currentScore = this._scoreForecastMap(currentMap);
    if (!candidateScore) {
      return false;
    }
    return candidateScore >= currentScore;
  }

  _selectBestForecastRows(candidateSets: ForecastRow[][]) {
    let bestRows: ForecastRow[] = [];
    let bestMap: WeatherMap = new Map();
    const normalizedSets = (Array.isArray(candidateSets) ? candidateSets : [])
      .map(rows => this._normalizeForecastRows(rows))
      .filter(rows => rows.length);
    const combinedRows = normalizedSets.flat();
    const setsToCompare = combinedRows.length ? [...normalizedSets, combinedRows] : normalizedSets;
    setsToCompare.forEach(rows => {
      const candidateMap = this._buildForecastDayMap(rows);
      if (this._isRicherForecastMap(candidateMap, bestMap)) {
        bestRows = rows;
        bestMap = candidateMap;
      }
    });
    return bestRows;
  }

  _normalizeForecastRows(raw: unknown): ForecastRow[] {
    if (Array.isArray(raw)) {
      return raw.flatMap(item => this._normalizeForecastRows(item));
    }
    if (!isObject(raw)) {
      return [];
    }
    const dateSeries = raw.time ?? raw.datetime ?? raw.date ?? raw.dates;
    if (Array.isArray(dateSeries)) {
      return dateSeries
        .map((dateValue, index) => {
          const row: ForecastRow = { date: dateValue };
          Object.entries(raw).forEach(([key, value]) => {
            if (Array.isArray(value) && index < value.length) {
              row[key] = value[index];
            }
          });
          return row;
        })
        .filter(item => item && typeof item === "object");
    }
    for (const key of ["forecast", "daily", "hourly"]) {
      const rows = raw[key];
      if (Array.isArray(rows)) return rows.flatMap(item => this._normalizeForecastRows(item));
    }
    const objectEntries = Object.entries(raw).filter(([, value]) => value && typeof value === "object");
    const nestedArrays = objectEntries.flatMap(([key, value]) =>
      this._normalizeForecastRows(withForecastDateFromKey(key, value)).map(item => withForecastDateFromKey(key, item)).filter((item): item is Record<string, unknown> => isObject(item)),
    );
    if (nestedArrays.length) {
      return nestedArrays;
    }
    const looksLikeForecastPoint =
      "datetime" in raw ||
      "date" in raw ||
      "day" in raw ||
      "time" in raw ||
      "timestamp" in raw ||
      "temperature" in raw ||
      "temperature_2m_max" in raw ||
      "templow" in raw ||
      "temperatureLow" in raw ||
      "temperature_2m_min" in raw ||
      "condition" in raw ||
      "weather" in raw;
    return looksLikeForecastPoint ? [raw] : [];
  }

  _applyWeatherForecastRows(forecastRows: ForecastRow[], { allowFallback = true } = {}) {
    const forecastMap = this._buildForecastDayMap(forecastRows);
    if (!forecastMap.size && allowFallback) {
      const entityId = this._getWeatherEntityId();
      const stateObj = entityId ? this._hass?.states?.[entityId] : null;
      if (stateObj) {
        const now = new Date();
        const todayKey = forecastDayKey(now);
        const currentTemp = pickFirstFiniteNumber(
          stateObj.attributes?.temperature, stateObj.attributes?.native_temperature,
        );
        const lowTemp = pickFirstFiniteNumber(
          stateObj.attributes?.templow,
          stateObj.attributes?.temperature_low,
          stateObj.attributes?.native_templow,
        );
        const condition = String(
          stateObj.attributes?.condition ?? stateObj.state ?? "",
        ).trim();
        if (condition || Number.isFinite(currentTemp) || Number.isFinite(lowTemp)) {
          forecastMap.set(todayKey, {
            condition,
            tempMax: Number.isFinite(currentTemp) ? currentTemp : null,
            tempMin: Number.isFinite(lowTemp) ? lowTemp : null,
          });
        }
      }
    }
    this._weatherForecastByDay = forecastMap;
    return forecastMap;
  }

  _unsubscribeWeatherForecast() {
    this._weatherSubscriptionGeneration += 1;
    const pending = this._weatherForecastSubscription;
    this._weatherForecastSubscription = null;
    this._weatherForecastSubscriptionKey = "";
    this._weatherForecastConnection = undefined;
    void pending?.then(unsubscribe => {
      if (typeof unsubscribe === "function") unsubscribe();
    }).catch(() => {});
  }

  _ensureWeatherForecastSubscription() {
    const entityId = this._getWeatherEntityId();
    const stateObj = entityId ? this._hass?.states[entityId] : null;
    const connection = this._hass?.connection;
    if (!this.isConnected || !entityId || !stateObj || !connection?.subscribeMessage) {
      this._unsubscribeWeatherForecast();
      return;
    }
    const forecastType = supportedWeatherForecastTypes(stateObj)[0] || "daily";
    const key = `${entityId}:${forecastType}`;
    if (key === this._weatherForecastSubscriptionKey && connection === this._weatherForecastConnection && this._weatherForecastSubscription) return;
    this._unsubscribeWeatherForecast();
    this._weatherForecastEvents = {};
    this._weatherForecastByDay.clear();
    const generation = this._weatherSubscriptionGeneration;
    const current = () => this.isConnected && generation === this._weatherSubscriptionGeneration;
    this._weatherForecastSubscriptionKey = key;
    this._weatherForecastConnection = connection;
    const started = invokeSafely(() => connection.subscribeMessage!(event => {
      if (!current()) return;
      const value = isObject(event) && "forecast" in event ? event.forecast : event;
      if (!Array.isArray(value) && !isObject(value)) return;
      this._weatherForecastRevision += 1;
      this._weatherForecastEvents[forecastType] = this._tagForecastRows(value, forecastType);
      this._applyWeatherForecastRows(Object.values(this._weatherForecastEvents).flat(), { allowFallback: false });
      this._renderIfChanged(true);
    }, { type: "weather/subscribe_forecast", entity_id: entityId, forecast_type: forecastType }));
    if (!started.ok || started.value === undefined) {
      this._weatherForecastSubscription = null;
      this._weatherForecastSubscriptionKey = "";
      this._weatherForecastConnection = undefined;
    } else {
      this._weatherForecastSubscription = started.value;
      void started.value.catch(() => {
        if (current()) {
          this._weatherForecastSubscription = null;
          this._weatherForecastSubscriptionKey = "";
          this._weatherForecastConnection = undefined;
        }
      });
    }
  }

  _extractForecastRowsFromResponse(response: unknown, entityId: string) {
    const outer = isObject(response) ? response : {};
    const candidates = [
      outer[entityId],
      ...[outer.response, outer.service_response, outer.result].flatMap(value => isObject(value) ? [value[entityId], value] : [value]),
      response,
    ];
    for (const candidate of candidates) {
      const normalized = this._normalizeForecastRows(candidate);
      if (Array.isArray(candidate) || (isObject(candidate) && Array.isArray(candidate.forecast)) || normalized.length) {
        return normalized;
      }
    }
    return null;
  }

  async _fetchForecastViaWebSocket(entityId: string, forecastType: string, hass = this._hass) {
    if (typeof hass?.callWS !== "function") {
      return null;
    }
    const response = await hass.callWS({
      type: "call_service", domain: "weather", service: "get_forecasts",
      service_data: { type: forecastType }, target: { entity_id: entityId }, return_response: true,
    });
    const rows=this._extractForecastRowsFromResponse(response,entityId);
    return rows===null?null:this._tagForecastRows(rows,forecastType);
  }

  async _fetchForecastViaService(entityId: string, forecastType: string, hass = this._hass) {
    if (typeof hass?.callService !== "function") {
      return null;
    }
    const response = await hass.callService(
      "weather",
      "get_forecasts",
      { type: forecastType },
      { entity_id: entityId },
      false,
      true,
    );
    const rows=this._extractForecastRowsFromResponse(response,entityId);
    return rows===null?null:this._tagForecastRows(rows,forecastType);
  }

  _getCachedForecastRows(forecastTypes: string[]) {
    return (Array.isArray(forecastTypes) ? forecastTypes : [])
      .flatMap(forecastType => this._tagForecastRows(this._weatherForecastEvents[forecastType], forecastType));
  }

  async _refreshWeatherForecastByDay(refreshRunId = this._refreshRunId) {
    const hass = this._hass;
    const revision = this._weatherForecastRevision;
    const subscriptionGeneration = this._weatherSubscriptionGeneration;
    const entityId = this._getWeatherEntityId();
    if (!entityId || !hass?.states?.[entityId]) {
      this._weatherForecastByDay = new Map();
      return;
    }
    if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration) {
      return;
    }
    const stateObj = hass.states[entityId];
    const forecastTypes = supportedWeatherForecastTypes(stateObj);
    const forecastCandidates: ForecastRow[][] = [];
    const serviceForecasts: ForecastRow[][] = [];
    const addForecastCandidate = (rows: unknown) => {
      const normalized = this._normalizeForecastRows(rows);
      if (normalized.length) {
        forecastCandidates.push(normalized);
      }
    };
    addForecastCandidate(this._getCachedForecastRows(forecastTypes));
    for (const forecastType of forecastTypes) {
      if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration || !this.isConnected) {
        return;
      }
      for(const fetch of [this._fetchForecastViaWebSocket,this._fetchForecastViaService]) {
        try {
          const rows=await fetch.call(this,entityId,forecastType,hass);
          if(refreshRunId!==this._refreshRunId || subscriptionGeneration!==this._weatherSubscriptionGeneration || !this.isConnected) return;
          if(rows!==null) {serviceForecasts.push(rows);break;}
        }catch(_error){/* Try the compatible service wrapper after a rejected transport. */}
        if(refreshRunId!==this._refreshRunId || subscriptionGeneration!==this._weatherSubscriptionGeneration || !this.isConnected) return;
      }
    }
    if(!serviceForecasts.length) {
      addForecastCandidate(this._tagForecastRows(stateObj.attributes?.forecast, "daily"));
      addForecastCandidate(this._tagForecastRows(stateObj.attributes?.forecast_daily, "daily"));
      addForecastCandidate(this._tagForecastRows(stateObj.attributes?.daily_forecast, "daily"));
      if (typeof hass?.callApi === "function") {
        try {
          const restDaily = await hass.callApi(
            "GET",
            `weather/forecast/${encodeURIComponent(entityId)}?type=daily`,
          );
          if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration || !this.isConnected) {
            return;
          }
          addForecastCandidate(this._tagForecastRows(restDaily, "daily"));
        } catch (_error) {
          // Keep silent, not all HA versions expose this endpoint.
        }
      }
    }
    const forecastRows = this._selectBestForecastRows(serviceForecasts.length?serviceForecasts:forecastCandidates);
    if (refreshRunId !== this._refreshRunId || subscriptionGeneration !== this._weatherSubscriptionGeneration) {
      return;
    }
    if (revision !== this._weatherForecastRevision || Object.keys(this._weatherForecastEvents).length) {
      this._applyWeatherForecastRows(Object.values(this._weatherForecastEvents).flat(), { allowFallback: false });
    } else {
      this._applyWeatherForecastRows(forecastRows,{allowFallback:!serviceForecasts.length});
    }
  }

  _buildWeatherForecastByDay() {
    return this._weatherForecastByDay instanceof Map ? this._weatherForecastByDay : new Map();
  }

  _getWeatherForDay(dayDate: Date, weatherByDay: WeatherMap) {
    if (!(weatherByDay instanceof Map) || !(dayDate instanceof Date) || Number.isNaN(dayDate.getTime())) {
      return null;
    }
    const y = dayDate.getFullYear();
    const m = dayDate.getMonth();
    const d = dayDate.getDate();
    const today = new Date();
    const todayTs = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const targetTs = new Date(y, m, d).getTime();
    if (targetTs < todayTs) {
      return null;
    }
    const key = forecastDayKey(new Date(y, m, d));
    if (weatherByDay.has(key)) {
      return weatherByDay.get(key);
    }
    // Last-resort fallback: nearest forecast day (within +/- 1 day).
    let nearest: WeatherDay | null = null;
    let nearestDiff = Number.POSITIVE_INFINITY;
    for (const [k, value] of weatherByDay.entries()) {
      const rowKey = forecastDayKey(k);
      if (!rowKey) {
        continue;
      }
      const [ky = Number.NaN, km = Number.NaN, kd = Number.NaN] = rowKey.split("-").map(Number);
      const rowMonth = km - 1;
      if (ky !== y || rowMonth !== m) {
        continue;
      }
      const rowTs = new Date(ky, rowMonth, kd).getTime();
      const diff = Math.abs(rowTs - targetTs);
      if (diff < nearestDiff) {
        nearestDiff = diff;
        nearest = value;
      }
    }
    return nearestDiff <= 86400000 ? nearest : null;
  }

  _getWeatherForecastSignature() {
    const entityId = this._getWeatherEntityId();
    if (!entityId || !this._hass?.states?.[entityId]) {
      return "";
    }
    const stateObj = this._hass.states[entityId];
    const { mix, key: signature } = createCalendarSignature("w");
    mix(entityId);
    mix(String(stateObj.state || ""));
    [...this._buildWeatherForecastByDay().entries()]
      .sort((left, right) => String(left[0]).localeCompare(String(right[0])))
      .forEach(([key, item]) => {
        mix(key);
        mix(item?.condition || "");
        mix(item?.tempMax ?? "");
        mix(item?.tempMin ?? "");
      });
    return signature();
  }

  _openNativeEventComposer() {
    this._nativeComposerError = "";
    if (!this._nativeComposerCalendarValue) {
      this._nativeComposerCalendarValue = this._getAvailableNativeCalendarIds()[0] || "";
    }
    this._composerGeneration += 1;
    this._nativeEventComposerOpen = true;
    this._renderIfChanged(true);
  }

  _closeNativeEventComposer() {
    if (!this._nativeEventComposerOpen) {
      return;
    }
    this._composerGeneration += 1;
    this._nativeEventComposerOpen = false;
    this._nativeComposerError = "";
    this._renderIfChanged(true);
  }

  _setComposerError(message: string) {
    const text = message.trim();
    this._nativeComposerError = text;
    const node = this.shadowRoot?.querySelector("[data-native-error]");
    if (!(node instanceof HTMLElement)) return;
    node.hidden = !text;
    const label = node.querySelector("[data-error-text]");
    if (label) label.textContent = text;
    else node.textContent = text;
  }

  _renderComposerError() {
    const message = this._nativeComposerError;
    return `
      <div class="calendar-composer__error" data-native-error role="alert" aria-live="polite" ${message ? "" : "hidden"}>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span data-error-text>${escapeHtml(message)}</span>
      </div>
    `;
  }

  async _postWebhookPayload(webhookId: string, body: unknown) {
    const id = String(webhookId ?? "").trim();
    if (!id) {
      return false;
    }
    if (
      this._config?.security?.allow_webhooks_for_non_admin === false &&
      !this._hass?.user?.is_admin
    ) {
      if (typeof console !== "undefined" && typeof console.warn === "function") {
        console.warn(
          this._uiText(
            "warnings.webhookBlockedNonAdmin",
            "Nodalia Calendar Card: webhook blocked for non-admin user (security.allow_webhooks_for_non_admin=false).",
          ),
        );
      }
      return false;
    }
    const post =
      typeof window !== "undefined" &&
      window.NodaliaUtils &&
      typeof window.NodaliaUtils.postHomeAssistantWebhook === "function"
        ? window.NodaliaUtils.postHomeAssistantWebhook
        : null;
    if (!post) {
      return false;
    }
    try {
      return Boolean(await post(id, body, this._hass));
    } catch (_error) {
      return false;
    }
  }

  _buildNativeCalendarCreateEventWebhookBody(servicePayload: Record<string, unknown>, eventKind: string, calendarEvent: Record<string, unknown> | null = null) {
    const calendarId = String(servicePayload?.entity_id || "").trim();
    const serviceData = Object.fromEntries(
      Object.entries(servicePayload || {}).filter(([, value]) => value !== "" && value !== null && value !== undefined),
    );
    const eventData = calendarEvent && typeof calendarEvent === "object" ? Object.fromEntries(
      Object.entries(calendarEvent).filter(([, value]) => value !== "" && value !== null && value !== undefined),
    ) : null;
    const allowedCalendarIds = this._getAvailableNativeCalendarIds();
    return {
      type: "calendar_create_event",
      event_kind: eventKind,
      allowed_calendar_ids: allowedCalendarIds,
      service: "calendar.create_event",
      target: calendarId ? { entity_id: [calendarId] } : {},
      data: serviceData,
      service_data: serviceData,
      calendar_event: eventData,
      ws_message: eventData ? {
        type: "calendar/event/create",
        entity_id: calendarId,
        event: eventData,
      } : null,
      ha_action: {
        action: "calendar.create_event",
        target: calendarId ? { entity_id: [calendarId] } : {},
        data: serviceData,
      },
    };
  }

  _nativeFieldValue(key: string, fallback = "") {
    const field = this.shadowRoot?.querySelector(`[data-native-field="${CSS.escape(key)}"]`);
    return field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement ? field.value.trim() || fallback : fallback;
  }

  _nativeFieldChecked(key: string) {
    const field = this.shadowRoot?.querySelector(`[data-native-field="${CSS.escape(key)}"]`);
    return field instanceof HTMLInputElement && field.checked;
  }

  async _submitNativeEventComposer() {
    if (!this.isConnected || !this._hass || !this.shadowRoot) {
      return;
    }
    const hass = this._hass;
    const context = this._contextGeneration;
    const generation = this._composerGeneration;
    if (this._composerSavingGeneration === generation) return;
    const currentContext = () => this.isConnected && context === this._contextGeneration;
    const current = () => currentContext() && this._nativeEventComposerOpen && generation === this._composerGeneration;
    this._setComposerError("");
    const calendarId = String(this._nativeComposerCalendarValue || this._nativeFieldValue("calendar")).trim();
    const title = this._nativeFieldValue("title");
    const dateRaw = this._nativeFieldValue("date");
    const allDay = this._nativeFieldChecked("allDay");
    const startRaw = this._nativeFieldValue("start");
    const endRaw = this._nativeFieldValue("end");
    const descriptionRaw = this._nativeFieldValue("description");
    const locationRaw = this._nativeFieldValue("location");
    const colorEnabled = this._nativeFieldChecked("colorEnabled");
    const colorRaw = this._nativeFieldValue("color");
    const repeatKind = this._nativeFieldValue("repeatKind", "none").toLowerCase();
    const repeatCustomUnit = this._nativeFieldValue("repeatCustomUnit", "weekly").toLowerCase();
    const repeatCustomIntervalRaw = this._nativeFieldValue("repeatCustomInterval", "1");
    if (!calendarId) {
      this._setComposerError(this._uiText("errors.selectCalendar", "Select a calendar."));
      return;
    }
    const allowedCalendarIds = this._getAvailableNativeCalendarIds();
    if (!allowedCalendarIds.includes(calendarId)) {
      this._setComposerError(
        this._uiText("errors.calendarNotAllowed", "That calendar is not available on this card."),
      );
      return;
    }
    if (!title) {
      this._setComposerError(this._uiText("errors.enterTitle", "Enter a title."));
      return;
    }
    if (!dateRaw || (!allDay && (!startRaw || !endRaw))) {
      this._setComposerError(
        allDay
          ? this._uiText("errors.selectDate", "Select a date.")
          : this._uiText("errors.selectDateTime", "Select date, start and end."),
      );
      return;
    }
    if (dateInputIsBeforeToday(dateRaw)) {
      this._setComposerError(this._uiText("errors.pastDate", "The date cannot be before today."));
      return;
    }
    const rruleByKind: Record<string, string> = {
      yearly: "FREQ=YEARLY",
      monthly: "FREQ=MONTHLY",
      weekly: "FREQ=WEEKLY",
      daily: "FREQ=DAILY",
    };
    const resolvedRepeatKind = repeatKind === "custom" ? repeatCustomUnit : repeatKind;
    if (repeatKind === "custom" && !rruleByKind[resolvedRepeatKind]) {
      this._setComposerError(
        this._uiText("errors.selectRepeatFrequency", "Select the frequency for custom repeat."),
      );
      return;
    }
    let customInterval = 1;
    if (repeatKind === "custom") {
      const parsedInterval = Number.parseInt(repeatCustomIntervalRaw, 10);
      if (!Number.isFinite(parsedInterval) || parsedInterval < 1) {
        this._setComposerError(
          this._uiText("errors.invalidRepeatInterval", "The interval must be a number greater than or equal to 1."),
        );
        return;
      }
      customInterval = parsedInterval;
    }
    const rruleBase = rruleByKind[resolvedRepeatKind] || "";
    const rrule = repeatKind === "custom" && rruleBase
      ? `${rruleBase};INTERVAL=${customInterval}`
      : rruleBase;
    const colorOverride = colorEnabled ? (sanitizeCalendarTint(colorRaw) || "#ff7ab6") : "";
    const description = appendNodaliaEventMetadata(descriptionRaw, { color: colorOverride });
    const withOptionalFields = (payload: Record<string, unknown>, includeRecurrence = false) => {
      if (description) payload.description = description;
      if (locationRaw) payload.location = locationRaw;
      if (includeRecurrence && rrule) payload.rrule = rrule;
      return payload;
    };
    const createCalendarEventViaWs = async (eventPayload: Record<string, unknown>) => {
      if (typeof hass.callWS !== "function") {
        throw new Error("calendar/event/create unavailable");
      }
      await hass.callWS({
        type: "calendar/event/create",
        entity_id: calendarId,
        event: eventPayload,
      });
    };
    this._composerSavingGeneration = generation;
    try {
      const nativeWebhookId = String(this._config?.native_event_webhook || "").trim();
      let payload: Record<string, unknown>;
      if (allDay) {
        const startDay = new Date(`${dateRaw}T00:00:00`);
        const nextDay = Number.isNaN(startDay.getTime()) ? null : new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + 1);
        const endDate = nextDay
          ? `${nextDay.getFullYear()}-${String(nextDay.getMonth() + 1).padStart(2, "0")}-${String(nextDay.getDate()).padStart(2, "0")}`
          : dateRaw;
        payload = { entity_id: calendarId, summary: title, start_date: dateRaw, end_date: endDate };
      } else {
        const formatLocalDateTime = (value: Date) => {
          const pad = (number: number) => String(number).padStart(2, "0");
          return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}T${pad(value.getHours())}:${pad(value.getMinutes())}:${pad(value.getSeconds())}`;
        };
        const startDateTime = new Date(`${dateRaw}T${startRaw}:00`);
        const endDateTime = new Date(`${dateRaw}T${endRaw}:00`);
        if (!Number.isNaN(startDateTime.getTime()) && !Number.isNaN(endDateTime.getTime()) && endDateTime <= startDateTime) endDateTime.setDate(endDateTime.getDate() + 1);
        payload = { entity_id: calendarId, summary: title,
          start_date_time: Number.isNaN(startDateTime.getTime()) ? `${dateRaw}T${startRaw}:00` : formatLocalDateTime(startDateTime),
          end_date_time: Number.isNaN(endDateTime.getTime()) ? `${dateRaw}T${endRaw}:00` : formatLocalDateTime(endDateTime) };
      }
      withOptionalFields(payload);
      const calendarEventPayload = withOptionalFields({ summary: title,
        dtstart: payload.start_date ?? payload.start_date_time, dtend: payload.end_date ?? payload.end_date_time }, true);
      if (rrule) {
        await createCalendarEventViaWs(calendarEventPayload);
      } else if (nativeWebhookId) {
        const ok = await this._postWebhookPayload(nativeWebhookId,
          this._buildNativeCalendarCreateEventWebhookBody(payload, allDay ? "all_day" : "timed", calendarEventPayload));
        if (!ok) {
          if (current()) this._setComposerError(this._uiText("errors.createEvent", "Could not create the event."));
          return;
        }
      } else {
        if (!hass.callService) throw new Error("calendar/create_event unavailable");
        await hass.callService("calendar", "create_event", payload);
      }
      if (!currentContext()) return;
      if (current()) {
        this._nativeComposerError = "";
        this._composerGeneration += 1;
        this._nativeEventComposerOpen = false;
      }
      void this._refreshEvents();
    } catch (error) {
      if (!current()) return;
      const message = String(error instanceof Error ? error.message : isObject(error) ? error.message ?? "" : "").trim();
      this._setComposerError(
        message && message !== "calendar/event/create unavailable"
          ? this._uiText("errors.createEventWithMessage", "Could not create the event: {message}", { message })
          : this._uiText("errors.createEvent", "Could not create the event."),
      );
    } finally {
      if (this._composerSavingGeneration === generation) this._composerSavingGeneration = null;
    }
  }

  _nativeEventComposerMarkup() {
    if (!this._nativeEventComposerOpen) {
      return "";
    }
    const calendarIds = this._getAvailableNativeCalendarIds();
    if (!calendarIds.length) {
      return "";
    }
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, "0");
    const defaultDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const defaultStart = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const defaultEnd = `${pad((now.getHours() + 1) % 24)}:${pad(now.getMinutes())}`;
    return `
      <div class="calendar-composer ${this._nativeEventComposerOpen ? "is-open" : ""}">
        <div class="calendar-composer__backdrop" data-action="close-native-composer"></div>
        <div class="calendar-composer__panel" role="dialog" aria-modal="true" aria-label="${escapeHtml(this._uiText("aria.newEventDialog", "New calendar event"))}">
          <div class="calendar-composer__title">${escapeHtml(this._uiText("composer.newEvent", "New event"))}</div>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.calendar", "Calendar"))}</span>
            <div data-native-calendar-host></div>
          </label>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.title", "Title"))}</span>
            <input data-native-field="title" type="text" placeholder="${escapeHtml(this._uiText("placeholders.title", "e.g. Doctor appointment"))}" />
          </label>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.description", "Description"))}</span>
            <textarea data-native-field="description" rows="3" placeholder="${escapeHtml(this._uiText("placeholders.optional", "Optional"))}"></textarea>
          </label>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.location", "Location"))}</span>
            <input data-native-field="location" type="text" placeholder="${escapeHtml(this._uiText("placeholders.optional", "Optional"))}" />
          </label>
          <div class="calendar-composer__row">
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.date", "Date"))}</span>
              <input data-native-field="date" type="date" value="${escapeHtml(defaultDate)}" />
            </label>
            <label class="calendar-composer__check">
              <input data-native-field="allDay" type="checkbox" />
              <span>${escapeHtml(this._uiText("allDay", "All day"))}</span>
            </label>
          </div>
          <div class="calendar-composer__row">
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.start", "Start"))}</span>
              <input data-native-field="start" type="time" value="${escapeHtml(defaultStart)}" />
            </label>
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.end", "End"))}</span>
              <input data-native-field="end" type="time" value="${escapeHtml(defaultEnd)}" />
            </label>
          </div>
          <label class="calendar-composer__field">
            <span>${escapeHtml(this._uiText("fields.repeat", "Repeat"))}</span>
            <select data-native-field="repeatKind">
              <option value="none">${escapeHtml(this._uiText("repeat.none", "Does not repeat"))}</option>
              <option value="yearly">${escapeHtml(this._uiText("repeat.yearly", "Yearly"))}</option>
              <option value="monthly">${escapeHtml(this._uiText("repeat.monthly", "Monthly"))}</option>
              <option value="weekly">${escapeHtml(this._uiText("repeat.weekly", "Weekly"))}</option>
              <option value="daily">${escapeHtml(this._uiText("repeat.daily", "Daily"))}</option>
              <option value="custom">${escapeHtml(this._uiText("repeat.custom", "Custom"))}</option>
            </select>
          </label>
          <div class="calendar-composer__row" data-native-field-group="repeatCustom" hidden>
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.repeatFrequency", "Frequency"))}</span>
              <select data-native-field="repeatCustomUnit">
                <option value="daily">${escapeHtml(this._uiText("repeat.daily", "Daily"))}</option>
                <option value="weekly" selected>${escapeHtml(this._uiText("repeat.weekly", "Weekly"))}</option>
                <option value="monthly">${escapeHtml(this._uiText("repeat.monthly", "Monthly"))}</option>
                <option value="yearly">${escapeHtml(this._uiText("repeat.yearly", "Yearly"))}</option>
              </select>
            </label>
            <label class="calendar-composer__field">
              <span>${escapeHtml(this._uiText("fields.repeatInterval", "Every how many units"))}</span>
              <input data-native-field="repeatCustomInterval" type="number" min="1" step="1" value="1" inputmode="numeric" />
            </label>
          </div>
          <div class="calendar-composer__row calendar-composer__row--middle">
            <label class="calendar-composer__check">
              <input data-native-field="colorEnabled" type="checkbox" />
              <span>${escapeHtml(this._uiText("fields.customColor", "Custom color"))}</span>
            </label>
            <label class="calendar-composer__field calendar-composer__field--color">
              <span>${escapeHtml(this._uiText("fields.color", "Color"))}</span>
              <div class="editor-color-field">
                <label class="editor-color-picker" title="${escapeHtml(this._uiText("fields.customColorTitle", "Custom color"))}">
                  <input
                    data-native-field="color"
                    type="color"
                    value="#ff7ab6"
                    aria-label="${escapeHtml(this._uiText("fields.color", "Color"))}"
                  />
                  <span class="editor-color-swatch" style="--editor-swatch:#ff7ab6;" aria-hidden="true"></span>
                </label>
              </div>
            </label>
          </div>
          <div class="calendar-composer__actions">
            <button type="button" class="calendar-composer__btn" data-action="close-native-composer">${escapeHtml(this._uiText("buttons.cancel", "Cancel"))}</button>
            <button type="button" class="calendar-composer__btn calendar-composer__btn--primary" data-action="save-native-composer">${escapeHtml(this._uiText("buttons.create", "Create"))}</button>
          </div>
          ${this._renderComposerError()}
        </div>
      </div>
    `;
  }

  _render() {
    if (!this.shadowRoot) {
      return;
    }

    const draft = this._nativeEventComposerOpen ? [...this.shadowRoot.querySelectorAll("[data-native-field]")].flatMap(field =>
      field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement
        ? [{ key: field.dataset.nativeField || "", value: field.value, checked: field instanceof HTMLInputElement && field.checked }]
        : []) : [];
    const active = this.shadowRoot.activeElement;
    const closeFocused = active instanceof HTMLElement && active.dataset.action === "close-expanded";
    const focus = active instanceof HTMLInputElement || active instanceof HTMLSelectElement || active instanceof HTMLTextAreaElement
      ? { key: active.dataset.nativeField || "", start: active instanceof HTMLSelectElement ? null : active.selectionStart,
          end: active instanceof HTMLSelectElement ? null : active.selectionEnd } : null;
    const calendarConfig = this._config;
    const calendarEntityIds = (Array.isArray(calendarConfig.calendars) ? calendarConfig.calendars : [])
      .map((entry) => String(entry?.entity ?? "").trim())
      .filter(Boolean);
    const calendarEntityGuard = window.NodaliaUtils?.renderLovelaceEntityGuardForEntities?.(
      this._hass,
      calendarEntityIds.length ? calendarEntityIds : [""],
      { cardClass: "calendar-card" },
    );
    if (calendarEntityGuard) {
      this.shadowRoot.innerHTML = calendarEntityGuard;
      return;
    }

    const config = this._config;
    const styles = config.styles || DEFAULT_CONFIG.styles;
    const locale = this._getLocale();
    const useAutoPrimaryTint = config.tint_auto !== false;
    const accentColor = useAutoPrimaryTint
      ? "var(--primary-color)"
      : String(styles.tint?.color || DEFAULT_CONFIG.styles.tint.color).trim() || "var(--primary-color)";
    const baseCardBg = styles.card.background;
    // Keep accent washes as ::before/::after fills (no border-radius) so the
    // tint stays as strong as before the Gecko seam fix. Nested color-mix uses a
    // comma-free custom property, matching Notifications Card.
    const onCardBackground = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 14%, var(--nodalia-calendar-surface-base)) 0%, color-mix(in srgb, ${accentColor} 6%, var(--nodalia-calendar-surface-base)) 52%, var(--nodalia-calendar-surface-base) 100%)`;
    const onCardShadow = `0 12px 28px rgba(0, 0, 0, 0.14)`;
    const cardBorder = styles.card.border;
    const cardShadow = `${styles.card.box_shadow}, ${onCardShadow}`;
    const iconBubbleBg = `color-mix(in srgb, ${accentColor} 24%, color-mix(in srgb, var(--primary-text-color) 8%, transparent))`;
    const calendarsForIcon = Array.isArray(config.calendars) ? config.calendars : [];
    const firstCalendarEntityId = calendarsForIcon.map(c => String(c?.entity || "").trim()).find(Boolean);
    const stateForBubbleIcon = firstCalendarEntityId && this._hass?.states?.[firstCalendarEntityId]
      ? this._hass.states[firstCalendarEntityId]
      : undefined;
    const darkenBubbleIconGlyph = shouldDarkenCalendarBubbleIconGlyph(stateForBubbleIcon, accentColor);
    const baseIconBubbleGlyph = String(styles.icon?.on_color || DEFAULT_CONFIG.styles.icon.on_color);
    const iconBubbleGlyph = darkenBubbleIconGlyph
      ? `color-mix(in srgb, var(--primary-text-color) 56%, ${accentColor})`
      : baseIconBubbleGlyph;
    const iconSize = styles.icon?.size || DEFAULT_CONFIG.styles.icon.size;
    const chipHeight = styles.chip_height || DEFAULT_CONFIG.styles.chip_height;
    const chipFontSize = styles.chip_font_size || styles.chip_size || DEFAULT_CONFIG.styles.chip_font_size;
    const chipPadding = styles.chip_padding || DEFAULT_CONFIG.styles.chip_padding;
    const chipBorderRadius = escapeHtml(
      String(styles.chip_border_radius || DEFAULT_CONFIG.styles.chip_border_radius || "").trim() || "999px",
    );
    const animationDuration = Math.min(
      1600,
      Math.max(120, Number(config.animations?.content_duration) || DEFAULT_CONFIG.animations.content_duration),
    );
    const maxVisibleEvents = Math.max(1, Number(config.max_visible_events) || DEFAULT_CONFIG.max_visible_events);
    const visibleEvents = this._events;
    const groups = this._groupEvents(visibleEvents);
    const weatherByDay = this._buildWeatherForecastByDay();
    const hasEvents = visibleEvents.length > 0;
    const playEntrance =
      config.animations?.enabled !== false && !this._calendarEntrancePlayed && !this._loading;
    // Lovelace often calls setConfig then hass in the same turn. Marking the
    // entrance as played synchronously made the second render drop --entering
    // classes before Gecko could composite the first frame.
    if (playEntrance && !this._calendarEntrancePlayFrame) {
      this._calendarEntrancePlayFrame = window.requestAnimationFrame(() => {
        this._calendarEntrancePlayFrame = 0;
        this._calendarEntrancePlayed = true;
      });
    }
    const playExpandedPanelEntrance =
      config.animations?.enabled !== false &&
      this._expandedOpen &&
      !this._expandedOverlayEntrancePlayed;
    if (playExpandedPanelEntrance && !this._expandedOverlayEntrancePlayFrame) {
      this._expandedOverlayEntrancePlayFrame = window.requestAnimationFrame(() => {
        this._expandedOverlayEntrancePlayFrame = 0;
        this._expandedOverlayEntrancePlayed = true;
      });
    }

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display:block;
          position: relative;
          z-index: ${this._expandedOpen ? "2147483000" : "auto"};
        }
        * { box-sizing:border-box; }
        ha-card {
          --nodalia-calendar-surface-base: ${baseCardBg};
          ${cardBorder === "none" ? "--ha-card-border-width: 0px; --ha-card-border-color: transparent;" : ""}
          background:
            ${onCardBackground},
            var(--nodalia-calendar-surface-base);
          border: ${cardBorder};
          border-radius: ${styles.card.border_radius};
          box-shadow: ${cardShadow};
          color: var(--primary-text-color);
          display: block;
          overflow: hidden;
          overscroll-behavior-y: contain;
          position: relative;
          transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
        }
        ha-card::before {
          background: linear-gradient(180deg, color-mix(in srgb, #ffffff 10%, transparent) 0%, color-mix(in srgb, #ffffff 2%, transparent) 24%, transparent 56%);
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        ha-card::after {
          background:
            radial-gradient(circle at 14% 16%, color-mix(in srgb, ${accentColor} 28%, transparent) 0%, color-mix(in srgb, ${accentColor} 12%, transparent) 34%, transparent 62%),
            radial-gradient(ellipse 80% 65% at 88% 106%, color-mix(in srgb, ${accentColor} 12%, transparent) 0%, transparent 64%);
          content: "";
          inset: 0;
          pointer-events: none;
          position: absolute;
          z-index: 0;
        }
        .calendar-card {
          cursor: pointer;
          display:grid;
          gap:${styles.card.gap};
          padding:${styles.card.padding};
          position: relative;
          z-index: 1;
        }
        .calendar-header--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.9) cubic-bezier(0.22, 0.84, 0.26, 1) both;
        }
        .calendar-icon-bubble--entering {
          animation: calendar-card-bubble-bloom calc(${animationDuration}ms * 0.92) cubic-bezier(0.2, 0.9, 0.24, 1) both;
          animation-delay: 40ms;
        }
        .calendar-title--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.92) cubic-bezier(0.22, 0.84, 0.26, 1) both;
          animation-delay: 70ms;
        }
        .calendar-chip--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.94) cubic-bezier(0.22, 0.84, 0.26, 1) both;
          animation-delay: 110ms;
        }
        .calendar-chip--entering .calendar-chip__text {
          animation: calendar-card-chip-pop calc(${animationDuration}ms * 0.58) cubic-bezier(0.18, 0.9, 0.22, 1.18) both;
          animation-delay: 130ms;
        }
        .calendar-events-scroll--entering {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.96) cubic-bezier(0.22, 0.84, 0.26, 1) both;
          animation-delay: 130ms;
        }
        .calendar-events-scroll--entering .calendar-day {
          animation: calendar-card-item-rise calc(${animationDuration}ms * 0.74) cubic-bezier(0.18, 0.9, 0.22, 1.08) both;
          animation-delay: calc(70ms + (var(--calendar-day-index, 0) * 40ms));
        }
        .calendar-events-scroll--entering .calendar-day__label {
          animation: calendar-card-fade-up calc(${animationDuration}ms * 0.6) cubic-bezier(0.22, 0.84, 0.26, 1) both;
          animation-delay: calc(84ms + (var(--calendar-day-index, 0) * 40ms));
        }
        .calendar-header {
          align-items:center;
          display:flex;
          justify-content:flex-start;
          gap:10px;
        }
        .calendar-icon-bubble {
          -webkit-tap-highlight-color: transparent;
          align-items:center;
          background:${iconBubbleBg};
          border:0;
          border-radius:999px;
          box-shadow:
            inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 7%, transparent),
            0 8px 20px rgba(0, 0, 0, 0.14);
          color:${iconBubbleGlyph};
          display:inline-flex;
          flex:0 0 auto;
          height:${iconSize};
          justify-content:center;
          line-height:0;
          position:relative;
          width:${iconSize};
        }
        .calendar-icon-bubble ha-icon {
          --mdc-icon-size: calc(0.44 * ${iconSize});
          color:${iconBubbleGlyph};
          display:inline-flex;
          height:calc(0.44 * ${iconSize});
          left:50%;
          position:absolute;
          top:50%;
          transform:translate(-50%, -50%);
          width:calc(0.44 * ${iconSize});
        }
        .calendar-title {
          font-size:${styles.title_size};
          font-weight:700;
          letter-spacing:-0.02em;
          line-height:1.15;
          min-width:0;
        }
        .calendar-chip {
          align-items:center;
          background:color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border:0;
          border-radius:${chipBorderRadius};
          color:var(--secondary-text-color);
          display:inline-flex;
          flex:0 0 auto;
          font-size:${chipFontSize};
          font-weight:650;
          line-height:1;
          max-width:100%;
          min-height:${chipHeight};
          min-width:0;
          overflow:hidden;
          padding:${chipPadding};
          text-overflow:ellipsis;
          white-space:nowrap;
        }
        .calendar-header__spacer {
          flex:1 1 auto;
        }
        .calendar-empty,
        .calendar-loading,
        .calendar-error {
          color:var(--secondary-text-color);
          font-size:${styles.event_size};
          line-height:1.45;
          padding:8px 2px;
        }
        .calendar-error { color: var(--error-color); }
        .calendar-day {
          display:grid;
          gap:8px;
        }
        .calendar-day__header {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: space-between;
          min-width: 0;
        }
        .calendar-events-scroll {
          display:grid;
          gap:10px;
          max-height: calc(${maxVisibleEvents} * 62px + 30px);
          overflow-y:auto;
          overscroll-behavior-y: contain;
          padding-right: 2px;
          touch-action: pan-y;
          -webkit-overflow-scrolling: touch;
        }
        .calendar-day__label {
          color:var(--secondary-text-color);
          font-size:11px;
          font-weight:700;
          letter-spacing:0.08em;
          min-width: 0;
          text-transform:uppercase;
        }
        .calendar-day__weather {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: 999px;
          color: var(--secondary-text-color);
          display: inline-flex;
          flex: 0 0 auto;
          font-size: 10.5px;
          font-variant-numeric: tabular-nums;
          font-weight: 650;
          gap: 4px;
          min-height: 24px;
          padding: 0 9px;
          white-space: nowrap;
        }
        .calendar-day__weather ha-icon {
          --mdc-icon-size: 14px;
          color: var(--primary-color);
        }
        .calendar-event {
          align-items:center;
          background: color-mix(in srgb, var(--primary-text-color) 5.5%, transparent);
          border: 0;
          border-radius: 18px;
          display:grid;
          gap:10px;
          grid-template-columns:auto 1fr auto;
          min-height:46px;
          padding:10px 12px 10px 18px;
          position: relative;
        }
        .calendar-event::before {
          background: var(--cal-tint, var(--primary-color));
          border-radius: 999px;
          bottom: 10px;
          content: "";
          left: 7px;
          opacity: 0.85;
          pointer-events: none;
          position: absolute;
          top: 10px;
          width: 3.5px;
        }
        .calendar-event--tinted {
          background: color-mix(in srgb, var(--cal-tint) 11%, color-mix(in srgb, var(--primary-text-color) 4.5%, transparent));
        }
        .calendar-event--compact {
          gap:4px;
          grid-template-columns: 1fr;
          min-height: 0;
          padding:6px 8px 6px 13px;
        }
        .calendar-event--compact::before {
          bottom: 6px;
          left: 5px;
          top: 6px;
          width: 3px;
        }
        .calendar-event--compact .calendar-event__time {
          font-size:10px;
          min-width: 0;
        }
        .calendar-event--compact .calendar-event__summary {
          white-space: normal;
          font-size:11px;
        }
        .calendar-event--compact .calendar-event__actions {
          display:none;
        }
        .calendar-event--detail-link {
          cursor: pointer;
        }
        .calendar-event__time {
          color:var(--secondary-text-color);
          font-size:11.5px;
          font-variant-numeric:tabular-nums;
          font-weight:700;
          min-width:46px;
        }
        .calendar-event__summary {
          font-size:${styles.event_size};
          line-height:1.35;
          overflow:hidden;
          text-overflow:ellipsis;
          white-space:nowrap;
        }
        .calendar-event__summary small {
          color:var(--secondary-text-color);
          display:block;
          font-size:11px;
          margin-top:2px;
        }
        .calendar-event__actions {
          align-items: center;
          display: inline-flex;
          gap: 6px;
          justify-content: flex-end;
        }
        .calendar-event__delete {
          align-items:center;
          appearance:none;
          background:transparent;
          border:0;
          border-radius:999px;
          color:var(--secondary-text-color);
          cursor:pointer;
          display:inline-flex;
          font-size:11px;
          font-weight:700;
          height: 28px;
          justify-content: center;
          min-width: 28px;
          opacity: 0.28;
          padding: 0;
          transition: background 150ms ease, color 150ms ease, opacity 150ms ease;
          width: 28px;
        }
        .calendar-event:hover .calendar-event__delete,
        .calendar-event:focus-within .calendar-event__delete {
          opacity: 0.85;
        }
        .calendar-event__delete:hover,
        .calendar-event__delete:focus-visible {
          background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
          color: var(--error-color, #db4437);
          opacity: 1;
        }
        .calendar-event__delete ha-icon {
          --mdc-icon-size: 16px;
          display: block;
          flex: 0 0 auto;
          margin: 0;
        }
        @keyframes calendar-card-fade-up {
          0% {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes calendar-card-item-rise {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.94);
          }
          62% {
            opacity: 1;
            transform: translateY(0) scale(1.018);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes calendar-card-chip-pop {
          0% {
            opacity: 0;
            transform: translateY(-4px) scale(0.86);
          }
          70% {
            opacity: 1;
            transform: translateY(1px) scale(1.05);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes calendar-card-bubble-bloom {
          0% {
            opacity: 0;
            transform: scale(0.92);
          }
          58% {
            opacity: 1;
            transform: scale(1.04);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .calendar-expanded {
          --calendar-expanded-accent: var(--primary-color);
          inset: 0;
          opacity: 0;
          pointer-events: none;
          position: fixed;
          transition: opacity 220ms cubic-bezier(0.16, 0.84, 0.22, 1);
          z-index: 2147483001;
        }
        .calendar-expanded.is-open {
          opacity: 1;
          pointer-events: auto;
        }
        .calendar-expanded__backdrop {
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
          background: rgba(8, 10, 16, 0.44);
          inset: 0;
          position: absolute;
        }
        .calendar-expanded__panel {
          background:
            radial-gradient(circle at 12% 8%, color-mix(in srgb, var(--calendar-expanded-accent) 16%, transparent) 0%, transparent 48%),
            var(--ha-card-background, var(--card-background-color, #1d212b));
          border: 0;
          border-radius: 26px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.36), inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          color: var(--primary-text-color);
          display: grid;
          gap: 14px;
          isolation: isolate;
          left: 50%;
          max-height: min(88vh, 920px);
          max-width: min(96vw, 1060px);
          overflow: hidden;
          padding: 18px 20px 20px;
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: min(96vw, 1060px);
        }
        .calendar-expanded__panel--composer-open {
          height: min(92vh, 940px);
          max-height: min(92vh, 940px);
          min-height: min(82vh, 640px);
        }
        .calendar-expanded__panel--entrance {
          animation: calendar-expanded-panel-in calc(${animationDuration}ms * 0.55) cubic-bezier(0.16, 0.84, 0.22, 1) both;
        }
        .calendar-expanded__toolbar {
          align-items: center;
          display: flex;
          gap: 12px;
          justify-content: space-between;
          min-height: 40px;
          padding-bottom: 4px;
          position: relative;
        }
        .calendar-expanded__toolbar-lead {
          align-items: center;
          display: flex;
          flex: 1 1 auto;
          gap: 12px;
          min-width: 0;
        }
        .calendar-expanded__toolbar-icon {
          align-items: center;
          background: color-mix(in srgb, var(--calendar-expanded-accent) 20%, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 10%, transparent);
          color: var(--calendar-expanded-accent);
          display: inline-flex;
          flex: 0 0 auto;
          height: 40px;
          justify-content: center;
          width: 40px;
        }
        .calendar-expanded__toolbar-icon ha-icon {
          --mdc-icon-size: 20px;
        }
        .calendar-expanded__toolbar-copy {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          min-width: 0;
        }
        .calendar-expanded__toolbar-title {
          font-size: calc(${styles.title_size} + 2px);
          font-weight: 800;
          letter-spacing: -0.025em;
          line-height: 1.15;
          min-width: 0;
        }
        .calendar-expanded__toolbar-range {
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border-radius: 999px;
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 700;
          line-height: 1;
          padding: 6px 10px;
          white-space: nowrap;
        }
        .calendar-expanded__toolbar-actions {
          align-items: center;
          display: inline-flex;
          flex: 0 0 auto;
          gap: 8px;
        }
        .calendar-expanded__close {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border: 0;
          border-radius: 999px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          flex: 0 0 auto;
          height: 36px;
          justify-content: center;
          line-height: 0;
          margin: 0;
          padding: 0;
          transition: background 150ms ease, transform 150ms ease;
          width: 36px;
        }
        .calendar-expanded__close:hover {
          background: color-mix(in srgb, var(--primary-text-color) 14%, transparent);
        }
        .calendar-expanded__close--primary {
          background: color-mix(in srgb, var(--calendar-expanded-accent) 20%, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
          color: var(--calendar-expanded-accent);
        }
        .calendar-expanded__close--primary:hover {
          background: color-mix(in srgb, var(--calendar-expanded-accent) 28%, color-mix(in srgb, var(--primary-text-color) 8%, transparent));
        }
        .calendar-expanded__close ha-icon {
          --mdc-icon-size: 18px;
        }
        .calendar-expanded__body {
          max-height: min(76vh, 820px);
          overflow: auto;
          overscroll-behavior: contain;
          padding-right: 2px;
          touch-action: pan-y;
        }
        .calendar-expanded__panel--composer-open .calendar-expanded__body {
          max-height: none;
          min-height: 0;
          overflow: hidden;
        }
        ${calendarComposerStyles}
        @keyframes calendar-expanded-panel-in {
          0% {
            clip-path: inset(0 42% 58% 42% round 16px);
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.97);
          }
          68% {
            clip-path: inset(0 4% 2% 4% round 16px);
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            clip-path: inset(0 0 0 0 round 16px);
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
        .calendar-expanded__horizontal {
          display: flex;
          gap: 12px;
          overflow-x: auto;
          padding-bottom: 8px;
          scroll-snap-type: x proximity;
        }
        .calendar-expanded__horizontal .calendar-expanded__col {
          background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
          border-radius: 22px;
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--primary-text-color) 5%, transparent);
          display: flex;
          flex: 0 0 min(278px, 82vw);
          flex-direction: column;
          max-width: min(296px, 86vw);
          padding: 14px;
          scroll-snap-align: start;
        }
        .calendar-expanded__horizontal .calendar-expanded__col--today {
          background:
            radial-gradient(circle at 18% 0%, color-mix(in srgb, var(--calendar-expanded-accent) 14%, transparent) 0%, transparent 62%),
            color-mix(in srgb, var(--primary-text-color) 4.5%, transparent);
        }
        .calendar-expanded__col--today .calendar-expanded__col-label {
          color: var(--calendar-expanded-accent);
        }
        .calendar-expanded__day-empty {
          align-items: center;
          color: var(--secondary-text-color);
          display: flex;
          flex: 1 1 auto;
          flex-direction: column;
          font-size: 12px;
          font-weight: 600;
          gap: 8px;
          justify-content: center;
          min-height: 120px;
          opacity: 0.72;
          padding: 16px 8px;
          text-align: center;
        }
        .calendar-expanded__day-empty-icon {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 999px;
          display: inline-flex;
          height: 34px;
          justify-content: center;
          width: 34px;
        }
        .calendar-expanded__day-empty-icon ha-icon {
          --mdc-icon-size: 17px;
          opacity: 0.78;
        }
        .calendar-expanded__column {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .calendar-expanded__column .calendar-expanded__col {
          width: 100%;
        }
        .calendar-expanded__col-head {
          align-items: center;
          display: flex;
          gap: 8px;
          justify-content: space-between;
          margin-bottom: 10px;
          min-width: 0;
        }
        .calendar-expanded__col-label {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          min-width: 0;
          text-transform: uppercase;
        }
        .calendar-expanded__weather,
        .calendar-expanded__month-weather {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
          border: 0;
          border-radius: 999px;
          box-sizing: border-box;
          color: var(--secondary-text-color);
          display: inline-flex;
          flex: 0 1 auto;
          font-size: clamp(8px, 2.1vw, 10px);
          font-variant-numeric: tabular-nums;
          font-weight: 700;
          gap: clamp(2px, 0.6vw, 4px);
          max-width: 100%;
          min-height: 22px;
          min-width: 0;
          padding: 0 clamp(6px, 1.4vw, 9px);
          white-space: nowrap;
        }
        .calendar-expanded__weather ha-icon,
        .calendar-expanded__month-weather ha-icon {
          --mdc-icon-size: 14px;
          color: var(--primary-color);
          flex-shrink: 0;
        }
        .calendar-expanded__col-events {
          display: grid;
          gap: 10px;
        }
        .calendar-expanded__month-banner {
          font-size: ${styles.title_size};
          font-weight: 700;
          margin-bottom: 8px;
          text-transform: capitalize;
        }
        .calendar-expanded__month {
          --cal-month-cell-min: 88px;
          --cal-month-cell-h: 122px;
          --cal-month-gap: 6px;
        }
        .calendar-expanded__month-matrix-wrap {
          margin-left: -2px;
          margin-right: -2px;
          overflow-x: auto;
          overscroll-behavior-x: contain;
          padding-bottom: 6px;
          touch-action: pan-x pan-y;
          -webkit-overflow-scrolling: touch;
        }
        .calendar-expanded__month-matrix {
          display: flex;
          flex-direction: column;
          gap: var(--cal-month-gap);
          min-width: max(100%, calc(7 * var(--cal-month-cell-min) + 6 * var(--cal-month-gap)));
          width: 100%;
        }
        .calendar-expanded__month-weekdays {
          color: var(--secondary-text-color);
          display: grid;
          font-size: 10px;
          font-weight: 700;
          gap: var(--cal-month-gap);
          grid-template-columns: repeat(7, minmax(var(--cal-month-cell-min), 1fr));
          letter-spacing: 0.06em;
          margin-bottom: 0;
          text-align: center;
          text-transform: uppercase;
        }
        .calendar-expanded__month-grid {
          display: grid;
          gap: var(--cal-month-gap);
          grid-auto-rows: var(--cal-month-cell-h, 122px);
          grid-template-columns: repeat(7, minmax(var(--cal-month-cell-min), 1fr));
        }
        .calendar-expanded__month-cell {
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border-radius: 14px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 4px;
          height: 100%;
          max-height: var(--cal-month-cell-h, 122px);
          min-height: 0;
          min-width: 0;
          overflow: hidden;
          padding: 6px;
        }
        .calendar-expanded__month-cell--pad {
          background: transparent;
          border-color: transparent;
          height: auto;
          max-height: none;
          min-height: 0;
          padding: 0;
        }
        .calendar-expanded__month-cell-head {
          align-items: center;
          display: flex;
          flex: 0 0 auto;
          gap: 4px;
          justify-content: space-between;
          min-width: 0;
        }
        .calendar-expanded__month-daynum {
          color: var(--secondary-text-color);
          flex: 0 0 auto;
          font-size: 11px;
          font-weight: 800;
          line-height: 1.2;
        }
        .calendar-expanded__month-weather {
          font-size: clamp(7.5px, 1.85vw, 9px);
          gap: clamp(1px, 0.45vw, 2px);
          min-height: 18px;
          overflow: hidden;
          padding: 0 clamp(3px, 1vw, 5px);
        }
        .calendar-expanded__month-weather ha-icon {
          --mdc-icon-size: clamp(10px, 2.4vw, 12px);
          flex-shrink: 0;
        }
        .calendar-expanded__month-events {
          display: flex;
          flex: 1 1 0;
          flex-direction: column;
          gap: 4px;
          min-height: 0;
          overflow: hidden;
        }
        .calendar-expanded__month-events--month-grid {
          justify-content: flex-start;
        }
        .calendar-expanded__month-events > .calendar-event {
          box-sizing: border-box;
          flex-shrink: 0;
          max-width: 100%;
          min-width: 0;
        }
        .calendar-expanded__month-cell-dots {
          display: flex;
          flex-shrink: 0;
          flex-wrap: wrap;
          gap: 4px;
          justify-content: center;
          padding-top: 2px;
        }
        .calendar-expanded__month-cell-dot {
          background: var(--cal-dot, var(--primary-color));
          border-radius: 999px;
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--primary-text-color) 14%, transparent),
            0 1px 3px rgba(0, 0, 0, 0.1);
          flex: 0 0 auto;
          height: 6px;
          width: 6px;
        }
        .calendar-expanded__month-events .calendar-event--compact {
          min-height: unset;
        }
        .calendar-expanded__month-events .calendar-event--compact .calendar-event__summary {
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          display: -webkit-box;
          line-height: 1.25;
          max-width: 100%;
          min-width: 0;
          overflow: hidden;
          overflow-wrap: anywhere;
          white-space: normal;
          word-break: break-word;
        }
        .calendar-expanded__month-events .calendar-event--compact .calendar-event__summary small {
          display: block;
          line-height: 1.2;
          margin-top: 2px;
          opacity: 0.85;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .calendar-expanded__month-cell--day {
          -webkit-tap-highlight-color: transparent;
          cursor: pointer;
        }
        .calendar-expanded__day-detail {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-height: 0;
        }
        .calendar-expanded__day-detail-toolbar {
          display: flex;
          gap: 8px;
          justify-content: space-between;
        }
        .calendar-expanded__day-back,
        .calendar-expanded__event-delete {
          align-items: center;
          appearance: none;
          background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border-radius: 999px;
          color: var(--primary-text-color);
          cursor: pointer;
          display: inline-flex;
          gap: 4px;
          font: inherit;
          font-size: 13px;
          font-weight: 700;
          min-height: 36px;
          padding: 0 12px 0 8px;
        }
        .calendar-expanded__event-delete {
          color: color-mix(in srgb, var(--error-color, #db4437) 76%, var(--primary-text-color));
          justify-content: center;
          margin-left: auto;
          padding: 0 12px;
        }
        .calendar-expanded__day-back ha-icon,
        .calendar-expanded__event-delete ha-icon {
          --mdc-icon-size: 20px;
          display: block;
          flex: 0 0 auto;
        }
        .calendar-expanded__day-back ha-icon {
          margin-left: -2px;
        }
        .calendar-expanded__day-detail-heading {
          align-items: center;
          display: flex;
          gap: 10px;
          justify-content: space-between;
          min-width: 0;
        }
        .calendar-expanded__day-detail-title {
          font-size: ${styles.title_size};
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.2;
          min-width: 0;
          text-transform: capitalize;
        }
        .calendar-expanded__day-detail-scroll {
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-height: min(46vh, 420px);
          min-height: 0;
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior-y: contain;
          padding-right: 2px;
          touch-action: pan-y;
          -webkit-overflow-scrolling: touch;
        }
        .calendar-expanded__day-detail-scroll > .calendar-event {
          grid-template-columns: auto 1fr auto;
          min-height: 46px;
        }
        .calendar-expanded__day-empty {
          color: var(--secondary-text-color);
          font-size: ${styles.event_size};
          line-height: 1.45;
          padding: 12px 4px;
        }
        .calendar-expanded__event-detail {
          display: grid;
          gap: 12px;
          min-height: 0;
        }
        .calendar-expanded__event-hero {
          background:
            radial-gradient(circle at 12% 14%, color-mix(in srgb, var(--cal-detail-tint) 22%, transparent) 0%, transparent 62%),
            color-mix(in srgb, var(--primary-text-color) 6%, transparent);
          border: 0;
          border-radius: 22px;
          display: grid;
          gap: 10px;
          padding: 16px 18px;
        }
        .calendar-expanded__event-title {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.15;
          overflow-wrap: anywhere;
        }
        .calendar-expanded__event-meta {
          align-items: center;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .calendar-expanded__event-meta span {
          align-items: center;
          background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
          border: 0;
          border-radius: 999px;
          color: var(--secondary-text-color);
          display: inline-flex;
          font-size: 12px;
          font-variant-numeric: tabular-nums;
          font-weight: 650;
          gap: 5px;
          min-height: 28px;
          padding: 0 11px;
        }
        .calendar-expanded__event-meta ha-icon {
          --mdc-icon-size: 15px;
        }
        .calendar-expanded__event-sections {
          display: grid;
          gap: 10px;
          max-height: min(48vh, 460px);
          overflow-y: auto;
          padding-right: 2px;
        }
        .calendar-expanded__event-section {
          background: color-mix(in srgb, var(--primary-text-color) 5.5%, transparent);
          border: 0;
          border-radius: 18px;
          display: grid;
          gap: 6px;
          padding: 14px 16px;
        }
        .calendar-expanded__event-section-title {
          color: var(--secondary-text-color);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .calendar-expanded__event-section-body {
          font-size: ${styles.event_size};
          line-height: 1.45;
          overflow-wrap: anywhere;
          white-space: normal;
        }
        @media (max-width: 520px) {
          .calendar-expanded__month {
            --cal-month-cell-min: 92px;
          }
          .calendar-composer__row {
            grid-template-columns: 1fr;
          }
          .calendar-composer__check {
            margin-top: 0;
          }
        }
        ${window.NodaliaUtils?.renderReducedMotionStyles?.() || ""}
      ${cardFocusStyles}
      </style>
      <ha-card data-calendar-action="open" role="button" tabindex="0" aria-label="${escapeHtml(config.title)}">
        <div class="calendar-card">
          <div class="calendar-header ${playEntrance ? "calendar-header--entering" : ""}">
            <span class="calendar-icon-bubble ${playEntrance ? "calendar-icon-bubble--entering" : ""}"><ha-icon icon="${escapeHtml(config.icon || DEFAULT_CONFIG.icon)}"></ha-icon></span>
            <div class="calendar-title ${playEntrance ? "calendar-title--entering" : ""}">${escapeHtml(config.title)}</div>
            <span class="calendar-header__spacer"></span>
            <div class="calendar-chip ${playEntrance ? "calendar-chip--entering" : ""}"><span class="calendar-chip__text">${escapeHtml(this._timeRangeChipLabel(config.time_range || DEFAULT_CONFIG.time_range))}</span></div>
          </div>
          ${
            this._loading
              ? `<div class="calendar-loading">${escapeHtml(this._uiText("states.loading", "Loading events..."))}</div>`
              : this._error
                ? `<div class="calendar-error">${escapeHtml(this._error)}</div>`
                : !hasEvents
                  ? `<div class="calendar-empty">${escapeHtml(this._uiText("empty.range", "No events in this range."))}</div>`
                  : `<div class="calendar-events-scroll ${playEntrance ? "calendar-events-scroll--entering" : ""}">
                      ${groups.map((group, groupIndex) => `
                        <div class="calendar-day" style="--calendar-day-index:${groupIndex};">
                          <div class="calendar-day__header">
                            <div class="calendar-day__label">${escapeHtml(group.label)}</div>
                            ${(() => {
                              return this._renderWeatherBadge(group.dayDate, weatherByDay);
                            })()}
                          </div>
                          ${group.events.map(event => this._renderSingleEventHtml(event, config, locale)).join("")}
                        </div>
                      `).join("")}
                    </div>`
          }
        </div>
      </ha-card>
      <div class="calendar-expanded ${this._expandedOpen ? "is-open" : ""}" style="--calendar-expanded-accent:${accentColor};--calendar-title-size:${escapeHtml(styles.title_size)};" aria-hidden="${this._expandedOpen ? "false" : "true"}">
        <div class="calendar-expanded__backdrop" data-action="expanded-backdrop"></div>
        <div class="calendar-expanded__panel ${playExpandedPanelEntrance ? "calendar-expanded__panel--entrance" : ""} ${this._nativeEventComposerOpen || this._deleteRecurringChoiceKey ? "calendar-expanded__panel--composer-open" : ""}" role="dialog" aria-modal="true" aria-label="${escapeHtml(config.title)}">
          <div class="calendar-expanded__toolbar">
            <div class="calendar-expanded__toolbar-lead">
              <span class="calendar-expanded__toolbar-icon" aria-hidden="true"><ha-icon icon="${escapeHtml(config.icon || DEFAULT_CONFIG.icon)}"></ha-icon></span>
              <div class="calendar-expanded__toolbar-copy">
                <div class="calendar-expanded__toolbar-title">${escapeHtml(config.title)}</div>
                <span class="calendar-expanded__toolbar-range">${escapeHtml(this._timeRangeChipLabel(config.time_range || DEFAULT_CONFIG.time_range))}</span>
              </div>
            </div>
            <div class="calendar-expanded__toolbar-actions">
              <button type="button" class="calendar-expanded__close calendar-expanded__close--primary" data-action="add-native-event" aria-label="${escapeHtml(this._uiText("aria.createHaEvent", "Create HA event"))}">
                <ha-icon icon="mdi:calendar-plus"></ha-icon>
              </button>
              <button type="button" class="calendar-expanded__close" data-action="close-expanded" aria-label="${escapeHtml(this._uiText("aria.close", "Close"))}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
          </div>
          <div class="calendar-expanded__body">
            ${
              this._loading
                ? `<div class="calendar-loading">${escapeHtml(this._uiText("states.loading", "Loading events..."))}</div>`
                : this._error
                  ? `<div class="calendar-error">${escapeHtml(this._error)}</div>`
                  : this._renderExpandedBody(groups, config, locale, weatherByDay)
            }
          </div>
          ${this._nativeEventComposerMarkup()}
          ${this._deleteRecurrenceDialogMarkup()}
        </div>
      </div>
    `;
    this._mountNativeCalendarControl();
    for (const entry of draft) {
      const field = this.shadowRoot.querySelector(`[data-native-field="${CSS.escape(entry.key)}"]`);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
        field.value = entry.value;
        if (field instanceof HTMLInputElement) field.checked = entry.checked;
      }
    }
    this._mountNativeColorControl();
    this._mountNativeRepeatControl();
    const calendarDialogs = this.shadowRoot.querySelectorAll('[role="dialog"][aria-modal="true"]');
    const activeCalendarDialog = calendarDialogs[calendarDialogs.length - 1];
    if (this._expandedOpen && activeCalendarDialog instanceof HTMLElement) {
      const initialFocusSelector = focus?.key ? `[data-native-field="${CSS.escape(focus.key)}"]`
        : closeFocused || (active instanceof HTMLElement && active.dataset.calendarAction === "open") ? '[data-action="close-expanded"]' : undefined;
      window.NodaliaUtils?.bindModalFocus?.(this, activeCalendarDialog, {
        ...(initialFocusSelector ? { initialFocusSelector } : {}),
        restoreFocus: () => this.shadowRoot?.querySelector<HTMLElement>('ha-card[data-calendar-action="open"]')?.focus({ preventScroll: true }),
      });
    } else {
      window.NodaliaUtils?.releaseModalFocus?.(this);
    }
    if (focus?.key && this._nativeEventComposerOpen) {
      const field = this.shadowRoot.querySelector(`[data-native-field="${CSS.escape(focus.key)}"]`);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
        field.focus({ preventScroll: true });
        if (!(field instanceof HTMLSelectElement) && focus.start !== null && focus.end !== null) {
          try { field.setSelectionRange(focus.start, focus.end); } catch (_error) { /* Date/time controls have no caret API. */ }
        }
      }
    }
  }

  _mountNativeCalendarControl() {
    if (!this._nativeEventComposerOpen || !this.shadowRoot) {
      return;
    }
    const host = this.shadowRoot.querySelector("[data-native-calendar-host]");
    if (!(host instanceof HTMLElement)) {
      return;
    }
    const calendarIds = this._getAvailableNativeCalendarIds();
    const configuredIds = (this._config?.calendars || [])
      .map(entry => String(entry?.entity || "").trim())
      .filter(Boolean);
    const nextValue = calendarIds.includes(this._nativeComposerCalendarValue)
      ? this._nativeComposerCalendarValue
      : calendarIds[0] || "";
    this._nativeComposerCalendarValue = nextValue;
    let control: HTMLElement;

    if (configuredIds.length) {
      control = document.createElement("select");
      control.className = "calendar-composer__select";
      calendarIds.forEach(calendarId => {
        const option = document.createElement("option");
        option.value = calendarId;
        option.textContent = this._getCalendarEntityLabel(calendarId) || calendarId;
        control.appendChild(option);
      });
      control.addEventListener("change", () => {
        this._nativeComposerCalendarValue = String("value" in control ? control.value || "" : "").trim();
      });
    } else if (customElements.get("ha-selector")) {
      control = document.createElement("ha-selector");
      Object.assign(control, { selector: { entity: { domain: "calendar" } } });
      control.addEventListener("value-changed", event => {
        this._nativeComposerCalendarValue = String(event instanceof CustomEvent && isObject(event.detail) ? event.detail.value ?? "" : "").trim();
      });
    } else if (customElements.get("ha-entity-picker")) {
      control = document.createElement("ha-entity-picker");
      Object.assign(control, { includeDomains: ["calendar"] });
      Object.assign(control, { allowCustomEntity: false });
      Object.assign(control, { entityFilter: (stateObj: HassEntity) =>
        String(stateObj.entity_id || "").startsWith("calendar.") });
      control.addEventListener("value-changed", event => {
        this._nativeComposerCalendarValue = String(event instanceof CustomEvent && isObject(event.detail) ? event.detail.value ?? "" : "").trim();
      });
    } else {
      control = document.createElement("input");
      Object.assign(control, { type: "text" });
      control.setAttribute("placeholder", "calendar.ejemplo");
      control.addEventListener("change", () => {
        this._nativeComposerCalendarValue = String("value" in control ? control.value || "" : "").trim();
      });
    }
    control.dataset.nativeField = "calendar";
    if ("hass" in control) {
      control.hass = this._hass;
    }
    if ("value" in control) {
      control.value = nextValue;
    }
    host.replaceChildren(control);
  }

  _mountNativeColorControl() {
    if (!this._nativeEventComposerOpen || !this.shadowRoot) {
      return;
    }
    const input = this.shadowRoot.querySelector('[data-native-field="color"]');
    if (!(input instanceof HTMLInputElement) || input.dataset.nativeMounted === "color") {
      return;
    }
    input.dataset.nativeMounted = "color";
    const sync = () => {
      const swatch = input.closest(".editor-color-picker")?.querySelector(".editor-color-swatch");
      if (swatch instanceof HTMLElement) {
        swatch.style.setProperty("--editor-swatch", input.value || "#ff7ab6");
      }
    };
    input.addEventListener("input", sync);
    input.addEventListener("change", sync);
    sync();
  }

  _mountNativeRepeatControl() {
    if (!this._nativeEventComposerOpen || !this.shadowRoot) {
      return;
    }
    const repeatSelect = this.shadowRoot.querySelector('[data-native-field="repeatKind"]');
    if (!(repeatSelect instanceof HTMLSelectElement) || repeatSelect.dataset.nativeMounted === "repeat") {
      return;
    }
    repeatSelect.dataset.nativeMounted = "repeat";
    const sync = () => {
      const customRow = this.shadowRoot?.querySelector('[data-native-field-group="repeatCustom"]');
      if (customRow instanceof HTMLElement) {
        customRow.hidden = repeatSelect.value !== "custom";
      }
    };
    repeatSelect.addEventListener("change", sync);
    sync();
  }

  _onShadowKeydown(event: Event) {
    if (!(event instanceof KeyboardEvent)) return;
    if (!this._expandedOpen && window.NodaliaUtils?.isKeyboardActivationEvent?.(event)
      && event.composedPath()[0] instanceof HTMLElement
      && (event.composedPath()[0] as HTMLElement).dataset.calendarAction === "open") {
      event.preventDefault();
      event.stopPropagation();
      this._openExpandedCalendar();
      this.shadowRoot?.querySelector<HTMLElement>('[data-action="close-expanded"]')?.focus({ preventScroll: true });
      return;
    }
    if (!this._expandedOpen) {
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (this._deleteRecurringChoiceKey) {
        this._dismissDeleteRecurrenceDialog();
        return;
      }
      this._triggerHaptic("light");
      if (this._nativeEventComposerOpen) {
        this._composerGeneration += 1;
    this._nativeEventComposerOpen = false;
        this._nativeComposerError = "";
        this._deleteRecurrenceError = "";
        this._renderIfChanged(true);
        return;
      }
      if (this._expandedEventDetailKey) {
        this._expandedEventDetailKey = "";
        this._renderIfChanged(true);
        return;
      }
      if (this._expandedMonthDayKey) {
        this._expandedMonthDayKey = "";
        this._renderIfChanged(true);
        return;
      }
      this._expandedOpenedForDeleteRecurrenceOnly = false;
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._expandedOpen = false;
      this._expandedOverlayEntrancePlayed = false;
      this._renderIfChanged(true);
      this.shadowRoot?.querySelector<HTMLElement>('ha-card[data-calendar-action="open"]')?.focus({ preventScroll: true });
      return;
    }
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    const path = event.composedPath();
    const interactive = path.find(
      node =>
        node instanceof HTMLElement &&
        (node.matches?.("button,input,select,textarea") ||
          ["HA-SELECTOR", "HA-ENTITY-PICKER"].includes(node.tagName)),
    );
    if (interactive) {
      return;
    }
    const monthDayCell = path.find(
      node =>
        node instanceof HTMLElement &&
        node.dataset?.action === "open-month-day" &&
        node.classList?.contains("calendar-expanded__month-cell--day"),
    );
    if (monthDayCell instanceof HTMLElement) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("selection");
      this._expandedMonthDayKey = monthDayCell.dataset.dayKey || "";
      this._expandedEventDetailKey = "";
      this._renderIfChanged(true);
      return;
    }
    const eventDetail = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "open-event-detail",
    );
    if (eventDetail instanceof HTMLElement) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("selection");
      this._expandedEventDetailKey = eventDetail.dataset.key || "";
      this._renderIfChanged(true);
    }
  }

  _onShadowClick(event: Event) {
    const path = event.composedPath();
    const deleteRecDismiss = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "delete-recurrence-dismiss",
    );
    if (deleteRecDismiss) {
      event.preventDefault();
      event.stopPropagation();
      this._dismissDeleteRecurrenceDialog();
      return;
    }
    const deleteThis = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "delete-recurrence-this",
    );
    if (deleteThis instanceof HTMLElement) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("warning");
      void this._deleteCalendarEvent(deleteThis.dataset.key || "", CALENDAR_DELETE_RECURRENCE_THIS);
      return;
    }
    const deleteFuture = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "delete-recurrence-future",
    );
    if (deleteFuture instanceof HTMLElement) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("warning");
      void this._deleteCalendarEvent(deleteFuture.dataset.key || "", CALENDAR_DELETE_RECURRENCE_THIS_AND_FUTURE);
      return;
    }
    const deleteBtn = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "delete-event",
    );
    if (deleteBtn instanceof HTMLElement) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("warning");
      this._requestDeleteCalendarEvent(deleteBtn.dataset.key || "");
      return;
    }
    const closeAction = path.find(
      node =>
        node instanceof HTMLElement &&
        (node.dataset?.action === "close-expanded" || node.dataset?.action === "expanded-backdrop"),
    );
    if (closeAction) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("light");
      this._expandedMonthDayKey = "";
      this._composerGeneration += 1;
    this._nativeEventComposerOpen = false;
      this._nativeComposerError = "";
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._expandedOpenedForDeleteRecurrenceOnly = false;
      this._expandedEventDetailKey = "";
      this._expandedOpen = false;
      this._expandedOverlayEntrancePlayed = false;
      this._renderIfChanged(true);
      return;
    }
    const monthDayBack = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "month-day-back",
    );
    if (monthDayBack && this._expandedOpen) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("light");
      this._expandedMonthDayKey = "";
      this._expandedEventDetailKey = "";
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._renderIfChanged(true);
      return;
    }
    const eventDetailBack = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "event-detail-back",
    );
    if (eventDetailBack && this._expandedOpen) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("light");
      this._expandedEventDetailKey = "";
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._renderIfChanged(true);
      return;
    }
    const addNativeEvent = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "add-native-event",
    );
    if (addNativeEvent && this._expandedOpen) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("selection");
      this._openNativeEventComposer();
      return;
    }
    const closeNativeComposer = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "close-native-composer",
    );
    if (closeNativeComposer && this._expandedOpen) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("light");
      this._closeNativeEventComposer();
      return;
    }
    const saveNativeComposer = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "save-native-composer",
    );
    if (saveNativeComposer && this._expandedOpen) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("success");
      void this._submitNativeEventComposer();
      return;
    }
    const monthDayOpen = path.find(
      node =>
        node instanceof HTMLElement &&
        node.dataset?.action === "open-month-day" &&
        node.classList?.contains("calendar-expanded__month-cell--day"),
    );
    if (monthDayOpen instanceof HTMLElement && this._expandedOpen) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("selection");
      this._expandedMonthDayKey = monthDayOpen.dataset.dayKey || "";
      this._expandedEventDetailKey = "";
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._renderIfChanged(true);
      return;
    }
    const eventDetailOpen = path.find(
      node => node instanceof HTMLElement && node.dataset?.action === "open-event-detail",
    );
    if (eventDetailOpen instanceof HTMLElement && this._expandedOpen) {
      event.preventDefault();
      event.stopPropagation();
      this._triggerHaptic("selection");
      this._expandedEventDetailKey = eventDetailOpen.dataset.key || "";
      this._deleteRecurringChoiceKey = "";
      this._deleteRecurrenceError = "";
      this._renderIfChanged(true);
      return;
    }
    if (this._expandedOpen) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest?.("button")) {
      return;
    }
    if (!target?.closest?.("ha-card[data-calendar-action='open']")) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this._openExpandedCalendar();
  }
}
  _lazyNodaliaCalendarCard = NodaliaCalendarCard;
  return NodaliaCalendarCard;
}
